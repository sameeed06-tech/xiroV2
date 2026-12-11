type JsonLdProps = { data: Record<string, unknown> | Record<string, unknown>[] };

/** Renders schema.org JSON-LD. Only pass data that is accurate and visible on the page. */
export function JsonLd({ data }: JsonLdProps) {
  const payload = Array.isArray(data)
    ? { "@context": "https://schema.org", "@graph": data }
    : { "@context": "https://schema.org", ...data };
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped so content cannot close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload).replace(/</g, "\\u003c") }}
    />
  );
}
