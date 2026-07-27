import { reviewStats, site } from "@/lib/site";
import { Stars } from "@/components/site/primitives";

function Rule() {
  return <div className="hidden h-[34px] w-px bg-line-2 nav:block" />;
}

/**
 * Light-grey band of quick credibility signals beneath the hero.
 *
 * Desktop only. On a phone these four items stacked into a tall column that
 * restated what the hero had just said one screen earlier (the Checkatrade
 * score, written quotations) — so it read as padding rather than proof. The
 * hero keeps those signals on mobile; this band adds them back on desktop where
 * it sits on a single line.
 *
 * The rating is the Checkatrade figure rather than a Google star average: it's
 * the one a visitor can verify in a single click, and the link goes there.
 */
export function TrustStrip() {
  return (
    <div className="hidden border-b border-line bg-surface nav:block">
      <div className="container-1200 flex flex-wrap items-center justify-between gap-x-[30px] gap-y-3 py-[26px]">
        <a
          href={site.checkatradeUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 hover:[&_strong]:underline"
        >
          <Stars className="text-[15px]" />
          <span className="text-[14.5px] text-slate-ui">
            <strong className="text-navy">
              {reviewStats.checkatradeScore}/{reviewStats.checkatradeOutOf}
            </strong>{" "}
            from {reviewStats.checkatradeCount} Checkatrade reviews
          </span>
        </a>
        <Rule />
        <span className="text-[14.5px] text-slate-ui">
          Checkatrade member since{" "}
          <strong className="text-navy">
            {reviewStats.checkatradeMemberSince}
          </strong>
        </span>
        <Rule />
        <span className="text-[14.5px] text-slate-ui">
          Free, detailed written quotations
        </span>
        <Rule />
        <span className="text-[14.5px] text-slate-ui">
          Local, experienced tradesmen
        </span>
      </div>
    </div>
  );
}
