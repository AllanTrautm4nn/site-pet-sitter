import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { navItems } from "./nav";
import { Container } from "@/components/ui/Section";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { siteConfig, whatsappLink, defaultWhatsappGreeting } from "@/config/site";
import { services } from "@/config/services";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-900 text-navy-100">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-navy-100/80">{siteConfig.description}</p>
          <div className="mt-5 flex gap-2">
            <a
              href={siteConfig.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram @${siteConfig.instagram.user}`}
              className="grid size-10 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
            >
              <InstagramIcon />
            </a>
            <a
              href={whatsappLink(defaultWhatsappGreeting)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="grid size-10 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
            >
              <WhatsAppIcon />
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-white">Navegação</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navItems.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="hover:text-white">{i.label}</Link>
              </li>
            ))}
            <li><Link href="/agendar/" className="hover:text-white">Agendar atendimento</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-white">Serviços</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={`/agendar/?servico=${s.id}`} className="hover:text-white">{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-white">Contato</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-coral-400" aria-hidden="true" />
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {siteConfig.phoneDisplay} (WhatsApp)
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-coral-400" aria-hidden="true" />
              <span>{siteConfig.location.address || siteConfig.location.serviceArea}</span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-coral-400" aria-hidden="true" />
              <span>
                <strong className="block text-white">Veterinária</strong>
                {siteConfig.openingHours.vet.map((h) => (
                  <span key={h.days} className="block">{h.days}: {h.hours}</span>
                ))}
                <span className="block">Fora do horário: plantão</span>
                <strong className="mt-2 block text-white">Banho e tosa</strong>
                {siteConfig.openingHours.grooming.map((h) => (
                  <span key={h.days} className="block">{h.days}: {h.hours}</span>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 pt-5 pb-24 text-xs text-navy-100/70 sm:pb-5 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.name} · {siteConfig.professionalName} · {siteConfig.professionalTitle}</p>
          <p>Agendamentos sujeitos à confirmação pelo WhatsApp.</p>
          <p>
            Desenvolvido por{" "}
            {siteConfig.developer.url ? (
              <a href={siteConfig.developer.url} target="_blank" rel="noopener" className="font-semibold text-navy-100 underline-offset-2 hover:text-coral-400 hover:underline">
                {siteConfig.developer.name}
              </a>
            ) : (
              <span className="font-semibold text-navy-100">{siteConfig.developer.name}</span>
            )}
          </p>
        </Container>
      </div>
    </footer>
  );
}
