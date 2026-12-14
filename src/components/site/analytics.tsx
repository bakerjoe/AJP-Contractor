import Script from "next/script";

import { site } from "@/lib/site";
import { CONSENT_STORAGE_KEY } from "@/lib/consent";

/**
 * Google Analytics 4 (gtag.js), rendered once from the root layout.
 *
 * Uses `next/script` rather than raw <script> tags so Next controls the
 * injection: the tag loads once for the whole app and is not re-executed on
 * client-side route changes, which a plain inline script in the layout would
 * risk. Strategy is the default `afterInteractive` — analytics must not compete
 * with first paint, but it does need to run on every visit, so it is
 * deliberately not deferred to `lazyOnload`.
 *
 * **Consent Mode v2.** The `consent default` call must be pushed to the
 * dataLayer *before* `config`, which is why the stored choice is read inline
 * here rather than from a React effect — an effect would run too late and the
 * first page view would be recorded under the wrong consent state. Everything
 * is denied except `security_storage`; `analytics_storage` is upgraded either
 * straight away (returning visitor who accepted) or by the banner.
 *
 * Reading the returning visitor's choice into `default` — instead of always
 * defaulting to denied and then updating — avoids sending one cookieless ping
 * before the upgrade lands, so their session isn't split in two.
 *
 * Page views on client-side navigation come from GA4's own enhanced measurement
 * ("page changes based on browser history events", on by default in the
 * property), so there is no manual router listener here — adding one would
 * double-count every in-site navigation unless that setting were turned off
 * first. See `lib/consent.ts` for the storage contract.
 */
export function Analytics() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${site.gaMeasurementId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}

          var stored = null;
          try { stored = window.localStorage.getItem('${CONSENT_STORAGE_KEY}'); } catch (e) {}

          var choice = stored === 'granted' ? 'granted' : 'denied';
          // Mirrors consentSignals() in lib/consent.ts.
          gtag('consent', 'default', {
            ad_storage: choice,
            ad_user_data: choice,
            ad_personalization: 'denied',
            personalization_storage: 'denied',
            functionality_storage: 'denied',
            security_storage: 'granted',
            analytics_storage: choice
          });

          gtag('js', new Date());
          gtag('config', '${site.gaMeasurementId}');
        `}
      </Script>
    </>
  );
}
