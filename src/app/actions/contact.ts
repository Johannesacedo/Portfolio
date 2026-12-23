"use server";

import { headers } from "next/headers";
import { validateContact, type ContactFormState, type ContactValues } from "@/lib/contact";
import { deliverContactMessage } from "@/lib/mailer";
import { siteConfig } from "@/data/site";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
// Best-effort, per-instance limiter. Use a shared store (e.g. Redis) for multi-instance deployments.
const submissions = new Map<string, number[]>();

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (submissions.get(key) ?? []).filter((time) => now - time < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    submissions.set(key, recent);
    return true;
  }
  recent.push(now);
  submissions.set(key, recent);
  return false;
}

export async function submitContact(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const values: ContactValues = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    subject: String(formData.get("subject") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  // Honeypot: real users never fill this hidden field. Pretend success for bots.
  if (String(formData.get("_gotcha") ?? "").length > 0) {
    console.warn("[contact] Honeypot field was filled; submission discarded.");
    return { status: "success", message: "Thanks! Your message has been sent." };
  }

  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please fix the highlighted fields.", errors, values };
  }

  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return {
      status: "error",
      message: "You've sent several messages recently. Please try again in a few minutes.",
      values,
    };
  }

  const result = await deliverContactMessage(values);
  if (!result.ok) {
    return {
      status: "error",
      message: `Sorry, your message couldn't be sent right now. Please email me directly at ${siteConfig.email}.`,
      values,
    };
  }

  return {
    status: "success",
    message: "Thanks for reaching out! I'll get back to you within 1–2 business days.",
  };
}
