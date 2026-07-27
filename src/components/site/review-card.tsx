import { reviewMonth, type Review } from "@/lib/site";
import { Photo } from "@/components/site/photo";
import { Stars } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

/**
 * One genuine review, used on the homepage, the reviews page and the service
 * pages so the three never drift apart.
 *
 * The exact score sits next to the stars rather than replacing them: every
 * review here is 9.67/10 or better, so five stars is a fair rounding, but the
 * number is what a visitor can go and verify.
 */
function Score({ rating }: { rating: Review["rating"] }) {
  return (
    <span className="flex items-center gap-[10px]">
      <Stars className="text-[15px]" />
      <span className="text-[13px] font-semibold text-muted-ink">
        {rating.value}/{rating.outOf}
      </span>
    </span>
  );
}

export function ReviewCard({
  review,
  /** `compact` uses the shortened quote, for the tighter homepage cards. */
  variant = "full",
  /** Job photo above the quote. Only three reviews have one. */
  showPhoto = false,
  className,
}: {
  review: Review;
  variant?: "full" | "compact";
  showPhoto?: boolean;
  className?: string;
}) {
  const quote =
    variant === "compact" && review.excerpt ? review.excerpt : review.quote;

  return (
    <figure
      className={cn("flex flex-col border border-line bg-white", className)}
    >
      {showPhoto && review.photo && (
        <Photo
          src={review.photo.src}
          alt={review.photo.alt}
          ratio="4 / 3"
          sizes="(min-width: 1224px) 380px, (min-width: 760px) 32vw, 100vw"
          className="border-b border-line"
        />
      )}

      <div className="flex flex-1 flex-col p-7">
        <Score rating={review.rating} />

        {review.title && (
          <h3 className="mt-4 font-serif text-[19px] font-semibold leading-[1.3] text-navy">
            {review.title}
          </h3>
        )}

        <blockquote
          className={cn(
            "mb-6 flex-1 font-serif leading-[1.5] text-[#2c3a4c]",
            review.title ? "mt-[10px]" : "mt-4",
            variant === "compact" ? "text-[17px]" : "text-[18px]",
          )}
        >
          &ldquo;{quote}&rdquo;
        </blockquote>

        <figcaption className="border-t border-line pt-4 text-[13.5px]">
          <span className="block font-semibold text-navy">{review.name}</span>
          <span className="block text-muted-ink">
            {review.source} · {reviewMonth(review.date)}
            {review.postcode && ` · ${review.postcode}`}
          </span>
        </figcaption>
      </div>
    </figure>
  );
}
