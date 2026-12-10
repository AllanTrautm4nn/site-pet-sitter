import Link from "next/link";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { IconBadge } from "@/components/ui/ServiceIcon";
import { services } from "@/config/services";

export function Services({ heading = true, showAllLink = false }: { heading?: boolean; showAllLink?: boolean }) {
  return (
    <section id="servicos" className="py-20 sm:py-24" aria-labelledby={heading ? "servicos-titulo" : undefined}>
      <Container>
        {heading && (
          <SectionHeading
            id="servicos-titulo"
            eyebrow="Serviços"
            title="Tudo o que seu pet precisa, com cuidado de verdade"
            text="Escolha o atendimento e agende em poucos passos. A confirmação do horário é feita pela nossa equipe no WhatsApp."
          />
        )}

        <ul className={`grid gap-5 sm:grid-cols-2 ${heading ? "mt-12" : ""}`}>
          {services.map((s, i) => (
            <li
              key={s.id}
              id={s.id}
              className="paw-card reveal group relative flex flex-col overflow-hidden rounded-4xl border-t-4 border-coral-500 bg-white p-6 shadow-soft ring-1 ring-mist-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-8"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full bg-navy-50 transition-transform duration-500 group-hover:scale-125" aria-hidden="true" />
              <div className="relative flex items-start justify-between gap-4">
                <IconBadge name={s.icon} tone={s.icon === "grooming" ? "coral" : "mist"} />
                <span className="inline-flex items-center gap-1.5 rounded-full bg-beige px-3 py-1 text-xs font-medium text-ink/70">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  {{ home: "Na sua casa", choice: "Em casa ou na clínica", clinic: "Na clínica", grooming: "Com Táxi Dog" }[s.location]}
                </span>
              </div>
              <h3 className="relative mt-6 font-display text-2xl font-extrabold text-navy-900">{s.name}</h3>
              <p className="relative mt-2 text-muted leading-relaxed">{s.summary}</p>
              <ul className="relative mt-5 space-y-2.5">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-[15px] text-ink/90">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-mist-100 text-mist-700">
                      <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
              <div className="relative mt-auto pt-7">
                <Link
                  href={`/agendar/?servico=${s.id}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-coral-500 hover:text-navy-900 sm:w-auto"
                  aria-label={`Agendar serviço: ${s.name}`}
                >
                  Agendar serviço
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>

        {showAllLink && (
          <div className="mt-10 text-center">
            <Link
              href="/servicos/"
              className="inline-flex items-center gap-2 rounded-full border-2 border-navy-600 px-6 py-3 font-semibold text-navy-700 transition-colors hover:bg-navy-600 hover:text-white"
            >
              Ver todos os serviços, exames e testes
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
}
