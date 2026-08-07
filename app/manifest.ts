import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "RRC Maintenance & Hauling",
    short_name: "RRC Hauling",
    description:
      "Hauling, property cleanouts and property-ready support across Greater Sacramento.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbfaf6",
    theme_color: "#072e1b",
    lang: "en-US",
    icons: [
      {
        src: "/favicon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
      {
        // Android crops installed-app icons to a circle, so this variant keeps
        // the mark inside the maskable safe zone.
        src: "/icon-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
