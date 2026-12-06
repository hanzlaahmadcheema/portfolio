import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageSquareText, Network, ScanSearch, TerminalSquare } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { Footer } from "@/components/footer";

export const metadata: Metadata = buildPageMetadata({
  title: "Interactive Engineering Tools",
  description:
    "Explore local-first tools for asking about the portfolio, matching a job description, navigating system architecture, and testing inventory reconciliation.",
  canonical: "/tools",
});

const TOOLS = [
  { href: "/ask-my-portfolio", title: "Ask my portfolio", detail: "Search project and service evidence with a natural-language question.", Icon: MessageSquareText },
  { href: "/job-matcher", title: "Job description matcher", detail: "Compare a role description with published skills and project evidence.", Icon: ScanSearch },
  { href: "/engineering-graph", title: "Engineering graph", detail: "Explore relationships between inputs, validation, process control, and state.", Icon: Network },
  { href: "/engineering-playground", title: "Engineering playground", detail: "Experiment with a stock-reconciliation invariant in the browser.", Icon: TerminalSquare },
];

export default function ToolsPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#070A11] text-slate-900 dark:text-slate-100 py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <nav aria-label="Breadcrumb" className="text-xs font-mono text-slate-500"><Link href="/" className="hover:text-cyan-500">Home</Link><span className="mx-2">/</span><span>Tools</span></nav>
        <header className="border-b border-slate-200 dark:border-slate-800 pb-6">
          <p className="text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400">Explore by doing</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold">Interactive engineering tools</h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">Small, transparent demos of how I organize portfolio information and reason about operational systems. Inputs stay in the browser.</p>
        </header>
        <div className="grid gap-4 sm:grid-cols-2">
          {TOOLS.map(({ href, title, detail, Icon }) => <Link key={href} href={href} className="group rounded-2xl border border-slate-200 bg-white/80 p-5 transition hover:border-cyan-500 dark:border-slate-800 dark:bg-[#0B101D] sm:p-6">
            <Icon className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
            <h2 className="mt-4 text-lg font-bold">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{detail}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 dark:text-cyan-300">Open tool <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          </Link>)}
        </div>
        <Footer />
      </div>
    </main>
  );
}
