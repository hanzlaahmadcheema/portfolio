import type { FaqEntry } from "@/lib/seo";

export const PORTFOLIO_FAQS: readonly FaqEntry[] = [
  {
    question: "What freelance and contract services does Hanzla Ahmad provide?",
    answer:
      "Hanzla Ahmad builds production Next.js and TypeScript web applications, AI agent pipelines and workflow automations, headless Linux background daemons, and cross-platform Flutter or Electron apps for startups, agencies, and product teams.",
  },
  {
    question: "Where is Hanzla Ahmad based, and which timezones are supported?",
    answer:
      "Based in Lahore, Pakistan (PKT / UTC+5), Hanzla works remotely with clients worldwide across US, European, and MENA timezones using overlapping collaboration hours and async-first engineering documentation.",
  },
  {
    question: "How are freelance engagements structured and scoped?",
    answer:
      "Engagements are available as embedded long-term contracts (hourly or monthly retainer) or fixed-scope milestone builds for MVPs, SaaS platforms, and AI integrations, with transparent GitHub pull requests and staging previews.",
  },
  {
    question: "What is the primary technology stack for new client projects?",
    answer:
      "The core web stack uses Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Node.js, and PostgreSQL, alongside Python and Gemini/OpenAI APIs for AI automation and Flutter or Electron for mobile and desktop builds.",
  },
  {
    question: "How can I review code quality or start a project?",
    answer:
      "You can inspect 50+ public repositories in the Projects Archive (/projects), review experience in the ATS Resume (/resume), or send a project brief via email at hanzlaahmadcheema@gmail.com or WhatsApp.",
  },
] as const;

const ENGAGEMENT_COMPARISON = [
  {
    track: "Embedded Contract Engineer",
    bestFor: "Product teams scaling an existing codebase",
    scope: "Next.js, TypeScript, APIs, performance & AI features",
    cadence: "Weekly sprints / monthly retainer",
  },
  {
    track: "MVP & SaaS Platform Build",
    bestFor: "Founders launching a new web or mobile product",
    scope: "Architecture, UI/UX, auth, database, deployment",
    cadence: "Fixed-scope milestones",
  },
  {
    track: "AI Automation & Agents",
    bestFor: "Teams automating workflows or internal ops",
    scope: "LLM tool-calling, RAG pipelines, Linux daemons",
    cadence: "Rapid prototype to production",
  },
] as const;

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-10 sm:py-12 border-t border-slate-200/80 dark:border-slate-800/80 space-y-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Scope, Stack &amp; Availability
          </p>
          <h2
            id="faq-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mt-1"
          >
            Engagement Comparison &amp; FAQ
          </h2>
        </div>
        <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
          Updated December 2026
        </p>
      </div>

      {/* Comparison Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200/90 dark:border-slate-800/80 bg-white/85 dark:bg-[#0B101D]">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/50 font-mono text-slate-700 dark:text-slate-300">
              <th className="py-3 px-4 font-semibold">Engagement Track</th>
              <th className="py-3 px-4 font-semibold">Best For</th>
              <th className="py-3 px-4 font-semibold">Typical Scope</th>
              <th className="py-3 px-4 font-semibold">Delivery Cadence</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80 text-slate-700 dark:text-slate-300">
            {ENGAGEMENT_COMPARISON.map((row) => (
              <tr key={row.track}>
                <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                  {row.track}
                </td>
                <td className="py-3 px-4">{row.bestFor}</td>
                <td className="py-3 px-4">{row.scope}</td>
                <td className="py-3 px-4 font-mono text-xs">{row.cadence}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Extractable Q&A Blocks */}
      <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PORTFOLIO_FAQS.map((item) => (
          <div
            key={item.question}
            className="p-5 rounded-2xl bg-white/85 dark:bg-[#0B101D] border border-slate-200/90 dark:border-slate-800/80 space-y-2"
          >
            <dt className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
              {item.question}
            </dt>
            <dd className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {item.answer}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
