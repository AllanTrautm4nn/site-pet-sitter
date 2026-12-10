"use client";
/* eslint-disable @next/next/no-img-element */

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Cat,
  Check,
  Clock,
  Copy,
  Dog,
  Info,
  MapPin,
  PawPrint,
  Pencil,
  Rabbit,
  ShieldCheck,
} from "lucide-react";
import { Calendar } from "./Calendar";
import { IconBadge } from "@/components/ui/ServiceIcon";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { getService, needsAddress, services } from "@/config/services";
import { ServiceOptions } from "./ServiceOptions";
import { groomingExtras, groomingOptions, showPrices, sizes } from "@/config/grooming";
import { brl } from "@/lib/pricing";
import { siteConfig } from "@/config/site";
import {
  availabilityProvider,
  formatDateLong,
  formatDateShort,
  generateSlots,
  isDateSelectable,
  nowInTimeZone,
  toMinutes,
  type Slot,
} from "@/lib/availability";
import {
  buildWhatsappBookingLink,
  buildWhatsappMessage,
  bookingEstimate,
  placeLabels,
  emptyBooking,
  errorsForStep,
  speciesLabels,
  validateBooking,
  type BookingData,
  type BookingErrors,
  type Species,
} from "@/lib/booking";

const STEPS = ["Serviço", "Data e horário", "Seus dados", "Confirmação"];

/** Lê ?servico= da URL (link "Agendar serviço") e pré-seleciona. */
function ServiceFromQuery({ onService }: { onService: (id: string) => void }) {
  const params = useSearchParams();
  const id = params.get("servico");
  const applied = useRef<string | null>(null);
  useEffect(() => {
    if (id && id !== applied.current && getService(id)) {
      applied.current = id;
      onService(id);
    }
  }, [id, onService]);
  return null;
}

export function BookingForm() {
  const [data, setData] = useState<BookingData>(emptyBooking);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [now, setNow] = useState<{ date: string; minutes: number } | null>(null);
  const [copied, setCopied] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const service = getService(data.serviceId);

  useEffect(() => {
    const tick = () => setNow(nowInTimeZone(siteConfig.timeZone));
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  // Horários ocupados (hoje sempre vazio; preparado para banco de dados)
  const bookedKey = service && data.date ? `${service.id}|${data.date}` : "";
  const [bookedState, setBookedState] = useState<{ key: string; times: string[] }>({ key: "", times: [] });
  useEffect(() => {
    if (!bookedKey) return;
    let alive = true;
    const [sid, date] = bookedKey.split("|");
    availabilityProvider.getBookedTimes(sid, date).then((times) => alive && setBookedState({ key: bookedKey, times }));
    return () => {
      alive = false;
    };
  }, [bookedKey]);
  const booked = useMemo(
    () => (bookedState.key === bookedKey ? bookedState.times : []),
    [bookedState, bookedKey],
  );

  const slots: Slot[] = useMemo(
    () => (service && data.date && now ? generateSlots(service, data.date, now, booked) : []),
    [service, data.date, now, booked],
  );

  const update = <K extends keyof BookingData>(key: K, value: BookingData[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => {
      if (!e[key]) return e;
      const next = { ...e };
      delete next[key];
      return next;
    });
  };

  const selectService = useCallback(
    (id: string) => {
      setData((d) => {
        const s = getService(id);
        // Mantém data/horário apenas se continuarem válidos para o novo serviço
        let { date, time } = d;
        if (s && date && now && !isDateSelectable(s, date, now)) {
          date = "";
          time = "";
        } else if (s && date && now && time) {
          const ok = generateSlots(s, date, now).some((sl) => sl.time === time && sl.available);
          if (!ok) time = "";
        }
        return { ...d, serviceId: id, date, time };
      });
      setErrors((e) => ({ ...e, serviceId: undefined }));
    },
    [now],
  );

  const fromQuery = useCallback(
    (id: string) => {
      selectService(id);
      setStep(1);
    },
    [selectService],
  );

  // Foco e rolagem ao trocar de etapa (acessibilidade e mobile)
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  const focusFirstError = (errs: BookingErrors) => {
    const first = Object.keys(errs)[0];
    if (!first) return;
    requestAnimationFrame(() => {
      const el = document.querySelector<HTMLElement>(`[data-field="${first}"]`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      (el?.matches("input,textarea,button") ? el : el?.querySelector<HTMLElement>("input,textarea,button"))?.focus({
        preventScroll: true,
      });
    });
  };

  const next = () => {
    const stepErrs = errorsForStep(validateBooking(data), step);
    if (Object.keys(stepErrs).length) {
      setErrors(stepErrs);
      focusFirstError(stepErrs);
      return;
    }
    setErrors({});
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const back = () => setStep((s) => Math.max(s - 1, 0));

  const goTo = (target: number) => {
    // Só permite pular para etapas anteriores ou já válidas
    if (target <= step) return setStep(target);
    const all = validateBooking(data);
    for (let s = 0; s < target; s++) {
      if (Object.keys(errorsForStep(all, s)).length) return;
    }
    setStep(target);
  };

  const allErrors = validateBooking(data);
  const estimate = bookingEstimate(data);
  const serviceDetail = !service
    ? ""
    : [
        service.name,
        service.location === "choice" && data.place ? placeLabels[data.place] : "",
        service.location === "grooming" ? sizes.find((x) => x.id === data.size)?.label : "",
        service.location === "grooming" ? groomingOptions.find((o) => o.id === data.groomingOptionId)?.name : "",
        ...data.extras.map((id) => groomingExtras.find((e) => e.id === id)?.name),
        service.location === "grooming" && data.taxiDog ? "Táxi Dog" : "",
      ]
        .filter(Boolean)
        .join(" · ");
  const isComplete = Object.keys(allErrors).length === 0;
  const message = isComplete ? buildWhatsappMessage(data) : "";

  const onFinish = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isComplete) {
      e.preventDefault();
      // volta para a primeira etapa com erro
      for (let s = 0; s < 3; s++) {
        const errs = errorsForStep(allErrors, s);
        if (Object.keys(errs).length) {
          setErrors(errs);
          setStep(s);
          return;
        }
      }
    }
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div ref={topRef} className="scroll-mt-24">
      <Suspense fallback={null}>
        <ServiceFromQuery onService={fromQuery} />
      </Suspense>

      {/* Progresso */}
      <nav aria-label="Etapas do agendamento" className="mb-6">
        <ol className="grid grid-cols-4 gap-2">
          {STEPS.map((label, i) => (
            <li key={label}>
              <button
                type="button"
                onClick={() => goTo(i)}
                className="group w-full text-left"
                aria-current={i === step ? "step" : undefined}
              >
                <span
                  className={`block h-1.5 rounded-full transition-colors ${
                    i < step ? "bg-mist-400" : i === step ? "bg-navy-600" : "bg-mist-100"
                  }`}
                />
                <span
                  className={`mt-2 hidden text-xs font-semibold sm:block ${i === step ? "text-navy-700" : "text-muted"}`}
                >
                  {i + 1}. {label}
                </span>
              </button>
            </li>
          ))}
        </ol>
        <p className="mt-2 text-xs font-semibold text-navy-700 sm:hidden">
          Etapa {step + 1} de {STEPS.length}: {STEPS[step]}
        </p>
      </nav>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            next();
          }}
          className="min-w-0 rounded-[2rem] bg-white/70 p-4 ring-1 ring-mist-100 sm:p-7"
          aria-labelledby="etapa-titulo"
        >
          <h2
            id="etapa-titulo"
            ref={headingRef}
            tabIndex={-1}
            className="font-display text-2xl font-extrabold text-navy-900 outline-none sm:text-3xl"
          >
            {["Qual atendimento você precisa?", "Escolha a data e o horário", "Conte sobre você e seu pet", "Confira e finalize"][step]}
          </h2>

          {/* ---------------- Etapa 1: serviço ---------------- */}
          {step === 0 && (
            <fieldset className="mt-6" data-field="serviceId">
              <legend className="sr-only">Serviço</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {services.map((s) => {
                  const checked = data.serviceId === s.id;
                  return (
                    <label
                      key={s.id}
                      className={`relative flex cursor-pointer gap-4 rounded-3xl bg-white p-4 ring-2 transition-all has-[:focus-visible]:ring-coral-500 ${
                        checked ? "ring-navy-600 shadow-soft" : "ring-mist-100 hover:ring-mist-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="servico"
                        value={s.id}
                        checked={checked}
                        onChange={() => selectService(s.id)}
                        className="sr-only"
                      />
                      <IconBadge name={s.icon} tone={s.icon === "grooming" ? "coral" : "mist"} size="sm" />
                      <span className="min-w-0 flex-1 pr-7">
                        <span className="block font-bold text-navy-900">{s.name}</span>
                        <span className="mt-0.5 block text-sm leading-snug text-muted">{s.summary}</span>
                        {s.location === "home" && (
                          <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-mist-600">
                            <MapPin className="size-3" aria-hidden="true" />
                            Na sua casa
                          </span>
                        )}
                      </span>
                      <span
                        className={`absolute right-4 top-4 grid size-6 place-items-center rounded-full ${
                          checked ? "bg-navy-600 text-white" : "ring-2 ring-mist-200"
                        }`}
                        aria-hidden="true"
                      >
                        {checked && <Check className="size-4" strokeWidth={3} />}
                      </span>
                    </label>
                  );
                })}
              </div>
              <FieldError msg={errors.serviceId} id="err-serviceId" />
            </fieldset>
          )}
          {step === 0 && service && <ServiceOptions service={service} data={data} errors={errors} update={update} />}

          {/* ---------------- Etapa 2: data e horário ---------------- */}
          {step === 1 && service && (
            <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_1fr]">
              <div data-field="date">
                <p className="mb-3 text-sm font-semibold text-ink">
                  Data <span className="text-coral-600">*</span>
                </p>
                {now ? (
                  <Calendar
                    service={service}
                    now={now}
                    value={data.date}
                    invalid={!!errors.date}
                    onChange={(d) => {
                      update("date", d);
                      update("time", "");
                    }}
                  />
                ) : (
                  <div className="h-80 animate-pulse rounded-3xl bg-mist-50" />
                )}
                <FieldError msg={errors.date} id="err-date" />
              </div>

              <div data-field="time">
                <p className="mb-3 text-sm font-semibold text-ink">
                  Horário <span className="text-coral-600">*</span>
                </p>
                {!data.date ? (
                  <div className="grid h-40 place-items-center rounded-3xl border-2 border-dashed border-mist-200 p-6 text-center text-sm text-muted">
                    <span>
                      <CalendarDays className="mx-auto mb-2 size-6 text-mist-400" aria-hidden="true" />
                      Escolha uma data para ver os horários de atendimento.
                    </span>
                  </div>
                ) : (
                  <TimeSlots
                    slots={slots}
                    value={data.time}
                    onChange={(t) => update("time", t)}
                    dateLabel={formatDateLong(data.date)}
                    duration={service.schedule.slotMinutes}
                  />
                )}
                <FieldError msg={errors.time} id="err-time" />
                <p className="mt-4 flex gap-2 rounded-2xl bg-beige p-3 text-xs leading-relaxed text-ink/80">
                  <Info className="mt-0.5 size-4 shrink-0 text-coral-600" aria-hidden="true" />
                  Estes são os horários de atendimento previstos. A disponibilidade final é confirmada pela equipe no
                  WhatsApp.
                </p>
              </div>
            </div>
          )}

          {/* ---------------- Etapa 3: dados ---------------- */}
          {step === 2 && service && (
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <TextField
                id="tutorName"
                label="Seu nome (tutor)"
                required
                autoComplete="name"
                value={data.tutorName}
                onChange={(v) => update("tutorName", v)}
                error={errors.tutorName}
              />
              <TextField
                id="petName"
                label="Nome do pet"
                required
                value={data.petName}
                onChange={(v) => update("petName", v)}
                error={errors.petName}
              />

              <fieldset className="sm:col-span-2" data-field="species" aria-describedby={errors.species ? "err-species" : undefined}>
                <legend className="mb-2 text-sm font-semibold text-ink">
                  Espécie <span className="text-coral-600">*</span>
                </legend>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      ["cao", Dog],
                      ["gato", Cat],
                      ["outro", Rabbit],
                    ] as const
                  ).map(([key, Icon]) => {
                    const checked = data.species === key;
                    return (
                      <label
                        key={key}
                        className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl bg-white py-3 text-sm font-semibold ring-2 transition-all has-[:focus-visible]:ring-coral-500 ${
                          checked ? "text-navy-700 ring-navy-600" : errors.species ? "ring-red-300 text-ink" : "text-ink ring-mist-100 hover:ring-mist-300"
                        }`}
                      >
                        <input
                          type="radio"
                          name="especie"
                          value={key}
                          checked={checked}
                          onChange={() => update("species", key as Species)}
                          className="sr-only"
                        />
                        <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
                        {speciesLabels[key]}
                      </label>
                    );
                  })}
                </div>
                <FieldError msg={errors.species} id="err-species" />
              </fieldset>

              {data.species === "outro" && (
                <TextField
                  id="speciesOther"
                  label="Qual espécie?"
                  required
                  placeholder="Ex.: coelho, calopsita, hamster"
                  value={data.speciesOther}
                  onChange={(v) => update("speciesOther", v)}
                  error={errors.speciesOther}
                  className="sm:col-span-2"
                />
              )}

              <TextField
                id="breed"
                label="Raça"
                optional
                placeholder="Ex.: SRD, Shih-tzu"
                value={data.breed}
                onChange={(v) => update("breed", v)}
                error={errors.breed}
              />
              <TextField
                id="age"
                label="Idade"
                optional
                placeholder="Ex.: 3 anos, 8 meses"
                value={data.age}
                onChange={(v) => update("age", v)}
                error={errors.age}
              />

              {needsAddress(service, data.place, data.taxiDog) && (
                <TextField
                  id="address"
                  label="Endereço para o atendimento"
                  required
                  autoComplete="street-address"
                  placeholder="Rua, número, bairro e ponto de referência"
                  value={data.address}
                  onChange={(v) => update("address", v)}
                  error={errors.address}
                  className="sm:col-span-2"
                  hint={data.taxiDog ? "Para o Táxi Dog buscar e levar o pet." : "Necessário para o atendimento em casa."}
                />
              )}

              <TextArea
                id="notes"
                label="Observações"
                optional
                placeholder="Sintomas, medicamentos em uso, temperamento do pet, melhor forma de contato..."
                value={data.notes}
                onChange={(v) => update("notes", v)}
                error={errors.notes}
                className="sm:col-span-2"
              />
            </div>
          )}

          {/* ---------------- Etapa 4: revisão ---------------- */}
          {step === 3 && service && (
            <div className="mt-6 space-y-5">
              <div className="flex gap-3 rounded-2xl bg-coral-100 p-4 text-sm leading-relaxed text-ink" role="note">
                <Info className="mt-0.5 size-5 shrink-0 text-coral-600" aria-hidden="true" />
                <p>
                  <strong>Seu agendamento ainda não está confirmado.</strong> Ao finalizar, você será direcionado ao
                  WhatsApp com a mensagem pronta. Nossa equipe confirmará o horário por lá.
                </p>
              </div>

              <dl className="divide-y divide-mist-100 rounded-3xl bg-white ring-1 ring-mist-100">
                <ReviewRow label="Serviço" value={serviceDetail} onEdit={() => setStep(0)} />
                <ReviewRow
                  label="Data e horário"
                  value={`${formatDateShort(data.date)} (${formatDateLong(data.date)}) às ${data.time}`}
                  onEdit={() => setStep(1)}
                />
                <ReviewRow label="Tutor" value={data.tutorName} onEdit={() => setStep(2)} />
                <ReviewRow
                  label="Pet"
                  value={[
                    data.petName,
                    data.species === "outro" ? data.speciesOther : data.species && speciesLabels[data.species],
                    data.breed,
                    data.age,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                  onEdit={() => setStep(2)}
                />
                {needsAddress(service, data.place, data.taxiDog) && <ReviewRow label="Endereço" value={data.address} onEdit={() => setStep(2)} />}
                {data.notes.trim() && <ReviewRow label="Observações" value={data.notes} onEdit={() => setStep(2)} />}
              </dl>

              <details className="group rounded-3xl bg-mist-50 p-4 ring-1 ring-mist-100">
                <summary className="cursor-pointer list-none text-sm font-semibold text-navy-700">
                  <span className="group-open:hidden">Ver mensagem que será enviada</span>
                  <span className="hidden group-open:inline">Ocultar mensagem</span>
                </summary>
                <pre
                  data-testid="whatsapp-preview"
                  className="mt-3 whitespace-pre-wrap break-words rounded-2xl bg-white p-4 font-sans text-sm leading-relaxed text-ink"
                >
                  {message}
                </pre>
              </details>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={isComplete ? buildWhatsappBookingLink(data) : "#"}
                  onClick={onFinish}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="finalizar-whatsapp"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-whats px-6 py-4 text-base font-semibold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-whats-dark hover:shadow-lift"
                >
                  <WhatsAppIcon className="size-6" />
                  Finalizar agendamento pelo WhatsApp
                </a>
                <button
                  type="button"
                  onClick={copyMessage}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-4 text-sm font-semibold text-navy-700 ring-1 ring-navy-100 hover:bg-navy-50"
                >
                  {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                  {copied ? "Mensagem copiada" : "Copiar mensagem"}
                </button>
              </div>
              <p className="flex items-start gap-2 text-xs leading-relaxed text-muted">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-navy-500" aria-hidden="true" />
                Privacidade: seus dados não ficam salvos neste site. Eles vão apenas na mensagem que você envia pelo WhatsApp
                e são usados somente para organizar o atendimento.
              </p>
              <p className="sr-only" aria-live="polite">
                {copied ? "Mensagem copiada para a área de transferência." : ""}
              </p>
            </div>
          )}

          {/* Navegação: fixa no rodapé no celular */}
          <div
            className={`fixed inset-x-0 bottom-0 z-30 border-t border-mist-100 bg-cream/95 px-4 py-3 backdrop-blur sm:static sm:mt-8 sm:border-0 sm:bg-transparent sm:p-0 ${
              step === 3 ? "hidden sm:block" : ""
            }`}
          >
            <div className="mx-auto flex max-w-6xl items-center gap-3">
              {step > 0 && (
                <button
                  type="button"
                  onClick={back}
                  className="inline-flex items-center gap-2 rounded-full px-4 py-3 font-semibold text-navy-700 hover:bg-navy-50"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Voltar
                </button>
              )}
              {step < 3 && (
                <button
                  type="submit"
                  className="ml-auto inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-navy-600 px-6 py-3.5 font-semibold text-white shadow-soft transition-all hover:bg-navy-700 sm:flex-none"
                >
                  Continuar
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
          {step === 3 && (
            <button type="button" onClick={back} className="mt-4 inline-flex items-center gap-2 rounded-full px-4 py-3 font-semibold text-navy-700 hover:bg-navy-50 sm:hidden">
              <ArrowLeft className="size-4" aria-hidden="true" /> Voltar
            </button>
          )}
        </form>

        {/* Resumo lateral */}
        {/* Ocupa a mesma altura do formulário (layout simétrico) */}
        <aside className="relative hidden lg:block" aria-label="Resumo do agendamento">
          <div className="absolute inset-0 flex flex-col overflow-hidden rounded-[2rem] bg-navy-700 p-7 text-white shadow-lift">
            <div className="pointer-events-none absolute -right-12 -top-12 size-32 rounded-full bg-coral-500" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 size-56 rounded-full bg-navy-500/60" aria-hidden="true" />
            <p className="relative flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-coral-400">
              <PawPrint className="size-4" aria-hidden="true" /> Resumo
            </p>
            <dl className="relative mt-5 space-y-4 rounded-2xl bg-white/10 p-5 text-sm">
              <SummaryItem label="Serviço" value={serviceDetail} />
              <SummaryItem label="Data" value={data.date ? `${formatDateShort(data.date)} · ${formatDateLong(data.date)}` : ""} />
              <SummaryItem label="Horário" value={data.time} />
              <SummaryItem label="Pet" value={data.petName} />
              {showPrices && estimate && (
                <SummaryItem label="Estimativa" value={`${brl(estimate.total)}${estimate.partial ? " + sob consulta" : ""}`} />
              )}
            </dl>
            <ol className="relative mt-6 space-y-3 text-sm" aria-label="Como funciona">
              {["Preencha os dados do pet", "Confira a mensagem pronta", "Envie pelo seu WhatsApp"].map((t, i) => (
                <li key={t} className="flex items-center gap-3">
                  <span
                    className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-black ${
                      i <= Math.min(step, 2) ? "bg-coral-500 text-navy-900" : "bg-white/15 text-white"
                    }`}
                  >
                    {i + 1}
                  </span>
                  {t}
                </li>
              ))}
            </ol>
            <div className="relative mt-auto pt-6 text-center">
              <img src="/brand/marca-coracao.webp" alt="" width={96} height={84} className="mx-auto w-16 rounded-2xl bg-white p-2" />
              <p className="mt-3 font-display text-lg font-extrabold">{siteConfig.professionalName}</p>
              <p className="text-xs text-navy-100">{siteConfig.professionalTitle}</p>
              <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-navy-100">
                O horário é uma solicitação. A confirmação é feita pela equipe via WhatsApp.
              </p>
            </div>
          </div>
        </aside>
      </div>
      {/* espaço para a barra fixa no celular */}
      <div className="h-20 sm:hidden" aria-hidden="true" />
    </div>
  );
}

/* --------------------------------------------------------------------------- */

function TimeSlots({
  slots,
  value,
  onChange,
  dateLabel,
  duration,
}: {
  slots: Slot[];
  value: string;
  onChange: (t: string) => void;
  dateLabel: string;
  duration: number;
}) {
  if (slots.length === 0)
    return <p className="rounded-3xl bg-white p-6 text-sm text-muted ring-1 ring-mist-100">Sem horários nesta data.</p>;
  const groups = [
    { label: "Manhã", items: slots.filter((s) => toMinutes(s.time) < 12 * 60) },
    { label: "Tarde", items: slots.filter((s) => toMinutes(s.time) >= 12 * 60) },
  ].filter((g) => g.items.length);
  const anyAvailable = slots.some((s) => s.available);
  return (
    <div className="rounded-3xl bg-white p-4 ring-1 ring-mist-100 sm:p-5">
      <p className="text-sm capitalize text-muted">
        {dateLabel} · <span className="normal-case">duração aprox. {duration} min</span>
      </p>
      {!anyAvailable && <p className="mt-3 text-sm text-coral-600">Não há mais horários para esta data. Escolha outro dia.</p>}
      {groups.map((g) => (
        <div key={g.label} className="mt-4" role="group" aria-label={g.label}>
          <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-mist-600">
            <Clock className="size-3.5" aria-hidden="true" /> {g.label}
          </p>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {g.items.map((s) => {
              const selected = value === s.time;
              return (
                <button
                  key={s.time}
                  type="button"
                  disabled={!s.available}
                  onClick={() => onChange(s.time)}
                  aria-pressed={selected}
                  aria-label={`${s.time}${s.available ? "" : s.reason === "booked" ? ", ocupado" : ", indisponível"}`}
                  data-slot={s.time}
                  className={`rounded-xl py-2.5 text-[15px] font-semibold tabular-nums transition-all ${
                    selected
                      ? "bg-navy-600 text-white shadow-soft"
                      : s.available
                        ? "bg-mist-50 text-navy-900 ring-1 ring-mist-200 hover:bg-mist-200"
                        : "cursor-not-allowed bg-ink/[0.03] text-ink/30 line-through"
                  }`}
                >
                  {s.time}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function FieldError({ msg, id }: { msg?: string; id: string }) {
  if (!msg) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-sm font-medium text-red-700">
      {msg}
    </p>
  );
}

type FieldProps = {
  id: keyof BookingData;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
  optional?: boolean;
  placeholder?: string;
  autoComplete?: string;
  className?: string;
  hint?: string;
};

const inputCls = (error?: string) =>
  `mt-1.5 w-full rounded-2xl bg-white px-4 py-3.5 text-base text-ink ring-1 placeholder:text-ink/35 focus:outline-none focus:ring-2 ${
    error ? "ring-red-400 focus:ring-red-500" : "ring-mist-200 focus:ring-navy-500"
  }`;

function Label({ id, label, required, optional }: Pick<FieldProps, "id" | "label" | "required" | "optional">) {
  return (
    <label htmlFor={id} className="text-sm font-semibold text-ink">
      {label} {required && <span className="text-coral-600">*</span>}
      {optional && <span className="font-normal text-muted">(opcional)</span>}
    </label>
  );
}

function TextField(p: FieldProps) {
  const describedBy = [p.error && `err-${p.id}`, p.hint && `hint-${p.id}`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={p.className} data-field={p.id}>
      <Label {...p} />
      <input
        id={p.id}
        name={p.id}
        type="text"
        value={p.value}
        onChange={(e) => p.onChange(e.target.value)}
        placeholder={p.placeholder}
        autoComplete={p.autoComplete}
        aria-required={p.required}
        aria-invalid={!!p.error}
        aria-describedby={describedBy}
        className={inputCls(p.error)}
      />
      {p.hint && !p.error && (
        <p id={`hint-${p.id}`} className="mt-1.5 text-xs text-muted">
          {p.hint}
        </p>
      )}
      <FieldError msg={p.error} id={`err-${p.id}`} />
    </div>
  );
}

function TextArea(p: FieldProps) {
  return (
    <div className={p.className} data-field={p.id}>
      <Label {...p} />
      <textarea
        id={p.id}
        name={p.id}
        rows={4}
        value={p.value}
        onChange={(e) => p.onChange(e.target.value)}
        placeholder={p.placeholder}
        aria-invalid={!!p.error}
        aria-describedby={p.error ? `err-${p.id}` : undefined}
        className={`${inputCls(p.error)} resize-y`}
      />
      <div className="mt-1 flex justify-between">
        <FieldError msg={p.error} id={`err-${p.id}`} />
        <span className="ml-auto text-xs text-muted tabular-nums">{p.value.length}/500</span>
      </div>
    </div>
  );
}

function ReviewRow({ label, value, onEdit }: { label: string; value: string; onEdit: () => void }) {
  return (
    <div className="flex items-start gap-4 px-5 py-4">
      <div className="min-w-0 flex-1">
        <dt className="text-xs font-semibold uppercase tracking-wider text-mist-600">{label}</dt>
        <dd className="mt-1 break-words text-[15px] text-ink">{value}</dd>
      </div>
      <button
        type="button"
        onClick={onEdit}
        className="inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-navy-600 hover:bg-navy-50"
        aria-label={`Editar ${label.toLowerCase()}`}
      >
        <Pencil className="size-3.5" aria-hidden="true" /> Editar
      </button>
    </div>
  );
}

function SummaryItem({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <dt className="text-xs text-navy-100/70">{label}</dt>
      <dd className={`mt-0.5 font-semibold ${value ? "text-white" : "text-white/40"}`}>{value || "—"}</dd>
    </div>
  );
}
