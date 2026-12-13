import type { NextRequest } from "next/server";
import { buildApiErrorResponse, methodNotAllowedResponse } from "@/lib/api-error";
import { CASE_STUDIES } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";

export function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const category = searchParams.get("category")?.trim().toLowerCase() ?? "";
  const technology = searchParams.get("technology")?.trim().toLowerCase() ?? "";
  const limitParam = searchParams.get("limit");

  let limit: number | null = null;
  if (limitParam !== null) {
    if (!/^\d+$/.test(limitParam)) {
      return buildApiErrorResponse({
        status: 400,
        code: "INVALID_QUERY_PARAMETER",
        message: `Invalid "limit" parameter "${limitParam}". Expected an integer between 1 and 50.`,
        hint: "Pass a positive integer such as ?limit=5 or omit the limit parameter.",
        path: request.nextUrl.pathname,
        details: { parameter: "limit", received: limitParam, min: 1, max: 50 },
      });
    }
    const parsed = Number.parseInt(limitParam, 10);
    if (parsed < 1 || parsed > 50) {
      return buildApiErrorResponse({
        status: 400,
        code: "INVALID_QUERY_PARAMETER",
        message: `Parameter "limit" (${parsed}) is out of range (1 to 50).`,
        hint: "Use a limit between 1 and 50, for example ?limit=10.",
        path: request.nextUrl.pathname,
        details: { parameter: "limit", received: parsed, min: 1, max: 50 },
      });
    }
    limit = parsed;
  }

  let filtered = CASE_STUDIES;
  if (category) {
    filtered = filtered.filter(({ project }) =>
      project.category.toLowerCase().includes(category),
    );
  }
  if (technology) {
    filtered = filtered.filter(({ project }) =>
      project.technologies.some((tech) => tech.toLowerCase().includes(technology)),
    );
  }
  if (limit !== null) {
    filtered = filtered.slice(0, limit);
  }

  return Response.json({
    schemaVersion: "1.0",
    type: "ItemList",
    name: "Featured engineering projects by Hanzla Ahmad",
    url: `${SITE_URL}/case-studies`,
    itemCount: filtered.length,
    projects: filtered.map(({ slug, project }) => ({
      slug,
      name: project.title,
      description: project.description,
      category: project.category,
      date: project.dates,
      technologies: project.technologies,
      documentedSignals: project.proofPoints ?? [],
      architecture: project.architecture ?? null,
      caseStudy: `${SITE_URL}/case-studies/${slug}`,
      links: project.links.map(({ type, href }) => ({ type, url: href })),
    })),
  }, {
    headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" },
  });
}

function handleUnsupportedMethod(request: Request) {
  return methodNotAllowedResponse(request.method, ["GET", "HEAD", "OPTIONS"], "/api/projects");
}

export const POST = handleUnsupportedMethod;
export const PUT = handleUnsupportedMethod;
export const PATCH = handleUnsupportedMethod;
export const DELETE = handleUnsupportedMethod;
