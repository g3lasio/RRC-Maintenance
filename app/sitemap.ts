import type { MetadataRoute } from "next";
import { cities, services } from "./lib/site-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://rrc-maintenance-hauling.g3lasio.chatgpt.site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/services", "/areas", "/privacy", "/terms", "/es", "/es/servicios", "/es/areas", "/es/privacidad", "/es/terminos"];
  const serviceRoutes = services.flatMap(({ slug }) => [`/services/${slug}`, `/es/servicios/${slug}`]);
  const cityRoutes = cities.flatMap(({ slug }) => [`/areas/${slug}`, `/es/areas/${slug}`]);

  return [...staticRoutes, ...serviceRoutes, ...cityRoutes].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date("2026-08-07"),
    changeFrequency: path === "" || path === "/es" ? "weekly" : "monthly",
    priority: path === "" || path === "/es" ? 1 : path.includes("/areas/") || path.includes("/services/") || path.includes("/servicios/") ? 0.8 : 0.6,
  }));
}
