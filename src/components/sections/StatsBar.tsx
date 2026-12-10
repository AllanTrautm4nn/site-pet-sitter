import { House, Clock, Siren } from "lucide-react";
import { Container } from "@/components/ui/Section";

const items = [
  { icon: House, title: "Em casa", text: "Consulta domiciliar para cães e gatos", tone: "text-navy-700" },
  { icon: Clock, title: "7h às 18h", text: "Segunda a sexta · Sábado, 8h às 11h", tone: "text-navy-700" },
  { icon: Siren, title: "Plantão", text: "Noites, sábados à tarde, domingos e feriados", tone: "text-coral-600" },
];

export function StatsBar() {
  return (
    <Container className="relative z-10 -mt-6 sm:-mt-10">
      <ul className="paw-card reveal grid divide-y divide-mist-100 rounded-3xl bg-white px-6 shadow-lift ring-1 ring-mist-100 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-0">
        {items.map(({ icon: Icon, title, text, tone }) => (
          <li key={title} className="flex items-center gap-4 py-4 sm:px-7 sm:py-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-coral-500 text-white"><Icon className="size-6" strokeWidth={1.75} aria-hidden="true" /></span>
            <span>
              <strong className={`block font-display text-2xl font-extrabold ${tone}`}>{title}</strong>
              <span className="text-sm text-muted">{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </Container>
  );
}
