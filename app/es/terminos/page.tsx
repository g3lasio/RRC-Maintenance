import type { Metadata } from "next";
import LegalPage from "../../components/LegalPage";
import { localizedMetadata } from "../../lib/seo";

export const metadata: Metadata = localizedMetadata({
  title: "Términos del sitio y servicio",
  description: "Términos del sitio y servicio de RRC Maintenance & Hauling LLC.",
  language: "es",
  path: "/es/terminos",
  alternatePath: "/terms",
});

export default function SpanishTermsPage() { return <LegalPage language="es" type="terms" />; }
