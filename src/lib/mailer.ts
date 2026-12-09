export const EMAIL_ENDPOINT =
  "https://us-central1-email-js-1a09b.cloudfunctions.net/emailjs/submit-form";

export const DEFAULT_RECIPIENTS = ["info@littleenglandfarms.com"];

const KNOWN_SITE_ORIGINS: Record<string, string> = {
  "littleenglandfarms.com": "https://www.littleenglandfarms.com",
  "www.littleenglandfarms.com": "https://www.littleenglandfarms.com",
  "littleenglandfarms.in": "https://www.littleenglandfarms.in",
  "www.littleenglandfarms.in": "https://www.littleenglandfarms.in",
};

/**
 * Resolves the canonical origin for the currently active website (.com or .in).
 */
export function getActiveSiteOrigin(): string {
  if (typeof window === "undefined") {
    return "https://www.littleenglandfarms.com";
  }

  const host = window.location.hostname.toLowerCase();
  return KNOWN_SITE_ORIGINS[host] || window.location.origin;
}

/**
 * Returns the full active page URL using the canonical .com or .in domain.
 */
export function getActiveSiteUrl(): string {
  if (typeof window === "undefined") {
    return "https://www.littleenglandfarms.com/";
  }

  const host = window.location.hostname.toLowerCase();
  const mappedOrigin = KNOWN_SITE_ORIGINS[host];
  if (mappedOrigin) {
    return `${mappedOrigin}${window.location.pathname}${window.location.search}`;
  }

  return window.location.href;
}

/**
 * Returns the /thankyou redirect URL on the same website domain where the form was submitted.
 */
export function getSiteThankYouUrl(): string {
  return `${getActiveSiteOrigin()}/thankyou`;
}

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
 * Submits form enquiry details to the EmailJS cloud function endpoint,
 * tagging the active domain (.com vs .in) in subject and form_source.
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
  const activeOrigin = getActiveSiteOrigin();
  const sourceUrl = formSource || getActiveSiteUrl();
  const siteHost = new URL(activeOrigin).hostname;
  const domainTaggedSubject = subject.includes(siteHost)
    ? subject
    : `${subject} (${siteHost})`;

  const res = await fetch(EMAIL_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: message.trim(),
      subject: domainTaggedSubject,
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
