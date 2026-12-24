import type { JsonLdObject } from '@/lib/structured-data';

/** Structured data for search engines. Renders nothing a visitor can see. */
export function JsonLd({ data }: { data: JsonLdObject }) {
  // `<` is escaped so no string in the data can close the script tag early.
  const json = JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
