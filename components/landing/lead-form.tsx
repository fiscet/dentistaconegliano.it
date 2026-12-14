"use client";

import { useActionState, useEffect } from "react";
import { submitLanding } from "@/lib/actions/landing-contact";
import type { ContactState } from "@/lib/contact-mail";
import { PHONE_DISPLAY, PHONE_HREF, QUANDO, SITUAZIONI, whatsappHref } from "@/lib/landing/config";

const initialState: ContactState = { status: "idle" };

export function LeadForm() {
  const [state, formAction, pending] = useActionState(submitLanding, initialState);
  const wa = whatsappHref();
  const waExternal = wa.startsWith("http");

  // Conversione principale: rispetta il Consent Mode gia' impostato dal sito.
  useEffect(() => {
    if (state.status === "success") window.gtag?.("event", "generate_lead", { form: "landing-impianti" });
  }, [state.status]);

  if (state.status === "success") {
    return (
      <div className="thanks" id="modulo" role="status">
        <h3>Richiesta inviata, grazie!</h3>
        <p>
          Ti richiamiamo noi al più presto, negli orari che hai indicato. Se hai urgenza, puoi
          chiamarci subito allo <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="reveal" id="modulo" action={formAction}>
      <h3>Ti richiamiamo noi</h3>
      {/* Honeypot anti-bot: nascosto agli umani, i bot tendono a compilarlo. */}
      <div className="hp" aria-hidden="true">
        <label>
          Non compilare
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="row">
        <label>
          Nome
          <input name="nome" required autoComplete="given-name" maxLength={100} />
        </label>
        <label>
          Cognome
          <input name="cognome" required autoComplete="family-name" maxLength={100} />
        </label>
      </div>
      <div className="row">
        <label>
          Telefono
          <input name="telefono" type="tel" required autoComplete="tel" maxLength={30} />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" maxLength={120} />
        </label>
      </div>
      <label>
        Qual è la tua situazione?
        <select name="situazione" required defaultValue="">
          <option value="">Scegli</option>
          {SITUAZIONI.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label>
        Quando preferisci essere richiamato?
        <select name="quando">
          {QUANDO.map((q) => (
            <option key={q}>{q}</option>
          ))}
        </select>
      </label>
      <label>
        Messaggio (facoltativo)
        <textarea name="messaggio" rows={3} maxLength={2000} />
      </label>
      <label className="priv">
        <input type="checkbox" name="privacy" required />{" "}
        <span>
          Acconsento al trattamento dei miei dati per essere ricontattato, secondo la{" "}
          <a href="https://www.iubenda.com/privacy-policy/29730377" target="_blank" rel="noopener">
            Privacy Policy
          </a>
          .
        </span>
      </label>
      {state.status === "error" && (
        <p className="err" role="alert">
          {state.message}
        </p>
      )}
      <button className="btn btn-p" type="submit" disabled={pending}>
        {pending ? "Invio in corso…" : "Richiedi la prima visita"}
      </button>
      <div className="or">
        <a className="btn btn-o" href={PHONE_HREF}>
          <svg><use href="#i-tel" /></svg>Chiama
        </a>
        <a
          className="btn btn-w"
          data-wa
          href={wa}
          {...(waExternal ? { target: "_blank", rel: "noopener" } : {})}
        >
          <svg><use href="#i-wa" /></svg>WhatsApp
        </a>
      </div>
    </form>
  );
}
