import type { MetadataRoute } from "next";
import { getAllAttractionSlugs } from "@/data/attractions";

const BASE_URL = "https://www.dawnbreezybungalow.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const attractionSlugs = getAllAttractionSlugs();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/booking`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  const attractionRoutes: MetadataRoute.Sitemap = attractionSlugs.map((slug) => ({
    url: `${BASE_URL}/attractions/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...attractionRoutes];
}
