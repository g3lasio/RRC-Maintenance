import type { Metadata } from "next";
import LegalPage from "../components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy", description: "Privacy policy for RRC Maintenance & Hauling LLC." };

export default function PrivacyPage() { return <LegalPage language="en" type="privacy" />; }
