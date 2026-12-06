import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { CASE_STUDIES } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { Footer } from "@/components/footer";

export const metadata: Metadata = buildPageMetadata({
  title: "Engineering Case Studies",
  description:
    "Architecture decisions, implementation details, and documented project evidence from Hanzla Ahmad's software systems.",
  canonical: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#070A11] text-slate-900 dark:text-slate-100 py-10 sm:py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <nav aria-label="Breadcrumb" className="text-xs font-mono text-slate-500">
          <Link href="/" className="hover:text-cyan-500">Home</Link><span className="mx-2">/</span><span>Case studies</span>
        </nav>
        <header className="border-b border-slate-200 dark:border-slate-800 pb-6">
          <p className="text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400">Engineering work</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold">Project case studies</h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Each case study explains the problem shape, system design, tradeoffs, and available evidence. Quantified business results are shown only when a source and measurement method are documented.
          </p>
        </header>
        <div className="grid gap-4 md:grid-cols-2">
          {CASE_STUDIES.map(({ slug, project }) => (
            <article key={slug} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0B101D] p-5 sm:p-6 space-y-3">
              <p className="text-[11px] font-mono text-cyan-700 dark:text-cyan-300">{project.category.toUpperCase()} · {project.dates}</p>
              <h2 className="text-lg font-bold">{project.title}</h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p>
              <Link href={`/case-studies/${slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 dark:text-cyan-300 hover:underline">
                Read case study <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
        <p className="flex items-center gap-2 text-xs text-slate-500"><BookOpen className="w-4 h-4" /> Source repositories are linked from each study.</p>
        <Footer />
      </div>
    </main>
  );
}
