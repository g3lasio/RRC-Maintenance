import type { Metadata } from "next";
import LegalPage from "../components/LegalPage";
import { localizedMetadata } from "../lib/seo";

export const metadata: Metadata = localizedMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for RRC Maintenance & Hauling LLC.",
  language: "en",
  path: "/privacy",
  alternatePath: "/es/privacidad",
});

export default function PrivacyPage() { return <LegalPage language="en" type="privacy" />; }
