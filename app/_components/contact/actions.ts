"use server";

import { Resend } from "resend";
import EmailTemplate, { type EmailTemplateProps } from "./email-template";

export async function sendContactEmail({
  name,
  email,
  phone,
  message,
}: EmailTemplateProps) {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured.");
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: "Acme <onboarding@resend.dev>",
    to: "vikt0r.m@proton.me",
    subject: "Neue Anfrage - Lohnabrechnung24.at",
    react: await EmailTemplate({ name, email, phone, message }),
  });

  if (error) {
    throw new Error(`Failed to send contact email: ${error.message}`);
  }
}
