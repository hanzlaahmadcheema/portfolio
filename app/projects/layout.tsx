import type { Metadata } from "next";
import { ARCHIVE_PROJECTS } from "@/data/archive";
import { JsonLd } from "@/components/json-ld";
import { buildPageMetadata, getProjectsJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Freelance Case Studies & Open Source Projects",
  description: `Explore ${ARCHIVE_PROJECTS.length} production Next.js platforms, AI agent pipelines, Linux daemons, and custom retail systems built by freelance engineer Hanzla Ahmad.`,
  canonical: "/projects",
  ogImageAlt: "Hanzla Ahmad — Freelance Case Studies & Open Source Projects",
});

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={getProjectsJsonLd(ARCHIVE_PROJECTS)} />
      {children}
    </>
  );
}
