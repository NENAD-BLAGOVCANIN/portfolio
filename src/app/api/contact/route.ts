import { Resend } from "resend";

import { services } from "@/content/services";
import {
  HONEYPOT_FIELD,
  MIN_FILL_MS,
  parseContactRequest,
  type ContactRequest,
  type ContactResponse,
} from "@/lib/contact";
import en from "@/locales/en";

/**
 * Receives the contact form and emails it through Resend, with the visitor's
 * address as Reply-To, so answering a lead is a plain reply.
 *
 * Nothing is stored. When the email can't be sent, the whole message goes to
 * the server log instead, so a lead is never lost to a provider outage, and
 * the visitor is told to email directly.
 *
 * Settings (environment variables):
 *   CONTACT_RESEND_API_KEY  required in production
 *   CONTACT_EMAIL           where messages go; required in production
 *   CONTACT_EMAIL_FROM      sender on a domain verified in Resend
 *                           (default: Resend's onboarding@resend.dev)
 * Without the first two in development, messages are only logged and the
 * form reports success, so it can be tried without sending mail.
 */

const MAX_BODY_BYTES = 20_000;

/*
 * In-memory limits. On a serverless host each instance counts on its own, so
 * these are a speed bump against a script, not a guarantee.
 */
const PER_IP = { limit: 5, windowMs: 10 * 60_000 };
const OVERALL = { limit: 60, windowMs: 60 * 60_000 };
const sent = new Map<string, number[]>();

function allow(ip: string): boolean {
  const now = Date.now();
  const recent = (key: string, windowMs: number) =>
    (sent.get(key) ?? []).filter((time) => now - time < windowMs);

  for (const [key, times] of sent) {
    const fresh = times.filter((time) => now - time < OVERALL.windowMs);
    if (fresh.length) sent.set(key, fresh);
    else sent.delete(key);
  }

  const mine = recent(ip, PER_IP.windowMs);
  const everyone = recent("*", OVERALL.windowMs);
  if (mine.length >= PER_IP.limit || everyone.length >= OVERALL.limit) return false;

  sent.set(ip, [...mine, now]);
  sent.set("*", [...everyone, now]);
  return true;
}

/** The visitor's address: Netlify's header first, then a proxy's. */
function clientIp(request: Request): string {
  return (
    request.headers.get("x-nf-client-connection-ip") ??
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

const reply = (body: ContactResponse, status = 200) => Response.json(body, { status });
const oneLine = (value: string) => value.replace(/\s+/g, " ").trim();
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

/** The email to me, always in English whatever language the visitor wrote from. */
function compose(lead: ContactRequest) {
  const labels = en.contact.form;
  const project = lead.projectType
    ? lead.projectType === "other"
      ? labels.projectTypes.other
      : (services.find((service) => service.id === lead.projectType)?.title.en ?? lead.projectType)
    : "-";

  const subject = `Project enquiry: ${oneLine(project === "-" ? "general" : project)} - ${oneLine(lead.name)}`;
  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Email", lead.email],
    ["Company", lead.company || "-"],
    ["Project", project],
    ["Budget", lead.budget ? labels.budgets[lead.budget] : "-"],
    ["Timeline", lead.timeline ? labels.timelines[lead.timeline] : "-"],
  ];

  const text = [...rows.map(([label, value]) => `${label}: ${value}`), "", lead.message].join("\n");
  const html = [
    "<table>",
    ...rows.map(
      ([label, value]) =>
        `<tr><td style="padding:2px 16px 2px 0;color:#666">${label}</td><td>${escapeHtml(value)}</td></tr>`,
    ),
    "</table>",
    `<p style="white-space:pre-wrap">${escapeHtml(lead.message)}</p>`,
  ].join("\n");

  return { subject, text, html };
}

export async function POST(request: Request): Promise<Response> {
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return reply({ ok: false, error: "invalid" }, 413);

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply({ ok: false, error: "invalid" }, 400);
  }

  const lead = parseContactRequest(body);
  if (!lead) return reply({ ok: false, error: "invalid" }, 400);

  // A bot: tell it the message went, so it has no reason to try again.
  if (lead[HONEYPOT_FIELD] || Date.now() - lead.startedAt < MIN_FILL_MS) return reply({ ok: true });

  if (!allow(clientIp(request))) return reply({ ok: false, error: "rate_limited" }, 429);

  const { subject, text, html } = compose(lead);
  const apiKey = process.env.CONTACT_RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;

  if (!apiKey || !to) {
    console.warn(`Contact email is not configured: logging the message instead.\n${subject}\n${text}`);
    return process.env.NODE_ENV === "production"
      ? reply({ ok: false, error: "unavailable" }, 503)
      : reply({ ok: true });
  }

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: process.env.CONTACT_EMAIL_FROM || "Portfolio <onboarding@resend.dev>",
      to,
      replyTo: lead.email,
      subject,
      text,
      html,
    });
    if (error) throw new Error(error.message);
  } catch (error) {
    console.error(
      `Could not email a contact message (${error instanceof Error ? error.message : String(error)}). ` +
        `The message:\n${subject}\n${text}`,
    );
    return reply({ ok: false, error: "unavailable" }, 502);
  }

  return reply({ ok: true });
}
