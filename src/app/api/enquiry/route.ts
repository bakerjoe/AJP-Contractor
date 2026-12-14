import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  HONEYPOT_FIELD,
  MAX_PHOTOS,
  MAX_SOURCE_LENGTH,
  SOURCE_FIELDS,
  type EnquirySource,
  MAX_PHOTO_BYTES,
  MAX_TOTAL_UPLOAD_BYTES,
  type EnquiryFields,
  enquiryChoiceOptions,
  formatBytes,
  normaliseChoice,
  validateEnquiry,
} from "@/lib/enquiry";
import { site } from "@/lib/site";
import { leadFitIssues, leadFitLabels } from "@/lib/landing";

/**
 * Enquiry endpoint — validates the submission, then emails it to AJP via Resend
 * with any photos attached.
 *
 * The request arrives as multipart form data (not JSON) because it carries
 * files. Photos are already resized client-side by `compressImage()`; the size
 * checks here are the backstop for anything that bypasses the form.
 */

/** Attachments need Buffer, so this must stay on the Node runtime. */
export const runtime = "nodejs";

/**
 * `??` isn't enough here: a key left blank in `.env.local` (rather than
 * commented out) arrives as an empty string, which is not nullish and would
 * silently become the From/To address.
 */
function env(name: string, fallback: string): string {
  const value = process.env[name]?.trim();
  return value ? value : fallback;
}

/**
 * Sending happens from the `enquiries.` subdomain, which is what's verified in
 * Resend — a dedicated subdomain keeps this mail's sending reputation separate
 * from the apex domain AJP send their own email from.
 *
 * Note this is NOT the same address as `TO_ADDRESS` below, despite the
 * resemblance: `noreply@enquiries.ajpcontractor.info` is a sending identity on
 * the verified subdomain, `enquiries@ajpcontractor.info` is a real inbox.
 */
const FROM_ADDRESS = env(
  "ENQUIRY_FROM_EMAIL",
  `${site.shortName} Website <noreply@enquiries.ajpcontractor.info>`,
);

const TO_ADDRESS = env("ENQUIRY_TO_EMAIL", site.email);

/**
 * Best-effort rate limit: 5 enquiries per IP per 10 minutes.
 *
 * In-memory, so it resets on redeploy and is per-instance rather than global —
 * on a serverless host a determined flood can still get through by landing on
 * cold instances. It is here to blunt casual form spam, and should be swapped
 * for a shared store (Upstash/Redis) if the endpoint ever gets seriously
 * targeted.
 */
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const recentSubmissions = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;

  // Drop stale entries wholesale so the map can't grow without bound.
  for (const [key, times] of recentSubmissions) {
    const live = times.filter((t) => t > cutoff);
    if (live.length === 0) recentSubmissions.delete(key);
    else recentSubmissions.set(key, live);
  }

  const hits = recentSubmissions.get(ip) ?? [];
  if (hits.length >= RATE_LIMIT_MAX) return true;

  recentSubmissions.set(ip, [...hits, now]);
  return false;
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  // Honeypot: a hidden field only an automated filler would complete. Answer
  // with a normal success so the bot marks it done and doesn't retry.
  if (readField(form, HONEYPOT_FIELD)) {
    return NextResponse.json({ ok: true });
  }

  if (isRateLimited(clientIp(request))) {
    return NextResponse.json(
      { error: "Too many enquiries from this connection. Please try again later." },
      { status: 429 },
    );
  }

  const fields: EnquiryFields = {
    name: readField(form, "name"),
    phone: readField(form, "phone"),
    email: readField(form, "email"),
    postcode: readField(form, "postcode"),
    service: readField(form, "service"),
    timeline: readField(form, "timeline"),
    budget: readField(form, "budget"),
    description: readField(form, "description"),
  };

  const source = readSource(form);

  const errors = validateEnquiry(fields);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Missing required fields", errors }, { status: 422 });
  }

  const photos = form.getAll("photos").filter((v): v is File => v instanceof File);
  if (photos.length > MAX_PHOTOS) {
    return NextResponse.json(
      { error: `Please attach no more than ${MAX_PHOTOS} photos.` },
      { status: 422 },
    );
  }

  const totalBytes = photos.reduce((sum, file) => sum + file.size, 0);
  if (totalBytes > MAX_TOTAL_UPLOAD_BYTES) {
    return NextResponse.json(
      { error: "Those photos are too large to send. Please attach fewer." },
      { status: 413 },
    );
  }
  if (photos.some((file) => file.size > MAX_PHOTO_BYTES)) {
    return NextResponse.json(
      { error: "One of those photos is too large to send." },
      { status: 413 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Loud, and a 5xx — an unconfigured site must not tell a customer we'll be
    // in touch when the enquiry is going nowhere.
    console.error(
      "[enquiry] RESEND_API_KEY is not set — enquiry NOT delivered. Add it to .env.local (dev) or the host's environment variables (production). Payload:",
      fields,
    );
    return NextResponse.json({ error: "Email is not configured" }, { status: 503 });
  }

  const attachments = await Promise.all(
    photos.map(async (file, index) => ({
      filename: safeFilename(file.name, index),
      content: Buffer.from(await file.arrayBuffer()).toString("base64"),
    })),
  );

  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from: FROM_ADDRESS,
    to: TO_ADDRESS,
    // The customer goes in reply-to, never in `from` — sending as them would
    // fail their domain's SPF/DMARC and land the whole lot in spam.
    //
    // Falling back to AJP's own inbox matters: a phone-only enquiry leaves no
    // customer address, and without this a reply would go to the unmonitored
    // `noreply@` sending identity and bounce.
    replyTo: fields.email.trim() || TO_ADDRESS,
    subject: buildSubject(fields, source),
    text: buildText(fields, photos, source),
    html: buildHtml(fields, photos, source),
    attachments: attachments.length > 0 ? attachments : undefined,
  });

  if (error) {
    console.error("[enquiry] Resend rejected the send:", error);
    return NextResponse.json({ error: "Could not send enquiry" }, { status: 502 });
  }

  console.info(`[enquiry] Sent ${data?.id} for ${fields.name} (${fields.postcode}).`);
  return NextResponse.json({ ok: true });
}

function readField(form: FormData, key: string): string {
  const value = form.get(key);
  return typeof value === "string" ? value.trim() : "";
}

/** Ad-tracking fields from a landing page. Absent on the site's own forms. */
function readSource(form: FormData): EnquirySource {
  const source: EnquirySource = {};
  for (const key of SOURCE_FIELDS) {
    const value = readField(form, key).slice(0, MAX_SOURCE_LENGTH);
    if (value) source[key] = value;
  }
  return source;
}

/**
 * Attachment names reach a mail client, so strip anything path-like and cap the
 * length. Falls back to a positional name if nothing usable survives.
 */
function safeFilename(name: string, index: number): string {
  const cleaned = name
    .replace(/[/\\]/g, "-")
    .replace(/[^\w.\- ]/g, "")
    .trim()
    .slice(-80);
  return cleaned || `photo-${index + 1}.jpg`;
}

function buildSubject(fields: EnquiryFields, source: EnquirySource): string {
  const service = normaliseChoice(fields.service, enquiryChoiceOptions.service);
  // Paid enquiries are flagged in the subject so they stand out in the inbox.
  const tag = source.campaign ? "[Google Ads] " : "";
  // …and ones outside the brief say so, so they can wait behind the rest.
  const fit = source.landing_page && leadFitIssues(fields).length ? " [check fit]" : "";
  return `${tag}New enquiry — ${fields.name}, ${fields.postcode} (${service})${fit}`;
}

/** Rows shown in the email, in the order they're most useful when calling back. */
function summaryRows(
  fields: EnquiryFields,
  source: EnquirySource = {},
): Array<[string, string]> {
  const sourceRows: Array<[string, string]> = [];
  if (source.landing_page) {
    sourceRows.push([
      "Came from",
      `Google Ads: ${source.campaign ?? "unknown"} landing page (${source.landing_page}${
        source.variant ? `, ${source.variant}` : ""
      })`,
    ]);
    const issues = leadFitIssues(fields);
    if (issues.length) {
      sourceRows.push(["Check fit", issues.map((issue) => leadFitLabels[issue]).join("; ")]);
    }
    if (source.utm_term) sourceRows.push(["Search term", source.utm_term]);
    if (source.gclid) sourceRows.push(["Google click ID", source.gclid]);
  }

  return [
    ["Name", fields.name],
    ["Phone", fields.phone || "—"],
    ["Email", fields.email || "—"],
    ["Postcode", fields.postcode],
    ["Service", normaliseChoice(fields.service, enquiryChoiceOptions.service)],
    ["Timeline", normaliseChoice(fields.timeline, enquiryChoiceOptions.timeline)],
    ["Budget", normaliseChoice(fields.budget, enquiryChoiceOptions.budget)],
    ...sourceRows,
  ];
}

function buildText(
  fields: EnquiryFields,
  photos: File[],
  source: EnquirySource,
): string {
  const lines = summaryRows(fields, source).map(([label, value]) => `${label}: ${value}`);
  lines.push("", "Project description:", fields.description || "(none given)");
  lines.push(
    "",
    photos.length > 0
      ? `Photos attached: ${photos.length}`
      : "Photos attached: none",
  );
  return lines.join("\n");
}

function buildHtml(
  fields: EnquiryFields,
  photos: File[],
  source: EnquirySource,
): string {
  const rows = summaryRows(fields, source)
    .map(
      ([label, value]) => `
        <tr>
          <th align="left" style="padding:8px 16px 8px 0;vertical-align:top;font-weight:600;color:#4a5568;white-space:nowrap;">${escapeHtml(label)}</th>
          <td style="padding:8px 0;vertical-align:top;color:#1a202c;">${linkify(label, value)}</td>
        </tr>`,
    )
    .join("");

  const photoList =
    photos.length > 0
      ? `<ul style="margin:8px 0 0;padding-left:20px;color:#4a5568;">${photos
          .map(
            (file) =>
              `<li>${escapeHtml(file.name)} <span style="color:#a0aec0;">(${formatBytes(file.size)})</span></li>`,
          )
          .join("")}</ul>`
      : `<p style="margin:8px 0 0;color:#a0aec0;">None attached.</p>`;

  return `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#f7fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-size:15px;line-height:1.5;">
    <div style="max-width:640px;margin:0 auto;background:#ffffff;padding:28px;border:1px solid #e2e8f0;">
      <h1 style="margin:0 0 4px;font-size:20px;color:#1a365d;">New website enquiry</h1>
      <p style="margin:0 0 20px;color:#718096;font-size:13px;">Sent from ${escapeHtml(site.url)}</p>

      <table style="width:100%;border-collapse:collapse;font-size:15px;">${rows}</table>

      <h2 style="margin:24px 0 0;font-size:14px;text-transform:uppercase;letter-spacing:0.04em;color:#718096;">Project description</h2>
      <p style="margin:8px 0 0;white-space:pre-wrap;color:#1a202c;">${
        fields.description
          ? escapeHtml(fields.description)
          : '<span style="color:#a0aec0;">(none given)</span>'
      }</p>

      <h2 style="margin:24px 0 0;font-size:14px;text-transform:uppercase;letter-spacing:0.04em;color:#718096;">Photos</h2>
      ${photoList}
    </div>
  </body>
</html>`;
}

/** Make the phone and email actionable in the mail client. */
function linkify(label: string, value: string): string {
  if (value === "—") return '<span style="color:#a0aec0;">—</span>';
  const safe = escapeHtml(value);
  if (label === "Phone") {
    return `<a href="tel:${encodeURIComponent(value.replace(/\s/g, ""))}" style="color:#1a365d;">${safe}</a>`;
  }
  if (label === "Email") {
    return `<a href="mailto:${encodeURIComponent(value)}" style="color:#1a365d;">${safe}</a>`;
  }
  return safe;
}

/** Everything below is visitor-supplied and goes into an HTML email. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
