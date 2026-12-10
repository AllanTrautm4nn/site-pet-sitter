/**
 * ============================================================================
 *  CONFIGURAÇÃO DO NEGÓCIO
 * ============================================================================
 *  Todas as informações comerciais do site ficam aqui. Altere este arquivo
 *  para atualizar nome, WhatsApp, Instagram, endereço, horários etc.
 *
 *  ⚠️  Itens marcados com "DEMONSTRAÇÃO", "PREENCHER" ou "CONFERIR" precisam de revisão
 *      antes de publicar.
 * ============================================================================
 */

export const siteConfig = {
  /** Nome da empresa exibido no site. */
  name: "Pet Sitter",

  /** Profissional responsável (conforme logotipo e panfletos). */
  professionalName: "Dra. Ellen Ernica",
  professionalTitle: "Médica Veterinária Domiciliar",

  /** Frase de impacto principal. */
  slogan: "Cuidado, carinho e saúde para quem faz parte da sua família.",

  /** Descrição curta usada no SEO e no rodapé. */
  description:
    "Atendimento veterinário domiciliar e clínico de cães e gatos: consultas, vacinas, exames, cirurgias e plantão 24h. Banho e tosa com Táxi Dog. Agende pelo site e confirme pelo WhatsApp.",

  /** Endereço do site publicado (usado no SEO). PREENCHER quando houver domínio. */
  url: "https://www.seudominio.com.br",

  /**
   * Número do WhatsApp comercial — ÚNICA variável usada em todo o site.
   * Formato: código do país + DDD + número, só dígitos.
   */
  whatsappNumber: "5567992572191",

  /** Telefone exibido (formatado). */
  phoneDisplay: "(67) 99257-2191",

  /** Instagram (sem @). CONFERIR: lido do vídeo de referência. */
  instagram: {
    user: "draellenernicavet",
    url: "https://www.instagram.com/draellenernicavet",
  },

  email: "", // opcional, ex.: contato@seudominio.com.br

  /** Endereço / região de atendimento. PREENCHER. */
  location: {
    city: "Cidade e região", // DEMONSTRAÇÃO
    state: "MS",
    /** Endereço físico (deixe vazio se o atendimento for só domiciliar). */
    address: "",
    /** Texto descrevendo a área atendida a domicílio. */
    serviceArea: "Atendimento domiciliar e clínico na cidade e região – MS. Consulte os bairros atendidos pelo WhatsApp.", // DEMONSTRAÇÃO
    /** Link do Google Maps (opcional). */
    mapsUrl: "",
  },

  /** Horários exibidos no site (conforme os panfletos). */
  openingHours: {
    vet: [
      { days: "Segunda a sexta", hours: "7h às 18h", note: "Após as 18h, atendimento plantão" },
      { days: "Sábado", hours: "8h às 11h", note: "Após as 11h, atendimento plantão" },
      { days: "Domingo", hours: "Plantão 24h", note: "" },
    ],
    grooming: [
      { days: "Segunda a sexta", hours: "8h às 17h" },
      { days: "Sábado", hours: "8h às 12h" },
    ],
  },

  /**
   * Regras usadas no quadro "agora" (relógio ao vivo).
   * Dias: 0 = domingo ... 6 = sábado. Fora destas faixas = plantão.
   */
  vetBusinessHours: {
    1: ["07:00", "18:00"],
    2: ["07:00", "18:00"],
    3: ["07:00", "18:00"],
    4: ["07:00", "18:00"],
    5: ["07:00", "18:00"],
    6: ["08:00", "11:00"],
  } as Partial<Record<number, [string, string]>>,

  /**
   * Feriados (AAAA-MM-DD): o quadro "agora" mostra plantão 24h nesses dias e o
   * calendário de agendamento não oferece horários. CONFERIR e incluir os
   * feriados municipais da cidade atendida.
   */
  holidays: [
    "2026-12-25", // Natal
    "2027-01-01", // Confraternização Universal
    "2027-03-26", // Sexta-feira Santa
    "2027-04-21", // Tiradentes
    "2027-05-01", // Dia do Trabalho
    "2027-05-27", // Corpus Christi
    "2027-09-07", // Independência
    "2027-10-11", // Criação do Estado de MS
    "2027-10-12", // Nossa Senhora Aparecida
    "2027-11-02", // Finados
    "2027-11-15", // Proclamação da República
    "2027-11-20", // Consciência Negra
    "2027-12-25", // Natal
  ] as string[],

  /** Crédito do desenvolvedor no rodapé. `url` vazio = só o nome, sem link. */
  developer: {
    name: "ValimTech Soluções em Informática",
    url: "",
  },

  /** Fuso horário usado para bloquear datas/horários passados e no relógio. */
  timeZone: "America/Campo_Grande",

  /**
   * Imagens. Coloque as fotos em /public/fotos/ e informe o caminho.
   * `null` = usa a arte do logotipo no lugar da foto.
   * As fotos atuais foram recortadas dos panfletos enviados.
   */
  images: {
    hero: "/fotos/hero-cao-gato.webp" as string | null,
    vet: null as string | null, // PREENCHER: foto profissional da Dra. Ellen
    groomingHighlight: "/fotos/banho-e-tosa.webp" as string | null,
  },
} as const;

/** Monta o link do WhatsApp (wa.me) com mensagem opcional. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const defaultWhatsappGreeting =
  "Olá! Vim pelo site e gostaria de mais informações sobre os atendimentos.";

export const emergencyWhatsappMessage =
  "Olá! Preciso de atendimento de PLANTÃO/EMERGÊNCIA para o meu pet.";
