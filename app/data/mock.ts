export type Client = {
  id: string;
  name: string;
  logo: string;
  logoPath?: string;
  segment: string;
  status: "ativo" | "pausado" | "em_revisao";
};

export type PlatformMetrics = {
  investimento: number;
  faturamento: number;
  roas: number;
  compras: number;
  ticketMedio: number;
  custoPorCompra: number;
  ctr: number;
};

export type DailyData = {
  date: string;
  investimento: number;
  faturamento: number;
};

export type Campaign = {
  id: string;
  name: string;
  status: "ativo" | "pausado" | "rascunho";
  budget: number;
  spent: number;
  faturamento: number;
  roas: number;
  compras: number;
  ctr: number;
};

export type OperacionalData = {
  saldoGoogle: number;
  saldoMeta: number;
  diasSemOtimizacaoGoogle: number;
  diasSemOtimizacaoMeta: number;
  diasSemContatoWhatsapp: number;
  resumoIA: string;
};

export type Creative = {
  id: string;
  name: string;
  type: "imagem" | "video" | "carrossel";
  roas: number;
  compras: number;
  investimento: number;
  thumbnail: string;
};

export type Deliverable = {
  id: string;
  label: string;
};

export type InvFat = {
  // Investimento
  metaInvestimento: number;       // atingido Meta Ads
  googleInvestimento: number;     // atingido Google Ads
  metaInvestimentoMeta: number;   // meta de investimento total
  // Faturamento (consolidado)
  faturamentoMeta: number;        // meta geral de faturamento
  faturamentoAtingido: number;    // faturamento atingido total
};

export type Material = {
  id: string;
  label: string;
};

export type ClientData = {
  invFat: InvFat;
  deliverables: Deliverable[];
  materiais: Material[];
  operacional: OperacionalData;
  resumo: PlatformMetrics;
  meta: {
    metrics: PlatformMetrics;
    dailyData: DailyData[];
    topCreatives: Creative[];
    campaigns: Campaign[];
  };
  google: {
    metrics: PlatformMetrics;
    dailyData: DailyData[];
    topCreatives: Creative[];
    campaigns: Campaign[];
  };
};

export const clients: Client[] = [
  { id: "3", name: "Alcance Jeans", logo: "AJ", logoPath: "/logos/alcance-jeans.svg", segment: "Moda", status: "ativo" },
  { id: "4", name: "Alcance Jeans B2B", logo: "AB", segment: "Moda B2B", status: "ativo" },
  { id: "1", name: "Babá Materiais", logo: "BB", segment: "Materiais de Construção", status: "ativo" },
  { id: "8", name: "BellaLoft", logo: "BL", segment: "Decoração & Casa", status: "ativo" },
  { id: "2", name: "Calçados Sergio", logo: "CS", segment: "Calçados", status: "ativo" },
  { id: "7", name: "Exo Hair", logo: "EH", segment: "Cabelos & Beleza", status: "ativo" },
  { id: "5", name: "Mactoot", logo: "MT", segment: "E-commerce", status: "ativo" },
  { id: "9", name: "Nação Verde", logo: "NV", segment: "Sustentável", status: "ativo" },
  { id: "6", name: "UV Line", logo: "UV", segment: "Proteção Solar", status: "ativo" },
];

const alcanceDailyMeta: DailyData[] = [
  { date: "28/04", investimento: 1800, faturamento: 72000 },
  { date: "29/04", investimento: 2600, faturamento: 48000 },
  { date: "30/04", investimento: 1400, faturamento: 31000 },
  { date: "01/05", investimento: 3100, faturamento: 95000 },
  { date: "02/05", investimento: 900,  faturamento: 18000 },
  { date: "03/05", investimento: 2800, faturamento: 88000 },
  { date: "04/05", investimento: 2400, faturamento: 62000 },
];

const alcanceDailyGoogle: DailyData[] = [
  { date: "28/04", investimento: 900,  faturamento: 28000 },
  { date: "29/04", investimento: 1400, faturamento: 19000 },
  { date: "30/04", investimento: 600,  faturamento: 11000 },
  { date: "01/05", investimento: 1800, faturamento: 42000 },
  { date: "02/05", investimento: 400,  faturamento: 7000  },
  { date: "03/05", investimento: 1600, faturamento: 38000 },
  { date: "04/05", investimento: 1300, faturamento: 31000 },
];

const clientDataMap: Record<string, ClientData> = {
  "3": {
    invFat: {
      metaInvestimentoMeta: 22000,
      metaInvestimento: 10000,
      googleInvestimento: 7000,
      faturamentoMeta: 260000,
      faturamentoAtingido: 462577.33,
    },
    deliverables: [
      { id: "d1", label: "Tráfego pago" },
      { id: "d2", label: "4 newsletters" },
      { id: "d3", label: "Design" },
      { id: "d4", label: "Copy" },
    ],
    materiais: [
      { id: "m1", label: "Arte dia das mães" },
      { id: "m2", label: "Criativos Google para primeira compra" },
      { id: "m3", label: "E-mail grupo vip" },
    ],
    resumo: {
      investimento: 17000,
      faturamento: 462577,
      roas: 27.21,
      compras: 1380,
      ticketMedio: 335.20,
      custoPorCompra: 12.32,
      ctr: 3.8,
    },
    meta: {
      metrics: {
        investimento: 15000,
        faturamento: 500000,
        roas: 33.3,
        compras: 920,
        ticketMedio: 543.48,
        custoPorCompra: 16.30,
        ctr: 4.1,
      },
      dailyData: alcanceDailyMeta,
      topCreatives: [
        { id: "cr1", name: "Vídeo Lançamento Coleção", type: "video", roas: 8.4, compras: 142, investimento: 3200, thumbnail: "" },
        { id: "cr2", name: "Carrossel Looks do Dia", type: "carrossel", roas: 6.9, compras: 98, investimento: 2100, thumbnail: "" },
        { id: "cr3", name: "Banner Oferta Relâmpago", type: "imagem", roas: 5.7, compras: 76, investimento: 1800, thumbnail: "" },
      ],
      campaigns: [
        { id: "mc1", name: "Conversão - Topo de Funil", status: "ativo", budget: 6000, spent: 5840, faturamento: 24528, roas: 4.2, compras: 187, ctr: 3.9 },
        { id: "mc2", name: "Remarketing - Carrinho Abandonado", status: "ativo", budget: 3000, spent: 2890, faturamento: 19652, roas: 6.8, compras: 143, ctr: 5.2 },
        { id: "mc3", name: "Prospecção - Lookalike", status: "ativo", budget: 4000, spent: 3870, faturamento: 11997, roas: 3.1, compras: 98, ctr: 2.8 },
        { id: "mc4", name: "Catálogo Dinâmico", status: "pausado", budget: 2000, spent: 400, faturamento: 840, roas: 2.1, compras: 22, ctr: 1.9 },
      ],
    },
    google: {
      metrics: {
        investimento: 8000,
        faturamento: 184000,
        roas: 23.0,
        compras: 460,
        ticketMedio: 400.00,
        custoPorCompra: 17.39,
        ctr: 3.2,
      },
      dailyData: alcanceDailyGoogle,
      topCreatives: [
        { id: "gcr1", name: "Display - Coleção Verão", type: "imagem", roas: 5.1, compras: 84, investimento: 2400, thumbnail: "" },
        { id: "gcr2", name: "Responsive Search Ad", type: "imagem", roas: 4.3, compras: 62, investimento: 1900, thumbnail: "" },
        { id: "gcr3", name: "Display - Remarketing", type: "imagem", roas: 3.8, compras: 48, investimento: 1600, thumbnail: "" },
      ],
      campaigns: [
        { id: "gc1", name: "Search - Marca", status: "ativo", budget: 3000, spent: 2950, faturamento: 15045, roas: 5.1, compras: 210, ctr: 4.1 },
        { id: "gc2", name: "Shopping - Produtos Principais", status: "ativo", budget: 3000, spent: 2800, faturamento: 12320, roas: 4.4, compras: 165, ctr: 2.9 },
        { id: "gc3", name: "Display - Remarketing", status: "ativo", budget: 2000, spent: 1850, faturamento: 5920, roas: 3.2, compras: 85, ctr: 1.8 },
        { id: "gc4", name: "Performance Max", status: "pausado", budget: 1500, spent: 400, faturamento: 720, roas: 1.8, compras: 20, ctr: 1.2 },
      ],
    },
    operacional: {
      saldoGoogle: 1783,
      saldoMeta: 5000,
      diasSemOtimizacaoGoogle: 2,
      diasSemOtimizacaoMeta: 0,
      diasSemContatoWhatsapp: 4,
      resumoIA: "O cliente Alcance Jeans apresenta performance acima da meta de faturamento (178%), com ROAS consolidado de 27,2x. O investimento está 23% abaixo da meta, o que indica oportunidade de escalar os criativos com melhor ROAS — especialmente o Vídeo Lançamento Coleção (8,4x). O dia 02/05 registrou queda expressiva no Meta Ads (R$900 investidos, R$18k de retorno), sugerindo instabilidade de entrega. Google Ads mantém consistência, com Search-Marca liderando em compras. Recomenda-se revisar o orçamento do Catálogo Dinâmico (ROAS 2,1x) e reativar com criativos atualizados.",
    },
  },
};

const defaultData: ClientData = {
  invFat: { metaInvestimentoMeta: 20000, metaInvestimento: 10000, googleInvestimento: 5000, faturamentoMeta: 200000, faturamentoAtingido: 280000 },
  deliverables: [
    { id: "d1", label: "Tráfego pago" },
    { id: "d2", label: "4 newsletters" },
    { id: "d3", label: "Design" },
    { id: "d4", label: "Copy" },
  ],
  materiais: [],
  resumo: {
    investimento: 15000, faturamento: 280000, roas: 18.7, compras: 820,
    ticketMedio: 341.46, custoPorCompra: 18.29, ctr: 3.2,
  },
  meta: {
    metrics: { investimento: 10000, faturamento: 200000, roas: 20.0, compras: 560, ticketMedio: 357.14, custoPorCompra: 17.86, ctr: 3.5 },
    dailyData: alcanceDailyMeta,
    topCreatives: [
      { id: "cr1", name: "Criativo Principal", type: "video", roas: 6.2, compras: 98, investimento: 2500, thumbnail: "" },
      { id: "cr2", name: "Carrossel Produtos", type: "carrossel", roas: 5.1, compras: 74, investimento: 1900, thumbnail: "" },
      { id: "cr3", name: "Banner Oferta", type: "imagem", roas: 4.3, compras: 58, investimento: 1400, thumbnail: "" },
    ],
    campaigns: [
      { id: "mc1", name: "Conversão - Topo", status: "ativo", budget: 5000, spent: 4800, faturamento: 19680, roas: 4.1, compras: 156, ctr: 3.7 },
      { id: "mc2", name: "Remarketing", status: "ativo", budget: 2500, spent: 2300, faturamento: 13570, roas: 5.9, compras: 118, ctr: 4.8 },
    ],
  },
  google: {
    metrics: { investimento: 5000, faturamento: 80000, roas: 16.0, compras: 260, ticketMedio: 307.69, custoPorCompra: 19.23, ctr: 2.8 },
    dailyData: alcanceDailyGoogle,
    topCreatives: [
      { id: "gcr1", name: "Display Principal", type: "imagem", roas: 4.8, compras: 72, investimento: 2100, thumbnail: "" },
      { id: "gcr2", name: "Search Responsivo", type: "imagem", roas: 3.9, compras: 54, investimento: 1600, thumbnail: "" },
      { id: "gcr3", name: "Shopping", type: "imagem", roas: 3.2, compras: 42, investimento: 1300, thumbnail: "" },
    ],
    campaigns: [
      { id: "gc1", name: "Search - Marca", status: "ativo", budget: 2500, spent: 2400, faturamento: 11520, roas: 4.8, compras: 180, ctr: 3.9 },
      { id: "gc2", name: "Shopping", status: "ativo", budget: 2500, spent: 2100, faturamento: 7980, roas: 3.8, compras: 140, ctr: 2.4 },
    ],
  },
  operacional: {
    saldoGoogle: 0,
    saldoMeta: 0,
    diasSemOtimizacaoGoogle: 0,
    diasSemOtimizacaoMeta: 0,
    diasSemContatoWhatsapp: 0,
    resumoIA: "",
  },
};

export const getClientData = (clientId: string): ClientData =>
  clientDataMap[clientId] ?? defaultData;
