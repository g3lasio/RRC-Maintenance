import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CityDetailPage } from "../../../components/DetailPages";
import { cities, getCity } from "../../../lib/site-data";

type PageProps = { params: Promise<{ city: string }> };

export function generateStaticParams() {
  return cities.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) return {};
  return {
    title: `Hauling y limpieza de propiedades en ${city.name}, CA`,
    description: city.intro.es,
    alternates: {
      canonical: `/es/areas/${slug}`,
      languages: { "en-US": `/areas/${slug}`, "es-US": `/es/areas/${slug}` },
    },
  };
}

export default async function SpanishCityPage({ params }: PageProps) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();
  return <CityDetailPage language="es" city={city} />;
}
