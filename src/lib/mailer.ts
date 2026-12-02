export const EMAIL_ENDPOINT =
  "https://us-central1-email-js-1a09b.cloudfunctions.net/emailjs/submit-form";

// Temporary testing recipient; update when switching to final client/team recipients.
export const DEFAULT_RECIPIENTS = ["ravi.k@imsolutions.mobi"];

export interface SendEnquiryEmailParams {
  name: string;
  email: string;
  phone: string;
  message: string;
  subject?: string;
  formSource?: string;
  additionalRecipients?: string[];
}

/**
 * Submits form enquiry details to the EmailJS cloud function endpoint.
 */
export async function sendEnquiryEmail({
  name,
  email,
  phone,
  message,
  subject = "Little England - Website",
  formSource,
  additionalRecipients = DEFAULT_RECIPIENTS,
}: SendEnquiryEmailParams): Promise<void> {
  const sourceUrl =
    formSource ||
    (typeof window !== "undefined"
      ? window.location.href
      : "https://svr-farms.vercel.app");

  const res = await fetch(EMAIL_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: message.trim(),
      subject,
      form_source: sourceUrl,
      client: "true",
      additionalRecipients,
    }),
  });

  const text = await res.text();

  if (!res.ok || !text.toLowerCase().includes("successfully")) {
    throw new Error(text || "Failed to send email");
  }
}
