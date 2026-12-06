import type { Metadata } from "next";
import Link from "next/link";
import { AskMyPortfolio } from "@/components/ask-my-portfolio";
import { buildPageMetadata } from "@/lib/seo";
import { Footer } from "@/components/footer";

export const metadata: Metadata = buildPageMetadata({
  title: "Ask My Portfolio",
  description: "Search Hanzla Ahmad's projects, skills, and engineering services with a private local portfolio assistant.",
  canonical: "/ask-my-portfolio",
});

export default function AskMyPortfolioPage() {
  return <main className="min-h-screen bg-slate-50 dark:bg-[#070A11] py-10 sm:py-14"><div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8"><nav aria-label="Breadcrumb" className="text-xs font-mono text-slate-500"><Link href="/" className="hover:text-cyan-500">Home</Link><span className="mx-2">/</span><Link href="/tools" className="hover:text-cyan-500">Tools</Link><span className="mx-2">/</span><span>Ask my portfolio</span></nav><AskMyPortfolio /><Footer /></div></main>;
}
