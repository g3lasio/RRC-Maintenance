import type { Metadata } from "next";
import HomePage from "./components/HomePage";

export const metadata: Metadata = {
  title: "Hauling & Property Cleanouts in Sacramento",
  description:
    "RRC provides hauling, junk removal, rental cleanouts, furniture removal and property-ready cleanup across Greater Sacramento. Call or text for a quote.",
  alternates: { canonical: "/", languages: { "en-US": "/", "es-US": "/es" } },
};

export default function Home() {
  return <HomePage language="en" />;
}
