"use client";

import { useEffect } from "react";

import {
  analyticsEvents,
  track,
  type ContactMethod,
} from "@/lib/analytics";

/**
 * Records taps on the site's contact links.
 *
 * One delegated listener on the document rather than a handler on each link:
 * there are fourteen `tel:` links alone, spread across the top bar, header,
 * mobile menu, every page hero, the CTA bands, the footer and the 404 — and
 * any new one added later is covered without anybody remembering to wire it up.
 *
 * `capture: true` matters. A tap on a `tel:` link hands off to the dialler and
 * can tear the page down; capturing means we've already queued the event by the
 * time the default action runs.
 *
 * Note WhatsApp taps will ALSO produce GA4's automatic outbound `click` event,
 * since wa.me is a different domain. That's not double counting — they're
 * separate event names — and it keeps `contact_click` meaning the same thing
 * across all three routes.
 */
export function InteractionTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const link = target?.closest?.("a");
      if (!link) return;

      // `getAttribute`, not `.href` — the DOM property resolves a relative
      // href against the page URL, which would mangle the `tel:` prefix.
      const href = link.getAttribute("href") ?? "";
      const method = methodFor(href);
      if (!method) return;

      track(analyticsEvents.contactClick, {
        method,
        // `innerText`, not `textContent`: several of these links stack a label
        // and a value in separate blocks, which textContent would run together
        // as "Emailenquiries@…". Collapsed to one line and capped, since GA4
        // truncates parameters at 100 characters anyway.
        link_text: link.innerText?.replace(/\s+/g, " ").trim().slice(0, 100),
      });
    }

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}

function methodFor(href: string): ContactMethod | null {
  if (href.startsWith("tel:")) return "phone";
  if (href.startsWith("mailto:")) return "email";
  if (href.includes("wa.me") || href.includes("whatsapp.com")) return "whatsapp";
  return null;
}
