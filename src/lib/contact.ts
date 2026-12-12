/**
 * The contact form's message, as the form sends it and `app/api/contact`
 * checks it. Kept in one place so the form's limits and the server's can't
 * drift apart. Adapted from the TaskCivic landing site's form.
 */

import { services, type ServiceId } from "@/content/services";

export const CONTACT_LIMITS = {
  name: 120,
  email: 254,
  company: 200,
  message: 5000,
} as const;

export const BUDGETS = ["under2k", "2to5k", "5to10k", "over10k", "notSure"] as const;
export type Budget = (typeof BUDGETS)[number];

export const TIMELINES = ["asap", "months", "flexible"] as const;
export type Timeline = (typeof TIMELINES)[number];

/** A service from `content/services`, or "other" for anything else. */
export type ProjectType = ServiceId | "other";
export const PROJECT_TYPES: ProjectType[] = [...services.map((service) => service.id), "other"];

/** Hidden from people; bots that fill in every input fill this in too. */
export const HONEYPOT_FIELD = "website";

/** A person takes longer than this to fill in the form. */
export const MIN_FILL_MS = 3000;

export interface ContactRequest {
  name: string;
  email: string;
  company: string;
  /** Empty when the visitor didn't pick one. */
  projectType: ProjectType | "";
  budget: Budget | "";
  timeline: Timeline | "";
  message: string;
  website: string;
  /** When the form was shown, in ms since the epoch. */
  startedAt: number;
}

export type ContactError = "invalid" | "rate_limited" | "unavailable";

export interface ContactResponse {
  ok: boolean;
  error?: ContactError;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const oneOf = <T extends string>(options: readonly T[], value: string): T | "" | null =>
  value === "" ? "" : (options as readonly string[]).includes(value) ? (value as T) : null;

/**
 * Reads a request body into a `ContactRequest`, trimmed, or returns null when
 * it isn't one a person could have sent from the form.
 */
export function parseContactRequest(body: unknown): ContactRequest | null {
  if (typeof body !== "object" || body === null) return null;
  const input = body as Record<string, unknown>;
  const text = (key: string) => {
    const value = input[key];
    return typeof value === "string" ? value.trim() : "";
  };

  const projectType = oneOf(PROJECT_TYPES, text("projectType"));
  const budget = oneOf(BUDGETS, text("budget"));
  const timeline = oneOf(TIMELINES, text("timeline"));
  if (projectType === null || budget === null || timeline === null) return null;

  const request: ContactRequest = {
    name: text("name"),
    email: text("email"),
    company: text("company"),
    projectType,
    budget,
    timeline,
    message: text("message"),
    website: text(HONEYPOT_FIELD),
    startedAt: typeof input.startedAt === "number" ? input.startedAt : NaN,
  };

  if (!request.name || !EMAIL_PATTERN.test(request.email) || !request.message) return null;
  for (const [field, limit] of Object.entries(CONTACT_LIMITS)) {
    if (request[field as keyof typeof CONTACT_LIMITS].length > limit) return null;
  }
  if (!Number.isFinite(request.startedAt)) return null;

  return request;
}
