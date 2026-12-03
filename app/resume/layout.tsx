import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { buildPageMetadata, getResumeJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Resume — Full-Stack, Next.js & AI Engineer",
  description:
    "ATS-compliant resume and technical track record of freelance Full-Stack & Systems Engineer Hanzla Ahmad (Next.js, TypeScript, Python, PostgreSQL, Linux).",
  canonical: "/resume",
  ogType: "profile",
  ogImageAlt: "Hanzla Ahmad Official Resume",
});

export default function ResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={getResumeJsonLd()} />
      {children}
    </>
  );
}
