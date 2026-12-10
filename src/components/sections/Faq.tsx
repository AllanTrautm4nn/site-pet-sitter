import { ChevronDown } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { faq } from "@/config/content";

export function Faq() {
  return (
    <section id="duvidas" className="bg-beige py-20 sm:py-24" aria-labelledby="faq-titulo">
      <Container className="max-w-3xl">
        <SectionHeading id="faq-titulo" eyebrow="Dúvidas frequentes" title="Antes de chamar no WhatsApp" />
        <div className="mt-10 space-y-3">
          {faq.map((f) => (
            <details key={f.q} className="paw-card reveal group rounded-2xl bg-white shadow-soft ring-1 ring-mist-100 open:ring-navy-100">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-bold text-navy-900">
                {f.q}
                <ChevronDown className="size-5 shrink-0 text-coral-600 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
