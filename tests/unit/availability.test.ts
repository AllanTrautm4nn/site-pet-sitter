import { describe, expect, it } from "vitest";
import { getService } from "@/config/services";
import { generateSlots, isDateSelectable, nowInTimeZone, weekdayOf } from "@/lib/availability";

const clinic = getService("consulta-clinica")!;
const home = getService("consulta-domiciliar")!;
const grooming = getService("banho-e-tosa")!;
// segunda-feira, 30/11/2026, 10:00
const now = { date: "2026-11-30", minutes: 10 * 60 };

describe("disponibilidade", () => {
  it("calcula o dia da semana", () => {
    expect(weekdayOf("2026-11-29")).toBe(0); // domingo
    expect(weekdayOf("2026-11-30")).toBe(1);
  });

  it("bloqueia datas passadas, domingos, feriados e além do limite", () => {
    expect(isDateSelectable(clinic, "2026-11-27", now)).toBe(false);
    expect(isDateSelectable(clinic, "2026-12-06", now)).toBe(false); // domingo
    expect(isDateSelectable(clinic, "2026-12-25", now)).toBe(false); // bloqueado
    expect(isDateSelectable(clinic, "2027-03-01", now)).toBe(false); // > 45 dias
    expect(isDateSelectable(clinic, "2026-12-01", now)).toBe(true);
  });

  it("respeita horários diferentes por serviço", () => {
    const sat = "2026-12-05";
    expect(generateSlots(clinic, sat, now).map((s) => s.time).at(-1)! < "11:00").toBe(true);
    expect(generateSlots(grooming, sat, now).map((s) => s.time)).toEqual(["08:00", "09:30"]);
  });

  it("aplica duração e intervalo entre atendimentos", () => {
    const slots = generateSlots(home, "2026-12-01", now).map((s) => s.time);
    // 60 min + 30 min de intervalo, das 7h às 18h
    expect(slots).toEqual(["07:00", "08:30", "10:00", "11:30", "13:00", "14:30", "16:00"]);
  });

  it("marca horários de hoje dentro da antecedência mínima como indisponíveis", () => {
    const slots = generateSlots(clinic, "2026-11-30", now);
    const available = slots.filter((s) => s.available).map((s) => s.time);
    expect(available[0] >= "12:00").toBe(true);
    expect(slots.find((s) => s.time === "07:00")?.available).toBe(false);
  });

  it("marca horários ocupados vindos do provedor", () => {
    const slots = generateSlots(clinic, "2026-12-01", now, ["09:00"]);
    expect(slots.find((s) => s.time === "09:00")).toEqual({ time: "09:00", available: false, reason: "booked" });
  });

  it("usa o fuso horário configurado", () => {
    const n = nowInTimeZone("America/Campo_Grande", new Date("2026-11-30T03:30:00Z"));
    expect(n).toEqual({ date: "2026-11-29", minutes: 23 * 60 + 30 });
  });
});
