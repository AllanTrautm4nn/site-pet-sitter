import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/Section";
import { BookingForm } from "@/components/booking/BookingForm";

export const metadata: Metadata = {
  title: "Agendar atendimento",
  description: "Escolha o serviço, a data e o horário, e finalize seu agendamento pelo WhatsApp.",
  alternates: { canonical: "/agendar/" },
};

export default function AgendarPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-700 pb-24 pt-8 text-white sm:pt-12">
        <div className="bg-paws pointer-events-none absolute inset-0 opacity-40 invert" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-32 -top-36 size-56 rounded-full bg-coral-500 sm:-right-24 sm:-top-24 sm:size-72" aria-hidden="true" />
        <Container className="relative">
          <Eyebrow className="!text-coral-400">Agendamento online</Eyebrow>
          <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-5xl">Agende o atendimento do seu pet</h1>
          <p className="mt-3 flex items-start gap-2 text-navy-100">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-coral-400" aria-hidden="true" />
            Leva menos de um minuto. O horário é confirmado pela nossa equipe no WhatsApp.
          </p>
        </Container>
      </section>
      <section className="relative -mt-16 pb-16">
        <Container>
          <div className="rounded-[2rem] bg-cream p-3 shadow-lift sm:p-5">
            <BookingForm />
          </div>
        </Container>
      </section>
    </>
  );
}
