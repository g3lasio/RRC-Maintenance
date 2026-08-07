import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPage } from "../../components/DetailPages";
import { getService, services } from "../../lib/site-data";
import { localizedMetadata } from "../../lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return localizedMetadata({
    title: service.title.en,
    description: service.summary.en,
    language: "en",
    path: `/services/${service.slug}`,
    alternatePath: `/es/servicios/${service.slug}`,
    imagePath: service.image,
  });
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  return <ServiceDetailPage language="en" service={service} />;
}
