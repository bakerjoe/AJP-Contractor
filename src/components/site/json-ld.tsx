/**
 * Renders a structured-data payload into the page.
 *
 * All schema objects are authored in `lib/seo.ts` — nothing user-supplied ever
 * reaches this component, so serialising with JSON.stringify is safe.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
