import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Services } from "@/components/sections/Services";
import { VetCatalog } from "@/components/sections/VetCatalog";
import { GroomingHighlight } from "@/components/sections/GroomingHighlight";
import { LiveHours } from "@/components/sections/LiveHours";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Consultas domiciliares e clínicas, vacinas, microchipagem, exames, cirurgias, GTA, atestado, plantão e banho e tosa para cães e gatos.",
  alternates: { canonical: "/servicos/" },
};

export default function ServicosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Serviços"
        title="Cuidado completo, da vacina ao plantão"
        text="Agende os atendimentos abaixo pelo site. Para emergências, chame o plantão direto no WhatsApp."
      />
      <div className="-mt-8"><Services heading={false} /></div>
      <VetCatalog />
      <LiveHours />
      <GroomingHighlight />
      <CtaBand />
    </>
  );
}
