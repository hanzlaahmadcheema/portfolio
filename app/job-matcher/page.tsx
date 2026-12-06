import type { Metadata } from "next";
import Link from "next/link";
import { JobDescriptionMatcher } from "@/components/job-description-matcher";
import { buildPageMetadata } from "@/lib/seo";
import { Footer } from "@/components/footer";

export const metadata: Metadata = buildPageMetadata({
  title: "Job Description Matcher",
  description: "Privately compare a job description with Hanzla Ahmad's published engineering skills and project evidence.",
  canonical: "/job-matcher",
});

export default function JobMatcherPage() {
  return <main className="min-h-screen bg-slate-50 dark:bg-[#070A11] py-10 sm:py-14"><div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8"><nav aria-label="Breadcrumb" className="text-xs font-mono text-slate-500"><Link href="/" className="hover:text-cyan-500">Home</Link><span className="mx-2">/</span><Link href="/tools" className="hover:text-cyan-500">Tools</Link><span className="mx-2">/</span><span>Job matcher</span></nav><JobDescriptionMatcher /><Footer /></div></main>;
}
