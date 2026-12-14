"use server";

import { guardSubmission, sendContactMail, type ContactState } from "@/lib/contact-mail";
import { LANDING_PATH, QUANDO, SITUAZIONI } from "@/lib/landing/config";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[\d\s().-]{6,25}$/;

// Una riga sola: niente a capo nei campi che finiscono nell'oggetto della mail.
const oneLine = (v: FormDataEntryValue | null, max = 100) =>
  String(v ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

export async function submitLanding(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: campo nascosto che gli umani non compilano.
  if (oneLine(formData.get("company"))) {
    return { status: "success" };
  }

  const nome = oneLine(formData.get("nome"));
  const cognome = oneLine(formData.get("cognome"));
  const telefono = oneLine(formData.get("telefono"), 30);
  const email = oneLine(formData.get("email"), 120); // facoltativa
  const situazione = oneLine(formData.get("situazione"));
  const quando = oneLine(formData.get("quando"));
  const messaggio = String(formData.get("messaggio") ?? "").trim().slice(0, 2000);

  if (!nome || !cognome || !telefono) {
    return { status: "error", message: "Nome, cognome e telefono sono obbligatori." };
  }
  if (!PHONE_RE.test(telefono)) {
    return { status: "error", message: "Controlla il numero di telefono inserito." };
  }
  if (email && !EMAIL_RE.test(email)) {
    return { status: "error", message: "Controlla l'indirizzo email inserito." };
  }
  if (!(SITUAZIONI as readonly string[]).includes(situazione)) {
    return { status: "error", message: "Scegli la tua situazione dall'elenco." };
  }
  if (quando && !(QUANDO as readonly string[]).includes(quando)) {
    return { status: "error", message: "Scegli quando preferisci essere richiamato." };
  }
  if (!formData.get("privacy")) {
    return { status: "error", message: "Devi accettare l'informativa sulla privacy." };
  }

  const blocked = await guardSubmission(email || undefined);
  if (blocked) return blocked;

  const lines = [
    `Nome: ${nome} ${cognome}`,
    `Telefono: ${telefono}`,
    `Email: ${email || "(non indicata)"}`,
    `Situazione: ${situazione}`,
    `Preferisce essere richiamato: ${quando || "(non indicato)"}`,
    "",
    "Messaggio:",
    messaggio || "(nessun messaggio)",
    "",
    `Origine: landing ${LANDING_PATH}`,
  ];

  return sendContactMail({
    subject: `Nuova richiesta landing impianti — ${nome} ${cognome}`,
    lines,
    replyTo: email || undefined,
  });
}
