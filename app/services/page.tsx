import type { Metadata } from "next";
import { ServicesOverviewPage } from "../components/DetailPages";
import { localizedMetadata } from "../lib/seo";

export const metadata: Metadata = localizedMetadata({
  title: "Hauling & Property Cleanout Services",
  description:
    "Explore RRC hauling, junk removal, property cleanouts, furniture removal, yard debris and Property Reset service across Greater Sacramento.",
  language: "en",
  path: "/services",
  alternatePath: "/es/servicios",
});

export default function ServicesPage() {
  return <ServicesOverviewPage language="en" />;
}
