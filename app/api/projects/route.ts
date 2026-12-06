import { CASE_STUDIES } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";

export function GET() {
  return Response.json({
    schemaVersion: "1.0",
    type: "ItemList",
    name: "Featured engineering projects by Hanzla Ahmad",
    url: `${SITE_URL}/case-studies`,
    itemCount: CASE_STUDIES.length,
    projects: CASE_STUDIES.map(({ slug, project }) => ({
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
