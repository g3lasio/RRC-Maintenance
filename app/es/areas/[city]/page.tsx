import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CityDetailPage } from "../../../components/DetailPages";
import { cities, getCity } from "../../../lib/site-data";
import { localizedMetadata } from "../../../lib/seo";

type PageProps = { params: Promise<{ city: string }> };

export function generateStaticParams() {
  return cities.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) return {};
  return localizedMetadata({
    title: `Hauling y limpieza de propiedades en ${city.name}, CA`,
    description: city.intro.es,
    language: "es",
    path: `/es/areas/${city.slug}`,
    alternatePath: `/areas/${city.slug}`,
  });
}

export default async function SpanishCityPage({ params }: PageProps) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();
  return <CityDetailPage language="es" city={city} />;
}
