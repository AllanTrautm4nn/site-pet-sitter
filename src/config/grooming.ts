/**
 * ============================================================================
 *  BANHO E TOSA: PREÇOS, TIPOS DE TOSA, ADICIONAIS, PACOTES E TÁXI DOG
 * ============================================================================
 *  ⚠️  CONFERIR TODOS OS VALORES. Os preços abaixo foram lidos do vídeo de
 *      referência enviado (baixa resolução). Onde não foi possível ler,
 *      o valor está como `null` e o site mostra "sob consulta".
 *
 *  Para esconder os preços do site, mude `showPrices` para `false`.
 * ============================================================================
 */

export const showPrices = true;

export type Size = "pequeno" | "medio" | "grande";

export const sizes: { id: Size; label: string; hint: string }[] = [
  { id: "pequeno", label: "Pequeno", hint: "até 10 kg" }, // CONFERIR faixa de peso
  { id: "medio", label: "Médio", hint: "até 20 kg" },
  { id: "grande", label: "Grande", hint: "acima de 20 kg" },
];

export type GroomingOption = {
  id: string;
  name: string;
  description?: string;
  prices: Record<Size, number | null>;
};

export const groomingOptions: GroomingOption[] = [
  {
    id: "banho-hidratacao",
    name: "Banho avulso com hidratação",
    prices: { pequeno: 80, medio: 100, grande: null },
  },
  {
    id: "banho-tosa-higienica",
    name: "Banho + hidratação + tosa higiênica",
    prices: { pequeno: 120, medio: 180, grande: null },
  },
  {
    id: "banho-tosa-bebe",
    name: "Banho + hidratação + tosa bebê",
    prices: { pequeno: 150, medio: 200, grande: null },
  },
  {
    id: "banho-premium",
    name: "Banho com hidratação premium",
    prices: { pequeno: null, medio: 170, grande: null },
  },
  {
    id: "banho-terapeutico",
    name: "Banho terapêutico",
    description: "Indicado para peles sensíveis, alergias e dermatopatias, mediante orientação veterinária.",
    prices: { pequeno: 200, medio: 270, grande: null },
  },
  {
    id: "tosa-especial",
    name: "Tosa na tesoura, da raça ou verão",
    description: "Valor conforme pelagem e porte.",
    prices: { pequeno: null, medio: null, grande: null },
  },
];

export const groomingExtras = [
  { id: "unhas", name: "Corte de unhas", price: 30 },
  { id: "ouvido", name: "Limpeza de ouvido", price: 30 },
  { id: "desembaraco", name: "Desembaraço", price: 30 },
];

export const tosaTypes = [
  "Tosa higiênica",
  "Tosa padrão da raça",
  "Tosa bebê (mais curtinha)",
  "Tosa na tesoura (modelada)",
  "Tosa verão",
];

export const packages = [
  { name: "Pacote mensal", text: "Banhos programados no mês com valor especial." },
  { name: "Pacote quinzenal", text: "Para quem quer o pet sempre cheiroso." },
  { name: "Pacote fidelidade", text: "Vantagens para clientes frequentes." },
];

/** Táxi Dog: taxa de deslocamento (ida e volta) por distância. CONFERIR. */
export const taxiDogFees = [
  { upToKm: 3, fee: 10 },
  { upToKm: 5, fee: 20 },
  { upToKm: 8, fee: 30 },
  { upToKm: 10, fee: 40 },
  { upToKm: 12, fee: 48 },
  { upToKm: 15, fee: 60 },
  { upToKm: 20, fee: 80 },
];
/** Acima da última faixa: valor por km (ida e volta). */
export const taxiDogPerKmAbove = 2;
export const taxiDogMaxSliderKm = 30;
