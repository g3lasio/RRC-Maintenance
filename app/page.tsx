import type { Metadata } from "next";
import HomePage from "./components/HomePage";
import { localizedMetadata } from "./lib/seo";

export const metadata: Metadata = localizedMetadata({
  title: "Hauling & Property Cleanouts in Sacramento",
  description:
    "RRC provides hauling, junk removal, rental cleanouts, furniture removal and property-ready cleanup across Greater Sacramento. Call or text for a quote.",
  language: "en",
  path: "/",
  alternatePath: "/es",
});

export default function Home() {
  return <HomePage language="en" />;
}
