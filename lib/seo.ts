import type { Attraction } from "@/data/attractions";
import { ATTRACTIONS } from "@/data/attractions";
import { HIGHLAND_FAQS } from "@/lib/faqs";
import { HOST_PHONE_DISPLAY } from "@/lib/whatsapp";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.dawnbreezybungalow.com").replace(/\/$/, "");
export const SITE_NAME = "Dawn Breezy Bungalow, Ohiya";
export const ALTERNATE_BRAND_NAME = "Ohiya View Resort";

export const CORE_OHIYA_KEYWORDS: string[] = [
  "Ohiya",
  "Ohiya stay",
  "Ohiya resort",
  "Ohiya resorts",
  "best resort in Ohiya",
  "Ohiya bungalow",
  "bungalow in Ohiya",
  "Ohiya villa",
  "Ohiya hotel",
  "hotels in Ohiya",
  "homestay in Ohiya",
  "Ohiya guesthouse",
  "Ohiya guest house",
  "accommodation in Ohiya",
  "Ohiya accommodation",
  "places to stay in Ohiya",
  "best place to stay in Ohiya",
  "Dawn Breezy Bungalow",
  "Dawn Breezy Bungalow Ohiya",
  "Ohiya View Resort",
  "Ohiya View Resort Sri Lanka",
  "Welimada Road Ohiya",
  "Ohiya Railway Station stay",
  "stay near Ohiya station",
  "hotel near Ohiya Railway Station",
  "Horton Plains accommodation",
  "Horton Plains stay",
  "hotel near Horton Plains",
  "resort near Horton Plains",
  "stay near Horton Plains National Park",
  "Ohiya to Horton Plains transport",
  "stay near World's End Sri Lanka",
  "World's End Ohiya hotel",
  "Baker's Falls stay",
  "Devil's Staircase Ohiya",
  "Udaweriya Valley trek",
  "Pattipola accommodation",
  "Pattipola Railway Station",
  "Ambewela Farm Little New Zealand",
  "Ambewela Railway Station",
  "Bambarakanda Falls stay",
  "Hakgala Botanical Garden",
  "Gregory Lake Nuwara Eliya",
  "Idalgashinna Ohiya",
  "Haputale to Ohiya",
  "Ella to Ohiya train stay",
  "Colombo to Ohiya scenic train",
  "Kandy to Ohiya train",
  "Badulla Uva Province Sri Lanka",
  "Sri Lanka highland retreat",
  "family bungalow Ohiya",
  "Ohiya direct booking zero prepayment",
];

export const NEARBY_DESTINATIONS_INDEX = [
  "Ohiya Railway Station (200m)",
  "Horton Plains & World's End (11 km)",
  "Devil's Staircase & Udaweriya (Ohiya)",
  "Pattipola Summit Level (4.3 km)",
  "Ambewela Farm & Station (7.2 km)",
  "Bambarakanda Falls (12 km)",
  "Hakgala Botanical Garden (12 km)",
  "Gregory Lake, Nuwara Eliya (17 km)",
  "Idalgashinna & Haputale Line",
  "Ella & Badulla Rail Corridor",
];

export function buildLodgingJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: [ALTERNATE_BRAND_NAME, "Dawn Breezy Villa Ohiya", "Dawn Breezy Bungalow"],
        inLanguage: "en",
      },
      {
        "@type": ["LodgingBusiness", "BedAndBreakfast"],
        "@id": `${SITE_URL}/#lodging`,
        name: SITE_NAME,
        alternateName: [ALTERNATE_BRAND_NAME, "Dawn Breezy Villa Ohiya"],
        description:
          "Quiet family-run mountain bungalow on Welimada Road, Ohiya, Sri Lanka (also listed on Booking.com as Ohiya View Resort). Located 200m from Ohiya Railway Station with hot water en-suite rooms, free WiFi, home-cooked Sri Lankan meals, and on-site car/scooter access to Horton Plains, World's End, Devil's Staircase, Ambewela, Pattipola, Bambarakanda Falls, and Nuwara Eliya.",
        url: SITE_URL,
        mainEntityOfPage: SITE_URL,
        telephone: HOST_PHONE_DISPLAY.replace(/\s+/g, ""),
        priceRange: "$20 - $75",
        currenciesAccepted: "USD, LKR",
        paymentAccepted: "Cash on Arrival",
        checkinTime: "13:00",
        checkoutTime: "11:00",
        numberOfRooms: 3,
        petsAllowed: false,
        image: [
          `${SITE_URL}/photos/hero-1.jpg`,
          `${SITE_URL}/photos/outside-cool-view.jpeg`,
          `${SITE_URL}/photos/2-member-room.jpeg`,
          `${SITE_URL}/photos/triblebedroom.jpg`,
          `${SITE_URL}/photos/car-fleet.jpg`,
        ],
        logo: `${SITE_URL}/logo.jpeg`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Welimada Road",
          addressLocality: "Ohiya",
          addressRegion: "Uva Province",
          postalCode: "90168",
          addressCountry: "LK",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 6.81771,
          longitude: 80.84302,
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "9.2",
          bestRating: "10",
          worstRating: "1",
          ratingCount: "48",
        },
        hasMap: "https://maps.google.com/?q=Ohiya+Railway+Station+Sri+Lanka",
        areaServed: [
          "Ohiya",
          "Horton Plains National Park",
          "World's End",
          "Pattipola",
          "Ambewela",
          "Bambarakanda Falls",
          "Udaweriya Valley",
          "Devil's Staircase",
          "Idalgashinna",
          "Haputale",
          "Hakgala",
          "Nuwara Eliya",
          "Welimada",
          "Ella",
          "Badulla",
          "Sri Lanka Central Highlands",
        ],
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "200m walk from Ohiya Railway Station", value: true },
          { "@type": "LocationFeatureSpecification", name: "Hot Water En-Suite Bathrooms", value: true },
          { "@type": "LocationFeatureSpecification", name: "Free High-Speed WiFi", value: true },
          { "@type": "LocationFeatureSpecification", name: "Free Private On-Site Parking", value: true },
          { "@type": "LocationFeatureSpecification", name: "On-Site Private Car for Horton Plains", value: true },
          { "@type": "LocationFeatureSpecification", name: "On-Site Mountain Scooter Rentals", value: true },
          { "@type": "LocationFeatureSpecification", name: "Home-Cooked Sri Lankan Meals", value: true },
          { "@type": "LocationFeatureSpecification", name: "Zero Prepayment / Pay at Property", value: true },
        ],
        makesOffer: [
          {
            "@type": "Offer",
            name: "Double Room with En-Suite Hot Water",
            priceCurrency: "USD",
            price: "20",
            url: `${SITE_URL}/booking`,
          },
          {
            "@type": "Offer",
            name: "Triple Room with Mountain View",
            priceCurrency: "USD",
            price: "35",
            url: `${SITE_URL}/booking`,
          },
          {
            "@type": "Offer",
            name: "Exclusive Whole 3-Bedroom Bungalow Hire",
            priceCurrency: "USD",
            price: "75",
            url: `${SITE_URL}/booking`,
          },
        ],
      },
    ],
  };
}

export function buildHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: HIGHLAND_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "ItemList",
        name: "Nearby Ohiya Attractions & Highland Landmarks",
        itemListElement: ATTRACTIONS.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: `${item.name} (${item.distance} from Dawn Breezy Bungalow, Ohiya)`,
          url: `${SITE_URL}/attractions/${item.slug}`,
        })),
      },
    ],
  };
}

export function buildAttractionJsonLd(attraction: Attraction) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristAttraction",
        name: attraction.name,
        alternateName: attraction.sinhalaName,
        description: attraction.shortDescription,
        url: `${SITE_URL}/attractions/${attraction.slug}`,
        image: attraction.images.map((img) => `${SITE_URL}${img.url}`),
        isAccessibleForFree: attraction.ticketInfo.toLowerCase().includes("free") || attraction.category === "railway",
        containedInPlace: {
          "@type": "Place",
          name: "Ohiya & Central Highlands, Sri Lanka",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Ohiya",
            addressRegion: "Central Highlands / Uva Province",
            addressCountry: "LK",
          },
        },
        touristType: ["Hikers", "Train Travelers", "Nature Lovers", "Families"],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Dawn Breezy Bungalow, Ohiya",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Nearby Ohiya Attractions",
            item: `${SITE_URL}/#nearby`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: attraction.name,
            item: `${SITE_URL}/attractions/${attraction.slug}`,
          },
        ],
      },
    ],
  };
}
