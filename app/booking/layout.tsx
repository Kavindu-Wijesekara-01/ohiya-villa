import type { Metadata } from "next";
import { CORE_OHIYA_KEYWORDS, SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Book Direct in Ohiya | Live Room Availability & Zero Prepayment",
  description:
    "Check live room availability and reserve directly at Dawn Breezy Bungalow, Ohiya (Ohiya View Resort) with zero prepayment. Double rooms ($20), Triple rooms ($35), or Exclusive 3-Bedroom Bungalow ($75) — 200m from Ohiya Railway Station and 25 minutes from Horton Plains.",
  keywords: [
    ...CORE_OHIYA_KEYWORDS,
    "Dawn Breezy Bungalow booking",
    "Ohiya resort booking",
    "Horton Plains hotel reservation",
    "Ohiya room rates",
    "book hotel in Ohiya",
    "Ohiya room booking",
    "Ohiya bungalow availability",
    "Ohiya View Resort booking",
    "direct hotel booking Ohiya",
  ],
  alternates: {
    canonical: `${SITE_URL}/booking`,
  },
  openGraph: {
    title: "Reserve Your Stay | Dawn Breezy Bungalow, Ohiya",
    description:
      "Live calendar availability for Double Room, Triple Room, and Full Villa at Dawn Breezy Bungalow, Ohiya. Pay on arrival with free station pickup.",
    url: `${SITE_URL}/booking`,
    siteName: SITE_NAME,
    images: [
      {
        url: "/photos/outside-cool-view.jpeg",
        width: 1200,
        height: 630,
        alt: "Dawn Breezy Bungalow Ohiya Booking",
      },
    ],
  },
};

export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
