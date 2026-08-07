import type { Metadata } from "next";
import { ServicesOverviewPage } from "../../components/DetailPages";

export const metadata: Metadata = {
  title: "Servicios de hauling y limpieza de propiedades",
  description: "Conoce los servicios de RRC: hauling, retiro de artículos, limpieza de propiedades, muebles, residuos de jardín y Property Reset en Sacramento.",
};

export default function SpanishServicesPage() {
  return <ServicesOverviewPage language="es" />;
}
