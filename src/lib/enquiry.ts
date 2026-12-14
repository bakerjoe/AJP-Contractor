/**
 * Shared contract for the enquiry form.
 *
 * Imported by both the client form and the `/api/enquiry` route handler, so the
 * limits a visitor is shown are the same ones the server enforces. Nothing here
 * may touch server-only APIs.
 *
 * The server still re-validates everything: the client checks exist to give
 * fast, friendly feedback, not to be trusted.
 */

import { budgetOptions, serviceOptions, timelineOptions } from "@/lib/site";
import { landingBudgetOptions, landingProjectOptions } from "@/lib/landing";

/**
 * How many photos a visitor may attach.
 *
 * Six is enough to show a whole elevation plus problem areas, and keeps the
 * request comfortably inside the upload budget below.
 */
export const MAX_PHOTOS = 6;

/**
 * Total upload budget for one enquiry, after client-side compression.
 *
 * Serverless hosts cap the request body well below Resend's own 40MB
 * attachment limit — Vercel's functions reject bodies over 4.5MB outright, and
 * that rejection happens before our code runs, so it would surface as a generic
 * failure. 4MB leaves headroom for the text fields and multipart overhead.
 */
export const MAX_TOTAL_UPLOAD_BYTES = 4 * 1024 * 1024;

/**
 * Ceiling for a single photo once compressed. A typical phone photo lands
 * around 200–400KB after `compressImage()`, so anything still over 2MB is
 * either enormous or failed to re-encode, and is worth rejecting by name.
 */
export const MAX_PHOTO_BYTES = 2 * 1024 * 1024;

/** Longest side, in pixels, that a photo is resized to before upload. */
export const PHOTO_MAX_DIMENSION = 1600;

/** JPEG quality used when re-encoding an uploaded photo. */
export const PHOTO_JPEG_QUALITY = 0.72;

/**
 * Name of the honeypot field. It is rendered but visually hidden and hidden
 * from assistive tech, so only a form-filling bot has any reason to complete
 * it. Deliberately mundane — "website" is a field bots expect to see.
 */
export const HONEYPOT_FIELD = "website";

export type EnquiryFields = {
  name: string;
  phone: string;
  email: string;
  postcode: string;
  service: string;
  timeline: string;
  budget: string;
  description: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryFields, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Upper bounds on free-text fields, so a bot can't post a novel. */
const MAX_LENGTHS: Record<keyof EnquiryFields, number> = {
  name: 100,
  phone: 40,
  email: 200,
  postcode: 20,
  service: 60,
  timeline: 60,
  budget: 60,
  description: 4000,
};

/**
 * Validate the text fields. Returns a map of field → message; empty means valid.
 *
 * A visitor must leave at least one way to reply — the brief treats a phone
 * number and an email as interchangeable, so neither is required on its own.
 */
export function validateEnquiry(fields: EnquiryFields): EnquiryErrors {
  const errors: EnquiryErrors = {};

  if (!fields.name.trim()) {
    errors.name = "Please enter your name.";
  }
  if (!fields.phone.trim() && !fields.email.trim()) {
    errors.phone = "Enter a phone number or email so we can reply.";
  }
  if (fields.email.trim() && !EMAIL_PATTERN.test(fields.email.trim())) {
    errors.email = "Please check your email address.";
  }
  if (!fields.postcode.trim()) {
    errors.postcode = "Please add your postcode.";
  }

  for (const [key, limit] of Object.entries(MAX_LENGTHS)) {
    const field = key as keyof EnquiryFields;
    if (!errors[field] && fields[field].trim().length > limit) {
      errors[field] = `Please keep this under ${limit} characters.`;
    }
  }

  return errors;
}

/**
 * Coerce the select values to a known option.
 *
 * These arrive as free-form strings over the wire, and they end up in an email
 * we read, so an unrecognised value is recorded as such rather than echoed
 * back verbatim.
 */
export function normaliseChoice(
  value: string,
  options: readonly string[],
): string {
  const match = options.find(
    (option) => option.toLowerCase() === value.trim().toLowerCase(),
  );
  return match ?? (value.trim() ? `${value.trim()} (not a listed option)` : "—");
}

/**
 * The ads landing pages ask the same two questions with their own wording
 * (project type and budget bands sized to each campaign), so their options are
 * accepted here too rather than being flagged as "not a listed option".
 */
export const enquiryChoiceOptions = {
  service: [...serviceOptions, ...landingProjectOptions],
  timeline: timelineOptions,
  budget: [...budgetOptions, ...landingBudgetOptions],
} as const;

/**
 * Where an enquiry came from. Sent only by the ads landing pages, so Adam can
 * see at a glance which enquiries were paid for, and so the `gclid` is on
 * record for importing offline conversions (won jobs) into Google Ads later.
 */
export const SOURCE_FIELDS = [
  "landing_page",
  "campaign",
  "variant",
  "gclid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
] as const;

export type EnquirySource = Partial<Record<(typeof SOURCE_FIELDS)[number], string>>;

/** Tracking values are machine-generated and short; anything longer is junk. */
export const MAX_SOURCE_LENGTH = 200;

/** Human-readable file size for UI copy and the email body. */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
