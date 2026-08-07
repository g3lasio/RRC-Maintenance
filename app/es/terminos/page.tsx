import type { Metadata } from "next";
import LegalPage from "../../components/LegalPage";

export const metadata: Metadata = { title: "Términos del sitio y servicio", description: "Términos del sitio y servicio de RRC Maintenance & Hauling LLC." };

export default function SpanishTermsPage() { return <LegalPage language="es" type="terms" />; }
