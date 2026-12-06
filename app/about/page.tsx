import type { Metadata } from "next";
import Link from "next/link";
import { DATA } from "@/data/resume";
import { ARCHIVE_PROJECTS } from "@/data/archive";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";
import { Footer } from "@/components/footer";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "Engineering background, freelance delivery model, and technical practice of Hanzla Ahmad — Full-Stack & AI Developer.",
  canonical: `${SITE_URL}/about`,
  ogType: "profile",
});

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#0B0F17] text-slate-900 dark:text-slate-100 py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <nav aria-label="Breadcrumb" className="text-xs font-mono text-slate-500">
          <Link href="/" className="hover:text-emerald-600 dark:hover:text-emerald-400">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-slate-800 dark:text-slate-200">About</span>
        </nav>

        <header className="space-y-3 border-b border-slate-200 dark:border-slate-800 pb-6">
          <p className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Engineering Practice &amp; Background
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            About {DATA.name}
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-400">
            {DATA.headline} · Based in {DATA.location} (Remote Worldwide)
          </p>
        </header>

        <section className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Who I Am &amp; What I Build
          </h2>
          {DATA.overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            Across {ARCHIVE_PROJECTS.length} public and production repositories, my work spans
            Next.js and TypeScript web applications, AI workflows with
            structured tool calling, headless Linux automation daemons, and custom cross-platform
            applications built with Flutter.
          </p>
        </section>

        <section className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            How Freelance &amp; Contract Engagements Work
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Discovery &amp; Architecture:</strong> Clear technical scoping, milestone
              breakdown, and stack selection before writing production code.
            </li>
            <li>
              <strong>Async-First Execution:</strong> Regular progress updates, preview
              deployments, and clean pull requests aligned with US, EU, and MENA timezones.
            </li>
            <li>
              <strong>Production Standards:</strong> Type-safe TypeScript, automated checks,
              Core Web Vitals optimization, and maintainable documentation.
            </li>
          </ul>
        </section>

        <section className="space-y-3 border-t border-slate-200 dark:border-slate-800 pt-6 text-sm text-slate-600 dark:text-slate-400">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Direct Links &amp; Verification
          </h2>
          <div className="flex flex-wrap gap-4 font-mono text-xs">
            <Link href="/resume" className="underline hover:text-emerald-500">
              Online Resume
            </Link>
            <Link href="/projects" className="underline hover:text-emerald-500">
              Projects Archive
            </Link>
            <a href={`mailto:${DATA.contact.email}`} className="underline hover:text-emerald-500">
              {DATA.contact.email}
            </a>
            <a href="/llms.txt" className="underline hover:text-emerald-500">
              /llms.txt
            </a>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
