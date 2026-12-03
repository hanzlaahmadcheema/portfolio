import React from "react";

interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Renders sanitized Schema.org JSON-LD inside a native script element.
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
