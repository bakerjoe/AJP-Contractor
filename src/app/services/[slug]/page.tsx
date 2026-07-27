import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { cn } from "@/lib/utils";
import {
  getServicePage,
  relatedServices,
  reviewsForService,
  servicePages,
} from "@/lib/services";
import {
  breadcrumbSchema,
  faqSchema,
  pageMetadata,
  serviceSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { PageHero } from "@/components/page/page-hero";
import { CtaBand } from "@/components/page/cta-band";
import {
  CheckList,
  Faqs,
  FeatureGrid,
  ProcessSteps,
  Prose,
  RelatedServices,
  Section,
  SectionHeading,
  SpecTable,
} from "@/components/page/sections";
import { Photo } from "@/components/site/photo";
import { ReviewCard } from "@/components/site/review-card";
import { CTA } from "@/components/site/cta";
import { reviewStats, towns } from "@/lib/site";

/**
 * One template, four service pages. Content comes from `lib/services.ts`, so
 * adding a service page is a data change plus a sitemap entry (which is
 * generated from the same list).
 */

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) return {};

  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    keywords: service.keywords,
  });
}

export default async function ServicePageRoute({ params }: Props) {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) notFound();

  const path = `/services/${service.slug}`;

  const serviceReviews = reviewsForService(service.slug);

  return (
    <main>
      <JsonLd
        data={serviceSchema({
          name: service.name,
          description: service.metaDescription,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Services", path: "/services" },
          { name: service.shortName, path },
        ])}
      />
      <JsonLd data={faqSchema(service.faqs)} />

      <PageHero
        eyebrow={service.eyebrow}
        title={service.h1}
        intro={service.intro}
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.shortName, path },
        ]}
      />

      {/* Overview + a supporting image column */}
      <Section>
        <div className="grid grid-cols-1 items-start gap-12 nav:grid-cols-[1.15fr_0.85fr]">
          <div>
            <SectionHeading title={service.overview.heading} className="mb-7" />
            <Prose paragraphs={service.overview.paragraphs} />
          </div>
          {/* Sticky so the image tracks the prose rather than leaving a long
              gap under the shorter column. */}
          <div className="flex flex-col gap-5 nav:sticky nav:top-[110px]">
            <Photo
              src={service.gallery[0].src}
              alt={service.gallery[0].alt}
              ratio="4 / 5"
              sizes="(min-width: 1224px) 470px, (min-width: 760px) 39vw, 100vw"
              className="border border-line"
            />
            <Photo
              src={service.gallery[1].src}
              alt={service.gallery[1].alt}
              ratio="16 / 10"
              sizes="(min-width: 1224px) 470px, (min-width: 760px) 39vw, 100vw"
              className="border border-line"
            />
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <SectionHeading eyebrow="Benefits" title={service.benefitsHeading} />
        <FeatureGrid items={service.benefits} />
      </Section>

      <Section>
        <div className="grid grid-cols-1 items-start gap-12 nav:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Is it right for you?"
              title={service.suitedToHeading}
              className="mb-8"
            />
            <div className="nav:[&>ul]:grid-cols-1">
              <CheckList items={service.suitedTo} />
            </div>
          </div>
          <Photo
            src={service.gallery[2].src}
            alt={service.gallery[2].alt}
            ratio="4 / 3"
            sizes="(min-width: 1224px) 552px, (min-width: 760px) 46vw, 100vw"
            className="border border-line"
          />
        </div>
      </Section>

      <Section tone="surface">
        <SectionHeading
          eyebrow="How we work"
          title="From first visit to finished wall"
          intro="The same four stages on every job, so you always know what happens next and when."
        />
        <ProcessSteps steps={service.process} />
      </Section>

      <Section>
        <SectionHeading
          eyebrow="At a glance"
          title="Specification"
          intro="What we quote, and what we install. If anything here needs adapting to your property, we'll set that out in writing before we start."
        />
        <SpecTable rows={service.specs} />
      </Section>

      {serviceReviews.length > 0 && (
        <Section tone="surface">
          <SectionHeading
            eyebrow="Verified reviews"
            title={`What customers say about our ${service.shortName.toLowerCase()}`}
            intro={`Rated ${reviewStats.checkatradeScore}/${reviewStats.checkatradeOutOf} from ${reviewStats.checkatradeCount} verified Checkatrade reviews. These are the ones about this kind of work, copied across word for word.`}
          />
          <div
            className={cn(
              "grid grid-cols-1 gap-[26px]",
              serviceReviews.length > 2 ? "nav:grid-cols-3" : "nav:grid-cols-2",
            )}
          >
            {serviceReviews.map((review) => (
              <ReviewCard
                key={review.quote}
                review={review}
                variant="compact"
                showPhoto
              />
            ))}
          </div>
          <div className="mt-10">
            <CTA href="/reviews" variant="outline">
              Read all our reviews
            </CTA>
          </div>
        </Section>
      )}

      <Section>
        <SectionHeading
          eyebrow="Questions"
          title={`${service.shortName} FAQs`}
          intro="The questions we're asked most often — answered straight, including where the honest answer is 'it depends'."
        />
        <Faqs faqs={service.faqs} />
      </Section>

      <Section tone="surface">
        <SectionHeading
          eyebrow="Where we work"
          title={`${service.shortName} across Cheshire & the North West`}
          intro={`We carry out ${service.shortName.toLowerCase()} work throughout Cheshire, South Manchester, the Wirral, Liverpool, Wigan, Chester and North Wales — including:`}
        />
        <div className="flex flex-wrap gap-[9px]">
          {towns.map((town) => (
            <span
              key={town}
              className="border border-line-5 bg-chip px-[14px] py-[7px] text-[13.5px] text-slate-ui"
            >
              {town}
            </span>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Also from AJP" title="Our other services" />
        <RelatedServices items={relatedServices(service.slug)} />
      </Section>

      <CtaBand
        title={`Thinking about ${service.shortName.toLowerCase()}?`}
        body="Send us a few details and any photos you have of the property. We'll come back to you with honest advice on the right system and a detailed written quotation."
      />
    </main>
  );
}
