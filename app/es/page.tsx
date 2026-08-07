import type { Metadata } from "next";
import HomePage from "../components/HomePage";
import { localizedMetadata } from "../lib/seo";

export const metadata: Metadata = localizedMetadata({
  title: "Hauling y limpieza de propiedades en Sacramento",
  description:
    "RRC ofrece hauling, retiro de artículos, limpieza de rentas, muebles y residuos de jardín en el área de Sacramento. Llama o manda texto para cotizar.",
  language: "es",
  path: "/es",
  alternatePath: "/",
});

export default function SpanishHome() {
  return <HomePage language="es" />;
}
