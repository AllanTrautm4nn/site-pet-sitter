"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useState } from "react";
import { Check, Gift, Scissors } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/Section";
import { buttonClass } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { groomingExtras, groomingOptions, packages, showPrices, sizes, tosaTypes, type Size } from "@/config/grooming";
import { siteConfig, whatsappLink } from "@/config/site";
import { brl, groomingEstimate } from "@/lib/pricing";

export function GroomingPricing() {
  const [size, setSize] = useState<Size>("medio");
  const [optionId, setOptionId] = useState(groomingOptions[1].id);
  const [extras, setExtras] = useState<string[]>([]);
  const est = groomingEstimate({ size, optionId, extras });

  const toggle = (id: string) => setExtras((e) => (e.includes(id) ? e.filter((x) => x !== id) : [...e, id]));

  return (
    <section id="precos" className="py-16 sm:py-20" aria-labelledby="precos-titulo">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="reveal">
          <img src="/brand/logo-banho-tosa.webp" alt="Banho e Tosa" width={160} height={149} className="w-36" />
          <Eyebrow className="mt-4">Banho e tosa</Eyebrow>
          <h2 id="precos-titulo" className="mt-3 font-display text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">
            Escolha o porte e veja o preço
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-muted">
            Higiene completa com produtos de qualidade. A tosa pode ser higiênica, na máquina, na tesoura ou no padrão
            da raça.
          </p>
          <div className="mt-6 aspect-[4/3] overflow-hidden rounded-[2rem] bg-mist-100 shadow-soft">
            <Photo src={siteConfig.images.groomingHighlight} alt="Cão e gato após o banho" fallback={null} />
          </div>
          <p className="mt-4 text-sm text-muted">Seg. a sex., 8h às 17h · Sáb., 8h às 12h</p>
        </div>

        <div className="paw-card reveal rounded-[2rem] bg-white p-5 shadow-lift ring-1 ring-mist-100 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-mist-600">1. Porte do pet</p>
          <div role="radiogroup" aria-label="Porte do pet" className="mt-2 grid grid-cols-3 gap-1 rounded-2xl bg-mist-50 p-1">
            {sizes.map((s) => (
              <button
                key={s.id}
                type="button"
                role="radio"
                aria-checked={size === s.id}
                onClick={() => setSize(s.id)}
                className={`rounded-xl px-2 py-2.5 text-sm font-bold transition ${size === s.id ? "bg-navy-600 text-white shadow-soft" : "text-navy-700 hover:bg-white"}`}
              >
                {s.label}
                <span className={`block text-xs font-normal ${size === s.id ? "text-navy-100" : "text-muted"}`}>{s.hint}</span>
              </button>
            ))}
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-widest text-mist-600">2. Serviço</p>
          <div role="radiogroup" aria-label="Serviço de banho e tosa" className="mt-2 grid gap-2">
            {groomingOptions.map((o) => {
              const p = o.prices[size];
              const active = optionId === o.id;
              return (
                <button
                  key={o.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setOptionId(o.id)}
                  className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left text-[15px] transition ${active ? "bg-coral-100 font-semibold text-navy-900 ring-2 ring-coral-500" : "bg-mist-50 text-ink hover:bg-mist-100"}`}
                >
                  <span>
                    {o.name}
                    {o.description && <span className="block text-xs font-normal text-muted">{o.description}</span>}
                  </span>
                  {showPrices && (
                    <span className="shrink-0 rounded-full bg-coral-500 px-3 py-1 text-xs font-bold text-navy-900">
                      {p === null ? "Sob consulta" : brl(p)}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-widest text-mist-600">
            3. Adicionais{showPrices ? ` · ${brl(groomingExtras[0].price)} cada` : ""}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {groomingExtras.map((e) => {
              const on = extras.includes(e.id);
              return (
                <button
                  key={e.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(e.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${on ? "bg-navy-600 text-white" : "bg-mist-50 text-navy-700 ring-1 ring-mist-200 hover:bg-mist-100"}`}
                >
                  {on && <Check className="size-4" aria-hidden="true" />} {e.name}
                </button>
              );
            })}
          </div>

          {showPrices && est && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-navy-700 p-5 text-white">
              <span>
                <span className="block text-xs uppercase tracking-widest text-navy-100">Estimativa</span>
                <strong className="font-display text-3xl font-black tabular-nums" data-testid="estimativa-precos">{brl(est.total)}</strong>
                {est.partial && <span className="block text-xs text-coral-400">+ itens sob consulta</span>}
              </span>
              <Link href="/agendar/?servico=banho-e-tosa" className="rounded-full bg-coral-500 px-5 py-3 font-bold text-navy-900 transition hover:bg-coral-400">
                Agendar este banho
              </Link>
            </div>
          )}
          <p className="mt-3 text-xs text-muted">
            Valores de referência. O valor final é confirmado no atendimento, conforme pelagem, nós e comportamento do pet.
          </p>
        </div>
      </Container>

      <Container className="mt-10 grid gap-4 md:grid-cols-2">
        <div className="paw-card reveal rounded-3xl bg-white p-6 shadow-soft ring-1 ring-mist-100">
          <h3 className="flex items-center gap-2 font-display text-xl font-extrabold text-navy-900">
            <Scissors className="size-5 text-coral-600" aria-hidden="true" /> Tipos de tosa
          </h3>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {tosaTypes.map((t) => (
              <li key={t} className="flex items-center gap-2 text-[15px]">
                <Check className="size-4 text-coral-600" strokeWidth={3} aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="paw-card reveal rounded-3xl bg-beige p-6 ring-1 ring-coral-100">
          <h3 className="flex items-center gap-2 font-display text-xl font-extrabold text-navy-900">
            <Gift className="size-5 text-coral-600" aria-hidden="true" /> Pacotes promocionais
          </h3>
          <p className="mt-1 text-sm text-muted">Mais cuidado e economia para o seu pet.</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-3">
            {packages.map((p) => (
              <li key={p.name} className="rounded-2xl bg-white p-3">
                <strong className="block text-sm text-navy-900">{p.name}</strong>
                <span className="text-xs text-muted">{p.text}</span>
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink("Olá! Gostaria de saber os valores dos pacotes de banho e tosa (mensal, quinzenal e fidelidade).")}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("secondary", "sm", "mt-4")}
          >
            Consultar valores dos pacotes
          </a>
        </div>
      </Container>
    </section>
  );
}
