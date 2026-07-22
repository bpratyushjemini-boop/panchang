import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Panchang Bilingual Vedic Calendar",
    short_name: "Panchang",
    description: "A modern bilingual Hindu Panchang and Gregorian calendar application.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAFAFA",
    theme_color: "#F97316",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/apple-icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
