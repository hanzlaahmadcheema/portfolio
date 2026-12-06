import { getCaseStudy } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return Response.json({ error: "Project not found" }, { status: 404 });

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
