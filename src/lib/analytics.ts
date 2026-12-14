/**
 * Custom Google Analytics events.
 *
 * GA4's own enhanced measurement covers page views, scrolls, downloads and
 * outbound clicks. It does *not* cover the two things that actually matter on a
 * lead-generation site like this one:
 *
 *  - `tel:` and `mailto:` taps, which are not "outbound clicks" as far as GA4
 *    is concerned (it only counts http(s) links to another host), and
 *  - a *successful* enquiry, as opposed to a submit attempt.
 *
 * Hence this file. Everything here respects the consent gate automatically:
 * gtag is already loaded with `analytics_storage: denied` until the visitor
 * accepts, so a declined visitor's events go up as cookieless pings rather than
 * being dropped — no extra checks needed at the call sites.
 *
 * ⚠️ Event names are deliberately NOT `form_start` / `form_submit`. Those are
 * GA4's own enhanced-measurement names, and reusing them would interleave our
 * reliable events with GA's unreliable ones in the same report. See
 * LAUNCH_CHECKLIST.md — "Form interactions" should be switched off in the
 * property.
 */

/** Values GA4 will accept as an event parameter. */
type ParamValue = string | number | boolean;

/**
 * Fire an event, or do nothing if gtag isn't there.
 *
 * The optional call is load-bearing rather than defensive: gtag is injected
 * with `afterInteractive`, so a fast click on a `tel:` link can genuinely land
 * before it exists. Losing that one event is the right trade — the alternative
 * is blocking a phone call on an analytics script.
 */
export function track(
  event: string,
  params?: Record<string, ParamValue | undefined>,
): void {
  if (typeof window === "undefined") return;

  const clean = params
    ? Object.fromEntries(
        Object.entries(params).filter(([, v]) => v !== undefined && v !== ""),
      )
    : undefined;

  window.gtag?.("event", event, clean);
}

/** Where an enquiry form is rendered: the two site forms, plus the ads landing pages. */
export type FormLocation = "homepage" | "contact-page" | "landing-page";

/** How a visitor chose to get in touch. */
export type ContactMethod = "phone" | "email" | "whatsapp";

export const analyticsEvents = {
  /** Enquiry accepted by the API — i.e. a lead that genuinely arrived. */
  generateLead: "generate_lead",
  /**
   * An ads landing-page enquiry that arrived but falls outside the brief
   * (postcode outside the target area, or the "Under £…" budget). Sent in
   * place of `generate_lead` so it isn't counted as an Ads conversion.
   */
  enquiryLowFit: "enquiry_low_fit",
  /** First real interaction with the enquiry form, for a drop-off rate. */
  enquiryStart: "enquiry_start",
  /** A submission that failed, split by whose fault it was. */
  enquiryError: "enquiry_error",
  /** A `tel:`, `mailto:` or WhatsApp tap. */
  contactClick: "contact_click",
  /** Accept/decline on the cookie bar, to show how complete the data is. */
  cookieConsent: "cookie_consent",
} as const;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}
