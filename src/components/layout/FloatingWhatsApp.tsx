"use client";

import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { defaultWhatsappGreeting, whatsappLink } from "@/config/site";

export function FloatingWhatsApp() {
  const pathname = usePathname() ?? "";
  // Na página de agendamento, no celular, o botão some para não cobrir a barra
  // de ações (o fluxo já termina no WhatsApp e o menu também tem o atalho).
  const onBooking = pathname.startsWith("/agendar");
  return (
    <a
      href={whatsappLink(defaultWhatsappGreeting)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp"
      className={`group fixed right-4 z-40 flex items-center gap-2 rounded-full bg-whats p-3.5 text-white shadow-lift transition-all hover:bg-whats-dark sm:right-6 sm:p-4 ${
        onBooking ? "max-sm:hidden bottom-6" : "bottom-4 sm:bottom-6"
      }`}
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-whats/40 [animation-duration:2.5s]" aria-hidden="true" />
      <WhatsAppIcon className="size-7" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-40 sm:inline">
        Fale conosco
      </span>
    </a>
  );
}
