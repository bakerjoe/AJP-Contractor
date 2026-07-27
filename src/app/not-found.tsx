import Link from "next/link";
import { site } from "@/lib/site";
import { CTA } from "@/components/site/cta";
import { Eyebrow } from "@/components/site/primitives";
import { servicePages } from "@/lib/services";

/** 404. Keeps the visitor on the site by offering the pages they likely wanted. */
export default function NotFound() {
  return (
    <main>
      <section className="bg-navy-gradient text-white">
        <div className="container-1200 py-[70px] nav:py-[100px]">
          <Eyebrow tone="light" className="mb-[18px]">
            404
          </Eyebrow>
          <h1 className="mb-[20px] max-w-[640px] text-[34px] font-medium leading-[1.1] text-white nav:text-[46px]">
            We couldn&rsquo;t find that page
          </h1>
          <p className="mb-[32px] max-w-[520px] text-[17.5px] leading-[1.6] text-on-navy">
            It may have moved, or the link may be out of date. Here&rsquo;s
            where most people are heading.
          </p>
          <div className="flex flex-wrap gap-[14px]">
            <CTA href="/" variant="light" size="lg">
              Back to the homepage
            </CTA>
            <CTA href={site.phoneHref} variant="ghost-light" size="lg">
              {site.callLabel}
            </CTA>
          </div>
        </div>
      </section>

      <section className="container-1200 py-14 nav:py-[80px]">
        <h2 className="mb-7 text-[26px] font-medium text-ink">Our services</h2>
        <div className="flex flex-wrap gap-3">
          {servicePages.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="border border-line-4 px-[22px] py-[11px] text-[15px] font-semibold text-navy transition-colors hover:bg-surface"
            >
              {service.shortName}
            </Link>
          ))}
          <Link
            href="/contact"
            className="border border-line-4 px-[22px] py-[11px] text-[15px] font-semibold text-navy transition-colors hover:bg-surface"
          >
            Contact
          </Link>
        </div>
      </section>
    </main>
  );
}
