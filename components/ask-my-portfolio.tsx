"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { DATA } from "@/data/resume";
import { CASE_STUDIES, slugify } from "@/lib/content";

const SUGGESTIONS = [
  "How do you build Linux daemons?",
  "What AI workflow projects have you built?",
  "How do you handle inventory reconciliation?",
];

export function AskMyPortfolio() {
  const [question, setQuestion] = useState("");
  const [submitted, setSubmitted] = useState("");
  const entries = useMemo(() => [
    ...DATA.capabilities.map((capability) => ({
      title: capability.title,
      summary: capability.description,
      href: `/services/${slugify(capability.title.includes("Web Architecture") ? "web-platform-engineering" : capability.title.includes("Generative AI") ? "ai-automation" : capability.title.includes("Linux Systems") ? "linux-daemons-and-ipc" : "retail-and-data-systems")}`,
      text: [capability.title, capability.description, ...capability.deliverables, ...capability.tags].join(" "),
    })),
    ...CASE_STUDIES.map(({ slug, project }) => ({
      title: project.title,
      summary: project.description,
      href: `/case-studies/${slug}`,
      text: [project.title, project.description, ...project.technologies, ...(project.proofPoints ?? [])].join(" "),
    })),
  ], []);
  const results = submitted
    ? entries.map((entry) => {
        const queryTerms = [...new Set(submitted.toLowerCase().match(/[a-z0-9+#.]+/g) ?? [])]
          .filter((term) => term.length > 2);
        const text = entry.text.toLowerCase();
        const matchedTerms = queryTerms.filter((term) => text.includes(term));
        return { ...entry, score: matchedTerms.length, matchedTerms };
      }).filter((entry) => entry.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 5)
    : [];

  const ask = (value = question) => {
    const normalized = value.trim();
    if (!normalized) return;
    setQuestion(normalized);
    setSubmitted(normalized);
  };

  return (
    <section className="space-y-5" aria-labelledby="ask-heading">
      <div>
        <p className="text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400">Portfolio search</p>
        <h2 id="ask-heading" className="mt-1 text-2xl font-bold">Ask my portfolio</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Ask about projects, technologies, or engineering services. This private, local search ranks matching portfolio entries; it does not send your question to an AI service.</p>
      </div>
      <form onSubmit={(event) => { event.preventDefault(); ask(); }} className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="portfolio-question" className="sr-only">Ask a portfolio question</label>
        <input id="portfolio-question" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="e.g. How do you handle process recovery?" className="min-h-12 min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-4 text-sm dark:border-slate-700 dark:bg-slate-900" />
        <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-sky-700 px-5 text-sm font-semibold text-white hover:bg-sky-600"><Search className="h-4 w-4" />Search</button>
      </form>
      <div className="flex flex-wrap gap-2" aria-label="Suggested questions">
        {SUGGESTIONS.map((suggestion) => <button key={suggestion} type="button" onClick={() => ask(suggestion)} className="min-h-10 rounded-full border border-slate-300 px-3 text-xs text-slate-700 hover:border-cyan-500 dark:border-slate-700 dark:text-slate-300">{suggestion}</button>)}
      </div>
      {submitted && <div aria-live="polite" className="space-y-3">
        <h3 className="text-sm font-semibold">Results for “{submitted}”</h3>
        {results.length ? results.map((result) => <article key={result.title} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0B101D]">
          <p className="text-[11px] font-mono text-cyan-700 dark:text-cyan-300">Matched: {result.matchedTerms.join(", ")}</p>
          <h4 className="mt-1 font-semibold">{result.title}</h4>
          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{result.summary}</p>
          <Link href={result.href} className="mt-3 inline-flex items-center gap-1 text-sm text-sky-700 dark:text-cyan-300 hover:underline">Read more <ArrowRight className="h-4 w-4" /></Link>
        </article>) : <p className="rounded-xl border border-slate-200 p-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">No close match yet. Try a project name, a technology, or one of the suggested questions.</p>}
      </div>}
    </section>
  );
}
