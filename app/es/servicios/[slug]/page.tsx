import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPage } from "../../../components/DetailPages";
import { getService, services } from "../../../lib/site-data";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.title.es,
    description: service.summary.es,
    alternates: {
      canonical: `/es/servicios/${slug}`,
      languages: { "en-US": `/services/${slug}`, "es-US": `/es/servicios/${slug}` },
    },
  };
}

export default async function SpanishServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  return <ServiceDetailPage language="es" service={service} />;
}
