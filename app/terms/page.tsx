import type { Metadata } from "next";
import LegalPage from "../components/LegalPage";

export const metadata: Metadata = { title: "Website & Service Terms", description: "Website and service terms for RRC Maintenance & Hauling LLC." };

export default function TermsPage() { return <LegalPage language="en" type="terms" />; }
