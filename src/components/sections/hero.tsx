import Image from "next/image";
import { reviewStats } from "@/lib/site";
import { CTA, CtaAssurance } from "@/components/site/cta";
import { Diamond, Eyebrow, Stars } from "@/components/site/primitives";

/**
 * Hero. Desktop: navy gradient, two-column copy + 4:5 photo with a caption card.
 * Mobile (≤760px): the photo becomes a full-bleed background with a dark
 * overlay and the copy centres.
 */
export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy-gradient text-white">
      {/* Mobile-only background photo + legibility overlay */}
      <div className="absolute inset-0 nav:hidden">
        <Image
          src="/images/hero-van.png"
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,22,37,0.82)_0%,rgba(11,22,37,0.60)_50%,rgba(11,22,37,0.76)_100%)]" />
      </div>

      <div className="relative container-1200 grid grid-cols-1 items-center gap-0 py-[52px] text-center nav:grid-cols-[1.05fr_0.95fr] nav:gap-14 nav:py-[84px] nav:pb-[88px] nav:text-left">
        {/* Copy */}
        <div>
          <Eyebrow
            tone="light"
            className="mb-[26px] border-steel nav:border-l-2 nav:pl-3"
          >
            Rendering &amp; Brickwork Specialists
          </Eyebrow>
          <h1 className="mb-[22px] text-[38px] font-medium leading-[1.08] tracking-[-0.01em] text-white nav:text-[56px]">
            Rendering &amp; brickwork, finished to last.
          </h1>
          <p className="mx-auto mb-[34px] max-w-[520px] text-[18px] leading-[1.6] text-on-navy nav:mx-0">
            Professional rendering and selected brickwork across Cheshire, South
            Manchester, Liverpool, Wirral, Wigan and North Wales — delivered with
            clear communication and genuine attention to detail from first
            enquiry through to completion.
          </p>
          {/* A single action. The "Call now" button that sat beside this one
              split the hero's intent in two; the form is now the only thing
              being asked for, with the objections it raises answered under it. */}
          <div className="mb-[18px] flex flex-wrap justify-center gap-[14px] nav:justify-start">
            <CTA href="/contact" variant="light" size="lg">
              Request a quotation
            </CTA>
          </div>
          <CtaAssurance className="mb-[30px]" />
          <div className="flex flex-wrap justify-center gap-4 text-[14px] text-on-navy-3 nav:justify-start nav:gap-[30px]">
            <span className="flex items-center gap-[9px]">
              <Stars tone="gold-navy" /> {reviewStats.checkatradeScore}/
              {reviewStats.checkatradeOutOf} on Checkatrade
            </span>
            <span className="flex items-center gap-[9px]">
              <Diamond /> {reviewStats.checkatradeCount} verified reviews
            </span>
            <span className="flex items-center gap-[9px]">
              <Diamond /> Detailed written quotations
            </span>
          </div>
        </div>

        {/* Desktop media */}
        <div className="relative hidden nav:block">
          <Image
            src="/images/hero-van.png"
            alt="AJP Contractor van outside a home finished in monocouche render"
            width={1118}
            height={1407}
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 760px) 44vw, 100vw"
            className="aspect-[4/5] w-full object-cover shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]"
          />
          <div className="absolute -bottom-[22px] -left-[22px] max-w-[230px] bg-white px-[22px] py-[18px] text-navy shadow-[0_20px_40px_-14px_rgba(0,0,0,0.35)]">
            <div className="font-serif text-[22px] font-semibold leading-none">
              Monocouche render
            </div>
            <div className="mt-[5px] text-[13px] text-[#667085]">
              Through-coloured, hard-wearing, never needs painting
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
