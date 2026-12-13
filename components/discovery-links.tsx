import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const LINKS = [
  { href: "/case-studies", title: "Case studies", text: "Architecture, tradeoffs, and repository evidence." },
  { href: "/services", title: "Engineering services", text: "Web platforms, AI workflows, Linux services, and operations systems." },
  { href: "/articles", title: "Engineering notes", text: "Practical writeups based on documented project work." },
  { href: "/tools", title: "Interactive tools", text: "Ask, compare, explore the graph, or test a reconciliation rule." },
  { href: "/docs", title: "API & Agent Docs", text: "OpenAPI 3.0.3 spec, JSON endpoints, and structured error schemas." },
];

export function DiscoveryLinks() {
  return (
    <section aria-labelledby="discover-heading" className="py-12 sm:py-16 space-y-5">
      <header className="border-b border-slate-200 pb-4 dark:border-slate-800">
        <p className="text-xs font-mono uppercase tracking-wider text-cyan-700 dark:text-cyan-300">Explore</p>
        <h2 id="discover-heading" className="mt-1 text-2xl sm:text-3xl font-bold">Go deeper into the work</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">Read project decisions, see the service approach, or try a small interactive example.</p>
      </header>
      <div className="grid gap-3 sm:grid-cols-2">
        {LINKS.map((item) => <Link key={item.href} href={item.href} className="group rounded-xl border border-slate-200 bg-white/80 p-4 transition hover:border-cyan-500 dark:border-slate-800 dark:bg-[#0B101D]">
          <span className="flex items-center justify-between gap-3 font-semibold"><span>{item.title}</span><ArrowUpRight className="h-4 w-4 text-cyan-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
          <span className="mt-1 block text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.text}</span>
        </Link>)}
      </div>
    </section>
  );
}
