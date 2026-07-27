import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { PageHero } from "@/components/page/page-hero";
import { CtaBand } from "@/components/page/cta-band";
import {
  CheckList,
  FeatureGrid,
  Prose,
  Section,
  SectionHeading,
} from "@/components/page/sections";
import { Photo } from "@/components/site/photo";
import { whyPoints } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About AJP Contractor Ltd",
  description:
    "AJP Contractor Ltd are rendering and brickwork specialists covering Cheshire, South Manchester, the Wirral, Liverpool, Wigan and Chester. Quality workmanship, clear communication and detailed written quotations.",
  path: "/about",
  keywords: [
    "AJP Contractor Ltd",
    "rendering company Cheshire",
    "brickwork contractor South Manchester",
  ],
});

const story = [
  "AJP Contractor Ltd is a rendering and brickwork company working across Cheshire, South Manchester, the Wirral, Liverpool, Wigan, Chester and into North Wales. We are a specialist contractor rather than a general builder — rendering and selected brickwork is what we do, all day, every day.",
  "That focus is the whole point. Render systems are unforgiving of guesswork: get the mesh detailing wrong at a window corner, scrape a monocouche an hour too late, or rush a coat on in the wrong weather, and the wall will tell on you within a couple of winters. The only reliable defence is doing it often enough that the judgement calls are second nature.",
  "Most of our work arrives by recommendation or from customers we've worked for before. We'd rather that stayed the case than chase volume, because it means the standard of the last job is what wins us the next one.",
  "We work for homeowners, developers, self-builders and professional households — people who care more about the wall being right in ten years than about shaving a few hundred pounds off the quotation today. If you're looking purely for the cheapest number, we're almost certainly not it, and we'd rather say that now than waste your time.",
];

const values = [
  {
    title: "We quote what we see",
    body: "Every quotation follows a site visit. We look at the substrate, check the access and scaffold requirement, and price the job in front of us rather than a job like it.",
  },
  {
    title: "We say when it's not needed",
    body: "If a patch repair will do rather than a full re-render, we'll tell you — even when the bigger job is the one that would suit us better.",
  },
  {
    title: "We keep you informed",
    body: "You'll know your start date, who's on site, and where things stand. If something changes, you'll hear it from us before you notice it yourself.",
  },
  {
    title: "We finish properly",
    body: "Beads cleaned off, spoil removed, site swept, and a walk-round with you before the scaffold comes down. The last hour of a job matters.",
  },
  {
    title: "We use the systems we trust",
    body: "Manufacturer-specified systems installed to their instructions, so the guarantee behind the material is worth something.",
  },
  {
    title: "We stand behind it",
    body: "Manufacturer system guarantees plus our own workmanship guarantee. If something isn't right, we come back.",
  },
];

const customers = [
  "Homeowners re-rendering a tired or pebbledashed property",
  "Property developers needing render and brickwork packages to programme",
  "Self-build clients specifying finishes from the drawings up",
  "Renovation projects where render, walls and extensions all overlap",
  "Property investors maintaining and improving a portfolio",
  "Business owners and professional households wanting the job managed properly",
];

export default function AboutPage() {
  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ name: "About", path: "/about" }])} />

      <PageHero
        eyebrow="About us"
        title="Rendering & brickwork specialists"
        intro="A specialist contractor covering Cheshire, South Manchester and the North West — built on workmanship, clear communication and customers who come back."
        crumbs={[{ name: "About", path: "/about" }]}
      />

      <Section>
        <div className="grid grid-cols-1 items-start gap-12 nav:grid-cols-[1.15fr_0.85fr]">
          <div>
            <SectionHeading
              eyebrow="Who we are"
              title="A focused trade, done properly"
              className="mb-7"
            />
            <Prose paragraphs={story} />
          </div>
          <div className="flex flex-col gap-5">
            <Photo
              src="/images/about/van-outside-completed-house.jpg"
              alt="AJP Contractor van parked outside a house finished in white render with dark grey windows"
              ratio="4 / 5"
              sizes="(min-width: 1224px) 470px, (min-width: 760px) 39vw, 100vw"
              className="border border-line"
            />
            <Photo
              src="/images/about/completed-render-project.jpg"
              alt="Contemporary house finished in white render, with full-height dark grey windows"
              ratio="4 / 3"
              sizes="(min-width: 1224px) 470px, (min-width: 760px) 39vw, 100vw"
              className="border border-line"
            />
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <SectionHeading
          eyebrow="How we work"
          title="What you can expect"
          intro="Six things we hold ourselves to on every job, whatever its size."
        />
        <FeatureGrid items={values} />
      </Section>

      <Section>
        <div className="grid grid-cols-1 items-start gap-12 nav:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Who we work for"
              title="Our customers"
              intro="A mix of private and trade work across the North West."
              className="mb-8"
            />
            <CheckList items={customers} />
          </div>
          <Photo
            src="/images/about/extension-in-progress.jpg"
            alt="Extension part-built in brick and blockwork, with the roof timbers going on"
            ratio="4 / 3"
            sizes="(min-width: 1224px) 552px, (min-width: 760px) 46vw, 100vw"
            className="border border-line"
          />
        </div>
      </Section>

      {/* Reuses the homepage "why" content so the message stays identical */}
      <Section tone="surface">
        <SectionHeading eyebrow="Why AJP" title="What it comes down to" />
        <div className="grid grid-cols-1 gap-x-[30px] gap-y-9 nav:grid-cols-2">
          {whyPoints.map((point) => (
            <div key={point.num} className="border-t-2 border-steel pt-5">
              <span className="mb-[10px] block font-serif text-[24px] font-semibold leading-none text-steel-num">
                {point.num}
              </span>
              <h3 className="mb-[8px] font-serif text-[21px] font-semibold text-navy">
                {point.title}
              </h3>
              <p className="text-[15px] leading-[1.6] text-card-body">
                {point.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Talk to us about your project"
        body="Whether it's a full re-render, a garden wall or the brickwork package on an extension, we're happy to come out, take a look and give you an honest view."
      />
    </main>
  );
}
