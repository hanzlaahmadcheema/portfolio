import type { Metadata } from "next";
import Link from "next/link";
import { DATA } from "@/data/resume";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";
import { Footer } from "@/components/footer";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy policy and data handling disclosure for hanzlaahmad.com, the personal portfolio and freelance engineering site of Hanzla Ahmad.",
  canonical: `${SITE_URL}/privacy`,
});

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#0B0F17] text-slate-900 dark:text-slate-100 py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <nav aria-label="Breadcrumb" className="text-xs font-mono text-slate-500">
          <Link href="/" className="hover:text-emerald-600 dark:hover:text-emerald-400">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-slate-800 dark:text-slate-200">Privacy Policy</span>
        </nav>

        <header className="space-y-3 border-b border-slate-200 dark:border-slate-800 pb-6">
          <p className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Data &amp; Privacy Disclosure
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-sm font-mono text-slate-500">
            Effective &amp; Last Updated: December 2026 · {SITE_URL}
          </p>
        </header>

        <section className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            1. Information Collection
          </h2>
          <p>
            This website (<strong>hanzlaahmad.com</strong>) is a static-first personal portfolio
            and engineering showcase operated by {DATA.name}. It does not require user accounts,
            does not sell personal data, and does not run third-party advertising trackers.
          </p>

          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            2. Direct Inquiries &amp; Communications
          </h2>
          <p>
            If you contact {DATA.name} directly via email ({DATA.contact.email}), WhatsApp, or
            LinkedIn for freelance, contract, or full-time engineering inquiries, your message
            and contact details are used solely to evaluate and respond to your inquiry.
          </p>

          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            3. Server Logs &amp; Performance Telemetry
          </h2>
          <p>
            Standard hosting infrastructure may temporarily process request metadata for
            reliability and security. Vercel Web Analytics and Speed Insights are enabled for
            the project and integrated in the site code. After this version is deployed, Web
            Analytics can collect page views and limited interaction events: contact channel and
            audience, successful inquiry category, and resume file format. These events do not
            include names, email addresses, message contents, or job descriptions. Speed Insights
            collects performance measurements, including Core Web Vitals, from site visits.
          </p>

          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            4. Contact for Privacy Requests
          </h2>
          <p>
            For any questions regarding this policy or to request deletion of prior direct
            correspondence, email{" "}
            <a href={`mailto:${DATA.contact.email}`} className="underline hover:text-emerald-500">
              {DATA.contact.email}
            </a>
            .
          </p>
        </section>

        <Footer />
      </div>
    </main>
  );
}
