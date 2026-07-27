import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/site/primitives";
import { Photo } from "@/components/site/photo";

/**
 * Content blocks shared by every interior page. Each one is data-driven so the
 * page files stay a readable outline of their own content — which also makes
 * the heading hierarchy easy to audit for SEO.
 */

export function Section({
  id,
  tone = "white",
  className,
  children,
}: {
  id?: string;
  tone?: "white" | "surface";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(tone === "surface" && "bg-surface", "py-14 nav:py-[80px]")}
    >
      <div className={cn("container-1200", className)}>{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  className,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-[46px] max-w-[680px]", className)}>
      {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
      <h2 className="mb-4 text-[28px] font-medium leading-[1.12] tracking-[-0.01em] text-ink nav:text-[38px]">
        {title}
      </h2>
      {intro && <p className="text-[17px] leading-[1.6] text-body-2">{intro}</p>}
    </div>
  );
}

/** Body copy with a comfortable measure — used for the main prose on a page. */
export function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="flex max-w-[720px] flex-col gap-[18px] text-[16.5px] leading-[1.7] text-body">
      {paragraphs.map((p) => (
        <p key={p.slice(0, 40)}>{p}</p>
      ))}
    </div>
  );
}

export function FeatureGrid({
  items,
  columns = 3,
}: {
  items: { title: string; body: string }[];
  columns?: 2 | 3;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-[26px]",
        columns === 3 ? "nav:grid-cols-3" : "nav:grid-cols-2",
      )}
    >
      {items.map((item) => (
        <article key={item.title} className="border border-line bg-white p-7">
          <h3 className="mb-[10px] font-serif text-[21px] font-semibold text-navy">
            {item.title}
          </h3>
          <p className="text-[15px] leading-[1.6] text-card-body">
            {item.body}
          </p>
        </article>
      ))}
    </div>
  );
}

/** Numbered process steps — reassurance content that also ranks well. */
export function ProcessSteps({
  steps,
}: {
  steps: { title: string; body: string }[];
}) {
  return (
    <ol className="grid grid-cols-1 gap-x-[30px] gap-y-9 nav:grid-cols-2 wide:grid-cols-4">
      {steps.map((step, i) => (
        <li key={step.title} className="border-t-2 border-steel pt-5">
          <span className="mb-[10px] block font-serif text-[26px] font-semibold leading-none text-steel-num">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mb-[8px] font-serif text-[20px] font-semibold text-navy">
            {step.title}
          </h3>
          <p className="text-[14.5px] leading-[1.6] text-card-body">
            {step.body}
          </p>
        </li>
      ))}
    </ol>
  );
}

/** Tick list — "ideal for" / "what's included" style content. */
export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="grid grid-cols-1 gap-[14px] nav:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[15.5px] leading-[1.55] text-body">
          <Check
            className="mt-[3px] size-[17px] shrink-0 text-steel"
            strokeWidth={2.25}
            aria-hidden
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** At-a-glance specification table. */
export function SpecTable({
  rows,
}: {
  rows: { label: string; value: string }[];
}) {
  return (
    <dl className="border border-line bg-white">
      {rows.map((row) => (
        <div
          key={row.label}
          className="grid grid-cols-1 gap-1 border-b border-line px-6 py-[18px] last:border-b-0 nav:grid-cols-[220px_1fr] nav:gap-6"
        >
          <dt className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted-ink">
            {row.label}
          </dt>
          <dd className="text-[15.5px] leading-[1.55] text-body">
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * FAQs rendered as native <details> so the answers are in the HTML on first
 * paint — required for the FAQ rich result, and it works without JavaScript.
 */
export function Faqs({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="max-w-[820px] border-t border-line">
      {faqs.map((faq) => (
        <details key={faq.q} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-[22px] font-serif text-[19px] font-semibold text-navy marker:hidden">
            {faq.q}
            <span
              aria-hidden
              className="relative size-[14px] shrink-0 before:absolute before:top-1/2 before:left-0 before:h-[2px] before:w-full before:-translate-y-1/2 before:bg-steel after:absolute after:top-0 after:left-1/2 after:h-full after:w-[2px] after:-translate-x-1/2 after:bg-steel after:transition-transform group-open:after:scale-y-0"
            />
          </summary>
          <p className="max-w-[720px] pb-[24px] text-[16px] leading-[1.7] text-body">
            {faq.a}
          </p>
        </details>
      ))}
    </div>
  );
}

/** Cross-links to the other service pages — internal linking for crawlers. */
export function RelatedServices({
  items,
}: {
  items: {
    title: string;
    body: string;
    href: string;
    image: { src: string; alt: string };
  }[];
}) {
  return (
    <div className="grid grid-cols-1 gap-[26px] nav:grid-cols-3">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="group border border-line bg-white transition-shadow hover:border-line-3 hover:shadow-[0_18px_40px_-24px_rgba(20,39,63,0.4)]"
        >
          <Photo
            src={item.image.src}
            alt={item.image.alt}
            ratio="16 / 11"
            sizes="(min-width: 1224px) 366px, (min-width: 760px) 31vw, 100vw"
          />
          <div className="px-6 pt-6 pb-[26px]">
            <h3 className="mb-[9px] font-serif text-[22px] font-semibold text-navy">
              {item.title}
            </h3>
            <p className="mb-[14px] text-[14.5px] leading-[1.55] text-card-body">
              {item.body}
            </p>
            <span className="text-[14px] font-semibold text-link group-hover:underline">
              Read more →
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
