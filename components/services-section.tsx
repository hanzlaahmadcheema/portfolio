import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/content";

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-heading" className="py-12 sm:py-16 space-y-8">
      <header className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <p className="text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
          Services // Ways to work together
        </p>
        <h2
          id="services-heading"
          className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mt-1"
        >
          Engineering Services
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-2xl leading-relaxed">
          Project work starts by clarifying the users, operating constraints, and failure cases.
          These service pages outline the kinds of systems I build and the deliverables a team can
          expect.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {SERVICES.map((service) => (
          <article
            key={service.slug}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0B101D] p-5 sm:p-6 space-y-3"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{service.title}</h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {service.summary}
            </p>
            <Link
              href={`/services/${service.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 dark:text-cyan-300 hover:underline"
            >
              View approach <ArrowRight className="w-4 h-4" />
            </Link>
          </article>
        ))}
      </div>
      <p className="text-sm">
        <Link
          href="/services"
          className="font-semibold text-sky-700 dark:text-cyan-300 hover:underline"
        >
          View all services →
        </Link>
      </p>
    </section>
  );
}
