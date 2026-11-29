import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/booking", "/attractions/"],
        disallow: ["/admin", "/api/"],
      },
    ],
    sitemap: "https://www.dawnbreezybungalow.com/sitemap.xml",
    host: "https://www.dawnbreezybungalow.com",
  };
}
