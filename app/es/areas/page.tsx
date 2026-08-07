import type { Metadata } from "next";
import { AreasOverviewPage } from "../../components/DetailPages";

export const metadata: Metadata = {
  title: "Área de servicio de hauling en Sacramento",
  description: "Revisa la disponibilidad de RRC en Sacramento, Elk Grove, Rancho Cordova, Roseville, Folsom, Davis, Woodland y ciudades cercanas.",
};

export default function SpanishAreasPage() {
  return <AreasOverviewPage language="es" />;
}
