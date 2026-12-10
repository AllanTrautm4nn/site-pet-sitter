import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { VetSection } from "@/components/sections/Vet";
import { AboutCompany } from "@/components/sections/About";
import { CtaBand } from "@/components/sections/CtaBand";
import { Faq } from "@/components/sections/Faq";
import { vetProfile } from "@/config/content";

export const metadata: Metadata = {
  title: "A veterinária",
  description: `Conheça ${vetProfile.name}, médica veterinária responsável pelos atendimentos.`,
  alternates: { canonical: "/sobre/" },
};

export default function SobrePage() {
  return (
    <>
      <PageHeader eyebrow="Quem cuida do seu pet" title={`Conheça a ${vetProfile.name}`} />
      <div className="-mt-6"><VetSection full /></div>
      <AboutCompany />
      <Faq />
      <CtaBand />
    </>
  );
}
