import { methodNotAllowedResponse } from "@/lib/api-error";
import { DATA } from "@/data/resume";
import { SITE_URL } from "@/lib/seo";

export function GET() {
  return Response.json({
    schemaVersion: "1.0",
    type: "Person",
    name: DATA.name,
    alternateName: DATA.alias,
    headline: DATA.headline,
    summary: DATA.overview,
    url: SITE_URL,
    location: DATA.location,
    contact: {
      email: DATA.contact.email,
      phone: DATA.contact.tel,
      whatsapp: DATA.contact.whatsappUrl,
    },
    profiles: Object.fromEntries(
      Object.entries(DATA.contact.social).map(([key, profile]) => [key, profile.url]),
    ),
    skills: DATA.skills,
    services: DATA.capabilities.map(({ title, description, tags }) => ({ title, description, technologies: tags })),
    endpoints: {
      projects: `${SITE_URL}/api/projects`,
      docs: `${SITE_URL}/docs`,
      openapi: `${SITE_URL}/openapi.json`,
      apiCatalog: `${SITE_URL}/.well-known/api-catalog`,
      llms: `${SITE_URL}/llms.txt`,
      fullContext: `${SITE_URL}/llms-full.txt`,
    },
  }, {
    headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" },
  });
}

function handleUnsupportedMethod(request: Request) {
  return methodNotAllowedResponse(request.method, ["GET", "HEAD", "OPTIONS"], "/api/profile");
}

export const POST = handleUnsupportedMethod;
export const PUT = handleUnsupportedMethod;
export const PATCH = handleUnsupportedMethod;
export const DELETE = handleUnsupportedMethod;
