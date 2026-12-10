import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { GroomingPricing } from "@/components/sections/GroomingPricing";
import { TaxiDog } from "@/components/sections/TaxiDog";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Banho e tosa",
  description: "Banhos, banhos terapêuticos, tipos de tosa, pacotes e Táxi Dog. Veja os valores por porte e agende.",
  alternates: { canonical: "/banho-e-tosa/" },
};

export default function BanhoTosaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Banho e tosa"
        title="Banho, tosa e Táxi Dog para o seu pet"
        text="Escolha o porte, veja o valor de referência e agende. Se preferir, buscamos e levamos seu pet."
      />
      <GroomingPricing />
      <TaxiDog />
      <CtaBand />
    </>
  );
}
