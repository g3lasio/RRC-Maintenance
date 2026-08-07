import type { Metadata } from "next";
import { AreasOverviewPage } from "../components/DetailPages";
import { localizedMetadata } from "../lib/seo";

export const metadata: Metadata = localizedMetadata({
  title: "Greater Sacramento Hauling Service Area",
  description:
    "View RRC hauling and property cleanout availability across Sacramento, Elk Grove, Rancho Cordova, Roseville, Folsom, Davis, Woodland and nearby cities.",
  language: "en",
  path: "/areas",
  alternatePath: "/es/areas",
});

export default function AreasPage() {
  return <AreasOverviewPage language="en" />;
}
