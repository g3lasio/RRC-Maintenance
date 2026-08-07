import type { Metadata } from "next";
import { ServicesOverviewPage } from "../components/DetailPages";

export const metadata: Metadata = {
  title: "Hauling & Property Cleanout Services",
  description: "Explore RRC hauling, junk removal, property cleanouts, furniture removal, yard debris and Property Reset service across Greater Sacramento.",
};

export default function ServicesPage() {
  return <ServicesOverviewPage language="en" />;
}
