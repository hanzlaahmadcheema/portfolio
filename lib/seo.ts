import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import type { ArchiveProject } from "@/data/archive";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://hanzlaahmad.com"
).replace(/\/+$/, "");

export const SITE_NAME = "Hanzla Ahmad";
export const TWITTER_HANDLE = "@hanzlaahmadcheema";
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SERVICE_ID = `${SITE_URL}/#service`;

export const DEFAULT_OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Hanzla Ahmad — Freelance Full-Stack, Next.js & AI Systems Engineer",
  type: "image/png",
} as const;

export const SHARED_OPEN_GRAPH: NonNullable<Metadata["openGraph"]> = {
  siteName: SITE_NAME,
  locale: "en_US",
  type: "website",
  images: [DEFAULT_OG_IMAGE],
};

export const SHARED_TWITTER: NonNullable<Metadata["twitter"]> = {
  card: "summary_large_image",
  creator: TWITTER_HANDLE,
  images: [DEFAULT_OG_IMAGE.url],
};

interface PageMetadataOptions {
  title: string;
  description: string;
  canonical: string;
  markdownAlternate?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: "website" | "profile";
  ogImageAlt?: string;
}

/**
 * Builds consistent per-route Next.js metadata with self-referencing canonicals
 * and inherited Open Graph / Twitter fields.
 */
export function buildPageMetadata({
  title,
  description,
  canonical,
  markdownAlternate = "/llms.txt",
  ogTitle,
  ogDescription,
  ogType = "website",
  ogImageAlt,
}: PageMetadataOptions): Metadata {
  const resolvedOgTitle = ogTitle ?? `${title} | ${SITE_NAME}`;
  const resolvedOgDescription = ogDescription ?? description;

  return {
    title,
    description,
    alternates: {
      canonical,
      types: {
        "text/markdown": markdownAlternate,
      },
    },
    openGraph: {
      ...SHARED_OPEN_GRAPH,
      type: ogType,
      url: canonical,
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [
        {
          ...DEFAULT_OG_IMAGE,
          alt: ogImageAlt ?? DEFAULT_OG_IMAGE.alt,
        },
      ],
    },
    twitter: {
      ...SHARED_TWITTER,
      title: resolvedOgTitle,
      description: resolvedOgDescription,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

/**
 * Generates the linked Person, ProfessionalService, WebSite, and ProfilePage
 * JSON-LD graph tailored for freelance and contract software discovery.
 */
export function getHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: DATA.name,
        alternateName: [DATA.alias, "hanzlaahmadcheema"],
        jobTitle: "Freelance Full-Stack, Next.js & Systems Engineer",
        description:
          "Freelance Full-Stack and Systems Software Engineer building Next.js web platforms, AI agent pipelines, Linux daemons, and custom retail/POS systems.",
        url: SITE_URL,
        image: `${SITE_URL}/avatar.jpg`,
        email: `mailto:${DATA.contact.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lahore",
          addressCountry: "PK",
        },
        sameAs: [
          DATA.contact.social.GitHub.url,
          DATA.contact.social.LinkedIn.url,
        ],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Riphah International University",
        },
        worksFor: {
          "@type": "Organization",
          name: "HA Entertainment",
        },
        hasCredential: DATA.certifications.map((cert) => ({
          "@type": "EducationalOccupationalCredential",
          name: cert.name,
          recognizedBy: {
            "@type": "Organization",
            name: cert.issuer,
          },
        })),
        knowsAbout: DATA.skills,
      },
      {
        "@type": "ProfessionalService",
        "@id": SERVICE_ID,
        name: "Hanzla Ahmad — Freelance Full-Stack, Next.js & AI Engineering",
        url: SITE_URL,
        image: `${SITE_URL}/og-image.png`,
        provider: { "@id": PERSON_ID },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lahore",
          addressCountry: "PK",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: DATA.contact.email,
          url: DATA.contact.whatsappUrl,
        },
        areaServed: [
          { "@type": "Place", name: "Worldwide (Remote)" },
          { "@type": "City", name: "Lahore" },
        ],
        serviceType: [
          "Freelance Full-Stack Next.js Development",
          "Generative AI & LLM Agent Engineering",
          "Linux Backend Daemons & Automation",
          "Custom Shopify & POS Systems Development",
          "MVP & SaaS Platform Architecture",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Freelance Software Engineering Services",
          itemListElement: DATA.capabilities.map((cap) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: cap.title,
              description: cap.description,
            },
          })),
        },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#featured-systems`,
        name: "Featured Software Systems & Platforms by Hanzla Ahmad",
        numberOfItems: DATA.projects.length,
        itemListElement: DATA.projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: project.title,
            description: project.description,
            url: project.href ?? project.links[0]?.href ?? SITE_URL,
            codeRepository: project.links.find((l) =>
              l.type.toLowerCase().includes("source")
            )?.href,
            programmingLanguage: project.technologies,
            author: { "@id": PERSON_ID },
          },
        })),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE_NAME,
        alternateName: [
          "Hanzla Ahmad (Cheemæ)",
          "Hanzla Ahmad Portfolio",
          "hanzlaahmad.com",
        ],
        url: SITE_URL,
        description:
          "Hire freelance Full-Stack & Systems Engineer Hanzla Ahmad for Next.js web platforms, AI automation, Linux daemons, and custom business systems.",
        publisher: { "@id": PERSON_ID },
        author: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: "Hanzla Ahmad — Freelance Full-Stack, Next.js & AI Engineer",
        mainEntity: { "@id": PERSON_ID },
        isPartOf: { "@id": WEBSITE_ID },
      },
    ],
  };
}

/**
 * Generates CollectionPage, ItemList, and BreadcrumbList structured data for /projects.
 */
export function getProjectsJsonLd(projects: ArchiveProject[]) {
  const documentedProjects = projects.filter((p) => p.description.trim().length > 0);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/projects#collection`,
        url: `${SITE_URL}/projects`,
        name: "Freelance Case Studies & Open Source Projects | Hanzla Ahmad",
        description: `Catalog of ${projects.length} public software repositories, Next.js platforms, headless Linux daemons, and AI workflows by Hanzla Ahmad.`,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: documentedProjects.length,
          itemListElement: documentedProjects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "SoftwareSourceCode",
              name: project.name,
              description: project.description,
              codeRepository: project.url,
              ...(project.language && project.language !== "N/A"
                ? { programmingLanguage: project.language }
                : {}),
              author: { "@id": PERSON_ID },
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${SITE_URL}/projects`,
          },
        ],
      },
    ],
  };
}

/**
 * Generates ProfilePage and BreadcrumbList structured data for /resume.
 */
export function getResumeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/resume#profile`,
        url: `${SITE_URL}/resume`,
        name: "Resume — Full-Stack, Next.js & AI Engineer | Hanzla Ahmad",
        description:
          "Official ATS-compliant resume and technical experience of freelance Full-Stack & Systems Engineer Hanzla Ahmad.",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
      },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: SITE_URL,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Resume",
              item: `${SITE_URL}/resume`,
            },
          ],
        },
      ],
    };
  }

export interface FaqEntry {
  question: string;
  answer: string;
}

/**
 * Generates FAQPage JSON-LD structured data for extractable Q&A blocks.
 */
export function getFaqJsonLd(faqs: readonly FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
