import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { IconBadge } from "@/components/ui/ServiceIcon";
import { buttonClass } from "@/components/ui/Button";
import { exams, rapidTests, vetCatalog } from "@/config/services";

export function VetCatalog() {
  return (
    <section id="atendimentos" className="bg-navy-50 py-20 sm:py-24" aria-labelledby="catalogo-titulo">
      <Container>
        <SectionHeading
          id="catalogo-titulo"
          eyebrow="Serviços médicos e exames"
          title="Atendimento domiciliar e clínico de cães e gatos"
          text="Da prevenção à emergência: tudo o que seu pet precisa, com a mesma veterinária acompanhando de perto."
        />
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {vetCatalog.map((s, i) => (
            <li
              key={s.name}
              className="paw-card reveal flex items-center gap-4 rounded-3xl bg-white p-4 shadow-soft ring-1 ring-mist-100"
              style={{ transitionDelay: `${(i % 6) * 50}ms` }}
            >
              <IconBadge name={s.icon} tone={s.icon === "emergency" ? "coral" : i % 2 ? "navy" : "mist"} size="sm" />
              <span>
                <strong className="block text-navy-900">{s.name}</strong>
                <span className="text-sm text-muted">{s.text}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div className="paw-card reveal rounded-3xl bg-white p-6 shadow-soft ring-1 ring-mist-100">
            <h3 className="font-display text-xl font-extrabold text-navy-900">Exames que realizamos</h3>
            <ul className="mt-5 grid grid-cols-3 gap-3 text-center">
              {exams.map((e) => (
                <li key={e.name} className="flex flex-col items-center gap-2 rounded-2xl bg-mist-50 p-4 text-sm font-semibold text-navy-900">
                  <IconBadge name={e.icon} tone="navy" size="sm" />
                  {e.name}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal rounded-3xl bg-navy-700 p-6 text-white">
            <h3 className="font-display text-xl font-extrabold">Testes rápidos</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {rapidTests.map((t) => (
                <li key={t} className="flex items-center gap-2 font-semibold">
                  <CircleCheck className="size-5 text-coral-400" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link href="/agendar/" className={buttonClass("primary", "lg")}>Agendar atendimento</Link>
        </div>
      </Container>
    </section>
  );
}
