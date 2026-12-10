import {
  groomingExtras,
  groomingOptions,
  taxiDogFees,
  taxiDogPerKmAbove,
  type Size,
} from "@/config/grooming";

export const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2 });

/** Taxa do Táxi Dog (ida e volta) para uma distância em km. */
export function taxiDogFee(km: number): number | null {
  if (!Number.isFinite(km) || km <= 0) return null;
  const band = taxiDogFees.find((b) => km <= b.upToKm);
  if (band) return band.fee;
  return Math.ceil(km) * taxiDogPerKmAbove;
}

export type Estimate = {
  /** Soma dos valores conhecidos. */
  total: number;
  /** Algum item está "sob consulta" (sem preço definido). */
  partial: boolean;
  lines: { label: string; value: number | null }[];
};

export function groomingEstimate(opts: {
  size: Size | "";
  optionId: string;
  extras: string[];
  taxiKm?: number | null;
}): Estimate | null {
  const option = groomingOptions.find((o) => o.id === opts.optionId);
  if (!option || !opts.size) return null;
  const lines: Estimate["lines"] = [{ label: option.name, value: option.prices[opts.size] }];
  for (const id of opts.extras) {
    const ex = groomingExtras.find((e) => e.id === id);
    if (ex) lines.push({ label: ex.name, value: ex.price });
  }
  if (opts.taxiKm !== undefined && opts.taxiKm !== null) {
    lines.push({ label: `Táxi Dog (${opts.taxiKm} km)`, value: taxiDogFee(opts.taxiKm) });
  }
  return {
    total: lines.reduce((s, l) => s + (l.value ?? 0), 0),
    partial: lines.some((l) => l.value === null),
    lines,
  };
}
