import { SITE_URL } from "@/lib/seo";

/**
 * RFC 9727 API Catalog endpoint linking the OpenAPI specification,
 * human-readable API docs, llms.txt index, and primary JSON endpoints.
 */
export function GET() {
  const catalog = {
    linkset: [
      {
        anchor: `${SITE_URL}/api`,
        "service-desc": [
          {
            href: `${SITE_URL}/openapi.json`,
            type: "application/openapi+json",
          },
        ],
        "service-doc": [
          {
            href: `${SITE_URL}/docs`,
            type: "text/html",
          },
        ],
        "service-meta": [
          {
            href: `${SITE_URL}/llms.txt`,
            type: "text/markdown",
          },
        ],
        item: [
          {
            href: `${SITE_URL}/api/profile`,
            type: "application/json",
          },
          {
            href: `${SITE_URL}/api/projects`,
            type: "application/json",
          },
        ],
      },
    ],
  };

  return new Response(JSON.stringify(catalog, null, 2), {
    status: 200,
    headers: {
      "Content-Type":
        'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"; charset=utf-8',
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
