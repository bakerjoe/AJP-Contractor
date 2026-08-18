import Link from "next/link";
import { servicePages } from "@/lib/services";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { PageHero } from "@/components/page/page-hero";
import { CtaBand } from "@/components/page/cta-band";
import {
  Faqs,
  ProcessSteps,
  Prose,
  Section,
  SectionHeading,
} from "@/components/page/sections";
import { Photo } from "@/components/site/photo";

/**
 * Services hub — the pillar page. It links out to every service page and is
 * the page that ought to rank for the broad "renderers in Cheshire" style
 * searches, with the individual pages picking up the specific system terms.
 */

export const metadata = pageMetadata({
  title: "Rendering & Brickwork Services",
  description:
    "Silicone render, monocouche render, traditional smooth render, boundary and garden walls, entrance pillars and extension brickwork across Cheshire, South Manchester and the North West.",
  path: "/services",
  keywords: [
    "rendering services Cheshire",
    "renderers South Manchester",
    "bricklayers Cheshire",
    "external rendering North West",
  ],
});

const intro = [
  "We do two things, and we do them properly: rendering and selected brickwork. Keeping that focus is deliberate — it means the same people are on your job who were on the last twenty like it, rather than a general builder taking on a render system for the first time.",
  "On the rendering side we install three systems, and which one is right depends on your property rather than on what we'd prefer to be applying. Silicone suits re-renders and exposed elevations, monocouche suits new blockwork, and traditional sand and cement suits period property, repairs and anything being painted.",
  "On the brickwork side we build boundary and garden walls, entrance pillars, and brick and blockwork for extensions. Because we do both trades, projects that involve a wall being built and then rendered stay with one team and one quotation.",
];

const commitments = [
  {
    title: "We survey before we quote",
    body: "No square-metre rate sent back sight unseen. We come out, look at the walls, and quote the job in front of us.",
  },
  {
    title: "Detailed written quotations",
    body: "Itemised, with the system named and the scaffold included, so you can compare it properly against anyone else.",
  },
  {
    title: "We'll tell you if it's not needed",
    body: "If a repair will do rather than a full re-render, we'll say so — including when that's the smaller job for us.",
  },
  {
    title: "One point of contact",
    body: "You'll know who's coming, when they're coming, and who to ring. No chasing.",
  },
];

const faqs = [
  {
    q: "Which render system is right for my house?",
    a: "As a rule of thumb: silicone for re-rendering an existing house, particularly on exposed or coastal plots; monocouche for new build and extension blockwork; traditional sand and cement for period property, patch repairs and anywhere that's going to be painted a specific colour. We'll confirm which applies once we've seen the property, and explain why.",
  },
  {
    q: "How much does rendering a house cost?",
    a: "It depends on the size of the property, the condition of what's there now, the system chosen and the scaffold required — which is why we don't publish a rate. What we can promise is a detailed written quotation after a proper survey, itemised so you can see exactly what's included.",
  },
  {
    q: "Do you work for developers and builders as well as homeowners?",
    a: "Yes. Alongside homeowner work we take on rendering and brick and blockwork packages for developers, self-builders and main contractors, working to drawings and to a programme.",
  },
  {
    q: "Do you do internal plastering?",
    a: "We do, on request, usually for existing customers or alongside other work. It isn't our main focus — rendering and brickwork are what we specialise in.",
  },
  {
    q: "How far do you travel?",
    a: "Our core area is Cheshire, South Manchester, the Wirral, Liverpool, Wigan and Chester, and we take on selected work in North Wales. If you're slightly outside that, ask — it depends on the size of the project.",
  },
];

const process = [
  {
    title: "Enquiry",
    body: "Call, WhatsApp or send the form with a few photos. We'll come back to you quickly with next steps.",
  },
  {
    title: "Survey",
    body: "We visit, assess the substrate and access, and talk through the systems, colours and finishes that suit the property.",
  },
  {
    title: "Written quotation",
    body: "A detailed, itemised quotation naming the specification and including scaffold — no vague figures.",
  },
  {
    title: "The work",
    body: "A start date you can plan around, a site kept tidy, and a walk-round with you at the end before we clear off.",
  },
];

export default function ServicesPage() {
  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ name: "Services", path: "/services" }])} />
      <JsonLd data={faqSchema(faqs)} />

      <PageHero
        eyebrow="What we do"
        title="Rendering & brickwork services"
        intro="Three render systems and selected brickwork, carried out across Cheshire, South Manchester, the Wirral, Liverpool, Wigan, Chester and North Wales."
        crumbs={[{ name: "Services", path: "/services" }]}
      />

      <Section>
        <SectionHeading
          eyebrow="Our approach"
          title="Specialists, not generalists"
          className="mb-7"
        />
        <Prose paragraphs={intro} />
      </Section>

      {/* Service index — the main internal-linking block on the site */}
      <Section tone="surface">
        <SectionHeading
          eyebrow="Services"
          title="Choose a service"
          intro="Each page covers what the system is, what it suits, how we install it and what it costs you in time on site."
        />
        <div className="grid grid-cols-1 gap-[26px] nav:grid-cols-2">
          {servicePages.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group flex flex-col border border-line bg-white transition-shadow hover:border-line-3 hover:shadow-[0_18px_40px_-24px_rgba(20,39,63,0.4)]"
            >
              <Photo
                src={service.card.src}
                alt={service.card.alt}
                ratio="16 / 9"
                sizes="(min-width: 1224px) 563px, (min-width: 760px) 47vw, 100vw"
              />
              <div className="flex flex-1 flex-col p-7">
                <h3 className="mb-[10px] font-serif text-[24px] font-semibold text-navy">
                  {service.name}
                </h3>
                <p className="mb-[18px] flex-1 text-[15px] leading-[1.6] text-card-body">
                  {service.intro}
                </p>
                <span className="text-[14.5px] font-semibold text-link group-hover:underline">
                  {service.shortName} details →
                </span>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-8 max-w-[720px] text-[15px] text-muted-ink">
          Internal plastering is also available on request — it isn&rsquo;t a
          focus for us, but we&rsquo;re happy to quote for it alongside other
          work.
        </p>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="How we work"
          title="What to expect from us"
          intro="The same four stages whichever service you're booking."
        />
        <ProcessSteps steps={process} />
      </Section>

      <Section tone="surface">
        <SectionHeading eyebrow="Our commitments" title="How we quote and work" />
        <div className="grid grid-cols-1 gap-x-[30px] gap-y-8 nav:grid-cols-2">
          {commitments.map((item) => (
            <div key={item.title} className="border-l-2 border-steel pl-6">
              <h3 className="mb-[8px] font-serif text-[21px] font-semibold text-navy">
                {item.title}
              </h3>
              <p className="text-[15px] leading-[1.6] text-card-body">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Questions" title="Common questions" />
        <Faqs faqs={faqs} />
      </Section>

      <CtaBand />
    </main>
  );
}
