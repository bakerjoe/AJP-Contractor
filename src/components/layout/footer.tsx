import Link from "next/link";
import { site, towns } from "@/lib/site";
import { Logo } from "@/components/site/logo";
import { CookiePreferencesButton } from "@/components/layout/cookie-preferences-button";

const footerLinkClass = "text-on-navy-4 hover:text-white transition-colors";

/**
 * Build credit. Kept out of `site.ts` on purpose — that file is AJP's own
 * details, and this is the agency's.
 */
const builtBy = {
  name: "Built By Baker",
  url: "https://www.builtbybaker.co.uk",
} as const;

/**
 * The footer carries the site's internal linking. Every page is reachable from
 * here, which is how crawlers find the deeper service pages and how the towns
 * strip signals the service area on every single page.
 */
const columns = [
  {
    heading: "Services",
    links: [
      { label: "Silicone render", href: "/services/silicone-render" },
      { label: "Monocouche render", href: "/services/monocouche-render" },
      { label: "Smooth render", href: "/services/smooth-render" },
      { label: "Brickwork & walls", href: "/services/brickwork" },
      { label: "All services", href: "/services" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Gallery", href: "/gallery" },
      { label: "Reviews", href: "/reviews" },
      { label: "Areas we cover", href: "/areas-we-cover" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-navy-deep text-on-navy-4">
      <div className="container-1200 pt-[60px] pb-[30px]">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-11 nav:grid-cols-2 wide:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo variant="footer" className="mb-4" />
            <p className="max-w-[300px] text-[14px] leading-[1.6]">
              Specialist rendering and brickwork across Cheshire, South
              Manchester and the North West.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h2 className="mb-4 text-[13px] font-sans font-bold uppercase tracking-[0.1em] text-white">
                {col.heading}
              </h2>
              <div className="flex flex-col gap-[9px] text-[14px]">
                {col.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={footerLinkClass}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <div>
            <h2 className="mb-4 text-[13px] font-sans font-bold uppercase tracking-[0.1em] text-white">
              Contact
            </h2>
            <div className="flex flex-col gap-[9px] text-[14px]">
              {/* Form first — it is the route the client wants enquiries to
                  take, and the only one that arrives with photos attached. */}
              <Link href="/contact" className={footerLinkClass}>
                Request a quotation
              </Link>
              <a href={site.emailHref} className={footerLinkClass}>
                {site.email}
              </a>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={footerLinkClass}
              >
                WhatsApp us
              </a>
            </div>
          </div>
        </div>

        {/* Coverage strip — reinforces the service area sitewide. */}
        <div className="border-b border-white/10 py-[22px] text-[13px] leading-[1.9] text-[#7386a0]">
          <span className="text-on-navy-4">Also covering: </span>
          {towns.join(" · ")}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 pt-[22px] text-[13px] text-[#7386a0]">
          {/* Each part wraps as a unit, so the credit never breaks mid-phrase
              when the copyright line runs out of room on a phone. */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span className="whitespace-nowrap">
              Made by{" "}
              <a
                href={builtBy.url}
                target="_blank"
                rel="noopener noreferrer"
                className={footerLinkClass}
              >
                {builtBy.name}
              </a>
            </span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <Link href="/privacy" className={footerLinkClass}>
              Privacy &amp; cookies
            </Link>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <CookiePreferencesButton className={footerLinkClass} />
          </div>
          <span>{site.serviceArea.join(" · ")}</span>
        </div>
      </div>
    </footer>
  );
}
