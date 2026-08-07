import type { Metadata } from "next";
import LegalPage from "../../components/LegalPage";

export const metadata: Metadata = { title: "Política de privacidad", description: "Política de privacidad de RRC Maintenance & Hauling LLC." };

export default function SpanishPrivacyPage() { return <LegalPage language="es" type="privacy" />; }
