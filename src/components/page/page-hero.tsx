import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { site } from "@/lib/site";
import { CTA } from "@/components/site/cta";
import { Eyebrow } from "@/components/site/primitives";

export type Crumb = { name: string; path: string };

/**
 * Standard interior-page banner: navy gradient, breadcrumb trail, a single H1
 * and the two primary CTAs. Every page below the homepage uses this so the
 * heading hierarchy and CTA placement stay consistent for both users and
 * crawlers.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs = [],
  primaryHref = "/contact",
  primaryLabel = "Request a quotation",
}: {
  eyebrow: string;
  title: string;
  intro: string;
  /** Crumbs after Home — the trail renders Home automatically. */
  crumbs?: Crumb[];
  /** Override on pages where /contact would be a self-link. */
  primaryHref?: string;
  primaryLabel?: string;
}) {
  return (
    <section className="bg-navy-gradient text-white">
      <div className="container-1200 py-12 nav:py-[70px]">
        <nav
          aria-label="Breadcrumb"
          className="mb-7 flex flex-wrap items-center gap-1 text-[13px] text-on-navy-3"
        >
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          {crumbs.map((crumb, i) => (
            <span key={crumb.path} className="flex items-center gap-1">
              <ChevronRight className="size-[14px] opacity-50" aria-hidden />
              {i === crumbs.length - 1 ? (
                <span aria-current="page" className="text-on-navy">
                  {crumb.name}
                </span>
              ) : (
                <Link href={crumb.path} className="hover:text-white">
                  {crumb.name}
                </Link>
              )}
            </span>
          ))}
        </nav>

        <div className="max-w-[760px]">
          <Eyebrow tone="light" className="mb-[18px]">
            {eyebrow}
          </Eyebrow>
          <h1 className="mb-[20px] text-[34px] font-medium leading-[1.1] tracking-[-0.01em] text-white nav:text-[50px]">
            {title}
          </h1>
          <p className="mb-[32px] max-w-[620px] text-[17.5px] leading-[1.6] text-on-navy">
            {intro}
          </p>
          <div className="flex flex-wrap gap-[14px]">
            <CTA href={primaryHref} variant="light" size="lg">
              {primaryLabel}
            </CTA>
            <CTA href={site.phoneHref} variant="ghost-light" size="lg">
              {site.callLabel}
            </CTA>
          </div>
        </div>
      </div>
    </section>
  );
}
