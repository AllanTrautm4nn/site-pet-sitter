import { bookingRules, type Service } from "@/config/services";

/**
 * Geração dos horários de atendimento a partir da configuração.
 *
 * IMPORTANTE: não existe (ainda) uma fonte de dados com a agenda real.
 * Os horários exibidos são os horários de atendimento configurados; um
 * horário só fica "indisponível" por regra (passado, antecedência mínima,
 * dia bloqueado) ou se o `AvailabilityProvider` informar que está ocupado.
 * Para integrar um banco de dados/painel administrativo no futuro, basta
 * implementar `AvailabilityProvider` e trocar `availabilityProvider`.
 */

export type Slot = { time: string; available: boolean; reason?: "past" | "booked" };

export interface AvailabilityProvider {
  /** Horários já ocupados ("HH:MM") para um serviço em uma data (AAAA-MM-DD). */
  getBookedTimes(serviceId: string, date: string): Promise<string[]>;
}

/** Provedor atual: sem banco de dados, nenhum horário é marcado como ocupado. */
export const availabilityProvider: AvailabilityProvider = {
  async getBookedTimes() {
    return [];
  },
};

// ---------------------------------------------------------------------------
// Datas
// ---------------------------------------------------------------------------

export const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

export const fromMinutes = (total: number) =>
  `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;

export const isoDate = (y: number, m: number, d: number) =>
  `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

/** Dia da semana (0 = domingo) de uma data AAAA-MM-DD, sem depender de fuso. */
export function weekdayOf(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay() as 0 | 1 | 2 | 3 | 4 | 5 | 6;
}

export function addDays(date: string, days: number) {
  const [y, m, d] = date.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return isoDate(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
}

/** "Agora" no fuso da empresa: data AAAA-MM-DD e minutos desde a meia-noite. */
export function nowInTimeZone(timeZone: string, now: Date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "00";
  return {
    date: `${get("year")}-${get("month")}-${get("day")}`,
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

export function formatDateLong(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

export function formatDateShort(date: string) {
  const [y, m, d] = date.split("-");
  return `${d}/${m}/${y}`;
}

// ---------------------------------------------------------------------------
// Regras
// ---------------------------------------------------------------------------

type Now = { date: string; minutes: number };

/** Indica se a data pode ser escolhida para o serviço. */
export function isDateSelectable(service: Service, date: string, now: Now) {
  if (date < now.date) return false;
  if (date > addDays(now.date, bookingRules.maxAdvanceDays)) return false;
  if (bookingRules.blockedDates.includes(date)) return false;
  const ranges = service.schedule.weekly[weekdayOf(date)];
  if (!ranges || ranges.length === 0) return false;
  // Se for hoje, precisa ainda haver algum horário livre.
  if (date === now.date) return generateSlots(service, date, now).some((s) => s.available);
  return true;
}

/** Lista todos os horários do dia para o serviço, marcando os indisponíveis. */
export function generateSlots(
  service: Service,
  date: string,
  now: Now,
  bookedTimes: string[] = [],
): Slot[] {
  const ranges = service.schedule.weekly[weekdayOf(date)] ?? [];
  const { slotMinutes, bufferMinutes } = service.schedule;
  const step = slotMinutes + bufferMinutes;
  const earliest =
    date === now.date ? now.minutes + bookingRules.minAdvanceHours * 60 : -Infinity;

  const slots: Slot[] = [];
  for (const range of ranges) {
    const end = toMinutes(range.end);
    for (let t = toMinutes(range.start); t + slotMinutes <= end; t += step) {
      const time = fromMinutes(t);
      if (date < now.date || t < earliest) {
        slots.push({ time, available: false, reason: "past" });
      } else if (bookedTimes.includes(time)) {
        slots.push({ time, available: false, reason: "booked" });
      } else {
        slots.push({ time, available: true });
      }
    }
  }
  return slots;
}
