import { siteConfig } from "@/config/site";
import { toMinutes } from "@/lib/availability";

export type VetStatus = "comercial" | "plantao" | "domingo";

/** true se a data (AAAA-MM-DD) estiver na lista de feriados do site. */
export const isHoliday = (date?: string) => !!date && siteConfig.holidays.includes(date);

/**
 * Situação do atendimento veterinário em um dia/minuto do fuso da empresa.
 * Domingos e feriados = plantão 24h ("domingo").
 */
export function vetStatus(weekday: number, minutes: number, date?: string): VetStatus {
  if (weekday === 0 || isHoliday(date)) return "domingo";
  const range = siteConfig.vetBusinessHours[weekday];
  if (range && minutes >= toMinutes(range[0]) && minutes < toMinutes(range[1])) return "comercial";
  return "plantao";
}

/** Dia da semana e hora atuais no fuso configurado. */
export function nowParts(timeZone: string, now: Date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const weekday = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const hh = get("hour");
  const mm = get("minute");
  const date = `${get("year")}-${get("month")}-${get("day")}`;
  return { weekday, hh, mm, date, minutes: Number(hh) * 60 + Number(mm) };
}
