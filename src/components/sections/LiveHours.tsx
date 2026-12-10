"use client";

import { useEffect, useState } from "react";
import { Building2, CalendarDays, Siren } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/Section";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { emergencyWhatsappMessage, siteConfig, whatsappLink } from "@/config/site";
import { isHoliday, nowParts, vetStatus, type VetStatus } from "@/lib/status";

const cards: { id: VetStatus; icon: typeof Siren; title: string; rows: [string, string][] }[] = [
  {
    id: "comercial",
    icon: Building2,
    title: "Atendimento comercial",
    rows: [
      ["Segunda a sexta", "7h às 18h"],
      ["Sábado", "8h às 11h"],
    ],
  },
  {
    id: "plantao",
    icon: Siren,
    title: "Plantão veterinário",
    rows: [
      ["Segunda a sexta", "após as 18h"],
      ["Sábado", "após as 11h"],
    ],
  },
  { id: "domingo", icon: CalendarDays, title: "Domingos e feriados", rows: [["Regime de plantão", "24h"]] },
];

const headline: Record<VetStatus, string> = {
  comercial: "Atendimento comercial: estamos abertos.",
  plantao: "Plantão veterinário: atendendo agora.",
  domingo: "Plantão 24h: atendendo agora.",
};

export function LiveHours() {
  const [now, setNow] = useState<ReturnType<typeof nowParts> | null>(null);
  useEffect(() => {
    const tick = () => setNow(nowParts(siteConfig.timeZone));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);
  const status = now ? vetStatus(now.weekday, now.minutes, now.date) : null;
  const holiday = !!now && isHoliday(now.date);

  return (
    <section id="horarios" className="relative overflow-hidden bg-navy-700 py-20 text-white sm:py-24" aria-labelledby="horarios-titulo">
      <div className="bg-paws pointer-events-none absolute inset-0 opacity-40 invert" aria-hidden="true" />
      <Container className="relative text-center">
        <Eyebrow className="!text-coral-400">Horários e plantão</Eyebrow>
        <p className="mt-4 font-display text-7xl font-black tabular-nums tracking-tight sm:text-8xl" aria-hidden="true">
          {now ? (
            <>
              {now.hh}
              <span className="animate-pulse text-coral-500">:</span>
              {now.mm}
            </>
          ) : (
            "--:--"
          )}
        </p>
        <h2 id="horarios-titulo" className="mt-2 font-display text-xl font-extrabold sm:text-2xl" aria-live="polite">
          {holiday ? "Feriado: plantão 24h atendendo agora." : status ? headline[status] : "Veja nossos horários de atendimento."}
        </h2>
        <p className="mt-1 text-sm text-navy-100">Horário de {siteConfig.location.state} ({siteConfig.timeZone.replace("America/", "").replace("_", " ")})</p>

        <ul className="mx-auto mt-10 grid max-w-4xl gap-4 text-left md:grid-cols-3">
          {cards.map(({ id, icon: Icon, title, rows }) => {
            const active = status === id;
            return (
              <li
                key={id}
                className={`relative rounded-3xl p-5 transition-all ${
                  active ? "bg-white text-ink shadow-lift ring-4 ring-coral-500" : "bg-white/5 ring-1 ring-white/15"
                }`}
              >
                {active && (
                  <span className="absolute -top-3 right-4 rounded-full bg-coral-500 px-3 py-1 text-xs font-bold text-navy-900">Agora</span>
                )}
                <p className="flex items-center gap-2 font-bold">
                  <Icon className={`size-5 ${active ? "text-coral-600" : "text-coral-400"}`} aria-hidden="true" />
                  {title}
                </p>
                <dl className="mt-3 space-y-1.5 text-sm">
                  {rows.map(([d, h]) => (
                    <div key={d} className="flex justify-between gap-3">
                      <dt className={active ? "text-muted" : "text-navy-100"}>{d}</dt>
                      <dd className="font-semibold">{h}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            );
          })}
        </ul>

        <a
          href={whatsappLink(emergencyWhatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-coral-500 px-6 py-3.5 font-bold text-navy-900 shadow-lift transition hover:-translate-y-0.5 hover:bg-coral-400"
        >
          <WhatsAppIcon /> Plantão {siteConfig.phoneDisplay}
        </a>
        <p className="mt-4 text-xs text-navy-100">
          Banho e tosa: segunda a sexta, 8h às 17h · sábado, 8h às 12h.
        </p>
      </Container>
    </section>
  );
}
