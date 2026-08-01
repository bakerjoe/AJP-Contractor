"use client";

import { CONSENT_REOPEN_EVENT } from "@/lib/consent";

/**
 * Footer control that reopens the cookie banner.
 *
 * Withdrawing consent has to be as easy as giving it, so this lives in the
 * footer of every page rather than behind a settings page. It is a client
 * island purely so the footer itself can stay a server component — the event
 * is the whole reason `CONSENT_REOPEN_EVENT` exists.
 */
export function CookiePreferencesButton({
  className,
}: {
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(CONSENT_REOPEN_EVENT))}
      className={className}
    >
      Cookie preferences
    </button>
  );
}
