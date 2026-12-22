type JsonLdData = Record<string, unknown> | Record<string, unknown>[];

/**
 * Renders a JSON-LD structured-data block. Safe for server components.
 */
export default function JsonLd({ data }: { data: JsonLdData }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
