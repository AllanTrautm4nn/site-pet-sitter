import { describe, expect, it } from "vitest";
import { nowParts, vetStatus } from "@/lib/status";

describe("status do plantão", () => {
  it("identifica atendimento comercial, plantão e domingo", () => {
    expect(vetStatus(1, 10 * 60)).toBe("comercial");
    expect(vetStatus(1, 18 * 60)).toBe("plantao");
    expect(vetStatus(6, 10 * 60 + 59)).toBe("comercial");
    expect(vetStatus(6, 11 * 60)).toBe("plantao");
    expect(vetStatus(0, 12 * 60)).toBe("domingo");
  });

  it("trata feriado como plantão 24h, mesmo em dia útil", () => {
    // 25/12/2026 é sexta-feira, 10h: seria comercial se não fosse feriado.
    expect(vetStatus(5, 10 * 60, "2026-12-24")).toBe("comercial");
    expect(vetStatus(5, 10 * 60, "2026-12-25")).toBe("domingo");
  });

  it("devolve a data local no fuso da empresa", () => {
    // 02:30 UTC de 26/12 ainda é 25/12 em Campo Grande (UTC-4).
    const p = nowParts("America/Campo_Grande", new Date("2026-12-26T02:30:00Z"));
    expect(p.date).toBe("2026-12-25");
    expect(p.hh).toBe("22");
  });
});
