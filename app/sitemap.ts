import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { ARTICLES, CASE_STUDIES, SERVICES } from "@/lib/content";

const LAST_CONTENT_UPDATE = "2026-12-13";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: LAST_CONTENT_UPDATE,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: LAST_CONTENT_UPDATE,
    },
    {
      url: `${SITE_URL}/resume`,
      lastModified: LAST_CONTENT_UPDATE,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: LAST_CONTENT_UPDATE,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: LAST_CONTENT_UPDATE,
    },
    {
      url: `${SITE_URL}/docs`,
      lastModified: LAST_CONTENT_UPDATE,
    },
    {
      url: `${SITE_URL}/case-studies`,
      lastModified: LAST_CONTENT_UPDATE,
    },
    ...CASE_STUDIES.map(({ slug }) => ({
      url: `${SITE_URL}/case-studies/${slug}`,
      lastModified: LAST_CONTENT_UPDATE,
    })),
    {
      url: `${SITE_URL}/services`,
      lastModified: LAST_CONTENT_UPDATE,
    },
    ...SERVICES.map(({ slug }) => ({
      url: `${SITE_URL}/services/${slug}`,
      lastModified: LAST_CONTENT_UPDATE,
    })),
    {
      url: `${SITE_URL}/articles`,
      lastModified: LAST_CONTENT_UPDATE,
    },
    ...ARTICLES.map(({ slug, publishedAt }) => ({
      url: `${SITE_URL}/articles/${slug}`,
      lastModified: publishedAt,
    })),
    ...["tools", "ask-my-portfolio", "job-matcher", "engineering-graph", "engineering-playground"].map((path) => ({
      url: `${SITE_URL}/${path}`,
      lastModified: LAST_CONTENT_UPDATE,
    })),
  ];
}
