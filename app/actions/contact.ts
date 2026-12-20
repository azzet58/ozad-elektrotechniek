"use server";

import { Resend } from "resend";

// Sender and recipient are unchanged. Moving them to environment variables
// waits until the client's own domain is verified in Resend.
const FROM = "Özad Elektrotechniek <onboarding@resend.dev>";
const TO = "akosgultekin@gmail.com";

const MAX_LENGTH = { name: 100, phone: 30, email: 254, message: 5000 };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+()\-.\s]*$/;

const FAILED = "Er is iets misgegaan. Probeer het opnieuw.";

export type ContactFormState = {
  success: boolean;
  message: string;
} | null;

function readField(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function validate(fields: Record<keyof typeof MAX_LENGTH, string>) {
  if (!fields.name || !fields.email || !fields.message) {
    return "Vul alle verplichte velden in.";
  }
  if (!EMAIL_PATTERN.test(fields.email)) {
    return "Vul een geldig e-mailadres in.";
  }
  if (!PHONE_PATTERN.test(fields.phone)) {
    return "Vul een geldig telefoonnummer in.";
  }
  for (const key of Object.keys(MAX_LENGTH) as (keyof typeof MAX_LENGTH)[]) {
    if (fields[key].length > MAX_LENGTH[key]) {
      return "Een van de velden is te lang. Maak de tekst korter.";
    }
  }
  return null;
}

export async function sendContactForm(
  prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Filled in only by spam bots; the field is hidden from visitors.
  if (readField(formData, "honeypot")) {
    return { success: false, message: "Er is iets misgegaan." };
  }

  const fields = {
    name: readField(formData, "name"),
    phone: readField(formData, "phone"),
    email: readField(formData, "email"),
    message: readField(formData, "message"),
  };

  const invalid = validate(fields);
  if (invalid) return { success: false, message: invalid };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] Not sent: RESEND_API_KEY is not set.");
    return { success: false, message: FAILED };
  }

  const name = escapeHtml(fields.name);
  const phone = fields.phone ? escapeHtml(fields.phone) : "Niet opgegeven";
  const email = escapeHtml(fields.email);
  const message = escapeHtml(fields.message).replace(/\r?\n/g, "<br/>");

  try {
    // Resend reports failures in `error`; it does not throw.
    const { error } = await new Resend(apiKey).emails.send({
      from: FROM,
      to: TO,
      replyTo: fields.email,
      subject: `Nieuw bericht van ${fields.name.replace(/\s+/g, " ")}`,
      html: `
        <p><strong>Naam:</strong> ${name}</p>
        <p><strong>Telefoonnummer:</strong> ${phone}</p>
        <p><strong>E-mailadres:</strong> ${email}</p>
        <p><strong>Bericht:</strong><br/>${message}</p>
      `,
    });

    if (error) {
      // Log only the error type, never the visitor's details.
      console.error(
        `[contact] Not sent: Resend error ${error.name} (${error.statusCode ?? "no status"}).`,
      );
      return { success: false, message: FAILED };
    }

    return { success: true, message: "Uw bericht is verzonden!" };
  } catch (error) {
    console.error(
      `[contact] Not sent: ${error instanceof Error ? error.name : "unknown error"}.`,
    );
    return { success: false, message: FAILED };
  }
}
