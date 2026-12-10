/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { CalendarCheck, House, MapPin, MessageCircleHeart, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Photo } from "@/components/ui/Photo";
import { defaultWhatsappGreeting, siteConfig, whatsappLink } from "@/config/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-title">
      {/* fundo orgânico */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-navy-50 via-cream to-coral-100" aria-hidden="true">
        <div className="absolute -right-24 top-10 h-[85%] w-[55%] rounded-l-[999px] bg-navy-600 max-lg:hidden" />
        <div className="absolute right-[8%] bottom-6 size-56 rounded-full bg-coral-500 opacity-90 max-lg:hidden" />
        <div className="absolute -left-32 top-1/2 size-[420px] rounded-full bg-coral-100 blur-3xl" />
        <div className="bg-paws absolute inset-0 opacity-60" />
      </div>

      <Container className="grid items-center gap-12 pb-16 pt-6 sm:pt-10 lg:grid-cols-[1.08fr_1fr] lg:gap-8 lg:pb-24 lg:pt-14">
        <div className="reveal">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-mist-700 shadow-soft ring-1 ring-mist-100 backdrop-blur">
            <MapPin className="size-3.5 text-coral-500" aria-hidden="true" />
            Atendimento domiciliar e clínico de cães e gatos
          </p>

          <h1
            id="hero-title"
            className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-tight text-navy-900 sm:text-6xl lg:text-[4.1rem] text-balance"
          >
            Cuidado, carinho e saúde para quem faz{" "}
            <span className="relative whitespace-nowrap text-coral-500 italic">
              parte da família
              <svg className="absolute -bottom-2 left-0 w-full text-navy-600" viewBox="0 0 300 12" fill="none" aria-hidden="true" preserveAspectRatio="none">
                <path d="M2 9C60 3 140 1 298 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
            .
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty">
            Consultas em casa ou na clínica, vacinas, exames, cirurgias e plantão. Banho e tosa com Táxi Dog. Tudo
            com a atenção da {siteConfig.professionalName}.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/agendar/" className={buttonClass("primary", "lg")}>
              <CalendarCheck className="size-5" aria-hidden="true" />
              Agendar atendimento
            </Link>
            <a href={whatsappLink(defaultWhatsappGreeting)} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary", "lg")}>
              <WhatsAppIcon className="size-5 text-whats" />
              Falar no WhatsApp
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-ink/80">
            <li className="flex items-center gap-2"><House className="size-4 text-coral-500" aria-hidden="true" />Cães e gatos</li>
            <li className="flex items-center gap-2"><ShieldCheck className="size-4 text-coral-500" aria-hidden="true" />Plantão 24h aos domingos</li>
            <li className="flex items-center gap-2"><MessageCircleHeart className="size-4 text-coral-500" aria-hidden="true" />Confirmação pelo WhatsApp</li>
          </ul>
        </div>

        {/* Composição visual */}
        <div className="reveal relative mx-auto w-full max-w-[340px] sm:max-w-[460px] lg:max-w-[520px] [transition-delay:120ms]">
          <div className="relative aspect-[4/4.4] overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] bg-gradient-to-b from-navy-100 via-mist-100 to-beige shadow-lift ring-8 ring-white">
            <Photo
              src={siteConfig.images.hero}
              alt="Pet recebendo atendimento veterinário"
              fallback={
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="absolute bottom-0 left-1/2 h-1/2 w-[140%] -translate-x-1/2 rounded-t-[50%] bg-cream/70" aria-hidden="true" />
                  <img
                    src="/brand/marca-coracao.webp"
                    alt="Ilustração de um cão e um gato dentro de um coração"
                    width={320}
                    height={279}
                    className="relative w-[72%] animate-float drop-shadow-[0_18px_30px_rgba(8,42,61,0.18)]"
                    fetchPriority="high"
                  />
                </div>
              }
            />
          </div>

          {/* Selos abaixo da foto, sem cobrir os animais */}
          <div className="relative mt-5 grid grid-cols-2 gap-3">
            <div className="paw-card flex items-center gap-2.5 rounded-2xl bg-white p-2.5 text-xs shadow-lift sm:gap-3 sm:p-3 sm:text-sm">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-coral-500 text-white sm:size-11"><CalendarCheck className="size-5" aria-hidden="true" /></span>
              <span className="leading-tight">
                <strong className="block text-navy-900">Agende online</strong>
                <span className="text-muted">em menos de 1 minuto</span>
              </span>
            </div>
            <div className="paw-card flex items-center gap-2.5 rounded-2xl bg-white p-2.5 text-xs shadow-lift sm:gap-3 sm:p-3 sm:text-sm">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-navy-600 text-white sm:size-11"><House className="size-5" aria-hidden="true" /></span>
              <span className="leading-tight">
                <strong className="block text-navy-900">Vamos até você</strong>
                <span className="text-muted">ou atendemos na clínica</span>
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
