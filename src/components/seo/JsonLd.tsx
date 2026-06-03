type JsonLdData = Record<string, unknown>;

/**
 * Renders a JSON-LD structured-data script. Server component - safe to embed
 * directly in pages and layouts.
 */
export function JsonLd({ data }: { data: JsonLdData | JsonLdData[] }) {
  return (
    <script
      type="application/ld+json"
      // Structured data is generated from trusted, in-repo content only.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
