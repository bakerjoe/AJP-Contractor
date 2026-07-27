"use client";

import { useRef, useState } from "react";
import { Loader2, UploadCloud, CheckCircle2 } from "lucide-react";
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
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";

type Fields = {
  name: string;
  phone: string;
  email: string;
  postcode: string;
  service: string;
  timeline: string;
  budget: string;
  description: string;
};

const initialFields: Fields = {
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

function validate(fields: Fields) {
  const errors: Partial<Record<keyof Fields, string>> = {};
  if (!fields.name.trim()) errors.name = "Please enter your name.";
  if (!fields.phone.trim() && !fields.email.trim()) {
    errors.phone = "Enter a phone number or email so we can reply.";
  }
  if (fields.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = "Please check your email address.";
  }
  if (!fields.postcode.trim()) errors.postcode = "Please add your postcode.";
  return errors;
}

export function EnquiryForm() {
  const [fields, setFields] = useState<Fields>(initialFields);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>(
    {},
  );
  const [status, setStatus] = useState<Status>("idle");
  const [fileNames, setFileNames] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function set<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors = validate(fields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("loading");
    try {
      // Photos are collected client-side for now; wire multipart upload when a
      // storage/email backend is connected.
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, photoCount: fileNames.length }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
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
            className="flex w-full flex-col items-center gap-2 border border-dashed border-line-4 p-4 text-center text-[13.5px] text-muted-ink transition-colors hover:border-steel hover:text-slate-ui"
          >
            <UploadCloud className="size-5" strokeWidth={1.75} />
            {fileNames.length === 0 ? (
              <span>Upload photos &nbsp;·&nbsp; drag &amp; drop or browse</span>
            ) : (
              <span className="text-slate-ui">
                {fileNames.length}{" "}
                {fileNames.length === 1 ? "photo" : "photos"} selected
              </span>
            )}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) =>
              setFileNames(Array.from(e.target.files ?? []).map((f) => f.name))
            }
          />
        </div>
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="mt-4 border border-destructive/30 bg-destructive/5 px-3 py-2 text-[13.5px] text-destructive"
        >
          {/* The form has just failed, so this needs to be a live route out —
              a tappable link rather than a number to copy down. */}
          Something went wrong sending your enquiry. Please try again, or{" "}
          <a href={site.phoneHref} className="font-semibold underline">
            call us
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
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
