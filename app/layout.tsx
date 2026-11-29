import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, Dancing_Script, Cinzel, Bodoni_Moda, Antonio } from "next/font/google";
import ScrollObserver from "@/components/ScrollObserver";
import PageLoader from "@/components/PageLoader";
import { buildLodgingJsonLd, CORE_OHIYA_KEYWORDS, SITE_NAME, SITE_URL } from "@/lib/seo";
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Dawn Breezy Bungalow",
  title: {
    default: "Ohiya Bungalow & Resort | Dawn Breezy Bungalow (Ohiya View Resort), Sri Lanka",
    template: "%s | Dawn Breezy Bungalow, Ohiya",
  },
  description:
    "Quiet family-run mountain resort & bungalow on Welimada Road, Ohiya, Sri Lanka (also listed on Booking.com as Ohiya View Resort). 200m from Ohiya Railway Station — gateway to Horton Plains, World's End, Devil's Staircase, Pattipola, Ambewela, Bambarakanda Falls, Haputale & Nuwara Eliya. Zero prepayment, hot water, WiFi & private transport.",
  keywords: CORE_OHIYA_KEYWORDS,
  authors: [{ name: "Susantha Jayasiri" }],
  creator: "Dawn Breezy Bungalow, Ohiya",
  publisher: SITE_NAME,
  category: "Travel & Hospitality",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Dawn Breezy Bungalow, Ohiya (Ohiya View Resort) | Mountain Stay Near Horton Plains",
    description:
      "Wake up above the clouds in Ohiya. 200m from Ohiya Station on the scenic train route between Nuwara Eliya, Haputale & Ella. Hot water, mountain views & 5:30 AM Horton Plains tours.",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    images: [
      {
        url: "/photos/hero-1.jpg",
        width: 1200,
        height: 630,
        alt: "Dawn Breezy Bungalow Ohiya Scenic Highland View near Horton Plains",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dawn Breezy Bungalow, Ohiya | Mountain Stay Near Horton Plains",
    description:
      "Peaceful Ohiya bungalow 200m from Ohiya Railway Station. Direct rates with zero prepayment, hot water & Horton Plains transport.",
    images: ["/photos/hero-1.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lodgingJsonLd = buildLodgingJsonLd();

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cinzel.variable} ${bodoniModa.variable} ${antonio.variable} ${plusJakarta.variable} ${dancingScript.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8F9F7] text-[#1F2923] font-sans selection:bg-[#C58E47]/20 selection:text-[#243D2C]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingJsonLd) }}
        />
        {children}
        <PageLoader />
        <ScrollObserver />
      </body>
    </html>
  );
}
