import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { CASE_STUDIES, getCaseStudy } from "@/lib/content";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";
import { Footer } from "@/components/footer";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CASE_STUDIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Case study not found" };
  return buildPageMetadata({
    title: `${study.project.title} — Case Study`,
    description: study.project.description,
    canonical: `/case-studies/${slug}`,
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const { project } = study;
  const articleUrl = `${SITE_URL}/case-studies/${slug}`;

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#070A11] text-slate-900 dark:text-slate-100 py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <nav aria-label="Breadcrumb" className="text-xs font-mono text-slate-500">
          <Link href="/" className="hover:text-cyan-500">Home</Link><span className="mx-2">/</span>
          <Link href="/case-studies" className="hover:text-cyan-500">Case studies</Link><span className="mx-2">/</span><span>{project.title}</span>
        </nav>
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "SoftwareSourceCode",
          "@id": `${articleUrl}#project`,
          name: project.title,
          description: project.description,
          dateCreated: project.dates,
          programmingLanguage: project.technologies,
          author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Hanzla Ahmad" },
          url: articleUrl,
          codeRepository: project.links.find((link) => link.type.toLowerCase().includes("source"))?.href,
        }} />
        <header className="border-b border-slate-200 dark:border-slate-800 pb-7 space-y-4">
          <div className="flex flex-wrap gap-2 text-[11px] font-mono uppercase tracking-wide text-cyan-700 dark:text-cyan-300">
            <span>{project.category}</span><span>·</span><span>{project.dates}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight">{project.title}</h1>
          <p className="max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            {project.technologies.map((technology) => <span key={technology} className="rounded-full border border-slate-200 dark:border-slate-700 px-3 py-1 text-xs font-mono">{technology}</span>)}
          </div>
        </header>

        <section aria-labelledby="system-design" className="space-y-4">
          <h2 id="system-design" className="text-xl font-bold">System design</h2>
          {project.architecture ? (
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ["Architecture", project.architecture.summary],
                ["Tradeoffs", project.architecture.tradeoffs],
                ["Stack choices", project.architecture.stackChoice],
              ].map(([label, value]) => (
                <article key={label} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0B101D] p-4">
                  <h3 className="text-sm font-semibold text-cyan-700 dark:text-cyan-300">{label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{value}</p>
                </article>
              ))}
            </div>
          ) : <p className="text-sm text-slate-600 dark:text-slate-400">Detailed architecture notes are not available for this project yet.</p>}
        </section>

        {project.proofPoints?.length ? (
          <section aria-labelledby="evidence" className="space-y-3">
            <h2 id="evidence" className="text-xl font-bold">Documented project signals</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {project.proofPoints.map((point) => <li key={point} className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-[#0B101D] px-4 py-3 text-sm">{point}</li>)}
            </ul>
            <p className="text-xs leading-relaxed text-slate-500">These describe implemented features and architecture. No independently measured performance or business-impact figures are claimed here.</p>
          </section>
        ) : null}

        <section aria-labelledby="project-links" className="space-y-3">
          <h2 id="project-links" className="text-xl font-bold">Project links</h2>
          <div className="flex flex-wrap gap-3">
            {project.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2 text-sm font-semibold hover:border-cyan-500"><span>{link.type}</span><ExternalLink className="w-4 h-4" /></a>)}
            <Link href="/services" className="inline-flex items-center gap-2 rounded-lg bg-sky-700 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-600">Related engineering services <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </section>
        <div className="flex flex-wrap gap-4 border-t border-slate-200 dark:border-slate-800 pt-5 text-sm">
          <Link href="/case-studies" className="inline-flex items-center gap-2 text-sky-700 dark:text-cyan-300 hover:underline"><ArrowLeft className="w-4 h-4" /> All case studies</Link>
          <Link href="/#contact" className="text-sky-700 dark:text-cyan-300 hover:underline">Discuss a similar project</Link>
        </div>
        <Footer />
      </div>
    </main>
  );
}
