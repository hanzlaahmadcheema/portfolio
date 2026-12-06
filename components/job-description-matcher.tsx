"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { DATA } from "@/data/resume";
import { CASE_STUDIES } from "@/lib/content";

const STOP_WORDS = new Set(["the", "and", "for", "with", "from", "that", "this", "you", "your", "are", "our", "will", "have", "has", "into", "who", "what", "when", "where", "how", "can", "not", "all", "any", "use", "using", "years", "year", "work", "team", "role", "ability", "experience", "required", "preferred", "strong", "skills", "plus"]);

function tokenize(value: string): string[] {
  return [...new Set(value.toLowerCase().match(/[a-z0-9+#.]+/g) ?? [])]
    .filter((term) => term.length > 2 && !STOP_WORDS.has(term));
}

export function JobDescriptionMatcher() {
  const [description, setDescription] = useState("");
  const jobTerms = useMemo(() => tokenize(description), [description]);
  const evidence = useMemo(() => {
    const items = [
      ...DATA.skills.map((skill) => ({ title: skill, text: skill, href: "/resume", kind: "Skill" })),
      ...DATA.capabilities.map((capability) => ({ title: capability.title, text: [capability.title, capability.description, ...capability.tags, ...capability.deliverables].join(" "), href: "/services", kind: "Capability" })),
      ...CASE_STUDIES.map(({ slug, project }) => ({ title: project.title, text: [project.title, project.description, ...project.technologies, ...(project.proofPoints ?? [])].join(" "), href: `/case-studies/${slug}`, kind: "Project" })),
    ];
    return items;
  }, []);
  const matching = jobTerms.length
    ? evidence.map((item) => ({ ...item, hits: jobTerms.filter((term) => item.text.toLowerCase().includes(term)) }))
        .filter((item) => item.hits.length > 0)
        .sort((a, b) => b.hits.length - a.hits.length)
    : [];
  const matchedTerms = new Set(matching.flatMap((item) => item.hits));
  const score = jobTerms.length ? Math.round((matchedTerms.size / jobTerms.length) * 100) : 0;
  const missing = jobTerms.filter((term) => !matchedTerms.has(term));

  return (
    <section className="space-y-5" aria-labelledby="matcher-heading">
      <div>
        <p className="text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400">Local comparison tool</p>
        <h2 id="matcher-heading" className="mt-1 text-2xl font-bold">Job description matcher</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Paste a role description to compare its terms with the published skills, services, and project evidence. Text stays in this browser and is not uploaded.</p>
      </div>
      <label htmlFor="job-description" className="sr-only">Job description</label>
      <textarea id="job-description" value={description} onChange={(event) => setDescription(event.target.value)} rows={8} placeholder="Paste a job description or project brief…" className="w-full rounded-xl border border-slate-300 bg-white p-4 text-sm leading-relaxed dark:border-slate-700 dark:bg-slate-900" />
      {jobTerms.length > 0 && <div aria-live="polite" className="space-y-5">
        <div className="rounded-xl border border-cyan-200 bg-cyan-50 p-4 dark:border-cyan-900 dark:bg-cyan-950/30">
          <p className="text-xs font-mono uppercase tracking-wider text-cyan-800 dark:text-cyan-300">Keyword coverage heuristic</p>
          <p className="mt-1 text-3xl font-bold">{score}%</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">Share of distinct non-common terms that appear in the portfolio evidence. This is not a hiring recommendation or an assessment of qualification.</p>
        </div>
        <section className="space-y-3">
          <h3 className="font-semibold">Relevant evidence</h3>
          {matching.slice(0, 8).map((item) => <article key={`${item.kind}-${item.title}`} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0B101D]">
            <p className="text-[11px] font-mono text-cyan-700 dark:text-cyan-300">{item.kind} · {item.hits.length} matching terms</p>
            <Link href={item.href} className="mt-1 inline-block font-semibold hover:text-cyan-600">{item.title}</Link>
            <p className="mt-1 text-xs text-slate-500">{item.hits.join(", ")}</p>
          </article>)}
          {!matching.length && <p className="text-sm text-slate-600 dark:text-slate-400">No portfolio terms matched yet. Try a description with concrete technologies or responsibilities.</p>}
        </section>
        <section>
          <h3 className="font-semibold">Terms not found in the portfolio text</h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{missing.length ? missing.slice(0, 30).join(", ") : "All extracted terms appear in the published portfolio text."}</p>
        </section>
      </div>}
    </section>
  );
}
