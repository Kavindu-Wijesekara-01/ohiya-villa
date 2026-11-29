import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dawn Breezy Bungalow, Ohiya",
    short_name: "Dawn Breezy Ohiya",
    description:
      "Family-run highland bungalow 200m from Ohiya Railway Station, Sri Lanka — gateway to Horton Plains, World's End, and Devil's Staircase.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8F9F7",
    theme_color: "#243D2C",
    icons: [
      {
        src: "/logo.jpeg",
        sizes: "512x512",
        type: "image/jpeg",
      },
    ],
  };
}
