"use client";

import { usePathname } from "next/navigation";

/** Route prefix of the Google Ads landing pages (`app/quote/[slug]`). */
export const LANDING_PREFIX = "/quote/";

/**
 * Hides the site-wide chrome (top bar, navigation header, footer) on the ads
 * landing pages, which bring their own stripped-back header and footer.
 *
 * A landing page has one job, so the full navigation is a leak: every link
 * out of it is a paid click that didn't become an enquiry. Doing this with a
 * pathname check keeps the root layout intact for every other page, rather
 * than moving the whole site into a route group.
 */
export function HideOnLanding({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith(LANDING_PREFIX)) return null;
  return <>{children}</>;
}
