import type { Metadata } from "next";
import { AreasOverviewPage } from "../../components/DetailPages";
import { localizedMetadata } from "../../lib/seo";

export const metadata: Metadata = localizedMetadata({
  title: "Área de servicio de hauling en Sacramento",
  description:
    "Revisa la disponibilidad de RRC en Sacramento, Elk Grove, Rancho Cordova, Roseville, Folsom, Davis, Woodland y ciudades cercanas.",
  language: "es",
  path: "/es/areas",
  alternatePath: "/areas",
});

export default function SpanishAreasPage() {
  return <AreasOverviewPage language="es" />;
}
