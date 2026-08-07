import type { Metadata } from "next";
import HomePage from "./components/HomePage";
import { localizedMetadata } from "./lib/seo";

export const metadata: Metadata = localizedMetadata({
  title: "Hauling, Move-Out & Commercial Cleanouts in Sacramento",
  description:
    "RRC provides hauling, move-out, eviction, rental and small commercial cleanouts, furniture removal and property-ready cleanup across Greater Sacramento.",
  language: "en",
  path: "/",
  alternatePath: "/es",
});

export default function Home() {
  return <HomePage language="en" />;
}
