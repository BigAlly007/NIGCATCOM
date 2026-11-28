"use server";

import { headers } from "next/headers";
import { enquiryTopics } from "@/content/contact";
import { secretariat } from "@/content/site";
import { deliverEnquiry } from "@/lib/contact-delivery";

export type EnquiryState = {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "topic" | "message", string>>;
  values?: Record<string, string>;
};

// Best-effort limits. In-memory state is per server instance, so on serverless
// hosting this slows abuse rather than stopping it; add Vercel BotID or a shared
// store if spam appears.
const recentByIp = new Map<string, number[]>();
const seenTokens = new Set<string>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const values = {
    name: get("name"),
    email: get("email"),
    organisation: get("organisation"),
    topic: get("topic"),
    message: get("message"),
  };

  // Honeypot: real visitors never see or fill this field.
  if (get("website")) return { status: "sent", message: "Thank you. Your enquiry has been sent." };

  const errors: EnquiryState["errors"] = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL.test(values.email)) errors.email = "Please enter a valid email address.";
  if (!enquiryTopics.some((t) => t.value === values.topic)) errors.topic = "Please choose a topic.";
  if (values.message.length < 10) errors.message = "Please write a short message (at least 10 characters).";
  if (values.message.length > 5000) errors.message = "Please keep the message under 5,000 characters.";
  if (Object.keys(errors).length) return { status: "error", errors, values };

  // One submission per form render, so a retried request cannot send twice.
  const token = get("token");
  if (token && seenTokens.has(token)) return { status: "sent", message: "Thank you. Your enquiry has been sent." };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const recent = (recentByIp.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    return { status: "error", message: "Too many enquiries from this connection. Please try again in a few minutes.", values };
  }

  const topicLabel = enquiryTopics.find((t) => t.value === values.topic)!.label;
  const result = await deliverEnquiry({ ...values, topic: topicLabel });

  if (result === "sent") {
    recentByIp.set(ip, [...recent, now]);
    if (token) seenTokens.add(token);
    return { status: "sent", message: "Thank you. Your enquiry has been sent; the secretariat will reply by email." };
  }

  const fallback = secretariat.email
    ? `Please email ${secretariat.email} instead.`
    : `Please write to the secretariat at ${secretariat.address} instead.`;
  return {
    status: "error",
    message:
      result === "not-configured"
        ? `The enquiry form is not connected yet, so your message was not sent. ${fallback}`
        : `Your message could not be sent just now. Please try again, or ${fallback.charAt(0).toLowerCase()}${fallback.slice(1)}`,
    values,
  };
}
