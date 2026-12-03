import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Archive, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <main className="relative min-h-screen bg-slate-50 dark:bg-[#070A11] bg-grid-pattern flex items-center justify-center px-4">
      <div className="max-w-md w-full p-6 sm:p-8 rounded-2xl bg-white/90 dark:bg-[#0B101D] border border-slate-200 dark:border-slate-800 shadow-lg text-center space-y-5">
        <span className="text-xs font-mono font-bold text-sky-600 dark:text-cyan-400 tracking-wider">
          404 // ROUTE NOT FOUND
        </span>
        <h1 className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white">
          This page could not be found
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          The page you requested does not exist or has moved. Continue to the portfolio overview, projects archive, or resume.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2 font-mono text-xs">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white font-bold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Overview</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 transition-colors"
          >
            <Archive className="w-3.5 h-3.5" />
            <span>Projects</span>
          </Link>
          <Link
            href="/resume"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
