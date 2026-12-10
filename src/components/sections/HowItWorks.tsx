import Link from "next/link";
import { Container, SectionHeading } from "@/components/ui/Section";
import { buttonClass } from "@/components/ui/Button";
import { howItWorks } from "@/config/content";

export function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-coral-500 py-20 sm:py-24" aria-labelledby="como-funciona">
      <Container>
        <SectionHeading id="como-funciona" tone="orange" eyebrow="Agendamento" title="Agendar é simples assim" />
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {howItWorks.map((s, i) => (
            <li key={s.title} className="paw-card reveal relative rounded-3xl bg-white p-7 shadow-lift" style={{ transitionDelay: `${i * 90}ms` }}>
              <span className="font-display text-5xl font-extrabold text-coral-500" aria-hidden="true">0{i + 1}</span>
              <h3 className="mt-3 text-lg font-bold text-navy-900">{s.title}</h3>
              <p className="mt-1.5 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <Link href="/agendar/" className={buttonClass("primary", "lg")}>Começar agendamento</Link>
        </div>
      </Container>
    </section>
  );
}
