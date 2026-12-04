import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const LAST_CONTENT_UPDATE = "2026-12-04";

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
  ];
}
