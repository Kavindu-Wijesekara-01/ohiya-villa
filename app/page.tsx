import type { Metadata } from "next";
import HomePageClient from "@/components/HomePageClient";
import { buildHomeJsonLd, CORE_OHIYA_KEYWORDS, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute:
      "Ohiya Bungalow & Stay | Dawn Breezy Bungalow (Ohiya View Resort) Near Horton Plains & Ohiya Station",
  },
  description:
    "Stay at Dawn Breezy Bungalow in Ohiya (Ohiya View Resort) — 200m from Ohiya Railway Station on Welimada Road. Gateway to Horton Plains, World's End, Devil's Staircase, Pattipola, Ambewela Farm, Bambarakanda Falls, Idalgashinna, Haputale & Nuwara Eliya. Hot water, WiFi, home-cooked Sri Lankan meals & zero prepayment.",
  keywords: CORE_OHIYA_KEYWORDS,
  alternates: {
    canonical: SITE_URL,
  },
};

export default function Home() {
  const homeJsonLd = buildHomeJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <HomePageClient />
    </>
  );
}
