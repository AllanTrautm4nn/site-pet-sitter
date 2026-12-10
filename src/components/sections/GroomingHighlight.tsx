/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Bath, Car, Scissors } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/Section";
import { buttonClass } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { siteConfig } from "@/config/site";

export function GroomingHighlight() {
  return (
    <section className="py-8 sm:py-12" aria-labelledby="banho-tosa-titulo">
      <Container>
        <div className="reveal grid items-center gap-8 overflow-hidden rounded-[2.5rem] bg-beige p-6 ring-1 ring-coral-100 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:p-14">
          <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-[2rem] bg-white shadow-soft">
            <Photo
              src={siteConfig.images.groomingHighlight}
              alt="Pet após banho e tosa"
              fallback={
                <img
                  src="/brand/logo-banho-tosa.webp"
                  alt="Logotipo Banho e Tosa"
                  width={640}
                  height={595}
                  loading="lazy"
                  className="h-full w-full object-contain p-8"
                />
              }
            />
          </div>
          <div>
            <Eyebrow>Banho e tosa</Eyebrow>
            <h2 id="banho-tosa-titulo" className="mt-3 font-display text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl text-balance">
              Pet limpinho, cheiroso e bem cuidado
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Banhos, banhos terapêuticos e tosa higiênica, na máquina, na tesoura ou da raça. Com olhar veterinário
              para pele, ouvidos e bem-estar. Seg. a sex., 8h às 17h; sáb., 8h às 12h.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Bath, t: "Banho para cães e gatos" },
                { icon: Scissors, t: "Tosa higiênica e estética" },
                { icon: Car, t: "Táxi Dog: buscamos e levamos" },
              ].map(({ icon: Icon, t }) => (
                <li key={t} className="paw-card flex items-center gap-3 rounded-2xl bg-white/70 p-3 text-sm font-medium text-ink">
                  <Icon className="size-5 shrink-0 text-coral-600" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/banho-e-tosa/" className={buttonClass("primary", "lg")}>
                Ver preços e Táxi Dog
              </Link>
              <Link href="/agendar/?servico=banho-e-tosa" className={buttonClass("secondary", "lg")}>
                Agendar banho e tosa
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
