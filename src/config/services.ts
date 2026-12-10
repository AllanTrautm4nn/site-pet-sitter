import { siteConfig } from "@/config/site";
/**
 * ============================================================================
 *  SERVIÇOS E HORÁRIOS DE AGENDAMENTO
 * ============================================================================
 *  `services`  → serviços que podem ser agendados pelo formulário.
 *  `vetCatalog`, `exams`, `rapidTests` → lista completa exibida no site
 *               (conforme o panfleto da Dra. Ellen Ernica).
 *
 *  Agenda de cada serviço:
 *  - weekly: dias da semana (0 = domingo ... 6 = sábado) e faixas de horário.
 *  - slotMinutes: duração reservada para cada atendimento.
 *  - bufferMinutes: intervalo entre um atendimento e o próximo.
 *
 *  Os horários indicam quando é possível SOLICITAR um horário; a confirmação
 *  sempre acontece pelo WhatsApp. Plantão/emergência não é agendado: o site
 *  leva direto ao WhatsApp.
 * ============================================================================
 */

export type ServiceIcon =
  | "preop"
  | "home"
  | "clinic"
  | "grooming"
  | "vaccine"
  | "chip"
  | "worm"
  | "rapidtest"
  | "hospital"
  | "surgery"
  | "emergency"
  | "gta"
  | "certificate"
  | "bandage"
  | "medication"
  | "exam";

export type TimeRange = { start: string; end: string }; // "HH:MM"

export type ServiceSchedule = {
  weekly: Partial<Record<0 | 1 | 2 | 3 | 4 | 5 | 6, TimeRange[]>>;
  slotMinutes: number;
  bufferMinutes: number;
};

/**
 * Onde acontece:
 * - "home": sempre na casa do tutor (pede endereço)
 * - "choice": tutor escolhe entre casa e clínica (endereço só se for em casa)
 * - "clinic": na clínica
 * - "grooming": banho e tosa (endereço só se pedir Táxi Dog)
 */
export type ServiceLocation = "home" | "choice" | "clinic" | "grooming";

export type Service = {
  id: string;
  name: string;
  shortName: string;
  icon: ServiceIcon;
  summary: string;
  bullets: string[];
  location: ServiceLocation;
  schedule: ServiceSchedule;
};

const vetWeekly: ServiceSchedule["weekly"] = {
  1: [{ start: "07:00", end: "18:00" }],
  2: [{ start: "07:00", end: "18:00" }],
  3: [{ start: "07:00", end: "18:00" }],
  4: [{ start: "07:00", end: "18:00" }],
  5: [{ start: "07:00", end: "18:00" }],
  6: [{ start: "08:00", end: "11:00" }],
};

const groomingWeekly: ServiceSchedule["weekly"] = {
  1: [{ start: "08:00", end: "17:00" }],
  2: [{ start: "08:00", end: "17:00" }],
  3: [{ start: "08:00", end: "17:00" }],
  4: [{ start: "08:00", end: "17:00" }],
  5: [{ start: "08:00", end: "17:00" }],
  6: [{ start: "08:00", end: "12:00" }],
};

export const services: Service[] = [
  {
    id: "consulta-domiciliar",
    name: "Consulta domiciliar",
    shortName: "Domiciliar",
    icon: "home",
    summary: "A veterinária vai até você. Menos estresse para o pet, mais comodidade para a família.",
    bullets: [
      "Atendimento veterinário na residência do cliente",
      "Maior comodidade para o tutor e o animal",
      "Avaliação e orientações veterinárias",
    ],
    location: "home",
    schedule: { weekly: vetWeekly, slotMinutes: 60, bufferMinutes: 30 },
  },
  {
    id: "consulta-clinica",
    name: "Consulta clínica",
    shortName: "Clínica",
    icon: "clinic",
    summary: "Investigação cuidadosa de sintomas, diagnóstico e acompanhamento da saúde do seu pet.",
    bullets: [
      "Atendimento veterinário clínico",
      "Avaliação de sintomas e condições de saúde",
      "Orientações e acompanhamento",
    ],
    location: "choice",
    schedule: { weekly: vetWeekly, slotMinutes: 45, bufferMinutes: 15 },
  },
  {
    id: "vacinas-vermifugacao",
    name: "Vacinas e vermifugação",
    shortName: "Vacinas",
    icon: "vaccine",
    summary: "Protocolo de vacinas, vermifugação e microchipagem para manter seu pet protegido.",
    bullets: ["Protocolo de vacinas", "Vermifugação", "Microchipagem"],
    location: "choice",
    schedule: { weekly: vetWeekly, slotMinutes: 30, bufferMinutes: 15 },
  },
  {
    id: "consulta-pre-operatoria",
    name: "Consulta pré-operatória",
    shortName: "Pré-operatória",
    icon: "preop",
    summary: "Avaliação completa para que seu pet chegue à cirurgia com segurança e tranquilidade.",
    bullets: [
      "Avaliação clínica pré-operatória",
      "Orientações para procedimentos cirúrgicos",
      "Avaliação das condições gerais do animal",
    ],
    location: "choice",
    schedule: { weekly: vetWeekly, slotMinutes: 45, bufferMinutes: 15 },
  },
  {
    id: "exames",
    name: "Exames e testes rápidos",
    shortName: "Exames",
    icon: "exam",
    summary: "Ultrassom, raio-X, exames laboratoriais e testes rápidos para um diagnóstico preciso.",
    bullets: ["Ultrassom de imagem e raio-X", "Exames laboratoriais", "Testes rápidos (erliquiose, cinomose, parvovirose...)"],
    location: "clinic",
    schedule: { weekly: vetWeekly, slotMinutes: 30, bufferMinutes: 15 },
  },
  {
    id: "banho-e-tosa",
    name: "Banho e tosa",
    shortName: "Banho e tosa",
    icon: "grooming",
    summary: "Banhos, banhos terapêuticos e tosa com manejo gentil. Com opção de Táxi Dog.",
    bullets: [
      "Banho com produtos de qualidade",
      "Banho terapêutico (mediante orientação veterinária)",
      "Tosa higiênica, na máquina, na tesoura e da raça",
      "Táxi Dog: buscamos e levamos seu pet",
    ],
    location: "grooming",
    schedule: { weekly: groomingWeekly, slotMinutes: 90, bufferMinutes: 0 },
  },
];

/** Lista completa de serviços veterinários (panfleto). */
export const vetCatalog: { icon: ServiceIcon; name: string; text: string }[] = [
  { icon: "home", name: "Consulta domiciliar", text: "Atendimento no conforto da sua casa." },
  { icon: "clinic", name: "Consulta clínica", text: "Avaliação completa e acompanhamento." },
  { icon: "vaccine", name: "Protocolo de vacinas", text: "Vacinação de cães e gatos em dia." },
  { icon: "chip", name: "Microchipagem", text: "Identificação permanente do seu pet." },
  { icon: "worm", name: "Vermifugação", text: "Prevenção e controle de parasitas." },
  { icon: "rapidtest", name: "Testes rápidos", text: "Resultados ágeis para decisões rápidas." },
  { icon: "hospital", name: "Internação", text: "Cuidado contínuo quando o pet precisa." },
  { icon: "surgery", name: "Cirurgias gerais", text: "Com avaliação pré-operatória." },
  { icon: "emergency", name: "Atendimento de emergência", text: "Plantão fora do horário comercial." },
  { icon: "gta", name: "Guia de Trânsito Animal (GTA)", text: "Emissão para viagens com o pet." },
  { icon: "certificate", name: "Atestado de saúde", text: "Emissão de atestado veterinário." },
  { icon: "bandage", name: "Curativos domiciliares", text: "Troca e cuidado de curativos em casa." },
  { icon: "medication", name: "Aplicação de medicações", text: "Aplicação segura, em casa ou na clínica." },
  { icon: "preop", name: "Consulta pré-operatória", text: "Segurança antes de qualquer cirurgia." },
  { icon: "grooming", name: "Banho e tosa", text: "Com Táxi Dog para buscar e levar o pet." },
];

export const exams = [
  { icon: "ultrasound", name: "Ultrassom de imagem" },
  { icon: "xray", name: "Raio-X" },
  { icon: "lab", name: "Exames laboratoriais" },
] as const;

export const rapidTests = ["Erliquiose", "Leishmaniose", "Cinomose", "Giárdia", "Parvovirose"];

/** Regras gerais do calendário. */
export const bookingRules = {
  /** Antecedência mínima (em horas) para solicitar um horário. */
  minAdvanceHours: 2,
  /** Até quantos dias à frente o calendário permite escolher. */
  maxAdvanceDays: 45,
  /**
   * Datas sem agendamento. Os feriados vêm de `siteConfig.holidays`;
   * acrescente aqui outras datas (férias, folgas...). Formato AAAA-MM-DD.
   */
  blockedDates: [...siteConfig.holidays] as string[],
};

export function getService(id: string | null | undefined) {
  return services.find((s) => s.id === id);
}

export const needsAddress = (s: Service | undefined, place: string, taxiDog: boolean) =>
  !!s &&
  (s.location === "home" ||
    (s.location === "choice" && place === "casa") ||
    (s.location === "grooming" && taxiDog));
