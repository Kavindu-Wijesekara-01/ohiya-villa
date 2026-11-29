import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, Dancing_Script, Cinzel, Bodoni_Moda, Antonio } from "next/font/google";
import ScrollObserver from "@/components/ScrollObserver";
import PageLoader from "@/components/PageLoader";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const bodoniModa = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const antonio = Antonio({
  variable: "--font-antonio",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const SITE_URL = "https://www.dawnbreezybungalow.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Dawn Breezy Bungalow",
  title: {
    default: "Dawn Breezy Bungalow | Ohiya Highland Resort & Horton Plains Stay",
    template: "%s | Dawn Breezy Bungalow",
  },
  description:
    "Dawn Breezy Bungalow (also known as Ohiya View Resort) is a quiet mountain resort & family-run bungalow on Welimada Road, Ohiya, Sri Lanka. Just 200m from Ohiya Railway Station and 25 minutes from Horton Plains & World's End. Direct booking with zero prepayment, hot water, WiFi, and 5:30 AM Horton Plains transport.",
  keywords: [
    "Dawn Breezy Bungalow",
    "Dawn Breezy Bungalow Ohiya",
    "Ohiya View Resort",
    "Ohiya resort",
    "Ohiya resorts",
    "best resort in Ohiya",
    "Ohiya bungalow",
    "bungalow in Ohiya",
    "Ohiya hotel",
    "hotels in Ohiya",
    "accommodation in Ohiya",
    "Ohiya villa",
    "Ohiya guesthouse",
    "Horton Plains accommodation",
    "Horton Plains stay",
    "hotel near Horton Plains",
    "resort near Horton Plains",
    "stay near World's End Sri Lanka",
    "Ohiya to Horton Plains transport",
    "Ohiya Railway Station stay",
    "Welimada Road Ohiya",
    "Pattipola accommodation",
    "Bambarakanda Falls stay",
    "Sri Lanka highland retreat",
  ],
  authors: [{ name: "Susantha Jayasiri" }],
  creator: "Dawn Breezy Bungalow",
  publisher: "Dawn Breezy Bungalow",
  alternates: {
    canonical: `${SITE_URL}/`,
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
  openGraph: {
    title: "Dawn Breezy Bungalow | Ohiya Mountain Resort & Gateway to Horton Plains",
    description:
      "Wake up above the clouds at Dawn Breezy Bungalow in Ohiya. 200m from Ohiya Station, private hot-water rooms, mountain views, and 5:30 AM Horton Plains transport.",
    url: `${SITE_URL}/`,
    siteName: "Dawn Breezy Bungalow",
    images: [
      {
        url: "/photos/hero-1.jpg",
        width: 1200,
        height: 630,
        alt: "Dawn Breezy Bungalow Ohiya Scenic Highland Resort",
      },
      {
        url: "/photos/outside-cool-view.jpeg",
        width: 1200,
        height: 630,
        alt: "Misty Pine Valley View from Dawn Breezy Bungalow, Ohiya",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dawn Breezy Bungalow | Ohiya Highland Resort & Horton Plains Stay",
    description:
      "Peaceful mountain retreat 200m from Ohiya Railway Station. Direct rates, zero prepayment, and 5:30 AM Horton Plains transport.",
    images: ["/photos/hero-1.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Dawn Breezy Bungalow",
    alternateName: ["Dawn Breezy Bungalow Ohiya", "Ohiya View Resort"],
    url: `${SITE_URL}/`,
  },
  {
    "@context": "https://schema.org",
    "@type": ["LodgingBusiness", "BedAndBreakfast"],
    name: "Dawn Breezy Bungalow",
    alternateName: "Ohiya View Resort",
    description:
      "Peaceful highland bungalow and resort on Welimada Road, Ohiya, Central Highlands, Sri Lanka. 200m from Ohiya Railway Station with direct 5:30 AM transport to Horton Plains National Park and World's End.",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icon.png`,
    image: [
      `${SITE_URL}/photos/hero-1.jpg`,
      `${SITE_URL}/photos/outside-cool-view.jpeg`,
      `${SITE_URL}/photos/2-member-room.jpeg`,
      `${SITE_URL}/photos/triblebedroom.jpg`,
    ],
    telephone: "+94714194368",
    priceRange: "$20 - $65",
    currenciesAccepted: "USD, LKR",
    paymentAccepted: "Cash, Bank Transfer",
    checkinTime: "13:00",
    checkoutTime: "11:00",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Welimada Road",
      addressLocality: "Ohiya",
      addressRegion: "Badulla District, Central Highlands",
      postalCode: "90168",
      addressCountry: "LK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 6.8183,
      longitude: 80.8442,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "9.2",
      bestRating: "10",
      worstRating: "1",
      ratingCount: "48",
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "200m from Ohiya Railway Station", value: true },
      { "@type": "LocationFeatureSpecification", name: "Private Horton Plains 5:30 AM Transport", value: true },
      { "@type": "LocationFeatureSpecification", name: "Private Hot-Water En-Suite Bathrooms", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free High-Speed WiFi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free On-Site Private Parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "Home-Cooked Sri Lankan Meals", value: true },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How far is Dawn Breezy Bungalow from Ohiya Railway Station?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Just 200 meters (a 3-minute walk along Welimada Road), with complimentary luggage assistance from host Susantha.",
        },
      },
      {
        "@type": "Question",
        name: "Can you arrange transport to Horton Plains National Park and World's End?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Dawn Breezy Bungalow has an on-site private car for 5:30 AM Horton Plains sunrise excursions (about 25 minutes to the park gate) as well as 2 mountain scooters for hire.",
        },
      },
      {
        "@type": "Question",
        name: "Do all rooms have private bathrooms with hot water?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, every bedroom has a private en-suite bathroom with reliable hot-water showers, fresh towels, and toiletries.",
        },
      },
      {
        "@type": "Question",
        name: "Are home-cooked Sri Lankan meals available?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, fresh home-cooked Sri Lankan breakfast, lunch, and dinner are prepared on request, along with complimentary Ceylon tea.",
        },
      },
    ],
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cinzel.variable} ${bodoniModa.variable} ${antonio.variable} ${plusJakarta.variable} ${dancingScript.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F5F0] text-[#1F2923] font-sans selection:bg-[#C58E47]/20 selection:text-[#243D2C]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        <PageLoader />
        <ScrollObserver />
      </body>
    </html>
  );
}
