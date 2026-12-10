import { Container, SectionHeading } from "@/components/ui/Section";
import { IconBadge } from "@/components/ui/ServiceIcon";
import { differentials } from "@/config/content";
import { siteConfig } from "@/config/site";

export function AboutCompany() {
  return (
    <section id="sobre-empresa" className="bg-white py-20 sm:py-24" aria-labelledby="sobre-titulo">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        <div>
          <SectionHeading
            id="sobre-titulo"
            align="left"
            eyebrow={`Sobre a ${siteConfig.name}`}
            title="Medicina veterinária que chega até a sua porta"
            text={
              <>
                A {siteConfig.name} nasceu para tornar o cuidado veterinário mais próximo, tranquilo e humano. Sob a
                responsabilidade da {siteConfig.professionalName}, oferecemos consultas no ambiente onde o pet se sente
                seguro, além de avaliação pré-operatória, consultas clínicas e banho e tosa.
              </>
            }
          />
        </div>
        <ul className="grid gap-4 sm:grid-cols-2" aria-label="Diferenciais">
          {differentials.map((d, i) => (
            <li
              key={d.title}
              className="paw-card reveal rounded-3xl bg-cream p-6 ring-1 ring-mist-100"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <IconBadge name={d.icon} tone={i % 2 ? "navy" : "mist"} size="sm" />
              <h3 className="mt-4 text-lg font-bold text-navy-900">{d.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{d.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
