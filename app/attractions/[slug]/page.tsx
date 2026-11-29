import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ContactAndFooter from "@/components/ContactAndFooter";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import AttractionDetailView from "@/components/AttractionDetailView";
import { ATTRACTIONS, getAttractionBySlug, getAllAttractionSlugs } from "@/data/attractions";
import { buildAttractionJsonLd, SITE_NAME, SITE_URL } from "@/lib/seo";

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
      title: "Attraction Not Found | Dawn Breezy Bungalow Ohiya",
    };
  }

  const canonicalUrl = `${SITE_URL}/attractions/${attraction.slug}`;

  return {
    title: `${attraction.name} (${attraction.sinhalaName}) Near Ohiya`,
    description: `${attraction.shortDescription} Located ${attraction.distance} from Dawn Breezy Bungalow (Ohiya View Resort) on Welimada Road, Ohiya, Sri Lanka. Visitor guide, travel times, best hours & stay details.`,
    keywords: [
      attraction.name,
      attraction.sinhalaName,
      `${attraction.name} Sri Lanka`,
      `${attraction.name} Ohiya`,
      `stay near ${attraction.name}`,
      `hotels near ${attraction.name}`,
      `bungalow near ${attraction.name}`,
      "Ohiya resort",
      "Ohiya bungalow",
      "Ohiya accommodation",
      "Dawn Breezy Bungalow Ohiya",
      "Ohiya View Resort",
      "Horton Plains accommodation",
      "Ohiya Railway Station",
      "Nuwara Eliya",
      "Haputale",
      "Ella Sri Lanka",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${attraction.name} | Nearby Dawn Breezy Bungalow, Ohiya`,
      description: `${attraction.shortDescription} (${attraction.distance} from Dawn Breezy Bungalow, Ohiya)`,
      url: canonicalUrl,
      siteName: SITE_NAME,
      images: [
        {
          url: attraction.heroImage,
          width: 1200,
          height: 800,
          alt: `${attraction.name} near Dawn Breezy Bungalow Ohiya`,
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
  const attractionJsonLd = buildAttractionJsonLd(attraction);

  return (
    <main className="min-h-screen flex flex-col bg-[#F8F9F7]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(attractionJsonLd) }}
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
