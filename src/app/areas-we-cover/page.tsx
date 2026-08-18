import Link from "next/link";
import { areaRegions } from "@/lib/site";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { PageHero } from "@/components/page/page-hero";
import { CtaBand } from "@/components/page/cta-band";
import {
  Faqs,
  Prose,
  Section,
  SectionHeading,
} from "@/components/page/sections";
import { servicePages } from "@/lib/services";

export const metadata = pageMetadata({
  title: "Areas We Cover — Cheshire, Manchester & the North West",
  description:
    "AJP Contractor Ltd carry out rendering and brickwork across Cheshire, South Manchester, the Wirral, Liverpool, Wigan, Chester and North Wales. See the towns and villages we cover.",
  path: "/areas-we-cover",
  keywords: [
    "renderers Cheshire",
    "rendering South Manchester",
    "renderers Wirral",
    "rendering Chester",
    "bricklayers Liverpool",
  ],
});

/**
 * Coverage hub.
 *
 * This is the parent for the individual town landing pages to come
 * (`/areas-we-cover/wilmslow` and so on). The regions and towns are listed as
 * plain text for now; as each town page is written, turn its entry into a link
 * and the internal linking builds itself out from here.
 */

const intro = [
  "We're based in the North West and work across it. Cheshire and South Manchester are our busiest areas by some distance, followed by the Wirral, Chester, Liverpool and Wigan, with selected projects over the border into North Wales.",
  "Local knowledge matters more in rendering than people expect. Exposure is the main reason: a west-facing elevation on the Wirral coast takes a battering that an inland Cheshire village simply doesn't, and the right system for one isn't automatically the right system for the other. Housing stock varies too — the solid-wall Victorian and Edwardian properties common across south Manchester behave very differently from the blockwork on a new Cheshire development.",
  "Being local also means we can get out to survey quickly, and get back if anything ever needs attention. That's harder to promise from three counties away.",
];

const faqs = [
  {
    q: "Do you cover my area?",
    a: "Our core area is Cheshire, South Manchester, the Wirral, Liverpool, Wigan and Chester, plus selected work in North Wales. If you're just outside it, ask anyway — for a larger project we'll often travel further.",
  },
  {
    q: "Do you charge for travel or a site visit?",
    a: "No. Site visits and written quotations are free anywhere in our coverage area, with no obligation.",
  },
  {
    q: "How quickly can you come out to quote?",
    a: "Usually within a few days, and often sooner in Cheshire and South Manchester. We'll agree a time that suits you rather than giving you a vague window.",
  },
  {
    q: "Do you work for developers across the whole area?",
    a: "Yes. We take on rendering and brick and blockwork packages for developers and main contractors throughout the region, working to drawings and to a programme.",
  },
];

export default function AreasPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Areas we cover", path: "/areas-we-cover" },
        ])}
      />
      <JsonLd data={faqSchema(faqs)} />

      <PageHero
        eyebrow="Where we work"
        title="Areas we cover"
        intro="Rendering and brickwork across Cheshire, South Manchester, the Wirral, Liverpool, Wigan, Chester and North Wales."
        crumbs={[{ name: "Areas we cover", path: "/areas-we-cover" }]}
      />

      <Section>
        <SectionHeading
          eyebrow="Our patch"
          title="Local to the North West"
          className="mb-7"
        />
        <Prose paragraphs={intro} />
      </Section>

      <Section tone="surface">
        <SectionHeading
          eyebrow="Coverage"
          title="Towns and villages we work in"
          intro="Not an exhaustive list — if you don't see your town, get in touch and ask."
        />
        <div className="grid grid-cols-1 gap-[26px] nav:grid-cols-2">
          {areaRegions.map((region) => (
            <article
              key={region.name}
              className="border border-line bg-white p-7"
            >
              <h3 className="mb-[10px] font-serif text-[24px] font-semibold text-navy">
                {region.name}
              </h3>
              <p className="mb-[20px] text-[15px] leading-[1.6] text-card-body">
                {region.blurb}
              </p>
              <ul className="flex flex-wrap gap-[9px]">
                {region.towns.map((town) => (
                  <li
                    key={town}
                    className="border border-line-5 bg-chip px-[13px] py-[6px] text-[13.5px] text-slate-ui"
                  >
                    {town}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Services"
          title="What we do across the region"
          intro="The same specification and the same team, wherever the job is."
        />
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
        </div>
        <p className="mt-7 max-w-[720px] text-[16px] leading-[1.7] text-body-2">
          Not sure whether we reach you?{" "}
          <Link href="/contact" className="font-semibold text-link hover:underline">
            Send us your postcode
          </Link>{" "}
          and ask — it takes a minute and we&rsquo;ll give you a straight answer.
        </p>
      </Section>

      <Section tone="surface">
        <SectionHeading eyebrow="Questions" title="Coverage FAQs" />
        <Faqs faqs={faqs} />
      </Section>

      <CtaBand />
    </main>
  );
}
