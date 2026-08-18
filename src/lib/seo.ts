import type { Metadata } from "next";
import { site } from "@/lib/site";

/**
 * SEO helpers.
 *
 * Every page calls `pageMetadata()` so titles, descriptions, canonicals and
 * Open Graph tags stay consistent, and renders one or more JSON-LD blocks via
 * `<JsonLd>` so Google can read the business, service and FAQ data directly.
 */

export function pageMetadata({
  title,
  description,
  path,
  keywords,
}: {
  /** Page title *without* the site suffix — the layout template appends it. */
  title: string;
  description: string;
  /** Route path, e.g. "/services/silicone-render". */
  path: string;
  keywords?: string[];
}): Metadata {
  const url = `${site.url}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url,
      siteName: site.name,
      locale: "en_GB",
      type: "website",
    },
  };
}

/**
 * The core business entity. Emitted once, in the root layout, with a stable
 * `@id` that the per-page Service schemas point back at via `provider`.
 */
export const businessId = `${site.url}/#business`;

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": businessId,
    name: site.name,
    description:
      "Specialist rendering and brickwork contractors covering Cheshire, South Manchester, Wirral, Liverpool, Wigan, Chester and North Wales.",
    url: site.url,
    // No `telephone`. The client withdrew the phone route from the site, and
    // publishing it here would put a call button back into search results.
    // The Google Business Profile carries the number independently.
    email: site.email,
    priceRange: "££",
    address: {
      "@type": "PostalAddress",
      addressRegion: "Cheshire",
      addressCountry: "GB",
    },
    areaServed: site.serviceArea.map((area) => ({
      "@type": "AdministrativeArea",
      name: area,
    })),
    sameAs: [site.googleReviewsUrl, site.checkatradeUrl],
    knowsAbout: [
      "Silicone render",
      "Monocouche render",
      "Traditional sand and cement render",
      "Boundary walls",
      "Garden walls",
      "Brick entrance pillars",
      "Extension brick and blockwork",
    ],
  };
}

/** Per-service page schema, linked to the business entity. */
export function serviceSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    url: `${site.url}${path}`,
    provider: { "@id": businessId },
    areaServed: site.serviceArea.map((area) => ({
      "@type": "AdministrativeArea",
      name: area,
    })),
  };
}

/** Breadcrumb trail. Pass the crumbs *after* Home. */
export function breadcrumbSchema(crumbs: { name: string; path: string }[]) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: `${site.url}${crumb.path === "/" ? "" : crumb.path}`,
    })),
  };
}

/** FAQ rich-result schema. Must match the FAQs visible on the page. */
export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}
