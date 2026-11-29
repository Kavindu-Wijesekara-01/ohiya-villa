import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ContactAndFooter from "@/components/ContactAndFooter";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import AttractionDetailView from "@/components/AttractionDetailView";
import { ATTRACTIONS, getAttractionBySlug, getAllAttractionSlugs } from "@/data/attractions";

const SITE_URL = "https://www.dawnbreezybungalow.com";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getAllAttractionSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const attraction = getAttractionBySlug(slug);

  if (!attraction) {
    return {
      title: "Attraction Not Found",
    };
  }

  const pageUrl = `${SITE_URL}/attractions/${attraction.slug}`;

  return {
    title: `${attraction.name} (${attraction.sinhalaName}) | Stay Near Ohiya`,
    description: `${attraction.shortDescription} Located ${attraction.distance} from Dawn Breezy Bungalow in Ohiya, Sri Lanka. Visitor guide, travel tips, and private mountain transport.`,
    keywords: [
      attraction.name,
      `${attraction.name} Sri Lanka`,
      `stay near ${attraction.name}`,
      "Ohiya resort",
      "Dawn Breezy Bungalow",
      "Horton Plains accommodation",
      "Ohiya bungalow",
    ],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: `${attraction.name} | Near Dawn Breezy Bungalow, Ohiya`,
      description: attraction.shortDescription,
      url: pageUrl,
      siteName: "Dawn Breezy Bungalow",
      images: [
        {
          url: attraction.heroImage,
          width: 1200,
          height: 800,
          alt: attraction.name,
        },
      ],
    },
  };
}

export default async function AttractionPage({ params }: PageProps) {
  const { slug } = await params;
  const attraction = getAttractionBySlug(slug);

  if (!attraction) {
    notFound();
  }

  const otherAttractions = ATTRACTIONS.filter((a) => a.slug !== slug);

  const attractionSchema = [
    {
      "@context": "https://schema.org",
      "@type": "TouristAttraction",
      name: attraction.name,
      description: attraction.shortDescription,
      image: `${SITE_URL}${attraction.heroImage}`,
      url: `${SITE_URL}/attractions/${attraction.slug}`,
      address: {
        "@type": "PostalAddress",
        addressRegion: "Central Highlands",
        addressCountry: "LK",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Dawn Breezy Bungalow",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: attraction.name,
          item: `${SITE_URL}/attractions/${attraction.slug}`,
        },
      ],
    },
  ];

  return (
    <main className="min-h-screen flex flex-col bg-[#F8F9F7]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(attractionSchema) }}
      />
      <Navbar />
      <AttractionDetailView
        attraction={attraction}
        otherAttractions={otherAttractions}
      />
      <ContactAndFooter />
      <FloatingWhatsApp />
    </main>
  );
}
