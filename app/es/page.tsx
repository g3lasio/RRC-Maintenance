import type { Metadata } from "next";
import HomePage from "../components/HomePage";

export const metadata: Metadata = {
  title: "Hauling y limpieza de propiedades en Sacramento",
  description:
    "RRC ofrece hauling, retiro de artículos, limpieza de rentas, muebles y residuos de jardín en el área de Sacramento. Llama o manda texto para cotizar.",
  alternates: { canonical: "/es", languages: { "en-US": "/", "es-US": "/es" } },
};

export default function SpanishHome() {
  return <HomePage language="es" />;
}
