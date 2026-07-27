import { reviewStats, site } from "@/lib/site";

/**
 * Thin utility strip above the header (service area + rating + phone).
 *
 * The service-area list is desktop-only: on a phone it wrapped onto two lines
 * and pushed the header down for no real benefit — the same areas are repeated
 * in the hero copy and again in the footer.
 */
export function TopBar() {
  return (
    <div className="bg-navy-deep text-[13px] tracking-[0.01em] text-on-navy-5">
      <div className="container-1200 flex flex-wrap items-center justify-between gap-4 py-[9px] max-nav:justify-center">
        <span className="hidden nav:inline">{site.serviceArea.join(" · ")}</span>
        <span className="flex items-center gap-3 nav:gap-[18px]">
          {/* "Rated" is dropped on mobile so the rating and the phone number
              still fit on one line down to a 320px screen. */}
          <span className="text-[#e7ecf3]">
            ★★★★★&nbsp;&nbsp;
            <span className="hidden nav:inline">Rated </span>
            {reviewStats.checkatradeScore}/{reviewStats.checkatradeOutOf} on
            Checkatrade
          </span>
          <a
            href={site.phoneHref}
            className="font-semibold text-[#e7ecf3] hover:text-white"
          >
            {site.callLabel}
          </a>
        </span>
      </div>
    </div>
  );
}
