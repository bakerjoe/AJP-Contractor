"use client";

import { useRef, useState } from "react";
import { Loader2, UploadCloud, CheckCircle2, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  budgetOptions,
  serviceOptions,
  site,
  timelineOptions,
} from "@/lib/site";
import {
  HONEYPOT_FIELD,
  MAX_PHOTOS,
  MAX_PHOTO_BYTES,
  MAX_TOTAL_UPLOAD_BYTES,
  type EnquiryErrors,
  type EnquiryFields,
  formatBytes,
  validateEnquiry,
} from "@/lib/enquiry";
import { compressImage } from "@/lib/compress-image";
import { analyticsEvents, track, type FormLocation } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";

const initialFields: EnquiryFields = {
  name: "",
  phone: "",
  email: "",
  postcode: "",
  service: serviceOptions[0],
  timeline: timelineOptions[0],
  budget: budgetOptions[0],
  description: "",
};

const fieldLabel = "mb-[6px] block text-[13px] font-semibold text-slate-ui";

export function EnquiryForm({
  location = "contact-page",
}: {
  /** Which of the two placements this is — reported with every form event. */
  location?: FormLocation;
} = {}) {
  const [fields, setFields] = useState<EnquiryFields>(initialFields);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [photos, setPhotos] = useState<File[]>([]);
  const [photoNotices, setPhotoNotices] = useState<string[]>([]);
  const [preparing, setPreparing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  /** Ref, not state — starting the form must not cause a re-render. */
  const startedRef = useRef(false);

  const totalBytes = photos.reduce((sum, file) => sum + file.size, 0);
  const isFull = photos.length >= MAX_PHOTOS;

  /**
   * Fired once, on the first field a visitor actually touches. Paired with
   * `generate_lead` this gives the drop-off rate, which is the number that
   * tells you whether the form itself is the thing losing enquiries.
   */
  function markStarted() {
    if (startedRef.current) return;
    startedRef.current = true;
    track(analyticsEvents.enquiryStart, { form_location: location });
  }

  function set<K extends keyof EnquiryFields>(key: K, value: EnquiryFields[K]) {
    markStarted();
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  /**
   * Take whatever the picker handed over, shrink it, and keep what fits.
   *
   * Selections accumulate rather than replace, so a visitor can add photos in
   * batches — which means every rejection has to say which file it was about
   * and why, otherwise photos would silently go missing.
   */
  async function handleFiles(selected: FileList | null) {
    const incoming = Array.from(selected ?? []);
    if (incoming.length === 0) return;

    // Attaching a photo counts as starting the form — plenty of people add
    // pictures before they type anything.
    markStarted();

    const notices: string[] = [];
    const room = Math.max(0, MAX_PHOTOS - photos.length);

    if (incoming.length > room) {
      notices.push(
        room === 0
          ? `You've already attached the maximum of ${MAX_PHOTOS} photos. Remove one to add another.`
          : `You can attach up to ${MAX_PHOTOS} photos, so only the first ${room} of those ${room === 1 ? "was" : "were"} added.`,
      );
    }

    const accepted = incoming.slice(0, room);
    if (accepted.length === 0) {
      setPhotoNotices(notices);
      return;
    }

    setPreparing(true);
    const results = await Promise.all(accepted.map(compressImage));
    setPreparing(false);

    const next = [...photos];
    let running = totalBytes;

    results.forEach((result, index) => {
      const original = accepted[index]!;
      if (!result.ok) {
        notices.push(`${original.name} wasn't added — ${result.reason}.`);
        return;
      }
      const file = result.file;
      if (file.size > MAX_PHOTO_BYTES) {
        notices.push(
          `${original.name} wasn't added — it's still ${formatBytes(file.size)} after compressing.`,
        );
        return;
      }
      if (running + file.size > MAX_TOTAL_UPLOAD_BYTES) {
        notices.push(
          `${original.name} wasn't added — it would take the total over ${formatBytes(MAX_TOTAL_UPLOAD_BYTES)}.`,
        );
        return;
      }
      next.push(file);
      running += file.size;
    });

    setPhotos(next);
    setPhotoNotices(notices);
  }

  function removePhoto(index: number) {
    setPhotos((current) => current.filter((_, i) => i !== index));
    setPhotoNotices([]);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors = validateEnquiry(fields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      track(analyticsEvents.enquiryError, {
        form_location: location,
        error_type: "validation",
        // Which fields, not what was typed — no personal data leaves here.
        fields: Object.keys(nextErrors).join(","),
      });
      return;
    }

    setStatus("loading");
    setErrorMessage(null);
    /** Set once the server answers, so a thrown fetch is distinguishable. */
    let httpStatus: number | undefined;
    try {
      // Multipart rather than JSON, so the photos travel with the enquiry.
      const body = new FormData();
      for (const [key, value] of Object.entries(fields)) {
        body.append(key, value);
      }
      body.append(HONEYPOT_FIELD, honeypotRef.current?.value ?? "");
      for (const photo of photos) body.append("photos", photo, photo.name);

      const res = await fetch("/api/enquiry", { method: "POST", body });
      httpStatus = res.status;
      if (!res.ok) {
        const payload = await res.json().catch(() => null);
        throw new Error(payload?.error ?? "Request failed");
      }

      /**
       * The lead event goes here and nowhere else — this is the only point at
       * which we know the enquiry reached the inbox rather than a 503 from an
       * unconfigured mailer. Nothing identifying is sent: the service and
       * budget are fixed dropdown values, and the postcode, name and contact
       * details deliberately stay out of it.
       */
      track(analyticsEvents.generateLead, {
        form_location: location,
        service: fields.service,
        budget: fields.budget,
        photo_count: photos.length,
      });
      setStatus("success");
    } catch (err) {
      track(analyticsEvents.enquiryError, {
        form_location: location,
        error_type: httpStatus === undefined ? "network" : "server",
        status: httpStatus,
      });

      // Only surface a message we wrote — the fallback covers network failures,
      // where the thrown error is a browser string a customer can't act on.
      setErrorMessage(
        err instanceof Error && err.message !== "Request failed"
          ? err.message
          : null,
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center bg-white p-[34px] text-center text-body">
        <CheckCircle2 className="mb-4 size-12 text-navy" strokeWidth={1.5} />
        <h3 className="mb-2 font-serif text-[26px] font-semibold text-navy">
          Thanks — we&rsquo;ll be in touch shortly
        </h3>
        <p className="max-w-[360px] text-[15px] text-body-2">
          Your enquiry has been received. A member of the team will get back to
          you with clear, honest advice and a detailed quotation.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="bg-white p-[34px] text-body">
      <div className="grid grid-cols-1 gap-4 nav:grid-cols-2">
        <div>
          <Label htmlFor="name" className={fieldLabel}>
            Name
          </Label>
          <Input
            id="name"
            value={fields.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={!!errors.name}
            autoComplete="name"
          />
          {errors.name && <FieldError>{errors.name}</FieldError>}
        </div>

        <div>
          <Label htmlFor="phone" className={fieldLabel}>
            Phone
          </Label>
          <Input
            id="phone"
            type="tel"
            value={fields.phone}
            onChange={(e) => set("phone", e.target.value)}
            aria-invalid={!!errors.phone}
            autoComplete="tel"
          />
          {errors.phone && <FieldError>{errors.phone}</FieldError>}
        </div>

        <div>
          <Label htmlFor="email" className={fieldLabel}>
            Email
          </Label>
          <Input
            id="email"
            type="email"
            value={fields.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={!!errors.email}
            autoComplete="email"
          />
          {errors.email && <FieldError>{errors.email}</FieldError>}
        </div>

        <div>
          <Label htmlFor="postcode" className={fieldLabel}>
            Postcode
          </Label>
          <Input
            id="postcode"
            value={fields.postcode}
            onChange={(e) => set("postcode", e.target.value)}
            aria-invalid={!!errors.postcode}
            autoComplete="postal-code"
          />
          {errors.postcode && <FieldError>{errors.postcode}</FieldError>}
        </div>

        <SelectField
          label="Service required"
          value={fields.service}
          onValueChange={(v) => set("service", v)}
          options={serviceOptions}
        />
        <SelectField
          label="Looking to start"
          value={fields.timeline}
          onValueChange={(v) => set("timeline", v)}
          options={timelineOptions}
        />

        <div className="nav:col-span-2">
          <SelectField
            label="Estimated project value"
            value={fields.budget}
            onValueChange={(v) => set("budget", v)}
            options={budgetOptions}
          />
        </div>

        <div className="nav:col-span-2">
          <Label htmlFor="description" className={fieldLabel}>
            Project description
          </Label>
          <Textarea
            id="description"
            rows={3}
            value={fields.description}
            onChange={(e) => set("description", e.target.value)}
            className="resize-y"
          />
        </div>

        <div className="nav:col-span-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isFull || preparing}
            className="flex w-full flex-col items-center gap-2 border border-dashed border-line-4 p-4 text-center text-[13.5px] text-muted-ink transition-colors hover:border-steel hover:text-slate-ui disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:border-line-4 disabled:hover:text-muted-ink"
          >
            {preparing ? (
              <Loader2 className="size-5 animate-spin" strokeWidth={1.75} />
            ) : (
              <UploadCloud className="size-5" strokeWidth={1.75} />
            )}
            {preparing ? (
              <span>Preparing photos…</span>
            ) : isFull ? (
              <span>
                Maximum {MAX_PHOTOS} photos added — remove one to swap it
              </span>
            ) : (
              <span>
                Upload photos &nbsp;·&nbsp; up to {MAX_PHOTOS}
                {photos.length > 0 && `, ${MAX_PHOTOS - photos.length} left`}
              </span>
            )}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => {
              void handleFiles(e.target.files);
              // Clear it, or re-picking the same file fires no change event.
              e.target.value = "";
            }}
          />

          {photos.length > 0 && (
            <ul className="mt-2 flex flex-col gap-1">
              {photos.map((photo, index) => (
                <li
                  key={`${photo.name}-${index}`}
                  className="flex items-center gap-2 border border-line-4 px-3 py-2 text-[13px] text-slate-ui"
                >
                  <span className="min-w-0 flex-1 truncate">{photo.name}</span>
                  <span className="shrink-0 text-muted-ink">
                    {formatBytes(photo.size)}
                  </span>
                  <button
                    type="button"
                    onClick={() => removePhoto(index)}
                    aria-label={`Remove ${photo.name}`}
                    className="shrink-0 text-muted-ink transition-colors hover:text-destructive"
                  >
                    <X className="size-4" strokeWidth={2} />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {photoNotices.length > 0 && (
            <div
              role="status"
              className="mt-2 border border-destructive/30 bg-destructive/5 px-3 py-2 text-[12.5px] text-destructive"
            >
              {photoNotices.map((notice) => (
                <p key={notice}>{notice}</p>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Honeypot. Hidden from sight and from screen readers, and skipped by
          tabbing, so a human has no way to fill it in — but a bot will. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={HONEYPOT_FIELD}>Website</label>
        <input
          ref={honeypotRef}
          id={HONEYPOT_FIELD}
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
          {/* The form has just failed, so this needs to be a live route out.
              Email rather than the phone, which is no longer offered — and the
              visitor's typing isn't lost, they can paste it into the message. */}
          {errorMessage ?? "Something went wrong sending your enquiry."} Please
          try again, or{" "}
          <a href={site.emailHref} className="font-semibold underline">
            email us directly
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading" || preparing}
        className="mt-5 flex w-full items-center justify-center gap-2 bg-navy py-[15px] text-[15.5px] font-semibold text-white transition-colors hover:bg-[#1c3a5e] disabled:opacity-70"
      >
        {status === "loading" && <Loader2 className="size-4 animate-spin" />}
        {status === "loading" ? "Sending…" : "Send enquiry"}
      </button>
      <p className="mt-3 text-center text-[12.5px] text-muted-ink">
        We&rsquo;ll only use your details to respond to your enquiry.
      </p>
    </form>
  );
}

function FieldError({ children }: { children: React.ReactNode }) {
  return <p className="mt-[6px] text-[12.5px] text-destructive">{children}</p>;
}

function SelectField({
  label,
  value,
  onValueChange,
  options,
}: {
  label: string;
  value: string;
  onValueChange: (v: string) => void;
  options: readonly string[];
}) {
  return (
    <div>
      <Label className={cn(fieldLabel)}>{label}</Label>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt} value={opt}>
              {opt}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
