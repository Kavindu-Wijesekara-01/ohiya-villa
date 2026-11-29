import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Direct Online | Ohiya Rooms & Live Availability",
  description:
    "Check live room availability and reserve directly at Dawn Breezy Bungalow, Ohiya with zero prepayment. Double Room, Triple Room, and Full Villa stays 200m from Ohiya Station and 25 minutes from Horton Plains.",
  keywords: [
    "Dawn Breezy Bungalow booking",
    "Ohiya resort booking",
    "Horton Plains hotel reservation",
    "Ohiya room rates",
    "book bungalow in Ohiya",
    "Ohiya View Resort booking",
  ],
  alternates: {
    canonical: "https://www.dawnbreezybungalow.com/booking",
  },
  openGraph: {
    title: "Reserve Your Stay | Dawn Breezy Bungalow, Ohiya",
    description:
      "Live calendar availability for Double Room, Triple Room, and Full Villa at Dawn Breezy Bungalow, Ohiya. Pay on arrival with free station pickup.",
    url: "https://www.dawnbreezybungalow.com/booking",
    siteName: "Dawn Breezy Bungalow",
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

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
