"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";

import { analyticsEvents, track } from "@/lib/analytics";

import {
  CONSENT_REOPEN_EVENT,
  getConsentPromptServerSnapshot,
  getConsentPromptSnapshot,
  subscribeConsent,
  writeConsent,
  type ConsentChoice,
} from "@/lib/consent";

/** Matches the `light` / `ghost-light` CTA variants at `sm`, but as buttons. */
const buttonBase =
  "inline-flex items-center justify-center px-[22px] py-[11px] text-[14.5px] font-semibold leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel-light";

/**
 * Cookie consent bar.
 *
 * Two separate reasons to be open, deliberately kept apart: `needsPrompt` is
 * the stored state (never answered), `reopened` is a transient request from the
 * footer control. Folding them into one flag would mean a returning visitor who
 * reopens the bar and then navigates still sees it on the next page.
 *
 * Declining is given equal weight to accepting — same size, same prominence,
 * one click — rather than being buried behind a "manage options" step, which is
 * the part of a consent flow the ICO actually enforces.
 */
export function CookieBanner() {
  const needsPrompt = useSyncExternalStore(
    subscribeConsent,
    getConsentPromptSnapshot,
    getConsentPromptServerSnapshot,
  );
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const reopen = () => setReopened(true);
    window.addEventListener(CONSENT_REOPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_REOPEN_EVENT, reopen);
  }, []);

  const choose = useCallback((choice: ConsentChoice) => {
    writeConsent(choice);
    // Sent after the consent update, so an "accept" is recorded with storage
    // already granted. A decline still reaches GA as a cookieless ping, which
    // is the point — it's how you tell what share of traffic is being modelled
    // rather than measured.
    track(analyticsEvents.cookieConsent, { choice });
    setReopened(false);
  }, []);

  if (!needsPrompt && !reopened) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-navy-deep text-white shadow-[0_-10px_36px_rgba(16,24,40,0.28)] animate-in slide-in-from-bottom-8 duration-300"
    >
      {/* Tighter on phones, where a tall bar hides most of the first screen
          (and, on the ads pages, the sticky WhatsApp bar). */}
      <div className="container-1200 flex flex-col gap-3 py-[14px] nav:flex-row nav:items-center nav:justify-between nav:gap-8 nav:py-[20px]">
        <div className="max-w-[720px]">
          <p className="font-heading text-[16px] leading-[1.4] text-white nav:text-[17px]">
            Cookies on this site
          </p>
          <p className="mt-[4px] text-[13px] leading-[1.5] text-on-navy nav:mt-[6px] nav:text-[14px] nav:leading-[1.7]">
            We&rsquo;d like to set Google cookies to see how visitors find and
            use the site, and whether our Google ads lead to enquiries. We
            don&rsquo;t use them for personalised ads. They are only set if you
            accept &mdash; decline and nothing is stored on your device.{" "}
            <Link
              href="/privacy#cookies"
              className="text-white underline underline-offset-2 hover:text-on-navy"
            >
              Read our cookie policy
            </Link>
            .
          </p>
        </div>

        {/* shrink-0 so the two buttons stay side by side rather than being
            squeezed by the copy on mid-size screens. */}
        <div className="grid shrink-0 grid-cols-2 gap-3 nav:flex">
          <button
            type="button"
            onClick={() => choose("denied")}
            className={`${buttonBase} border border-white/35 text-white hover:bg-white/10`}
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => choose("granted")}
            className={`${buttonBase} bg-white text-navy hover:bg-[#eef1f5]`}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
