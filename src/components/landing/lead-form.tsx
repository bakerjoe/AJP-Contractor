"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { site, timelineOptions } from "@/lib/site";
import { leadFitIssues } from "@/lib/landing";
import {
  HONEYPOT_FIELD,
  SOURCE_FIELDS,
  type EnquiryErrors,
  type EnquiryFields,
  validateEnquiry,
} from "@/lib/enquiry";
import { analyticsEvents, track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";

const label = "mb-[6px] block text-[13px] font-semibold text-slate-ui";
const control =
  "h-[46px] w-full border border-line-3 bg-white px-3 text-[16px] text-ink outline-none transition-colors focus-visible:border-steel focus-visible:ring-3 focus-visible:ring-steel/25 aria-invalid:border-destructive";

/**
 * The short form for the ads landing pages.
 *
 * Six short questions rather than the site's ten: name, mobile, postcode,
 * project, budget and timing, plus an optional note. Budget and timing are the
 * two that let Adam sort a £15k job for this spring from a price check, so
 * they stay even though every field costs a few submissions. Photos are left
 * to WhatsApp, which is the faster route for a visitor standing outside the
 * house with a phone anyway.
 *
 * Out-of-area postcodes and the "Under £…" budget get a gentle note under the
 * field rather than an error: it puts off most of the enquiries Adam doesn't
 * want without turning away anyone who still wants to ask.
 *
 * It posts to the same `/api/enquiry` endpoint as the site forms, so delivery,
 * spam protection and rate limiting are shared. On top, it sends where the
 * visitor came from (campaign, ad-group variant, gclid, UTM terms) so a paid
 * enquiry is flagged as such in Adam's inbox.
 */
export function LeadForm({
  slug,
  campaign,
  title,
  projectOptions,
  budgetOptions,
  variantProjects,
  whatsappHref,
}: {
  slug: string;
  campaign: string;
  title: string;
  projectOptions: readonly string[];
  budgetOptions: readonly string[];
  /** Ad-group variant → the project option it implies. */
  variantProjects: Record<string, string | undefined>;
  whatsappHref: string;
}) {
  const [fields, setFields] = useState<EnquiryFields>({
    name: "",
    phone: "",
    email: "",
    postcode: "",
    service: "",
    timeline: "",
    budget: "",
    description: "",
  });
  const [errors, setErrors] = useState<EnquiryErrors & { project?: string; timeline?: string }>({});
  const [status, setStatus] = useState<Status>("idle");
  const honeypotRef = useRef<HTMLInputElement>(null);
  const startedRef = useRef(false);
  /**
   * The query string, read without a Suspense boundary: the server snapshot is
   * empty, so the prerendered form is the plain one, and the browser snapshot
   * fills in the ad-group variant on hydration.
   */
  const search = useSyncExternalStore(noopSubscribe, () => window.location.search, () => "");
  const variant = new URLSearchParams(search).get("v") ?? "";
  // An ad group for extensions pre-selects "extension", and so on, until the
  // visitor picks something themselves.
  const project = fields.service || variantProjects[variant] || "";
  const fitIssues = leadFitIssues(fields);

  /** Where the visitor came from, sent alongside the enquiry. */
  function sourceFields(): Record<string, string> {
    const params = new URLSearchParams(search);
    const source: Record<string, string> = { landing_page: slug, campaign };
    for (const key of SOURCE_FIELDS) {
      const value = params.get(key);
      if (value && !(key in source)) source[key] = value;
    }
    if (variant in variantProjects) source.variant = variant;
    return source;
  }

  function set<K extends keyof EnquiryFields>(key: K, value: string) {
    if (!startedRef.current) {
      startedRef.current = true;
      track(analyticsEvents.enquiryStart, { form_location: "landing-page", campaign });
    }
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined, ...(key === "service" ? { project: undefined } : {}) }));
  }

  function validate() {
    const next: EnquiryErrors & { project?: string; timeline?: string } = validateEnquiry(fields);
    // Phone is the reply route here (there's no email box), so word it so.
    if (next.phone) next.phone = "Please add a mobile number so we can reply.";
    if (!project) next.project = "Please choose the closest option.";
    if (!fields.timeline) next.timeline = "Please choose roughly when.";
    return next;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      track(analyticsEvents.enquiryError, {
        form_location: "landing-page",
        campaign,
        error_type: "validation",
        fields: Object.keys(nextErrors).filter((k) => nextErrors[k as keyof typeof nextErrors]).join(","),
      });
      return;
    }

    setStatus("loading");
    let httpStatus: number | undefined;
    try {
      const body = new FormData();
      for (const [key, value] of Object.entries({ ...fields, service: project })) {
        body.append(key, value);
      }
      for (const [key, value] of Object.entries(sourceFields())) body.append(key, value);
      body.append(HONEYPOT_FIELD, honeypotRef.current?.value ?? "");

      const res = await fetch("/api/enquiry", { method: "POST", body });
      httpStatus = res.status;
      if (!res.ok) throw new Error("Request failed");

      // The conversion. `generate_lead` is imported from GA4 into Google Ads,
      // so it's only sent for an enquiry that fits the brief: counting
      // out-of-area or small-budget enquiries would teach bidding to find more
      // of them. Those are recorded as `enquiry_low_fit` instead, so they're
      // still visible in GA4. No personal data goes with either.
      track(fitIssues.length ? analyticsEvents.enquiryLowFit : analyticsEvents.generateLead, {
        form_location: "landing-page",
        campaign,
        service: project,
        budget: fields.budget,
        timeline: fields.timeline,
        ...(fitIssues.length ? { fit_issues: fitIssues.join(",") } : {}),
      });
      setStatus("success");
    } catch {
      track(analyticsEvents.enquiryError, {
        form_location: "landing-page",
        campaign,
        error_type: httpStatus === undefined ? "network" : "server",
        status: httpStatus,
      });
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex min-h-[460px] flex-col items-center justify-center bg-white p-8 text-center text-body shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)]">
        <CheckCircle2 className="mb-4 size-12 text-navy" strokeWidth={1.5} />
        <h2 className="mb-2 text-[26px] font-semibold text-navy">
          Thanks, we&rsquo;ve got your enquiry
        </h2>
        <p className="mb-6 max-w-[340px] text-[15px] text-body-2">
          We&rsquo;ll be in touch the same working day. Want an answer sooner?
          Send us a photo of the house on WhatsApp.
        </p>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#1f8f4e] px-6 py-[14px] text-[15.5px] font-semibold text-white hover:bg-[#187a42]"
        >
          <MessageCircle className="size-5" strokeWidth={1.75} aria-hidden />
          WhatsApp a photo
        </a>
      </div>
    );
  }

  return (
    <form
      id="quote"
      onSubmit={handleSubmit}
      noValidate
      className="scroll-mt-6 bg-white p-6 text-body shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)] nav:p-8"
    >
      <h2 className="mb-1 text-[25px] font-semibold leading-[1.15] text-navy">{title}</h2>
      <p className="mb-5 text-[14px] text-body-2">
        Six quick questions. Free and no obligation.
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="lp-name" label="Your name" error={errors.name}>
          <input
            id="lp-name"
            className={control}
            value={fields.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={!!errors.name}
            autoComplete="name"
          />
        </Field>
        <Field id="lp-phone" label="Mobile" error={errors.phone}>
          <input
            id="lp-phone"
            type="tel"
            inputMode="tel"
            className={control}
            value={fields.phone}
            onChange={(e) => set("phone", e.target.value)}
            aria-invalid={!!errors.phone}
            autoComplete="tel"
          />
        </Field>
        <Field id="lp-postcode" label="Postcode" error={errors.postcode}>
          <input
            id="lp-postcode"
            className={cn(control, "uppercase")}
            value={fields.postcode}
            onChange={(e) => set("postcode", e.target.value)}
            aria-invalid={!!errors.postcode}
            aria-describedby={fitIssues.includes("outside-area") ? "lp-postcode-hint" : undefined}
            autoComplete="postal-code"
          />
          {fitIssues.includes("outside-area") && (
            <Hint id="lp-postcode-hint">
              We work across Cheshire and South Manchester, as far west as
              Chester, so we may not cover this postcode.
            </Hint>
          )}
        </Field>
        <Field id="lp-timeline" label="When would you like it done?" error={errors.timeline}>
          <Select
            id="lp-timeline"
            value={fields.timeline}
            onChange={(v) => set("timeline", v)}
            options={timelineOptions}
            invalid={!!errors.timeline}
          />
        </Field>
        <div className="sm:col-span-2">
          <Field id="lp-project" label="What's the project?" error={errors.project}>
            <Select
              id="lp-project"
              value={project}
              onChange={(v) => set("service", v)}
              options={projectOptions}
              invalid={!!errors.project}
            />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field id="lp-budget" label="Rough budget" error={errors.budget}>
            <Select
              id="lp-budget"
              value={fields.budget}
              onChange={(v) => set("budget", v)}
              options={budgetOptions}
              describedBy={fitIssues.includes("small-budget") ? "lp-budget-hint" : undefined}
            />
            {fitIssues.includes("small-budget") && (
              <Hint id="lp-budget-hint">
                Most of our projects are bigger than this, so we may not be the
                best fit. You&rsquo;re still welcome to ask.
              </Hint>
            )}
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field
            id="lp-note"
            label="Anything we should know? (optional)"
            error={errors.description}
          >
            <textarea
              id="lp-note"
              rows={2}
              className={cn(control, "h-auto resize-y py-[10px]")}
              value={fields.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="Size of the house, the finish you like, access…"
            />
          </Field>
        </div>
      </div>

      {/* Honeypot — see the site enquiry form. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`lp-${HONEYPOT_FIELD}`}>Website</label>
        <input
          ref={honeypotRef}
          id={`lp-${HONEYPOT_FIELD}`}
          name={HONEYPOT_FIELD}
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="mt-4 border border-destructive/30 bg-destructive/5 px-3 py-2 text-[13.5px] text-destructive"
        >
          Something went wrong sending that. Please try again, or{" "}
          <a href={whatsappHref} className="font-semibold underline" target="_blank" rel="noopener noreferrer">
            message us on WhatsApp
          </a>{" "}
          or{" "}
          <a href={site.emailHref} className="font-semibold underline">
            email us
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-5 flex h-[52px] w-full items-center justify-center gap-2 bg-navy text-[16px] font-semibold text-white transition-colors hover:bg-[#1c3a5e] disabled:opacity-70"
      >
        {status === "loading" && <Loader2 className="size-4 animate-spin" />}
        {status === "loading" ? "Sending…" : "Request my free survey"}
      </button>
      <p className="mt-3 text-center text-[12.5px] leading-[1.5] text-muted-ink">
        For homeowners. We don&rsquo;t take trade, labour-only or small repair
        enquiries.
      </p>
    </form>
  );
}

const noopSubscribe = () => () => {};

function Field({
  id,
  label: text,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={label}>
        {text}
      </label>
      {children}
      {error && <p className="mt-[6px] text-[12.5px] text-destructive">{error}</p>}
    </div>
  );
}

/** A note, not an error: the enquiry can still be sent. */
function Hint({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-[6px] border-l-2 border-[#c98a14] bg-[#fdf6e7] px-[10px] py-[6px] text-[12.5px] leading-[1.45] text-[#6b4a07]">
      {children}
    </p>
  );
}

/** Native select: the phone's own picker beats a custom dropdown on mobile. */
function Select({
  id,
  value,
  onChange,
  options,
  invalid,
  describedBy,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  invalid?: boolean;
  describedBy?: string;
}) {
  return (
    <select
      id={id}
      className={cn(control, "appearance-none bg-[length:14px] bg-[right_12px_center] bg-no-repeat pr-9", !value && "text-muted-ink")}
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238a94a3' stroke-width='2.5'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
      }}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-invalid={invalid}
      aria-describedby={describedBy}
    >
      <option value="">Choose…</option>
      {options.map((option) => (
        <option key={option} value={option} className="text-ink">
          {option}
        </option>
      ))}
    </select>
  );
}
