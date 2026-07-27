import { featuredReviews, reviewStats, site } from "@/lib/site";
import { CTA } from "@/components/site/cta";
import { Eyebrow } from "@/components/site/primitives";
import { ReviewCard } from "@/components/site/review-card";

/**
 * Homepage social proof: the three reviews the client matched to a photo of
 * the job they're about, so the proof and the work are on screen together.
 */
export function Reviews() {
  return (
    <section
      id="reviews"
      className="border-y border-line bg-surface"
    >
      <div className="container-1200 py-14 nav:py-[88px]">
        <div className="mx-auto mb-[50px] max-w-[620px] text-center">
          <Eyebrow className="mb-4">What clients say</Eyebrow>
          <h2 className="mb-[14px] text-[30px] font-medium leading-[1.1] tracking-[-0.01em] text-ink nav:text-[40px]">
            Trusted by homeowners &amp; developers
          </h2>
          <p className="text-[16.5px] text-body-2">
            {reviewStats.checkatradeScore}/{reviewStats.checkatradeOutOf} from{" "}
            {reviewStats.checkatradeCount} verified Checkatrade reviews, plus
            five-star reviews on Google. Every one of them is a real job.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[22px] nav:grid-cols-3">
          {featuredReviews.map((review) => (
            <ReviewCard
              key={review.quote}
              review={review}
              variant="compact"
              showPhoto
            />
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <CTA href="/reviews" variant="navy">
            Read our reviews
          </CTA>
          <CTA
            href={site.googleReviewsUrl}
            target="_blank"
            rel="noreferrer"
            variant="outline"
          >
            Read Google reviews
          </CTA>
          <CTA
            href={site.checkatradeUrl}
            target="_blank"
            rel="noreferrer"
            variant="outline"
          >
            View on Checkatrade
          </CTA>
        </div>
      </div>
    </section>
  );
}
