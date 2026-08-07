import type { Metadata } from "next";

export const SITE_NAME = "RRC Maintenance & Hauling";
export const LEGAL_NAME = "RRC Maintenance & Hauling LLC";
export const DEFAULT_SITE_URL =
  "https://rrc-maintenance-hauling.g3lasio.chatgpt.site";
export const SITE_URL = normalizeSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL,
);
export const SOCIAL_IMAGE_PATH = "/images/rrc-hero-hauling-v2.webp";
export const SITE_UPDATED_AT = new Date("2026-08-07T00:00:00.000Z");

function normalizeSiteUrl(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return DEFAULT_SITE_URL;
    }
    return url.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export function absoluteUrl(path = "/") {
  return new URL(path, `${SITE_URL}/`).toString();
}

type LocalizedMetadataInput = {
  title: string;
  description: string;
  language: "en" | "es";
  path: string;
  alternatePath: string;
  imagePath?: string;
};

export function localizedMetadata({
  title,
  description,
  language,
  path,
  alternatePath,
  imagePath = SOCIAL_IMAGE_PATH,
}: LocalizedMetadataInput): Metadata {
  const englishPath = language === "en" ? path : alternatePath;
  const spanishPath = language === "es" ? path : alternatePath;
  const canonical = absoluteUrl(path);
  const image = absoluteUrl(imagePath);

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "en-US": absoluteUrl(englishPath),
        "es-US": absoluteUrl(spanishPath),
        "x-default": absoluteUrl(englishPath),
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: canonical,
      locale: language === "es" ? "es_US" : "en_US",
      alternateLocale: [language === "es" ? "en_US" : "es_US"],
      images: [
        {
          url: image,
          width: 1672,
          height: 941,
          alt:
            language === "es"
              ? "Servicio representativo de RRC Maintenance & Hauling"
              : "Representative RRC Maintenance & Hauling service",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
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
  };
}

export function businessReference() {
  return {
    "@type": "LocalBusiness",
    "@id": absoluteUrl("/#business"),
    name: SITE_NAME,
    legalName: LEGAL_NAME,
    url: absoluteUrl("/"),
    telephone: "+1-916-775-5412",
  };
}

export function breadcrumbSchema(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
