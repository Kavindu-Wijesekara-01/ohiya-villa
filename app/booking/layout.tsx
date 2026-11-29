import type { Metadata } from "next";
import { CORE_OHIYA_KEYWORDS, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Book Direct in Ohiya | Live Room Availability & Zero Prepayment",
  description:
    "Check live room availability and book directly at Dawn Breezy Bungalow, Ohiya (Ohiya View Resort) with zero prepayment. Double rooms ($20), Triple rooms ($35), or Exclusive 3-Bedroom Bungalow ($75) — 200m from Ohiya Railway Station near Horton Plains.",
  keywords: [
    ...CORE_OHIYA_KEYWORDS,
    "book hotel in Ohiya",
    "Ohiya room booking",
    "Ohiya bungalow availability",
    "Ohiya View Resort booking",
    "cheap bungalow Ohiya",
    "direct hotel booking Ohiya",
  ],
  alternates: {
    canonical: `${SITE_URL}/booking`,
  },
};

export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
