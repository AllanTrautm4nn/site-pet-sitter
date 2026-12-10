"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarCheck, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { navItems } from "./nav";
import { Container } from "@/components/ui/Section";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { defaultWhatsappGreeting, emergencyWhatsappMessage, whatsappLink } from "@/config/site";

const normalize = (p: string) => (p.endsWith("/") ? p : `${p}/`);

export function Header() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Trava a rolagem enquanto o menu está aberto (links do menu já o fecham)
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => normalize(pathname) === normalize(href);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        // Sem backdrop-blur com o menu aberto: o filtro prenderia o painel `fixed` dentro do header.
        open
          ? "bg-cream shadow-[0_1px_0_rgb(8_42_61/0.06)]"
          : scrolled
            ? "bg-cream/90 shadow-[0_1px_0_rgb(8_42_61/0.06)] backdrop-blur-md"
            : "bg-transparent"
      }`}
    >
      <Container className="flex h-[72px] items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative rounded-full px-3 py-2 text-[15px] font-medium transition-colors ${
                    isActive(item.href) ? "text-navy-700" : "text-muted hover:text-navy-700"
                  }`}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-coral-500" aria-hidden="true" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink(emergencyWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-coral-100 px-3.5 py-2 text-sm font-bold text-coral-600 transition hover:bg-coral-500 hover:text-navy-900 xl:inline-flex"
          >
            <span className="relative flex size-2.5" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-coral-500 opacity-70" />
              <span className="relative inline-flex size-2.5 rounded-full bg-coral-500" />
            </span>
            Plantão
          </a>
          <Link href="/agendar/" className={buttonClass("primary", "sm", "max-sm:hidden")}>
            <CalendarCheck className="size-4" aria-hidden="true" />
            Agendar atendimento
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-full bg-white text-navy-700 shadow-soft ring-1 ring-mist-100 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      {/* Menu mobile */}
      <div
        id="menu-mobile"
        hidden={!open}
        className="fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto bg-cream lg:hidden"
      >
        <Container className="flex min-h-full flex-col gap-6 py-6">
          <nav aria-label="Menu mobile">
            <ul className="divide-y divide-mist-100 rounded-3xl bg-white px-2 shadow-soft">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between px-4 py-4 font-display text-xl ${
                      isActive(item.href) ? "text-navy-700" : "text-ink"
                    }`}
                  >
                    {item.label}
                    {isActive(item.href) && <span className="size-2 rounded-full bg-coral-500" />}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid gap-3">
            <Link href="/agendar/" onClick={() => setOpen(false)} className={buttonClass("primary", "lg")}>
              <CalendarCheck className="size-5" aria-hidden="true" />
              Agendar atendimento
            </Link>
            <a
              href={whatsappLink(defaultWhatsappGreeting)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("whatsapp", "lg")}
            >
              <WhatsAppIcon />
              Falar no WhatsApp
            </a>
            <a
              href={whatsappLink(emergencyWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("secondary", "lg", "!text-coral-600")}
            >
              Plantão / emergência
            </a>
          </div>
        </Container>
      </div>
    </header>
  );
}
