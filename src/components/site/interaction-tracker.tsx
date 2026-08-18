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
 * the `mailto:` and WhatsApp links are spread across the footer, the homepage
 * enquiry section and the contact page, and any new one added later is covered
 * without anybody remembering to wire it up.
 *
 * `tel:` is still matched even though the phone route was withdrawn from the
 * site — the privacy policy keeps one, and if calling is ever reinstated the
 * tracking is already there.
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
