import { site } from "@/lib/site";

/**
 * A sitemap index that points at the real sitemap — i.e. a second, distinct URL
 * for the same underlying data.
 *
 * This exists to work around Search Console, not to add anything Google can't
 * already reach. `/sitemap.xml` has been stuck on "Sitemap could not be read"
 * since launch despite being demonstrably fine: it returns 200 with valid
 * `application/xml`, validates against the sitemaps.org XSD, and Crawl Stats
 * records no 4xx or 5xx against the site at all. Google's verdict appears to be
 * cached against that URL — removing and resubmitting it doesn't clear it.
 *
 * A URL Google has never seen carries no such verdict, so submitting THIS path
 * gets a fresh fetch. If it reads, the sitemap was never the problem and this
 * file can stay as the submitted entry indefinitely (a single-child index is
 * valid and is what most CMSs emit anyway). If it also fails, the cause is
 * something upstream of the file and this rules the file out.
 *
 * `/sitemap.xml` is deliberately left untouched and is still what `robots.ts`
 * advertises — organic discovery already works through it.
 */

/**
 * Prerender at build time rather than per request. The sitemap this points at
 * is itself static, so there is nothing here to compute at runtime, and a
 * static file is what Vercel's edge cache serves best.
 */
export const dynamic = "force-static";

/**
 * `<lastmod>` is optional on an index entry and is omitted on purpose: it would
 * be a build timestamp, not a content date, so it would churn on every deploy
 * and tell Google nothing true.
 */
export function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<sitemap>
<loc>${site.url}/sitemap.xml</loc>
</sitemap>
</sitemapindex>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
