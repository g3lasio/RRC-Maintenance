import type { Metadata } from "next";
import HomePage from "../components/HomePage";
import { localizedMetadata } from "../lib/seo";

export const metadata: Metadata = localizedMetadata({
  title: "Hauling y cleanouts residenciales y comerciales en Sacramento",
  description:
    "RRC ofrece hauling, cleanouts por mudanza o desalojo, de rentas y espacios comerciales pequeños, retiro de muebles y property-ready cleanup en Sacramento.",
  language: "es",
  path: "/es",
  alternatePath: "/",
});

export default function SpanishHome() {
  return <HomePage language="es" />;
}
