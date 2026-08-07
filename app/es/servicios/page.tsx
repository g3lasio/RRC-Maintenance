import type { Metadata } from "next";
import { ServicesOverviewPage } from "../../components/DetailPages";
import { localizedMetadata } from "../../lib/seo";

export const metadata: Metadata = localizedMetadata({
  title: "Servicios de hauling y limpieza de propiedades",
  description:
    "Conoce los servicios de RRC: hauling, retiro de artículos, limpieza de propiedades, muebles, residuos de jardín y Property Reset en Sacramento.",
  language: "es",
  path: "/es/servicios",
  alternatePath: "/services",
});

export default function SpanishServicesPage() {
  return <ServicesOverviewPage language="es" />;
}
