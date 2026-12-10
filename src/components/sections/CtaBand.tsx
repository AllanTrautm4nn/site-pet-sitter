/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { defaultWhatsappGreeting, whatsappLink } from "@/config/site";

export function CtaBand() {
  return (
    <section className="py-12 sm:py-16" aria-labelledby="cta-titulo">
      <Container>
        <div className="reveal relative overflow-hidden rounded-[2.5rem] bg-navy-700 px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -left-20 -top-20 size-72 rounded-full bg-mist-400/20 blur-2xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-24 -right-10 size-80 rounded-full bg-coral-500/20 blur-2xl" aria-hidden="true" />
          <img src="/brand/marca-coracao.webp" alt="" width={80} height={70} loading="lazy" className="relative mx-auto mb-5 w-20 rounded-2xl bg-white p-2" />
          <h2 id="cta-titulo" className="relative mx-auto max-w-2xl font-display text-3xl font-extrabold leading-tight sm:text-4xl text-balance">
            Seu pet merece um cuidado feito com calma e carinho
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-navy-100">Escolha o serviço, sugira um horário e finalize pelo WhatsApp.</p>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/agendar/" className={buttonClass("light", "lg")}>
              <CalendarCheck className="size-5" aria-hidden="true" /> Agendar atendimento
            </Link>
            <a href={whatsappLink(defaultWhatsappGreeting)} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "lg")}>
              <WhatsAppIcon /> Falar no WhatsApp
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
