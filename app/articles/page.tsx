import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ARTICLES } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { Footer } from "@/components/footer";

export const metadata: Metadata = buildPageMetadata({
  title: "Engineering Articles",
  description:
    "Original engineering notes on deterministic agent systems, reconciliation workflows, and auditable operational software.",
  canonical: "/articles",
});

export default function ArticlesPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#070A11] text-slate-900 dark:text-slate-100 py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <nav aria-label="Breadcrumb" className="text-xs font-mono text-slate-500"><Link href="/" className="hover:text-cyan-500">Home</Link><span className="mx-2">/</span><span>Articles</span></nav>
        <header className="border-b border-slate-200 dark:border-slate-800 pb-6">
          <p className="text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400">Engineering notes</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold">Notes from building systems</h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">Practical design notes grounded in project architecture and repository documentation. Each article links back to the system it discusses.</p>
        </header>
        <div className="space-y-4">
          {ARTICLES.map((article) => <article key={article.slug} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0B101D] p-5 sm:p-6 space-y-3">
            <p className="text-xs font-mono text-slate-500">Published {article.publishedAt}</p>
            <h2 className="text-xl font-bold">{article.title}</h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{article.summary}</p>
            <Link href={`/articles/${article.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 dark:text-cyan-300 hover:underline">Read article <ArrowRight className="h-4 w-4" /></Link>
          </article>)}
        </div>
        <Footer />
      </div>
    </main>
  );
}
