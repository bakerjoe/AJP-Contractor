import { site } from "@/lib/site";
import { CTA } from "@/components/site/cta";
import { Eyebrow } from "@/components/site/primitives";

/**
 * Closing conversion band. The brief asks for a strong call to action on every
 * page — this sits directly above the footer on each interior page, offering
 * the three routes the client wanted: quote form, phone and WhatsApp.
 */
export function CtaBand({
  title = "Let's discuss your project",
  body = "Tell us what you have in mind and upload any photos you have. We'll come back to you with clear, honest advice and a detailed written quotation.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-navy-gradient text-white">
      <div className="container-1200 py-14 nav:py-[76px]">
        <div className="max-w-[640px]">
          <Eyebrow tone="light" className="mb-4">
            Get in touch
          </Eyebrow>
          <h2 className="mb-[16px] text-[28px] font-medium leading-[1.12] tracking-[-0.01em] text-white nav:text-[36px]">
            {title}
          </h2>
          <p className="mb-[32px] text-[16.5px] leading-[1.6] text-on-navy">
            {body}
          </p>
          <div className="flex flex-wrap gap-[14px]">
            <CTA href="/contact" variant="light" size="lg">
              Request a quotation
            </CTA>
            <CTA href={site.phoneHref} variant="ghost-light" size="lg">
              {site.callLabel}
            </CTA>
            <CTA
              href={site.whatsappHref}
              variant="ghost-light"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </CTA>
          </div>
        </div>
      </div>
    </section>
  );
}
