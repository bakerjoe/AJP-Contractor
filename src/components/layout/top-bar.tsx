import Link from "next/link";
import { reviewStats, site } from "@/lib/site";

/**
 * Thin utility strip above the header (service area + rating + quote link).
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
          {/* "Rated" is dropped on mobile, and the quote link loses "free",
              so the two still share one line down to a 360px screen. Below
              that they wrap onto two, which is why the row is flex-wrap. */}
          <span className="text-[#e7ecf3]">
            ★★★★★&nbsp;&nbsp;
            <span className="hidden nav:inline">Rated </span>
            {reviewStats.checkatradeScore}/{reviewStats.checkatradeOutOf} on
            Checkatrade
          </span>
          <Link
            href="/contact"
            className="font-semibold whitespace-nowrap text-[#e7ecf3] hover:text-white"
          >
            Get a <span className="hidden nav:inline">free </span>quote
          </Link>
        </span>
      </div>
    </div>
  );
}
