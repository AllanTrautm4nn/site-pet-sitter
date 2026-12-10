"use client";

import { Building2, Car, Check, House } from "lucide-react";
import type { Service } from "@/config/services";
import { groomingExtras, groomingOptions, showPrices, sizes } from "@/config/grooming";
import type { BookingData, BookingErrors } from "@/lib/booking";
import { bookingEstimate } from "@/lib/booking";
import { brl } from "@/lib/pricing";

type Props = {
  service: Service;
  data: BookingData;
  errors: BookingErrors;
  update: <K extends keyof BookingData>(key: K, value: BookingData[K]) => void;
};

const chip = (checked: boolean, invalid?: boolean) =>
  `relative flex cursor-pointer items-center gap-3 rounded-2xl bg-white px-4 py-3 text-sm font-semibold ring-2 transition-all has-[:focus-visible]:ring-coral-500 ${
    checked ? "text-navy-700 ring-navy-600" : invalid ? "ring-red-300 text-ink" : "text-ink ring-mist-100 hover:ring-mist-300"
  }`;

function Err({ msg, id }: { msg?: string; id: string }) {
  return msg ? (
    <p id={id} role="alert" className="mt-2 text-sm font-medium text-red-700">
      {msg}
    </p>
  ) : null;
}

export function ServiceOptions({ service, data, errors, update }: Props) {
  if (service.location === "choice") {
    return (
      <fieldset className="mt-6" data-field="place">
        <legend className="mb-2 text-sm font-semibold text-ink">
          Onde prefere o atendimento? <span className="text-coral-600">*</span>
        </legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {(
            [
              ["casa", "Em casa (domiciliar)", House],
              ["clinica", "Na clínica", Building2],
            ] as const
          ).map(([id, label, Icon]) => (
            <label key={id} className={chip(data.place === id, !!errors.place)}>
              <input
                type="radio"
                name="local"
                value={id}
                checked={data.place === id}
                onChange={() => update("place", id)}
                className="sr-only"
              />
              <Icon className="size-5" aria-hidden="true" />
              {label}
            </label>
          ))}
        </div>
        <Err msg={errors.place} id="err-place" />
      </fieldset>
    );
  }

  if (service.location !== "grooming") return null;

  const est = bookingEstimate(data);
  const toggleExtra = (id: string) =>
    update("extras", data.extras.includes(id) ? data.extras.filter((e) => e !== id) : [...data.extras, id]);

  return (
    <div className="mt-6 space-y-6 rounded-3xl bg-beige/60 p-4 ring-1 ring-coral-100 sm:p-5">
      <fieldset data-field="size">
        <legend className="mb-2 text-sm font-semibold text-ink">
          Porte do pet <span className="text-coral-600">*</span>
        </legend>
        <div className="grid grid-cols-3 gap-2">
          {sizes.map((s) => (
            <label key={s.id} className={`${chip(data.size === s.id, !!errors.size)} flex-col !gap-0.5 text-center`}>
              <input
                type="radio"
                name="porte"
                value={s.id}
                checked={data.size === s.id}
                onChange={() => update("size", s.id)}
                className="sr-only"
              />
              {s.label}
              <span className="text-xs font-normal text-muted">{s.hint}</span>
            </label>
          ))}
        </div>
        <Err msg={errors.size} id="err-size" />
      </fieldset>

      <fieldset data-field="groomingOptionId">
        <legend className="mb-2 text-sm font-semibold text-ink">
          Banho ou tosa <span className="text-coral-600">*</span>
        </legend>
        <div className="grid gap-2">
          {groomingOptions.map((o) => {
            const price = data.size ? o.prices[data.size] : null;
            const checked = data.groomingOptionId === o.id;
            return (
              <label key={o.id} className={`${chip(checked, !!errors.groomingOptionId)} justify-between`}>
                <input
                  type="radio"
                  name="tipo-banho"
                  value={o.id}
                  checked={checked}
                  onChange={() => update("groomingOptionId", o.id)}
                  className="sr-only"
                />
                <span className="min-w-0">
                  {o.name}
                  {o.description && <span className="block text-xs font-normal text-muted">{o.description}</span>}
                </span>
                {showPrices && (
                  <span className="shrink-0 rounded-full bg-coral-100 px-2.5 py-1 text-xs font-bold text-coral-600">
                    {!data.size ? "escolha o porte" : price === null ? "sob consulta" : brl(price)}
                  </span>
                )}
              </label>
            );
          })}
        </div>
        <Err msg={errors.groomingOptionId} id="err-groomingOptionId" />
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-ink">
          Adicionais <span className="font-normal text-muted">(opcional{showPrices ? `, ${brl(groomingExtras[0].price)} cada` : ""})</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {groomingExtras.map((e) => {
            const checked = data.extras.includes(e.id);
            return (
              <label key={e.id} className={`${chip(checked)} !py-2`}>
                <input type="checkbox" checked={checked} onChange={() => toggleExtra(e.id)} className="sr-only" />
                <span className={`grid size-4 place-items-center rounded ${checked ? "bg-navy-600 text-white" : "ring-2 ring-mist-200"}`} aria-hidden="true">
                  {checked && <Check className="size-3" strokeWidth={3} />}
                </span>
                {e.name}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div data-field="taxiKm">
        <label className={`${chip(data.taxiDog)} w-full`}>
          <input
            type="checkbox"
            checked={data.taxiDog}
            onChange={(e) => update("taxiDog", e.target.checked)}
            className="sr-only"
          />
          <span className={`grid size-4 place-items-center rounded ${data.taxiDog ? "bg-navy-600 text-white" : "ring-2 ring-mist-200"}`} aria-hidden="true">
            {data.taxiDog && <Check className="size-3" strokeWidth={3} />}
          </span>
          <Car className="size-5 text-coral-600" aria-hidden="true" />
          <span>
            Quero Táxi Dog
            <span className="block text-xs font-normal text-muted">Buscamos e levamos seu pet com segurança.</span>
          </span>
        </label>
        {data.taxiDog && (
          <div className="mt-3">
            <label htmlFor="taxiKm" className="text-sm font-semibold text-ink">
              Distância aproximada até nós (km) <span className="font-normal text-muted">(opcional)</span>
            </label>
            <input
              id="taxiKm"
              inputMode="decimal"
              value={data.taxiKm}
              onChange={(e) => update("taxiKm", e.target.value)}
              placeholder="Ex.: 5"
              aria-invalid={!!errors.taxiKm}
              className={`mt-1.5 w-full max-w-40 rounded-2xl bg-white px-4 py-3 text-base ring-1 focus:outline-none focus:ring-2 ${errors.taxiKm ? "ring-red-400" : "ring-mist-200 focus:ring-navy-500"}`}
            />
            <Err msg={errors.taxiKm} id="err-taxiKm" />
          </div>
        )}
      </div>

      {showPrices && est && (
        <div className="flex items-center justify-between gap-4 rounded-2xl bg-navy-700 px-5 py-4 text-white" data-testid="estimativa">
          <span className="text-sm">
            Estimativa
            <span className="block text-xs text-navy-100">
              {est.partial ? "Itens sob consulta não incluídos. " : ""}Valor confirmado no atendimento.
            </span>
          </span>
          <strong className="text-2xl font-extrabold tabular-nums">{brl(est.total)}</strong>
        </div>
      )}
    </div>
  );
}
