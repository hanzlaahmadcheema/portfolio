import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { ARTICLES, getArticle, getCaseStudy } from "@/lib/content";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";
import { DATA } from "@/data/resume";
import { Footer } from "@/components/footer";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ARTICLES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article not found" };
  return buildPageMetadata({
    title: article.title,
    description: article.summary,
    canonical: `/articles/${slug}`,
  });
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const articleUrl = `${SITE_URL}/articles/${article.slug}`;
  const relatedStudy = getCaseStudy(article.projectSlug);

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#070A11] text-slate-900 dark:text-slate-100 py-10 sm:py-14">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <nav aria-label="Breadcrumb" className="text-xs font-mono text-slate-500"><Link href="/" className="hover:text-cyan-500">Home</Link><span className="mx-2">/</span><Link href="/articles" className="hover:text-cyan-500">Articles</Link><span className="mx-2">/</span><span>{article.title}</span></nav>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", "@id": `${articleUrl}#article`, headline: article.title, description: article.summary, datePublished: article.publishedAt, dateModified: article.publishedAt, author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: DATA.name }, publisher: { "@type": "Person", "@id": `${SITE_URL}/#person` }, mainEntityOfPage: articleUrl, about: relatedStudy?.project.title }} />
        <header className="border-b border-slate-200 dark:border-slate-800 pb-6 space-y-3">
          <p className="text-xs font-mono text-cyan-700 dark:text-cyan-300">ENGINEERING NOTES · {article.publishedAt}</p>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight">{article.title}</h1>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">{article.summary}</p>
          <p className="text-xs text-slate-500">By {DATA.name} · Based on the documented architecture of {relatedStudy?.project.title ?? "a portfolio project"}.</p>
        </header>
        <div className="space-y-8">
          {article.sections.map((section) => <section key={section.heading} className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph} className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">{paragraph}</p>)}
            {section.bullets && <ul className="list-disc space-y-2 pl-5 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
          </section>)}
        </div>
        {relatedStudy && <aside className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0B101D] p-4">
          <p className="text-xs font-mono text-slate-500">RELATED CASE STUDY</p>
          <Link href={`/case-studies/${relatedStudy.slug}`} className="mt-2 inline-flex items-center gap-2 font-semibold text-sky-700 dark:text-cyan-300 hover:underline">{relatedStudy.project.title}<ArrowRight className="h-4 w-4" /></Link>
        </aside>}
        <Link href="/articles" className="inline-flex items-center gap-2 text-sm text-sky-700 dark:text-cyan-300 hover:underline"><ArrowLeft className="h-4 w-4" /> All articles</Link>
        <Footer />
      </article>
    </main>
  );
}
