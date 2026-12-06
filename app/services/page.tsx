import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { Footer } from "@/components/footer";

export const metadata: Metadata = buildPageMetadata({
  title: "Engineering Services — Next.js, AI Automation & Linux Systems | Hanzla Ahmad",
  description:
    "Freelance engineering services from Hanzla Ahmad: Next.js web platforms, AI workflows and automation, Linux daemons and IPC, and retail operations systems — fixed-scope builds and embedded contracts, remote worldwide.",
  canonical: "/services",
  ogTitle: "Engineering Services — Next.js, AI Automation & Linux Systems",
});

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#070A11] text-slate-900 dark:text-slate-100 py-10 sm:py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <nav aria-label="Breadcrumb" className="text-xs font-mono text-slate-500"><Link href="/" className="hover:text-cyan-500">Home</Link><span className="mx-2">/</span><span>Services</span></nav>
        <header className="border-b border-slate-200 dark:border-slate-800 pb-6">
          <p className="text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400">Ways to work together</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold">Engineering services</h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">Project work starts by clarifying the users, operating constraints, and failure cases. These service pages outline the kinds of systems I build and the deliverables a team can expect.</p>
        </header>
        <div className="grid gap-4 md:grid-cols-2">
          {SERVICES.map((service) => <article key={service.slug} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0B101D] p-5 sm:p-6 space-y-3">
            <h2 className="text-xl font-bold">{service.title}</h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{service.summary}</p>
            <Link href={`/services/${service.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 dark:text-cyan-300 hover:underline">View approach <ArrowRight className="w-4 h-4" /></Link>
          </article>)}
        </div>
        <Footer />
      </div>
    </main>
  );
}
