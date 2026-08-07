import type { Metadata } from "next";
import LegalPage from "../../components/LegalPage";
import { localizedMetadata } from "../../lib/seo";

export const metadata: Metadata = localizedMetadata({
  title: "Política de privacidad",
  description: "Política de privacidad de RRC Maintenance & Hauling LLC.",
  language: "es",
  path: "/es/privacidad",
  alternatePath: "/privacy",
});

export default function SpanishPrivacyPage() { return <LegalPage language="es" type="privacy" />; }
