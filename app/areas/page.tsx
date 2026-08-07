import type { Metadata } from "next";
import { AreasOverviewPage } from "../components/DetailPages";

export const metadata: Metadata = {
  title: "Greater Sacramento Hauling Service Area",
  description: "View RRC hauling and property cleanout availability across Sacramento, Elk Grove, Rancho Cordova, Roseville, Folsom, Davis, Woodland and nearby cities.",
};

export default function AreasPage() {
  return <AreasOverviewPage language="en" />;
}
