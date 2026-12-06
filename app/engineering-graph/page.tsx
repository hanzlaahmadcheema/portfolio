import type { Metadata } from "next";
import Link from "next/link";
import { EngineeringGraph } from "@/components/engineering-graph";
import { buildPageMetadata } from "@/lib/seo";
import { Footer } from "@/components/footer";

export const metadata: Metadata = buildPageMetadata({
  title: "Interactive Engineering Graph",
  description: "Explore how validated inputs, execution, and persistent state connect across Hanzla Ahmad's system projects.",
  canonical: "/engineering-graph",
});

export default function EngineeringGraphPage() {
  return <main className="min-h-screen bg-slate-50 dark:bg-[#070A11] py-10 sm:py-14"><div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8"><nav aria-label="Breadcrumb" className="text-xs font-mono text-slate-500"><Link href="/" className="hover:text-cyan-500">Home</Link><span className="mx-2">/</span><Link href="/tools" className="hover:text-cyan-500">Tools</Link><span className="mx-2">/</span><span>Engineering graph</span></nav><EngineeringGraph /><Footer /></div></main>;
}
