import type { Metadata } from "next";
import React from "react";
import { HeroSection } from "@/components/hero-section";
import { CapabilitiesSection } from "@/components/capabilities-section";
import { ProjectsSection } from "@/components/projects-section";
import { HiringSection } from "@/components/hiring-section";
import { ExperienceSection } from "@/components/experience-section";
import { ContactSection } from "@/components/contact-section";
import { DiscoveryLinks } from "@/components/discovery-links";
import { ServicesSection } from "@/components/services-section";
import { FloatingDock } from "@/components/floating-dock";
import { Footer } from "@/components/footer";
import { TerminalProvider } from "@/components/terminal-context";
import { JsonLd } from "@/components/json-ld";
import { buildPageMetadata, getFaqJsonLd, getHomeJsonLd } from "@/lib/seo";
import { FaqSection, PORTFOLIO_FAQS } from "@/components/faq-section";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Hanzla Ahmad — Full-Stack & AI Developer",
    description:
      "Hire Hanzla Ahmad for freelance Next.js & TypeScript web platforms, AI agent pipelines, Linux daemons, and custom POS/e-commerce systems. Remote worldwide.",
    canonical: "/",
    ogTitle: "Hanzla Ahmad — Full-Stack & AI Developer",
  }),
  title: {
    absolute: "Hanzla Ahmad — Full-Stack & AI Developer",
  },
};

export default function Home() {
  return (
    <TerminalProvider>
      <JsonLd data={getHomeJsonLd()} />
      <JsonLd data={getFaqJsonLd(PORTFOLIO_FAQS)} />
      <main className="relative min-h-screen bg-slate-50 dark:bg-[#070A11] bg-grid-pattern selection:bg-cyan-500/20 selection:text-cyan-900 dark:selection:text-cyan-300 transition-colors duration-200">
        {/* Top ambient glow */}
        <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-sky-200/30 dark:from-cyan-950/20 via-transparent to-transparent pointer-events-none -z-10" />

        {/* Main Container */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 pb-28 sm:pb-32">
          {/* Hero & Telemetry */}
          <HeroSection />

          {/* Capabilities (6 Architectural Domains) */}
          <CapabilitiesSection />

          {/* Production Proof of Work (Flagship Systems & Portals) */}
          <ProjectsSection />

          {/* Engineering Services (Project Work) */}
          <ServicesSection />

          <DiscoveryLinks />

          {/* Hiring & Engagement Guide (For HR & Project Clients) */}
          <HiringSection />

          {/* Experience Timeline */}
          <ExperienceSection />

          {/* Engagement Comparison & FAQ */}
          <FaqSection />

          {/* Contact & Connect */}
          <ContactSection />

          {/* Footer */}
          <Footer />
        </div>

        {/* Signature Floating Dock */}
        <FloatingDock />
      </main>
    </TerminalProvider>
  );
}
