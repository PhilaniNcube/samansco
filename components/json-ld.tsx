import type { JsonLdValue } from "@/lib/seo";

/**
 * Renders structured JSON-LD data inside a native `<script>` element with `<`
 * escaped to prevent HTML injection, following Next.js App Router guidance.
 */
export function JsonLd({ data }: { data: JsonLdValue }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
