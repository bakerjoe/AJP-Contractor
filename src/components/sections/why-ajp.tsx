import { whyPoints } from "@/lib/site";
import { CTA } from "@/components/site/cta";
import { Eyebrow } from "@/components/site/primitives";

/** Navy "Why AJP" section: intro + a 2-column grid of proof points. */
export function WhyAJP() {
  return (
    <section id="why" className="bg-navy text-white">
      <div className="container-1200 py-14 nav:py-[88px]">
        <div className="grid grid-cols-1 items-start gap-14 nav:grid-cols-[0.85fr_1.15fr] nav:gap-[60px]">
          <div>
            <Eyebrow tone="light" className="mb-4">
              Why AJP
            </Eyebrow>
            <h2 className="mb-5 text-[30px] font-medium leading-[1.12] tracking-[-0.01em] text-white nav:text-[38px]">
              Reputation built on workmanship, not promises
            </h2>
            <p className="mb-7 text-[16.5px] text-on-navy-2">
              Our work comes largely through recommendations and repeat
              customers. Here&rsquo;s what that&rsquo;s built on.
            </p>
            <CTA href="/contact" variant="light" size="md" className="px-7 py-[14px] text-[15px]">
              Discuss your project
            </CTA>
          </div>

          <div className="grid grid-cols-1 gap-px border border-white/8 bg-white/8 nav:grid-cols-2">
            {whyPoints.map((point) => (
              <div key={point.num} className="bg-navy px-7 py-[30px]">
                <div className="mb-[14px] font-serif text-[22px] text-steel-num">
                  {point.num}
                </div>
                <h4 className="mb-2 text-[17.5px] font-semibold text-white">
                  {point.title}
                </h4>
                <p className="text-[14.5px] leading-[1.55] text-on-navy-3">
                  {point.body}
                </p>
              </div>
            ))}
            <div className="flex flex-col justify-center bg-[linear-gradient(135deg,#1b3251,#22395a)] px-7 py-[30px]">
              <div className="font-serif text-[20px] leading-[1.2] text-white">
                Built to perform for years to come.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
