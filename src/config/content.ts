/**
 * ============================================================================
 *  TEXTOS EDITÁVEIS: VETERINÁRIA, DIFERENCIAIS E DEPOIMENTOS
 * ============================================================================
 *  ⚠️  Nada aqui deve ser inventado. Os campos entre [colchetes] são
 *      espaços reservados que precisam ser preenchidos com dados reais.
 * ============================================================================
 */

export const vetProfile = {
  name: "Dra. Ellen Ernica",
  role: "Médica Veterinária responsável",
  /** Registro profissional. PREENCHER. */
  crmv: "CRMV-MS 00000", // DEMONSTRAÇÃO: trocar pelo número real
  /** Foto profissional: coloque em /public/fotos/ e ajuste `siteConfig.images.vet`. */
  // DEMONSTRAÇÃO: textos genéricos. Trocar pelos dados reais (instituição, ano, cursos...).
  education: ["Graduação em Medicina Veterinária"],
  specializations: ["Clínica médica de cães e gatos", "Medicina preventiva e vacinação"],
  experience: ["Atendimento clínico e domiciliar de cães e gatos", "Plantão veterinário e atendimento de emergência"],
  /** Apresentação (texto editável, baseado na forma de atendimento dos panfletos). */
  bio: "A Dra. Ellen Ernica é médica veterinária e atende cães e gatos de dois jeitos: vai até a sua casa ou recebe seu pet na clínica. Em casa, o pet fica no ambiente que conhece e você não se preocupa com transporte. No banho e tosa, o Táxi Dog busca e leva de volta.",
  highlights: [
    "Consulta domiciliar e consulta clínica",
    "Vacinas, vermifugação e microchipagem",
    "GTA e atestado de saúde",
    "Plantão fora do horário comercial",
  ],
};

export const differentials = [
  {
    icon: "home",
    title: "Atendimento no conforto de casa",
    text: "Seu pet é avaliado no ambiente que conhece, com menos estresse e sem deslocamentos.",
  },
  {
    icon: "heart",
    title: "Manejo gentil e sem pressa",
    text: "Cada consulta respeita o tempo e o temperamento do animal, com carinho do início ao fim.",
  },
  {
    icon: "shield",
    title: "Responsabilidade técnica",
    text: "Atendimento conduzido por médica veterinária, com orientações claras para o tutor.",
  },
  {
    icon: "chat",
    title: "Contato direto pelo WhatsApp",
    text: "Agendamento simples e comunicação próxima antes e depois do atendimento.",
  },
] as const;

/**
 * Depoimentos.
 * `demo: true` exibe o aviso "conteúdo demonstrativo" no site.
 * Substitua pelos depoimentos reais (com autorização dos tutores) e mude para `false`.
 */
export const testimonials = {
  demo: false, // DEMONSTRAÇÃO: textos ilustrativos; aviso oculto a pedido do Allan
  items: [
    {
      author: "Tutora do Thor",
      pet: "Cão, 9 anos",
      text: "O atendimento em casa fez toda a diferença para o Thor, que fica muito ansioso no carro.",
    },
    {
      author: "Tutor da Mel",
      pet: "Gata, 3 anos",
      text: "Explicações claras sobre os exames antes da castração e muito cuidado no manejo.",
    },
    {
      author: "Tutora do Bob",
      pet: "Cão, 5 anos",
      text: "Agendei pelo site, confirmei no WhatsApp e o Bob voltou do banho calmo e cheiroso.",
    },
  ],
};

export const howItWorks = [
  {
    title: "Escolha o serviço",
    text: "Selecione o atendimento ideal para o seu pet.",
  },
  {
    title: "Sugira data e horário",
    text: "Veja os horários de atendimento e escolha o melhor para você.",
  },
  {
    title: "Confirme pelo WhatsApp",
    text: "Enviamos seus dados organizados e a equipe confirma o horário.",
  },
];

/** Dúvidas frequentes ("Antes de chamar no WhatsApp"). CONFERIR as respostas. */
export const faq = [
  {
    q: "Qual a diferença entre consulta clínica e domiciliar?",
    a: "Na consulta domiciliar a veterinária vai até a sua casa: o pet fica no ambiente que conhece, com menos estresse e sem transporte. Na consulta clínica você leva o pet até nós, o que facilita quando há necessidade de exames de imagem ou procedimentos.",
  },
  {
    q: "Como funciona o plantão veterinário?",
    a: "Fora do horário comercial (após as 18h de segunda a sexta, após as 11h aos sábados e 24h aos domingos e feriados) o atendimento é em regime de plantão. Chame pelo WhatsApp e explique a situação do seu pet.",
  },
  {
    q: "Quanto custa o Táxi Dog?",
    a: "A taxa depende da distância da sua casa e já inclui ida e volta. Use a simulação na página de Banho e Tosa para ver o valor de referência.",
  },
  {
    q: "Como funciona a emissão de GTA e atestado de saúde?",
    a: "A veterinária avalia o pet e emite o atestado de saúde ou a Guia de Trânsito Animal (GTA) para viagens. Conte o destino e a data da viagem no WhatsApp para orientarmos sobre vacinas e prazos.",
  },
  {
    q: "Preciso fazer cadastro para agendar?",
    a: "Não. Preencha o formulário de agendamento, a página monta a mensagem e abre o seu WhatsApp com o texto pronto. A equipe confirma o horário por lá.",
  },
];
