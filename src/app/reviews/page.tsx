import { featuredReviews, reviews, reviewStats, site } from "@/lib/site";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { PageHero } from "@/components/page/page-hero";
import { CtaBand } from "@/components/page/cta-band";
import { Section, SectionHeading } from "@/components/page/sections";
import { CTA } from "@/components/site/cta";
import { ReviewCard } from "@/components/site/review-card";

export const metadata = pageMetadata({
  title: "Customer Reviews",
  description: `Read ${reviews.length} genuine Google and Checkatrade reviews for AJP Contractor Ltd — rated ${reviewStats.checkatradeScore}/${reviewStats.checkatradeOutOf} from ${reviewStats.checkatradeCount} verified Checkatrade reviews across Cheshire, South Manchester, the Wirral, Liverpool, Chester and North Wales.`,
  path: "/reviews",
  keywords: [
    "AJP Contractor reviews",
    "renderer reviews Cheshire",
    "Checkatrade rendering",
  ],
});

/**
 * Reviews page.
 *
 * Every quote here is transcribed verbatim from the live Google and Checkatrade
 * profiles — see `reviews` in `lib/site.ts` and the source screenshots in
 * `reference/review-source/`.
 *
 * No `AggregateRating` schema is emitted, deliberately. Reviews a business
 * publishes about itself are "self-serving" under Google's structured-data
 * policy and aren't eligible for the star rich result, so marking them up buys
 * nothing and risks a manual action. The Checkatrade score is stated in plain
 * copy instead, next to a link to the profile it came from.
 */
export default function ReviewsPage() {
  const rest = reviews.filter((review) => !review.featured);

  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ name: "Reviews", path: "/reviews" }])} />

      <PageHero
        eyebrow="Social proof"
        title="What our customers say"
        intro="Most of our work comes through recommendation and repeat customers. These are the reviews behind that — every one of them is on Google or Checkatrade, with a date and a job against it."
        crumbs={[{ name: "Reviews", path: "/reviews" }]}
      />

      <Section>
        <dl className="grid grid-cols-1 gap-px border border-line bg-line nav:grid-cols-3">
          <div className="bg-white px-7 py-8">
            <dt className="mb-2 text-[13px] font-bold uppercase tracking-[0.08em] text-muted-ink">
              Checkatrade rating
            </dt>
            <dd className="font-serif text-[34px] font-semibold leading-none text-navy">
              {reviewStats.checkatradeScore}
              <span className="text-[20px] text-muted-ink">
                /{reviewStats.checkatradeOutOf}
              </span>
            </dd>
          </div>
          <div className="bg-white px-7 py-8">
            <dt className="mb-2 text-[13px] font-bold uppercase tracking-[0.08em] text-muted-ink">
              Verified reviews
            </dt>
            <dd className="font-serif text-[34px] font-semibold leading-none text-navy">
              {reviewStats.checkatradeCount}
            </dd>
          </div>
          <div className="bg-white px-7 py-8">
            <dt className="mb-2 text-[13px] font-bold uppercase tracking-[0.08em] text-muted-ink">
              Checkatrade member since
            </dt>
            <dd className="font-serif text-[34px] font-semibold leading-none text-navy">
              {reviewStats.checkatradeMemberSince}
            </dd>
          </div>
        </dl>
      </Section>

      <Section tone="surface">
        <SectionHeading
          eyebrow="Recent work"
          title="Three jobs, in our customers' words"
          intro="The photographs below are the actual properties these reviews were written about."
        />

        <div className="grid grid-cols-1 gap-[26px] nav:grid-cols-3">
          {featuredReviews.map((review) => (
            <ReviewCard key={review.quote} review={review} showPhoto />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Every review"
          title="The rest of them, unedited"
          intro="Spelling and all — we've copied these across exactly as they were written, so you can find the same words on the platform they came from."
        />

        {/* A column wall rather than a grid: the quotes vary from one line to a
            full paragraph, and rows would leave large gaps under the short ones. */}
        <div className="gap-[26px] columns-1 nav:columns-2 wide:columns-3">
          {rest.map((review) => (
            <ReviewCard
              key={review.quote}
              review={review}
              className="mb-[26px] break-inside-avoid"
            />
          ))}
        </div>

        <div className="mt-11 flex flex-wrap gap-4">
          <CTA
            href={site.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="navy"
            size="lg"
          >
            Read our Google reviews
          </CTA>
          <CTA
            href={site.checkatradeUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="lg"
          >
            View us on Checkatrade
          </CTA>
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid grid-cols-1 items-start gap-12 nav:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Leave a review"
              title="Worked with us?"
              intro="If we've done work for you, a short review genuinely helps — it's how most of our new customers find us."
              className="mb-8"
            />
            <CTA
              href={site.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="navy"
            >
              Leave a Google review
            </CTA>
          </div>
          <div className="border-l-2 border-steel pl-7">
            <h3 className="mb-3 font-serif text-[22px] font-semibold text-navy">
              Why every review here is checkable
            </h3>
            <p className="text-[16px] leading-[1.7] text-body">
              Plenty of trade sites show a rating that can&rsquo;t be traced back
              to anything. The {reviewStats.checkatradeScore}/
              {reviewStats.checkatradeOutOf} above is Checkatrade&rsquo;s own
              figure from {reviewStats.checkatradeCount} verified reviews, and
              every quote on this page is copied word for word from Google or
              Checkatrade — where each one has a date against it and nobody can
              edit them, including us.
            </p>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Ready to get a quotation?"
        body="Tell us about your project and upload any photos you have. We'll come back to you with honest advice and a detailed written quotation."
      />
    </main>
  );
}
