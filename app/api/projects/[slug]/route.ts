import { buildApiErrorResponse, methodNotAllowedResponse } from "@/lib/api-error";
import { getCaseStudy } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) {
    return buildApiErrorResponse({
      status: 404,
      code: "PROJECT_NOT_FOUND",
      message: `No featured project matched slug "${slug}".`,
      hint: "Fetch GET /api/projects to list all available project slugs.",
      path: `/api/projects/${slug}`,
      details: { slug },
    });
  }

  const { project } = study;
  return Response.json({
    schemaVersion: "1.0",
    type: "SoftwareSourceCode",
    name: project.title,
    description: project.description,
    category: project.category,
    date: project.dates,
    technologies: project.technologies,
    documentedSignals: project.proofPoints ?? [],
    architecture: project.architecture ?? null,
    url: `${SITE_URL}/case-studies/${slug}`,
    links: project.links.map(({ type, href }) => ({ type, url: href })),
  }, {
    headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" },
  });
}

async function handleUnsupportedMethod(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  return methodNotAllowedResponse(
    request.method,
    ["GET", "HEAD", "OPTIONS"],
    `/api/projects/${slug}`,
  );
}

export const POST = handleUnsupportedMethod;
export const PUT = handleUnsupportedMethod;
export const PATCH = handleUnsupportedMethod;
export const DELETE = handleUnsupportedMethod;
