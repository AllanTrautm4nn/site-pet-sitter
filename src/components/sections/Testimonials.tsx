import { Info, Quote } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { testimonials } from "@/config/content";

export function Testimonials() {
  return (
    <section id="depoimentos" className="bg-navy-700 py-20 sm:py-24" aria-labelledby="depoimentos-titulo">
      <Container>
        <SectionHeading tone="dark" id="depoimentos-titulo" eyebrow="Depoimentos" title="Famílias que confiam no nosso cuidado" />
        {testimonials.demo && (
          <p className="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full bg-coral-100 px-4 py-1.5 text-xs font-semibold text-coral-600">
            <Info className="size-3.5" aria-hidden="true" />
            Conteúdo demonstrativo: depoimentos ilustrativos
          </p>
        )}
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.items.map((t, i) => (
            <li key={t.author} className="paw-card reveal group relative flex flex-col overflow-hidden rounded-3xl bg-white p-7 shadow-soft ring-1 ring-mist-100 duration-300 hover:-translate-y-2 hover:shadow-[0_24px_48px_-12px_rgb(0_0_0/0.45)] hover:ring-4 hover:ring-coral-400" style={{ transitionDelay: `${i * 90}ms` }}>
              <span className="pointer-events-none absolute inset-x-0 top-0 h-1.5 origin-left scale-x-0 bg-coral-500 transition-transform duration-300 group-hover:scale-x-100" aria-hidden="true" />
              <Quote className="size-8 text-coral-500 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 leading-relaxed text-ink/90">“{t.text}”</blockquote>
              <div className="mt-6 flex items-center gap-3 border-t border-mist-100 pt-5">
                <span className="grid size-10 place-items-center rounded-full bg-mist-100 font-display font-extrabold text-mist-700 transition-colors duration-300 group-hover:bg-coral-500 group-hover:text-white" aria-hidden="true">
                  {t.author.split(" ").pop()?.[0]}
                </span>
                <span className="text-sm">
                  <strong className="block text-navy-900">{t.author}</strong>
                  <span className="text-muted">{t.pet}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
