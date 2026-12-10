"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import type { Service } from "@/config/services";
import { bookingRules } from "@/config/services";
import { addDays, formatDateLong, isDateSelectable, isoDate } from "@/lib/availability";

const WEEK = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const WEEK_FULL = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

type Props = {
  service: Service;
  now: { date: string; minutes: number };
  value: string;
  onChange: (date: string) => void;
  invalid?: boolean;
};

export function Calendar({ service, now, value, onChange, invalid }: Props) {
  const [ty, tm] = now.date.split("-").map(Number);
  // Abre no mês da data escolhida ou, se não houver, no mês do primeiro dia com atendimento
  const [view, setView] = useState(() => {
    let start = value;
    for (let i = 0; !start && i <= bookingRules.maxAdvanceDays; i++) {
      const d = addDays(now.date, i);
      if (isDateSelectable(service, d, now)) start = d;
    }
    const [y, m] = (start || now.date).split("-").map(Number);
    return { y, m };
  });

  const maxDate = addDays(now.date, bookingRules.maxAdvanceDays);
  const [my, mm] = maxDate.split("-").map(Number);
  const canPrev = view.y > ty || (view.y === ty && view.m > tm);
  const canNext = view.y < my || (view.y === my && view.m < mm);

  const move = (delta: number) =>
    setView(({ y, m }) => {
      const nm = m + delta;
      if (nm < 1) return { y: y - 1, m: 12 };
      if (nm > 12) return { y: y + 1, m: 1 };
      return { y, m: nm };
    });

  const cells = useMemo(() => {
    const first = new Date(Date.UTC(view.y, view.m - 1, 1)).getUTCDay();
    const days = new Date(Date.UTC(view.y, view.m, 0)).getUTCDate();
    const out: (null | { date: string; day: number; selectable: boolean })[] = [];
    for (let i = 0; i < first; i++) out.push(null);
    for (let d = 1; d <= days; d++) {
      const date = isoDate(view.y, view.m, d);
      out.push({ date, day: d, selectable: isDateSelectable(service, date, now) });
    }
    return out;
  }, [view, service, now]);

  const monthLabel = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(view.y, view.m - 1, 1)),
  );

  const openDays = Object.keys(service.schedule.weekly)
    .map(Number)
    .sort()
    .map((d) => WEEK_FULL[d]);

  return (
    <div className={`rounded-3xl bg-white p-4 ring-1 sm:p-5 ${invalid ? "ring-red-300" : "ring-mist-100"}`}>
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => move(-1)}
          disabled={!canPrev}
          className="grid size-10 place-items-center rounded-full text-navy-700 hover:bg-mist-50 disabled:opacity-30"
          aria-label="Mês anterior"
        >
          <ChevronLeft className="size-5" />
        </button>
        <p className="font-display text-lg font-extrabold capitalize text-navy-900" aria-live="polite">
          {monthLabel}
        </p>
        <button
          type="button"
          onClick={() => move(1)}
          disabled={!canNext}
          className="grid size-10 place-items-center rounded-full text-navy-700 hover:bg-mist-50 disabled:opacity-30"
          aria-label="Próximo mês"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>

      <div className="mt-3 grid grid-cols-7 gap-1 text-center" role="grid" aria-label={`Calendário de ${monthLabel}`}>
        {WEEK.map((w) => (
          <div key={w} role="columnheader" className="py-1 text-xs font-semibold uppercase text-muted">
            {w}
          </div>
        ))}
        {cells.map((c, i) =>
          c === null ? (
            <div key={`e${i}`} role="gridcell" />
          ) : (
            <div key={c.date} role="gridcell">
              <button
                type="button"
                data-date={c.date}
                disabled={!c.selectable}
                onClick={() => onChange(c.date)}
                aria-pressed={value === c.date}
                aria-label={`${formatDateLong(c.date)}${c.selectable ? "" : ", indisponível"}`}
                className={`relative mx-auto grid aspect-square w-full max-w-11 place-items-center rounded-2xl text-[15px] font-semibold transition-all ${
                  value === c.date
                    ? "bg-navy-600 text-white shadow-soft"
                    : c.selectable
                      ? "bg-mist-50 text-navy-900 hover:bg-mist-200 ring-1 ring-mist-200"
                      : "cursor-not-allowed text-ink/25 line-through decoration-ink/20"
                }`}
              >
                {c.day}
                {c.date === now.date && (
                  <span className={`absolute bottom-1 size-1 rounded-full ${value === c.date ? "bg-white" : "bg-coral-500"}`} aria-hidden="true" />
                )}
              </button>
            </div>
          ),
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-mist-100 pt-3 text-xs text-muted">
        <span className="flex items-center gap-1.5"><span className="size-3 rounded bg-mist-50 ring-1 ring-mist-200" />Com atendimento</span>
        <span className="flex items-center gap-1.5"><span className="size-3 rounded bg-navy-600" />Selecionado</span>
        <span className="flex items-center gap-1.5"><span className="text-ink/30 line-through">12</span>Indisponível</span>
      </div>
      <p className="mt-2 text-xs text-muted">
        {service.name}: atendimento {openDays.join(", ")}.
      </p>
    </div>
  );
}
