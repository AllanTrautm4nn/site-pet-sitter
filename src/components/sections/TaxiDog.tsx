"use client";

import Link from "next/link";
import { useState } from "react";
import { CarFront, HeartHandshake, House } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { showPrices, taxiDogFees, taxiDogMaxSliderKm, taxiDogPerKmAbove } from "@/config/grooming";
import { whatsappLink } from "@/config/site";
import { formatDateShort } from "@/lib/availability";
import { brl, taxiDogFee } from "@/lib/pricing";

export function TaxiDog() {
  const [km, setKm] = useState(5);
  const fee = taxiDogFee(km);
  const [out, setOut] = useState("");
  const [back, setBack] = useState("");
  const datesOk = out && back && back >= out;

  const sitterMsg = datesOk
    ? `Olá! Gostaria de consultar a disponibilidade do Pet Sitter (cuidados em casa) de ${formatDateShort(out)} a ${formatDateShort(back)}.`
    : "";

  return (
    <section id="taxi-dog" className="bg-navy-50 py-20 sm:py-24" aria-labelledby="taxi-titulo">
      <Container>
        <SectionHeading id="taxi-titulo" eyebrow="Táxi Dog e Pet Sitter" title="A gente busca, cuida e leva de volta" />
        <div className="mt-12 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          <div className="paw-card reveal rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-mist-100 sm:p-8">
            <h3 className="flex items-center gap-3 text-lg font-bold text-navy-900">
              <span className="grid size-11 place-items-center rounded-full bg-navy-600 text-white"><CarFront className="size-5" aria-hidden="true" /></span>
              Táxi Dog para o banho e tosa
            </h3>
            <p className="mt-3 text-muted">
              Nós buscamos o seu pet, realizamos o banho e tosa e levamos de volta para casa, com segurança e conforto.
            </p>

            <div className="relative mt-6 h-24 overflow-hidden rounded-2xl bg-mist-50" aria-hidden="true">
              <svg viewBox="0 0 400 90" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                <path d="M40 70 Q200 -10 360 50" fill="none" stroke="#0e4a72" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
              </svg>
              <CarFront
                className="absolute bottom-3 size-8 text-navy-600 transition-all duration-500"
                style={{ left: `calc(${Math.min(km / taxiDogMaxSliderKm, 1) * 78 + 4}% )` }}
              />
              <House className="absolute bottom-6 right-6 size-8 text-coral-500" />
            </div>

            {showPrices && (
              <>
                <div className="mt-5 flex items-end justify-between gap-4">
                  <label htmlFor="km" className="text-sm font-semibold text-ink">
                    Distância da sua casa (ida)
                    <span className="block font-display text-2xl font-extrabold text-navy-900">{km} km</span>
                  </label>
                  <span className="text-right text-sm text-muted">
                    Taxa de deslocamento
                    <strong className="block font-display text-2xl font-extrabold text-coral-600" data-testid="taxa-taxi">{fee !== null ? brl(fee) : "-"}</strong>
                  </span>
                </div>
                <input
                  id="km"
                  type="range"
                  min={1}
                  max={taxiDogMaxSliderKm}
                  value={km}
                  onChange={(e) => setKm(Number(e.target.value))}
                  className="mt-3 w-full accent-[#f28a1e]"
                />
                <ul className="mt-5 grid grid-cols-2 gap-2 text-sm">
                  {taxiDogFees.map((b, i) => {
                    const from = i === 0 ? 0 : taxiDogFees[i - 1].upToKm + 1;
                    const active = fee === b.fee && km <= b.upToKm && km >= from;
                    return (
                      <li key={b.upToKm} className={`flex justify-between rounded-xl px-3 py-2 ${active ? "bg-coral-500 font-bold text-navy-900" : "bg-mist-50"}`}>
                        <span>{i === 0 ? `Até ${b.upToKm} km` : `${from} a ${b.upToKm} km`}</span>
                        <span className="font-semibold">{brl(b.fee)}</span>
                      </li>
                    );
                  })}
                  <li className={`flex justify-between rounded-xl px-3 py-2 ${km > taxiDogFees[taxiDogFees.length - 1].upToKm ? "bg-coral-500 font-bold text-navy-900" : "bg-mist-50"}`}>
                    <span>Acima de {taxiDogFees[taxiDogFees.length - 1].upToKm} km</span>
                    <span className="font-semibold">{brl(taxiDogPerKmAbove)}/km</span>
                  </li>
                </ul>
                <p className="mt-2 text-xs text-muted">Taxa de ida e volta. Valores de referência, confirmados no agendamento.</p>
              </>
            )}
            <Link href="/agendar/?servico=banho-e-tosa" className="mt-6 inline-flex rounded-full bg-navy-600 px-6 py-3.5 font-semibold text-white shadow-soft transition hover:bg-navy-700">
              Agendar com Táxi Dog
            </Link>
          </div>

          <div className="paw-card reveal relative overflow-hidden rounded-[2rem] bg-navy-700 p-6 text-white sm:p-8">
            <h3 className="flex items-center gap-3 text-lg font-bold">
              <span className="grid size-11 place-items-center rounded-full bg-white text-coral-600"><HeartHandshake className="size-5" aria-hidden="true" /></span>
              Pet Sitter
            </h3>
            <p className="mt-3 text-navy-100">
              Cuidados em casa para cães e gatos durante viagens ou ausências da família. Indique as datas e consulte a agenda.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <label className="text-xs font-bold uppercase tracking-wider text-navy-100">
                Saída
                <input type="date" value={out} onChange={(e) => setOut(e.target.value)} className="mt-1 w-full rounded-xl bg-white px-3 py-2.5 text-sm font-normal text-ink" />
              </label>
              <label className="text-xs font-bold uppercase tracking-wider text-navy-100">
                Volta
                <input type="date" value={back} min={out || undefined} onChange={(e) => setBack(e.target.value)} className="mt-1 w-full rounded-xl bg-white px-3 py-2.5 text-sm font-normal text-ink" />
              </label>
            </div>
            <p className="mt-3 rounded-xl bg-white/10 px-3 py-2 text-sm" aria-live="polite">
              {datesOk
                ? `De ${formatDateShort(out)} a ${formatDateShort(back)}.`
                : out && back
                  ? "A volta precisa ser depois da saída."
                  : "Escolha as datas de saída e de volta."}
            </p>
            <a
              href={datesOk ? whatsappLink(sitterMsg) : undefined}
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={!datesOk}
              className={`mt-5 flex w-full justify-center rounded-full px-6 py-3.5 font-bold transition ${datesOk ? "bg-coral-500 text-navy-900 hover:bg-coral-400" : "pointer-events-none bg-white/15 text-white/60"}`}
            >
              Consultar disponibilidade
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
