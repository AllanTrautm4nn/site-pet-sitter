import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Contact } from "@/components/sections/Contact";
import { LiveHours } from "@/components/sections/LiveHours";
import { InstagramCta } from "@/components/sections/InstagramCta";

export const metadata: Metadata = {
  title: "Contato",
  description: "WhatsApp, Instagram, região de atendimento e horários de funcionamento.",
  alternates: { canonical: "/contato/" },
};

export default function ContatoPage() {
  return (
    <>
      <PageHeader eyebrow="Contato" title="Estamos a uma mensagem de distância" />
      <div className="-mt-10"><Contact /></div>
      <LiveHours />
      <InstagramCta />
    </>
  );
}
