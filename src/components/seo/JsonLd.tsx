import React from "react";

interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Renders structured JSON-LD in SSR HTML with `<` safely escaped to prevent HTML breakout.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
