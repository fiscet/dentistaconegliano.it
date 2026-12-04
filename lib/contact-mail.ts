import nodemailer from "nodemailer";
import { request, detectBot, slidingWindow, validateEmail } from "@arcjet/next";
import { aj } from "@/lib/arcjet";

// Parti condivise dai form del sito (contatti e landing): protezione Arcjet
// e invio della mail via SMTP. Le validazioni dei campi restano nelle
// singole Server Action.

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
};

/**
 * Protezione Arcjet: bot + rate limit (5 invii / 10 min per IP) e, se c'e'
 * un'email, validazione dell'indirizzo. Ritorna uno stato di errore da
 * restituire al form, oppure null se la richiesta puo' proseguire.
 * Se Arcjet non e' configurato/raggiungibile fa fail open.
 */
export async function guardSubmission(email?: string): Promise<ContactState | null> {
  try {
    const req = await request();
    const base = aj
      .withRule(detectBot({ mode: "LIVE", allow: [] }))
      .withRule(slidingWindow({ mode: "LIVE", max: 5, interval: "10m" }));
    const decision = email
      ? await base
          .withRule(
            validateEmail({ mode: "LIVE", deny: ["DISPOSABLE", "INVALID", "NO_MX_RECORDS"] }),
          )
          .protect(req, { email })
      : await base.protect(req);

    if (decision.isDenied()) {
      if (decision.reason.isRateLimit()) {
        return {
          status: "error",
          message: "Hai inviato troppe richieste. Riprova tra qualche minuto o chiamaci.",
        };
      }
      if (decision.reason.isEmail()) {
        return { status: "error", message: "L'indirizzo email non sembra valido." };
      }
      return {
        status: "error",
        message: "Richiesta bloccata dai controlli di sicurezza. Chiamaci pure direttamente.",
      };
    }
  } catch (error) {
    // Arcjet non configurato/raggiungibile: log e prosegui (fail open).
    console.warn("Arcjet non disponibile:", error);
  }
  return null;
}

/** Invia la mail di contatto allo studio (SMTP_* e CONTACT_TO dall'ambiente). */
export async function sendContactMail(opts: {
  subject: string;
  lines: string[];
  replyTo?: string;
}): Promise<ContactState> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, CONTACT_FROM, CONTACT_TO } =
    process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD || !CONTACT_TO) {
    console.error("SMTP non configurato: variabili d'ambiente mancanti.");
    return {
      status: "error",
      message: "Modulo non ancora configurato. Nel frattempo puoi chiamarci o scriverci.",
    };
  }

  const port = Number(SMTP_PORT ?? 587);

  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465, // 465 = SSL, 587 = STARTTLS
      auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    });

    await transport.sendMail({
      from: CONTACT_FROM ?? SMTP_USER,
      to: CONTACT_TO,
      replyTo: opts.replyTo,
      subject: opts.subject,
      text: opts.lines.join("\n"),
    });

    return { status: "success" };
  } catch (error) {
    console.error("Invio email fallito:", error);
    return {
      status: "error",
      message: "Invio non riuscito. Riprova più tardi o contattaci per telefono.",
    };
  }
}
