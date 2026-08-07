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
        sizes: "256x256",
        type: "image/png",
      },
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
