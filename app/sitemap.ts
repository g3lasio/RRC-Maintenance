import type { MetadataRoute } from "next";
import { cities, services } from "./lib/site-data";
import { absoluteUrl, SITE_UPDATED_AT } from "./lib/seo";

type ChangeFrequency = NonNullable<
  MetadataRoute.Sitemap[number]["changeFrequency"]
>;

function localizedEntries(
  englishPath: string,
  spanishPath: string,
  priority: number,
  changeFrequency: ChangeFrequency = "monthly",
): MetadataRoute.Sitemap {
  const alternates = {
    languages: {
      "en-US": absoluteUrl(englishPath),
      "es-US": absoluteUrl(spanishPath),
      "x-default": absoluteUrl(englishPath),
    },
  };

  return [
    {
      url: absoluteUrl(englishPath),
      lastModified: SITE_UPDATED_AT,
      changeFrequency,
      priority,
      alternates,
    },
    {
      url: absoluteUrl(spanishPath),
      lastModified: SITE_UPDATED_AT,
      changeFrequency,
      priority,
      alternates,
    },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...localizedEntries("/", "/es", 1, "weekly"),
    ...localizedEntries("/services", "/es/servicios", 0.9),
    ...services.flatMap((service) =>
      localizedEntries(
        `/services/${service.slug}`,
        `/es/servicios/${service.slug}`,
        0.85,
      ),
    ),
    ...localizedEntries("/areas", "/es/areas", 0.9),
    ...cities.flatMap((city) =>
      localizedEntries(
        `/areas/${city.slug}`,
        `/es/areas/${city.slug}`,
        city.zone === "Core" ? 0.85 : 0.75,
      ),
    ),
    ...localizedEntries("/privacy", "/es/privacidad", 0.2, "yearly"),
    ...localizedEntries("/terms", "/es/terminos", 0.2, "yearly"),
  ];
}
