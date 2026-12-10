/* eslint-disable @next/next/no-img-element */
import { Container } from "@/components/ui/Section";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { siteConfig } from "@/config/site";

export function InstagramCta() {
  return (
    <section className="py-8 sm:py-12" aria-labelledby="insta-titulo">
      <Container>
        <div className="paw-card reveal flex flex-col items-center gap-6 rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-mist-100 sm:flex-row sm:p-8">
          <span className="grid size-20 shrink-0 place-items-center rounded-full bg-white p-1 ring-4 ring-coral-500">
            <img src="/brand/marca-coracao.webp" alt="" width={64} height={56} loading="lazy" className="w-14" />
          </span>
          <div className="flex-1 text-center sm:text-left">
            <h2 id="insta-titulo" className="font-display text-2xl font-extrabold text-navy-900">Acompanhe a rotina no Instagram</h2>
            <p className="mt-1 text-muted">
              Atendimentos, dicas de saúde e os pets que passam por aqui em <strong className="text-navy-700">@{siteConfig.instagram.user}</strong>.
            </p>
          </div>
          <a
            href={siteConfig.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-navy-600 px-6 py-3.5 font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-navy-700"
          >
            <InstagramIcon /> Seguir no Instagram
          </a>
        </div>
      </Container>
    </section>
  );
}
