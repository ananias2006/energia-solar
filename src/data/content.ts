export const COMPANY = {
  legalName: 'Hermes do Prado Nogueira - Prestação de Serviços',
  shortName: 'Hermes Eletric',
  phoneDisplay: '(43) 9118-7947',
  phoneRaw: '554391187947',
  whatsappBaseUrl: 'https://wa.me/554391187947',
  heroVideoUrl: '/assets/hero-hermes-scrub.mp4',
  heroVideoFallbackUrl: '/assets/aistudio/hermes-eletric-hero-laranja_37e7cd43.mp4',
  heroPosterUrl: '/assets/hero-hermes-poster.jpg',
  logoUrl: '/assets/aistudio/Logo_HERMES_ELETRIC_Neon_Met_lico_5528e074.png',
  aboutPortraitUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_14.11.04_be2fc81c.jpeg',
} as const;

export interface BillBracket {
  id: string;
  label: string;
  midpoint: number;
  solarPercent: number;
  minAvailabilityFee: number;
}

export const BILL_BRACKETS: readonly BillBracket[] = [
  { id: '200-300', label: 'R$ 200 a R$ 300', midpoint: 250, solarPercent: 68, minAvailabilityFee: 80 },
  { id: '300-450', label: 'R$ 300 a R$ 450', midpoint: 375, solarPercent: 75, minAvailabilityFee: 94 },
  { id: '450-650', label: 'R$ 450 a R$ 650', midpoint: 550, solarPercent: 82, minAvailabilityFee: 99 },
  { id: '650-900', label: 'R$ 650 a R$ 900', midpoint: 775, solarPercent: 87, minAvailabilityFee: 101 },
  { id: '900-1500', label: 'R$ 900 a R$ 1.500', midpoint: 1200, solarPercent: 90, minAvailabilityFee: 120 },
  { id: '1500-3000', label: 'R$ 1.500 a R$ 3.000', midpoint: 2250, solarPercent: 92, minAvailabilityFee: 180 },
  { id: '3000-6000', label: 'R$ 3.000 a R$ 6.000', midpoint: 4500, solarPercent: 94, minAvailabilityFee: 270 },
  { id: 'acima-6000', label: 'Acima de R$ 6.000', midpoint: 8000, solarPercent: 95, minAvailabilityFee: 400 },
];

export interface ServiceItem {
  id: string;
  index: string;
  shortLabel: string;
  kicker: string;
  title: string;
  description: string;
  highlightNote: string;
  formServiceValue: string;
  imageUrl: string;
  imageAlt: string;
  featured?: boolean;
}

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'energia-solar',
    index: '01',
    shortLabel: 'Energia Solar',
    kicker: '01 · Serviço em Destaque',
    title: 'Energia Solar On-Grid e Híbrida',
    description:
      'Projetos e execução de sistemas de energia solar On-Grid e híbridos, desenvolvidos de acordo com a necessidade de cada cliente.',
    highlightNote: 'Geração própria com autonomia, backup inteligente e alta durabilidade',
    formServiceValue: 'Energia Solar (On-Grid / Híbrida)',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_14.06.01_37a65e88.jpeg',
    imageAlt: 'Instalação real de oito módulos solares em telhado cerâmico residencial sob céu azul',
    featured: true,
  },
  {
    id: 'gerenciamento-energia',
    index: '02',
    shortLabel: 'Gerenciamento',
    kicker: '02 · Eficiência Energética',
    title: 'Gerenciamento de Energia Elétrica',
    description:
      'Projetos e execução de soluções inteligentes para gerenciamento e otimização do consumo de energia elétrica.',
    highlightNote: 'Controle ativo de cargas, redução de desperdícios e previsibilidade de custos',
    formServiceValue: 'Gerenciamento de Energia Elétrica',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_14.06.01__1__fc53e68f.jpeg',
    imageAlt: 'Instalação real de quadro de proteção Clamper Solar SB e inversor com eletrodutos rígidos',
  },
  {
    id: 'estudos-demanda',
    index: '03',
    shortLabel: 'Estudos de Demanda',
    kicker: '03 · Engenharia e Laudos',
    title: 'Estudos de Demanda Energética',
    description:
      'Estudos de demanda de energia para comércios e condomínios, incluindo elaboração de laudos técnicos de carga e consumo.',
    highlightNote: 'Diagnóstico técnico rigoroso para segurança operacional e adequação de carga',
    formServiceValue: 'Estudos de Demanda Energética e Laudo Técnico',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_14.05.58_8c0fad46.jpeg',
    imageAlt: 'Arranjo solar comercial linear instalado pela Hermes do Prado Nogueira para análise de carga e consumo',
  },
  {
    id: 'veiculos-eletricos',
    index: '04',
    shortLabel: 'Veículos Elétricos',
    kicker: '04 · Mobilidade em Destaque',
    title: 'Carregamento de Veículos Elétricos',
    description:
      'Projeto e execução de Sistemas de Abastecimento de Veículos Elétricos (SAVE), voltados para comércios e condomínios.',
    highlightNote: 'Estações seguras, gestão de potência e infraestrutura pronta para expansão',
    formServiceValue: 'Carregamento de Veículos Elétricos (SAVE)',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_14.05.59_6b22eb13.jpeg',
    imageAlt: 'Cobertura comercial com instalação elétrica e solar executada pela Hermes do Prado Nogueira',
    featured: true,
  },
];

export interface ValueItem {
  index: string;
  title: string;
  description: string;
}

export const VALUE_DIFFERENTIATORS: readonly ValueItem[] = [
  {
    index: '01',
    title: 'Energia Solar On-Grid e Híbrida',
    description: 'Sistemas desenvolvidos sob medida para o perfil de consumo de cada cliente.',
  },
  {
    index: '02',
    title: 'Infraestrutura SAVE para Veículos Elétricos',
    description: 'Projetos completos de abastecimento elétrico para comércios e condomínios.',
  },
  {
    index: '03',
    title: 'Gerenciamento inteligente de consumo',
    description: 'Soluções que monitoram, distribuem e otimizam o uso da energia elétrica.',
  },
  {
    index: '04',
    title: 'Estudos de demanda e laudos técnicos',
    description: 'Análise detalhada de carga e consumo para evitar sobrecargas e multas.',
  },
  {
    index: '05',
    title: 'Engenharia personalizada',
    description: 'Cada instalação nasce de um dimensionamento preciso e realista.',
  },
  {
    index: '06',
    title: 'Conformidade e segurança elétrica',
    description: 'Execução criteriosa alinhada às normas técnicas vigentes e proteção integral.',
  },
  {
    index: '07',
    title: 'Tecnologia de alto desempenho',
    description: 'Equipamentos confiáveis selecionados para longevidade e máxima eficiência.',
  },
  {
    index: '08',
    title: 'Planejamento e agilidade na execução',
    description: 'Do levantamento técnico à entrega final com cronograma claro.',
  },
  {
    index: '09',
    title: 'Atendimento técnico direto',
    description: 'Comunicação ágil e transparente pelo WhatsApp (43) 9118-7947.',
  },
  {
    index: '10',
    title: 'Valorização patrimonial',
    description: 'Mais economia, autonomia e preparo para a nova era da mobilidade elétrica.',
  },
];

export const COMPANY_PILLARS: readonly ValueItem[] = [
  {
    index: '01',
    title: 'Soluções integradas em um só lugar.',
    description:
      'Da geração solar ao gerenciamento de cargas e instalação de carregadores SAVE para veículos elétricos.',
  },
  {
    index: '02',
    title: 'Rigor em estudos de demanda e laudos.',
    description:
      'Diagnósticos técnicos precisos para comércios e condomínios operarem com segurança e eficiência.',
  },
  {
    index: '03',
    title: 'Compromisso com resultado e transparência.',
    description:
      'Projetos claros, execução organizada e suporte próximo em todas as etapas do atendimento.',
  },
];

export interface GalleryItem {
  id: string;
  index: string;
  category: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  fit?: 'cover' | 'contain';
}

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: 'gal-comercial-1',
    index: '01',
    category: 'Energia Solar Comercial',
    title: 'Usina Solar em Cobertura Metálica',
    description:
      'Instalação real de módulos fotovoltaicos de alta eficiência em telhado metálico comercial, com acabamento limpo e máxima captação solar ao entardecer.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_14.05.59_6b22eb13.jpeg',
    imageAlt: 'Instalação real de painéis solares em telhado metálico comercial ao entardecer',
    fit: 'cover',
  },
  {
    id: 'gal-comercial-2',
    index: '02',
    category: 'Energia Solar · Execução Própria',
    title: 'Arranjo Fotovoltaico Linear de Alta Potência',
    description:
      'Fileiras alinhadas de módulos solares com encaminhamento técnico protegido de cabos e eletrodutos, garantindo desempenho contínuo e segurança operacional.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_14.05.58_8c0fad46.jpeg',
    imageAlt: 'Vista superior de arranjo de placas solares instaladas em telhado comercial',
    fit: 'cover',
  },
  {
    id: 'gal-residencial-frontal',
    index: '03',
    category: 'Energia Solar Residencial',
    title: 'Arranjo Residencial sob Céu Aberto',
    description:
      'Conjunto de oito módulos fotovoltaicos alinhados em telhado cerâmico residencial, aproveitando orientação privilegiada para geração diária constante.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_14.06.01_37a65e88.jpeg',
    imageAlt: 'Oito placas solares instaladas em telhado cerâmico residencial sob céu azul',
    fit: 'cover',
  },
  {
    id: 'gal-string-box',
    index: '04',
    category: 'Proteção e Gerenciamento',
    title: 'String Box Clamper Solar SB e Inversor',
    description:
      'Montagem técnica de inversor fotovoltaico integrado à string box Clamper Solar SB sob forro de PVC, com eletroduto rígido preto e acabamento impecável.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_14.06.01__1__fc53e68f.jpeg',
    imageAlt: 'Quadro de proteção Clamper Solar SB e inversor solar instalados com eletroduto preto',
    fit: 'cover',
  },
  {
    id: 'gal-residencial-1',
    index: '05',
    category: 'Energia Solar Residencial',
    title: 'Sistema Solar em Telhado Cerâmico',
    description:
      'Montagem precisa sobre estrutura dedicada em telhas cerâmicas, preservando a vedação e a estética da residência com geração própria sob medida.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_14.06.00__1__4a1cf71b.jpeg',
    imageAlt: 'Painéis solares instalados em telhado de telhas cerâmicas residenciais',
    fit: 'cover',
  },
  {
    id: 'gal-inversor',
    index: '06',
    category: 'Proteção e Inversor',
    title: 'Inversor Auxsol e String Box Clamper',
    description:
      'Execução limpa de inversor fotovoltaico integrado ao quadro de proteção Clamper Solar SB, com eletrodutos rígidos, aterramento e cabeamento identificado.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_14.05.59__1__088ab5b2.jpeg',
    imageAlt: 'Instalação elétrica com inversor solar Auxsol e string box Clamper Solar SB',
    fit: 'contain',
  },
  {
    id: 'gal-registro-completo',
    index: '07',
    category: 'Obra Completa',
    title: 'Projeto Residencial do Telhado ao Quadro',
    description:
      'Registro técnico de módulos solares, fixação em telhado cerâmico, inversor fotovoltaico e proteção Clamper Solar SB em instalação completa.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_14.06.00_9e54673e.jpeg',
    imageAlt: 'Mosaico com fotos reais de placas solares, inversor e string box Clamper Solar SB',
    fit: 'contain',
  },
];

export const FORM_SERVICE_OPTIONS: readonly string[] = [
  'Energia Solar (On-Grid / Híbrida)',
  'Carregamento de Veículos Elétricos (SAVE)',
  'Gerenciamento de Energia Elétrica',
  'Estudos de Demanda Energética e Laudo Técnico',
  'Projeto Elétrico Integrado',
];

export const FORM_PROPERTY_OPTIONS: readonly string[] = [
  'Residencial',
  'Comercial',
  'Condomínio',
  'Industrial / Corporativo',
];

export const FORM_TIMELINE_OPTIONS: readonly string[] = [
  'Quero iniciar imediatamente',
  'Ainda este mês',
  'Nos próximos três meses',
  'Estou fazendo levantamento técnico',
];

export const HERO_PILLARS: readonly { index: string; label: string }[] = [
  { index: '01', label: 'Energia Solar On-Grid e híbrida.' },
  { index: '02', label: 'Gerenciamento de energia elétrica.' },
  { index: '03', label: 'Estudos de demanda e laudos técnicos.' },
  { index: '04', label: 'Carregamento de veículos elétricos (SAVE).' },
];
