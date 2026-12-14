/**
 * Cookie-consent contract, shared by the banner, the footer's "Cookie
 * preferences" control and the gtag bootstrap in `components/site/analytics.tsx`.
 *
 * Under UK GDPR/PECR, analytics cookies need consent *before* they are set, so
 * the site runs Google Consent Mode v2: gtag.js always loads, but it starts
 * with `analytics_storage: 'denied'`, which means it sets no cookies and sends
 * cookieless pings until the visitor accepts. Accepting calls `consent update`
 * and storage begins immediately — no page reload involved.
 *
 * The choice is kept in localStorage rather than a cookie on purpose: a consent
 * cookie would be sent up with every single request for no reason, and the site
 * is statically prerendered so the server has no use for it anyway.
 *
 * Storage is wrapped in a tiny `useSyncExternalStore` source rather than read
 * from an effect, so the banner has no hydration mismatch to paper over: the
 * server snapshot is simply "don't prompt", and the client re-reads on mount.
 */

/**
 * Versioned: v1 ("ajp-cookie-consent") only ever covered analytics. Accepting
 * now also covers Google Ads conversion measurement, so everyone who answered
 * the old question is asked again rather than having their old "yes" stretched
 * to cover something they weren't asked about.
 */
export const CONSENT_STORAGE_KEY = "ajp-cookie-consent-v2";

/** Dispatched on `window` by the footer control to reopen the banner. */
export const CONSENT_REOPEN_EVENT = "ajp:cookie-preferences";

export type ConsentChoice = "granted" | "denied";

const listeners = new Set<() => void>();

/**
 * `undefined` means "not read from storage yet"; `null` means "read, and the
 * visitor has not answered". getSnapshot is called on every render, so the
 * value is cached — it must also be referentially stable or React will loop.
 */
let cached: ConsentChoice | null | undefined;

function readStorage(): ConsentChoice | null {
  try {
    const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return stored === "granted" || stored === "denied" ? stored : null;
  } catch {
    // Storage blocked (Safari private mode, hardened settings). Treat as
    // "not yet asked" — we prompt again, which is the safe direction.
    return null;
  }
}

export function subscribeConsent(onChange: () => void): () => void {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
}

/** True when the visitor still has to be asked. Client only. */
export function getConsentPromptSnapshot(): boolean {
  if (cached === undefined) cached = readStorage();
  return cached === null;
}

/** The static HTML never contains the banner — see the note above. */
export function getConsentPromptServerSnapshot(): boolean {
  return false;
}

/**
 * What one "Accept" grants: analytics, plus Google Ads *measurement* (did an ad
 * click become an enquiry). `ad_personalization` is never granted — no
 * remarketing or personalised ads — which is what the privacy policy promises.
 */
export function consentSignals(choice: ConsentChoice) {
  return {
    analytics_storage: choice,
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: "denied" as const,
  };
}

/** Records the choice and tells Google about it in the same breath. */
export function writeConsent(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Not fatal: consent still applies to this page view, we just have to ask
    // again next time rather than silently assuming an answer.
  }

  cached = choice;
  window.gtag?.("consent", "update", consentSignals(choice));
  for (const listener of listeners) listener();
}

// The `Window.gtag` declaration lives in `lib/analytics.ts`, which owns
// everything else to do with the tag. Global augmentation is program-wide, so
// it applies here without an import.
