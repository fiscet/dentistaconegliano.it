"use server";

import { guardSubmission, sendContactMail, type ContactState } from "@/lib/contact-mail";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: campo nascosto che gli umani non compilano.
  if ((formData.get("company") as string)?.trim()) {
    return { status: "success" };
  }

  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const treatment = String(formData.get("treatment") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const privacy = formData.get("privacy");

  if (!name || !phone || !email) {
    return { status: "error", message: "Nome, telefono ed email sono obbligatori." };
  }
  if (!EMAIL_RE.test(email)) {
    return { status: "error", message: "Controlla l'indirizzo email inserito." };
  }
  if (!privacy) {
    return { status: "error", message: "Devi accettare l'informativa sulla privacy." };
  }

  const blocked = await guardSubmission(email);
  if (blocked) return blocked;

  const lines = [
    `Nome: ${name}`,
    `Telefono: ${phone}`,
    `Email: ${email}`,
    treatment ? `Trattamento: ${treatment}` : null,
    "",
    "Messaggio:",
    message || "(nessun messaggio)",
  ].filter((l): l is string => l !== null);

  return sendContactMail({
    subject: `Nuova richiesta dal sito — ${name}`,
    lines,
    replyTo: email,
  });
}
