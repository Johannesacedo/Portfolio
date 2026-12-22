import type { ContactValues } from "./contact";

export type MailResult = { ok: true } | { ok: false; reason: "not-configured" | "provider-error" };

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] as string,
  );

async function sendWithResend(apiKey: string, data: ContactValues): Promise<MailResult> {
  const to = process.env.CONTACT_TO_EMAIL;
  if (!to) {
    console.error("[contact] RESEND_API_KEY is set but CONTACT_TO_EMAIL is missing.");
    return { ok: false, reason: "not-configured" };
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio Contact <onboarding@resend.dev>",
      to: to.split(",").map((address) => address.trim()),
      reply_to: data.email,
      subject: `[Portfolio] ${data.subject}`,
      text: `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`,
      html: `<p><strong>Name:</strong> ${escapeHtml(data.name)}<br/><strong>Email:</strong> ${escapeHtml(
        data.email,
      )}<br/><strong>Subject:</strong> ${escapeHtml(data.subject)}</p><p style="white-space:pre-wrap">${escapeHtml(
        data.message,
      )}</p>`,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    console.error("[contact] Resend error", response.status, await response.text().catch(() => ""));
    return { ok: false, reason: "provider-error" };
  }
  return { ok: true };
}

async function sendWithWebhook(url: string, data: ContactValues): Promise<MailResult> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...data, source: "portfolio", submittedAt: new Date().toISOString() }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    console.error("[contact] Webhook error", response.status);
    return { ok: false, reason: "provider-error" };
  }
  return { ok: true };
}

/**
 * Delivers a contact message using the first configured transport:
 * 1. Resend (RESEND_API_KEY + CONTACT_TO_EMAIL)
 * 2. Any JSON webhook — Formspree, Zapier, Make, Slack proxy, etc. (CONTACT_WEBHOOK_URL)
 * In development with nothing configured, messages are logged to the server console.
 */
export async function deliverContactMessage(data: ContactValues): Promise<MailResult> {
  try {
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) return await sendWithResend(resendKey, data);

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) return await sendWithWebhook(webhookUrl, data);

    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] No transport configured — logging message (dev only):", data);
      return { ok: true };
    }

    console.error("[contact] No contact transport configured. Set RESEND_API_KEY or CONTACT_WEBHOOK_URL.");
    return { ok: false, reason: "not-configured" };
  } catch (error) {
    console.error("[contact] Delivery failed", error);
    return { ok: false, reason: "provider-error" };
  }
}
