import type { Metadata } from "next";
import LegalPage from "../components/LegalPage";
import { localizedMetadata } from "../lib/seo";

export const metadata: Metadata = localizedMetadata({
  title: "Website & Service Terms",
  description: "Website and service terms for RRC Maintenance & Hauling LLC.",
  language: "en",
  path: "/terms",
  alternatePath: "/es/terminos",
});

export default function TermsPage() { return <LegalPage language="en" type="terms" />; }
