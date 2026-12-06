import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { getCaseStudy, getService, SERVICES } from "@/lib/content";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";
import { DATA } from "@/data/resume";
import { Footer } from "@/components/footer";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service not found" };
  return buildPageMetadata({
    title: service.title,
    description: service.summary,
    canonical: `/services/${slug}`,
  });
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const serviceUrl = `${SITE_URL}/services/${service.slug}`;

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#070A11] text-slate-900 dark:text-slate-100 py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <nav aria-label="Breadcrumb" className="text-xs font-mono text-slate-500"><Link href="/" className="hover:text-cyan-500">Home</Link><span className="mx-2">/</span><Link href="/services" className="hover:text-cyan-500">Services</Link><span className="mx-2">/</span><span>{service.title}</span></nav>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", "@id": `${serviceUrl}#service`, name: service.title, description: service.summary, provider: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: DATA.name }, areaServed: "Worldwide (remote)" }} />
        <header className="border-b border-slate-200 dark:border-slate-800 pb-6 space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400">Engineering service</p>
          <h1 className="text-3xl sm:text-4xl font-bold">{service.title}</h1>
          <p className="max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-400">{service.summary}</p>
        </header>
        <section className="space-y-4" aria-label="Service approach">
          {service.description.map((paragraph) => <p key={paragraph} className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">{paragraph}</p>)}
        </section>
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0B101D] p-5 sm:p-6 space-y-4">
          <h2 className="text-xl font-bold">What the work can include</h2>
          <ul className="space-y-3">{service.deliverables.map((deliverable) => <li key={deliverable} className="flex gap-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />{deliverable}</li>)}</ul>
        </section>
        {service.projectSlugs.length > 0 && <section className="space-y-3">
          <h2 className="text-xl font-bold">Related project evidence</h2>
          <ul className="grid gap-3 sm:grid-cols-2">{service.projectSlugs.map((projectSlug) => {
            const study = getCaseStudy(projectSlug);
            if (!study) return null;
            return <li key={projectSlug}><Link href={`/case-studies/${projectSlug}`} className="flex h-full items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0B101D] p-4 text-sm font-semibold hover:border-cyan-500"><span>{study.project.title}</span><ArrowRight className="h-4 w-4 shrink-0 text-cyan-600" /></Link></li>;
          })}</ul>
        </section>}
        <section className="rounded-2xl bg-slate-900 dark:bg-slate-100 p-5 sm:p-6 text-white dark:text-slate-900 space-y-3">
          <h2 className="text-xl font-bold">Have a project in mind?</h2>
          <p className="text-sm leading-relaxed opacity-80">Share the goal, current workflow, timeline, and any technical constraints. I’ll reply with a sensible first step and questions that affect scope.</p>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${DATA.contact.email}?subject=${encodeURIComponent(`Project inquiry: ${service.title}`)}`} className="inline-flex min-h-11 items-center justify-center rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500">Email a project brief <ArrowRight className="ml-2 h-4 w-4" /></a>
            <Link href="/#contact" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-current/30 px-4 py-2 text-sm font-semibold hover:bg-white/10 dark:hover:bg-slate-900/10">Other contact options</Link>
          </div>
        </section>
        <Link href="/services" className="inline-flex items-center gap-2 text-sm text-sky-700 dark:text-cyan-300 hover:underline"><ArrowLeft className="h-4 w-4" /> All services</Link>
        <Footer />
      </div>
    </main>
  );
}
