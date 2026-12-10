/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowRight, Award, BriefcaseMedical, CircleCheck, GraduationCap, IdCard } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
import { vetProfile } from "@/config/content";
import { siteConfig } from "@/config/site";

function VetPortrait() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="absolute -inset-4 -z-10 rotate-3 rounded-[2.5rem] bg-coral-500" aria-hidden="true" />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] bg-white shadow-lift">
        <Photo
          src={siteConfig.images.vet}
          alt={`Foto profissional de ${vetProfile.name}`}
          fallback={
            <div className="flex h-full flex-col items-center justify-center gap-4 bg-gradient-to-b from-white to-beige p-8 text-center">
              <img src="/brand/logo-ellen.webp" alt={`Logotipo ${vetProfile.name}`} width={640} height={571} loading="lazy" className="w-full" />
            </div>
          }
        />
      </div>
      <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-navy-600 px-4 py-2 text-sm font-semibold text-white shadow-lift">
        <IdCard className="size-4" aria-hidden="true" />
        {vetProfile.crmv}
      </div>
    </div>
  );
}

export function VetSection({ full = false }: { full?: boolean }) {
  const blocks = [
    { icon: GraduationCap, title: "Formação acadêmica", items: vetProfile.education },
    { icon: Award, title: "Especializações", items: vetProfile.specializations },
    { icon: BriefcaseMedical, title: "Experiência profissional", items: vetProfile.experience },
  ];
  return (
    <section id="veterinaria" className={`relative overflow-hidden py-20 sm:py-24 ${full ? "" : "bg-gradient-to-br from-navy-50 via-white to-coral-100"}`} aria-labelledby="vet-titulo">
      <Container className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="reveal"><VetPortrait /></div>
        <div className="reveal">
          <Eyebrow>{vetProfile.role}</Eyebrow>
          <h2 id="vet-titulo" className="mt-3 font-display text-4xl font-extrabold text-navy-900 sm:text-5xl">{vetProfile.name}</h2>
          <p className="mt-2 font-medium text-coral-600">{siteConfig.professionalTitle}</p>
          <p className="mt-5 text-lg leading-relaxed text-muted">{vetProfile.bio}</p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {vetProfile.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-[15px] font-medium text-ink">
                <CircleCheck className="mt-0.5 size-5 shrink-0 text-coral-500" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>

          {full ? (
            <dl className="mt-8 grid gap-4">
              {blocks.map(({ icon: Icon, title, items }) => (
                <div key={title} className="paw-card flex gap-4 rounded-3xl bg-white p-5 shadow-soft ring-1 ring-mist-100">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-mist-100 text-mist-700"><Icon className="size-5" aria-hidden="true" /></span>
                  <div>
                    <dt className="font-bold text-navy-900">{title}</dt>
                    {items.map((it) => (<dd key={it} className="mt-1 text-[15px] text-muted">{it}</dd>))}
                  </div>
                </div>
              ))}
            </dl>
          ) : (
            <Link href="/sobre/" className="mt-8 inline-flex items-center gap-2 font-semibold text-navy-600 underline-offset-4 hover:underline">
              Conheça a trajetória da veterinária <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </Container>
    </section>
  );
}
