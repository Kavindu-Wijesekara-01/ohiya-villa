import type { MetadataRoute } from "next";
import { ATTRACTIONS } from "@/data/attractions";
import { SITE_URL } from "@/lib/seo";

const LAST_MODIFIED = new Date("2026-11-29T00:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const attractionUrls: MetadataRoute.Sitemap = ATTRACTIONS.map((item) => ({
    url: `${SITE_URL}/attractions/${item.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: item.featured ? 0.9 : 0.8,
    images: [`${SITE_URL}${item.heroImage}`],
  }));

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${SITE_URL}/photos/hero-1.jpg`,
        `${SITE_URL}/photos/outside-cool-view.jpeg`,
        `${SITE_URL}/photos/2-member-room.jpeg`,
        `${SITE_URL}/photos/triblebedroom.jpg`,
      ],
    },
    {
      url: `${SITE_URL}/booking`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "daily",
      priority: 0.95,
    },
    ...attractionUrls,
  ];
}
