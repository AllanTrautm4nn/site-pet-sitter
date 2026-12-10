import { getService, needsAddress } from "@/config/services";
import { groomingExtras, groomingOptions, showPrices, sizes, type Size } from "@/config/grooming";
import { whatsappLink } from "@/config/site";
import { formatDateLong, formatDateShort } from "@/lib/availability";
import { brl, groomingEstimate } from "@/lib/pricing";

export type Species = "cao" | "gato" | "outro" | "";
export type Place = "casa" | "clinica" | "";

export type BookingData = {
  serviceId: string;
  /** Onde será o atendimento (serviços com escolha). */
  place: Place;
  /** Banho e tosa */
  size: Size | "";
  groomingOptionId: string;
  extras: string[];
  taxiDog: boolean;
  taxiKm: string;
  /** Tutor e pet */
  tutorName: string;
  petName: string;
  species: Species;
  speciesOther: string;
  breed: string;
  age: string;
  date: string; // AAAA-MM-DD
  time: string; // HH:MM
  address: string;
  notes: string;
};

export const emptyBooking: BookingData = {
  serviceId: "",
  place: "",
  size: "",
  groomingOptionId: "",
  extras: [],
  taxiDog: false,
  taxiKm: "",
  tutorName: "",
  petName: "",
  species: "",
  speciesOther: "",
  breed: "",
  age: "",
  date: "",
  time: "",
  address: "",
  notes: "",
};

export const speciesLabels: Record<Exclude<Species, "">, string> = {
  cao: "Cão",
  gato: "Gato",
  outro: "Outro",
};

export const placeLabels: Record<Exclude<Place, "">, string> = {
  casa: "Em casa (domiciliar)",
  clinica: "Na clínica",
};

export type BookingErrors = Partial<Record<keyof BookingData, string>>;

/** Campos validados em cada etapa do formulário. */
export const stepFields: (keyof BookingData)[][] = [
  ["serviceId", "place", "size", "groomingOptionId", "taxiKm"],
  ["date", "time"],
  ["tutorName", "petName", "species", "speciesOther", "address", "notes", "breed", "age"],
];

const LIMITS = { name: 60, breed: 40, age: 20, address: 160, notes: 500 };

export function validateBooking(data: BookingData): BookingErrors {
  const e: BookingErrors = {};
  const service = getService(data.serviceId);
  const tutor = data.tutorName.trim();
  const pet = data.petName.trim();

  if (!service) e.serviceId = "Escolha um serviço.";
  if (service?.location === "choice" && !data.place) e.place = "Escolha onde prefere o atendimento.";
  if (service?.location === "grooming") {
    if (!data.size) e.size = "Selecione o porte do pet.";
    if (!data.groomingOptionId) e.groomingOptionId = "Escolha o tipo de banho ou tosa.";
    if (data.taxiDog && data.taxiKm.trim()) {
      const km = Number(data.taxiKm.replace(",", "."));
      if (!Number.isFinite(km) || km <= 0 || km > 200) e.taxiKm = "Informe a distância em km (ex.: 5).";
    }
  }

  if (!data.date) e.date = "Escolha uma data.";
  if (!data.time) e.time = "Escolha um horário.";

  if (!tutor) e.tutorName = "Informe o nome do tutor.";
  else if (tutor.length < 2) e.tutorName = "Nome muito curto.";
  else if (tutor.length > LIMITS.name) e.tutorName = `Use no máximo ${LIMITS.name} caracteres.`;

  if (!pet) e.petName = "Informe o nome do pet.";
  else if (pet.length > LIMITS.name) e.petName = `Use no máximo ${LIMITS.name} caracteres.`;

  if (!data.species) e.species = "Selecione a espécie.";
  else if (data.species === "outro" && !data.speciesOther.trim())
    e.speciesOther = "Conte qual é a espécie (ex.: coelho, ave).";

  if (data.breed.length > LIMITS.breed) e.breed = `Use no máximo ${LIMITS.breed} caracteres.`;
  if (data.age.length > LIMITS.age) e.age = `Use no máximo ${LIMITS.age} caracteres.`;

  if (needsAddress(service, data.place, data.taxiDog)) {
    const addr = data.address.trim();
    if (!addr)
      e.address = data.taxiDog
        ? "Informe o endereço para o Táxi Dog buscar o pet."
        : "Informe o endereço para o atendimento domiciliar.";
    else if (addr.length < 10) e.address = "Inclua rua, número e bairro.";
  }
  if (data.address.length > LIMITS.address) e.address = `Use no máximo ${LIMITS.address} caracteres.`;
  if (data.notes.length > LIMITS.notes) e.notes = `Use no máximo ${LIMITS.notes} caracteres.`;

  return e;
}

export function errorsForStep(errors: BookingErrors, step: number): BookingErrors {
  const fields = stepFields[step] ?? [];
  return Object.fromEntries(
    Object.entries(errors).filter(([k]) => fields.includes(k as keyof BookingData)),
  );
}

function speciesText(d: BookingData) {
  if (!d.species) return "";
  if (d.species === "outro") return d.speciesOther.trim() || "Outro";
  return speciesLabels[d.species];
}

export const parseKm = (s: string) => {
  const n = Number(s.replace(",", "."));
  return s.trim() && Number.isFinite(n) && n > 0 ? n : null;
};

/** Estimativa do banho e tosa a partir do formulário (ou null). */
export function bookingEstimate(d: BookingData) {
  if (getService(d.serviceId)?.location !== "grooming") return null;
  return groomingEstimate({
    size: d.size,
    optionId: d.groomingOptionId,
    extras: d.extras,
    taxiKm: d.taxiDog ? parseKm(d.taxiKm) : undefined,
  });
}

/** Gera a mensagem organizada enviada ao WhatsApp. */
export function buildWhatsappMessage(d: BookingData) {
  const service = getService(d.serviceId);
  const v = (s: string) => s.trim() || "Não informado";
  const dateText = d.date ? `${formatDateShort(d.date)} (${formatDateLong(d.date)})` : "";
  const isGrooming = service?.location === "grooming";
  const addressNeeded = needsAddress(service, d.place, d.taxiDog);

  const lines = [
    "Olá! Gostaria de solicitar um agendamento.",
    "",
    "*Dados do tutor:*",
    `Nome: ${d.tutorName.trim()}`,
    "",
    "*Dados do pet:*",
    `Nome: ${d.petName.trim()}`,
    `Espécie: ${speciesText(d)}`,
    `Raça: ${v(d.breed)}`,
    `Idade: ${v(d.age)}`,
  ];
  if (isGrooming && d.size) lines.push(`Porte: ${sizes.find((s) => s.id === d.size)?.label}`);

  lines.push("", "*Agendamento:*", `Serviço: ${service?.name ?? ""}`);
  if (service?.location === "choice" && d.place) lines.push(`Local: ${placeLabels[d.place]}`);
  if (isGrooming) {
    const opt = groomingOptions.find((o) => o.id === d.groomingOptionId);
    if (opt) lines.push(`Tipo: ${opt.name}`);
    const extras = d.extras.map((id) => groomingExtras.find((e) => e.id === id)?.name).filter(Boolean);
    lines.push(`Adicionais: ${extras.length ? extras.join(", ") : "Nenhum"}`);
    lines.push(`Táxi Dog: ${d.taxiDog ? `Sim${parseKm(d.taxiKm) ? ` (aprox. ${parseKm(d.taxiKm)} km)` : ""}` : "Não"}`);
  }
  lines.push(`Data: ${dateText}`, `Horário: ${d.time}`, "");
  lines.push(`Endereço: ${addressNeeded ? d.address.trim() : d.address.trim() || "Não se aplica"}`);
  lines.push(`Observações: ${d.notes.trim() || "Nenhuma"}`);

  const est = bookingEstimate(d);
  if (showPrices && est) {
    lines.push(
      "",
      `Estimativa do site: ${brl(est.total)}${est.partial ? " + itens sob consulta" : ""} (valor a confirmar)`,
    );
  }

  lines.push("", "Aguardo a confirmação. Obrigado!");
  return lines.join("\n");
}

export function buildWhatsappBookingLink(d: BookingData) {
  return whatsappLink(buildWhatsappMessage(d));
}
