import { Clock, MapPin, Phone } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { buttonClass } from "@/components/ui/Button";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { defaultWhatsappGreeting, siteConfig, whatsappLink } from "@/config/site";

export function Contact() {
  const loc = siteConfig.location;
  const cards = [
    {
      icon: <WhatsAppIcon className="size-5" />,
      title: "WhatsApp comercial",
      body: siteConfig.phoneDisplay,
      href: whatsappLink(defaultWhatsappGreeting),
      cta: "Iniciar conversa",
    },
    {
      icon: <InstagramIcon className="size-5" />,
      title: "Instagram",
      body: `@${siteConfig.instagram.user}`,
      href: siteConfig.instagram.url,
      cta: "Seguir no Instagram",
    },
    {
      icon: <MapPin className="size-5" aria-hidden="true" />,
      title: loc.address ? "Endereço" : "Região de atendimento",
      body: loc.address || loc.serviceArea,
      href: loc.mapsUrl || undefined,
      cta: loc.mapsUrl ? "Ver no mapa" : undefined,
    },
  ];
  return (
    <section id="contato" className="bg-white py-20 sm:py-24" aria-labelledby="contato-titulo">
      <Container>
        <SectionHeading id="contato-titulo" eyebrow="Contato" title="Fale com a gente" text="Tire dúvidas, peça orientações ou agende um atendimento. Respondemos pelo WhatsApp." />
        <div className="mt-12 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <ul className="grid gap-4 sm:grid-cols-2">
            {cards.map((c) => (
              <li key={c.title} className="paw-card reveal flex flex-col rounded-3xl bg-cream p-6 ring-1 ring-mist-100 last:sm:col-span-2">
                <span className="grid size-11 place-items-center rounded-2xl bg-white text-navy-600 shadow-soft">{c.icon}</span>
                <h3 className="mt-4 font-bold text-navy-900">{c.title}</h3>
                <p className="mt-1 text-[15px] text-muted break-words">{c.body}</p>
                {c.href && c.cta && (
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="mt-4 text-sm font-semibold text-navy-600 underline-offset-4 hover:underline">
                    {c.cta} →
                  </a>
                )}
              </li>
            ))}
          </ul>
          <div className="paw-card reveal rounded-3xl bg-navy-600 p-7 text-white sm:p-8">
            <div className="flex items-center gap-3">
              <Clock className="size-5 text-coral-400" aria-hidden="true" />
              <h3 className="text-lg font-bold">Horários de funcionamento</h3>
            </div>
            {(
              [
                ["Veterinária", siteConfig.openingHours.vet],
                ["Banho e tosa", siteConfig.openingHours.grooming],
              ] as const
            ).map(([title, rows]) => (
              <div key={title} className="mt-5">
                <p className="text-xs font-bold uppercase tracking-widest text-coral-400">{title}</p>
                <dl className="mt-1 divide-y divide-white/10">
                  {rows.map((h) => (
                    <div key={h.days} className="flex justify-between gap-4 py-2.5 text-[15px]">
                      <dt className="text-navy-100">{h.days}</dt>
                      <dd className="text-right font-semibold">
                        {h.hours}
                        {"note" in h && h.note && <span className="block text-xs font-normal text-navy-100">{h.note}</span>}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
            <a href={whatsappLink(defaultWhatsappGreeting)} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "lg", "mt-6 w-full")}>
              <WhatsAppIcon />
              Conversar pelo WhatsApp
            </a>
            <p className="mt-4 flex items-center gap-2 text-xs text-navy-100/80">
              <Phone className="size-3.5" aria-hidden="true" /> Emergência fora do horário? Chame o plantão pelo WhatsApp.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
