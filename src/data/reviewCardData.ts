export const EASE_LUXURY: [number, number, number, number] = [0.16, 1, 0.3, 1];
// Cole entre as aspas abaixo o seu Link de Pagamento criado no app da InfinitePay
// Exemplo: 'https://link.infinitepay.io/sualoja/89,00'
export const INFINITEPAY_CHECKOUT_URL =
  'https://checkout.infinitepay.io/startmktlocal/zLN6JONgIL';

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Benefícios', href: '#beneficios' },
  { label: 'Demonstração', href: '#demonstracao' },
  { label: 'Depoimentos', href: '#depoimentos' },
];

export interface SocialMetric {
  value: string;
  label: string;
  detail: string;
}

export const SOCIAL_METRICS: SocialMetric[] = [
  {
    value: '+3x',
    label: 'Mais avaliações',
    detail: 'conversão presencial no momento do atendimento',
  },
  {
    value: '< 5s',
    label: 'Instalação em segundos',
    detail: 'entregue pronto com o link do seu negócio',
  },
  {
    value: '0 apps',
    label: 'Processo sem aplicativo',
    detail: 'abre direto no navegador ou Google Maps',
  },
];

export interface SimplicityStep {
  number: string;
  title: string;
  description: string;
  tag: string;
}

export const SIMPLICITY_STEPS: SimplicityStep[] = [
  {
    number: '01',
    title: 'Aproxima ou escaneia o cartão.',
    description:
      'Ao finalizar o atendimento, o cliente encosta o smartphone no cartão NFC ou aponta a câmera para o QR Code gravado.',
    tag: 'NFC + QR Code',
  },
  {
    number: '02',
    title: 'O perfil da empresa abre no Google.',
    description:
      'Sem buscas manuais nem links longos: o aparelho reconhece o sinal na hora e abre o painel de avaliação oficial da sua empresa.',
    tag: 'Abertura instantânea',
  },
  {
    number: '03',
    title: 'O cliente deixa a avaliação.',
    description:
      'Com a experiência recente na memória, seu cliente escolhe a nota em estrelas, publica o comentário e fortalece sua prova social.',
    tag: 'Reputação contínua',
  },
];

export type BenefitIconKey =
  | 'trending'
  | 'shield'
  | 'mapPin'
  | 'sparkles'
  | 'smartphone'
  | 'palette';

export interface BenefitItem {
  id: string;
  icon: BenefitIconKey;
  title: string;
  description: string;
  meta: string;
}

export const BENEFITS_LIST: BenefitItem[] = [
  {
    id: 'mais-avaliacoes',
    icon: 'trending',
    title: 'Mais avaliações reais',
    description:
      'Elimina o esquecimento pós-atendimento capturando a opinião do cliente enquanto ele ainda está no seu espaço.',
    meta: 'Conversão imediata',
  },
  {
    id: 'aumento-confianca',
    icon: 'shield',
    title: 'Aumento de confiança',
    description:
      'Avaliações frequentes e autênticas transmitem credibilidade para novos clientes comparando opções na sua região.',
    meta: 'Prova social orgânica',
  },
  {
    id: 'posicionamento-local',
    icon: 'mapPin',
    title: 'Melhor posicionamento local',
    description:
      'Perfis ativos com fluxo constante de avaliações ganham mais relevância e visibilidade orgânica nas buscas locais.',
    meta: 'Google Maps & Busca',
  },
  {
    id: 'experiencia-moderna',
    icon: 'sparkles',
    title: 'Experiência moderna',
    description:
      'Substitui pedidos verbais constrangedores por um gesto fluido, tecnológico e alinhado a marcas de alto padrão.',
    meta: 'Atendimento memorável',
  },
  {
    id: 'sem-aplicativos',
    icon: 'smartphone',
    title: 'Sem aplicativos',
    description:
      'Compatível nativamente com iPhone e Android via NFC, além de leitura universal por câmera para qualquer aparelho.',
    meta: 'Zero fricção',
  },
  {
    id: 'personalizacao-marca',
    icon: 'palette',
    title: 'Personalização da marca',
    description:
      'Acabamento sob medida com nome, logotipo, paleta e QR Code integrados para representar sua identidade visual.',
    meta: 'Identidade exclusiva',
  },
];

export interface CardFinishOption {
  id: string;
  name: string;
  subtitle: string;
  swatchClass: string;
  cardBgClass: string;
  textColorClass: string;
  mutedColorClass: string;
  accentHex: string;
  borderClass: string;
  qrInvert: boolean;
}

export const CARD_FINISHES: CardFinishOption[] = [
  {
    id: 'obsidian',
    name: 'Preto Profundo',
    subtitle: 'Fosco aveludado com gravação dourada',
    swatchClass: 'bg-[#0B0C10] border-white/25',
    cardBgClass:
      'bg-gradient-to-br from-[#14161F] via-[#090A0E] to-[#050507]',
    textColorClass: 'text-[#F5F6FA]',
    mutedColorClass: 'text-zinc-400',
    accentHex: '#D4AF37',
    borderClass: 'border-[#D4AF37]/35',
    qrInvert: false,
  },
  {
    id: 'pearl',
    name: 'Branco Pérola',
    subtitle: 'Acetinado mineral com detalhes grafite',
    swatchClass: 'bg-[#F4F5F8] border-zinc-400',
    cardBgClass:
      'bg-gradient-to-br from-[#FFFFFF] via-[#F2F4F8] to-[#E4E8F0]',
    textColorClass: 'text-zinc-950',
    mutedColorClass: 'text-zinc-600',
    accentHex: '#2563EB',
    borderClass: 'border-zinc-900/15',
    qrInvert: true,
  },
  {
    id: 'electric',
    name: 'Azul Elétrico',
    subtitle: 'Metálico anodizado de alto contraste',
    swatchClass: 'bg-[#1D4ED8] border-blue-300/40',
    cardBgClass:
      'bg-gradient-to-br from-[#1E3A8A] via-[#0F1E4A] to-[#070B1A]',
    textColorClass: 'text-[#F5F6FA]',
    mutedColorClass: 'text-blue-200/75',
    accentHex: '#60A5FA',
    borderClass: 'border-blue-400/40',
    qrInvert: false,
  },
  {
    id: 'champagne',
    name: 'Dourado Suave',
    subtitle: 'Escovado editorial com núcleo escuro',
    swatchClass: 'bg-[#C5A03F] border-amber-200/40',
    cardBgClass:
      'bg-gradient-to-br from-[#2B2312] via-[#17130A] to-[#080705]',
    textColorClass: 'text-[#FBF7EB]',
    mutedColorClass: 'text-amber-200/70',
    accentHex: '#E5C158',
    borderClass: 'border-[#D4AF37]/50',
    qrInvert: false,
  },
];

export const FICTIONAL_BRAND_PRESETS = [
  'Atelier Lumière',
  'Clínica Vértice',
  'Bistrô Solar',
];

export interface ComparisonRow {
  criterion: string;
  verbal: string;
  printed: string;
  simpleQr: string;
  googleReviewCard: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: 'Velocidade de acesso',
    verbal: 'Cliente precisa digitar e buscar o nome no mapa',
    printed: 'Depende de digitar URL ou procurar depois',
    simpleQr: 'Exige abrir câmera e enquadrar em boa luz',
    googleReviewCard: 'Aproximação NFC em 1 toque + QR de respaldo',
  },
  {
    criterion: 'Taxa de conclusão',
    verbal: 'Baixa (cliente esquece após sair do local)',
    printed: 'Muito baixa (papel é descartado ou perdido)',
    simpleQr: 'Moderada (funciona apenas por câmera)',
    googleReviewCard: 'Alta (ação imediata junto ao atendente)',
  },
  {
    criterion: 'Percepção da marca',
    verbal: 'Informal e repetitivo para a equipe',
    verbal_note: undefined,
    printed: 'Visual genérico e desgaste rápido',
    simpleQr: 'Comum, sem apelo de exclusividade',
    googleReviewCard: 'Premium, tátil e personalizado com sua marca',
  } as ComparisonRow,
  {
    criterion: 'Durabilidade & reutilização',
    verbal: 'Depende de memória da equipe',
    printed: 'Reimpressão constante a cada desgaste',
    simpleQr: 'Adesivos descolam ou riscam com o tempo',
    googleReviewCard: 'Cartão rígido de longa duração e uso ilimitado',
  },
  {
    criterion: 'Experiência no celular',
    verbal: '4 a 6 passos até encontrar a tela de nota',
    printed: '3 a 5 passos manuais no navegador',
    simpleQr: '2 passos via leitor de câmera',
    googleReviewCard: '1 toque por aproximação direto na tela de avaliação',
  },
];

export interface ExampleTestimonial {
  id: string;
  initials: string;
  name: string;
  segment: string;
  quote: string;
  rating: number;
  highlight: string;
}

export const EXAMPLE_TESTIMONIALS: ExampleTestimonial[] = [
  {
    id: 'ex-1',
    initials: 'CM',
    name: 'Camila Monteiro',
    segment: 'Clínica Odontológica · Exemplo ilustrativo',
    quote:
      'Deixamos um cartão na recepção após o checkout. Os pacientes ficam curiosos com a aproximação NFC e deixam a avaliação antes mesmo de sair.',
    rating: 5,
    highlight: 'Recepção sem fricção',
  },
  {
    id: 'ex-2',
    initials: 'RA',
    name: 'Rafael Azevedo',
    segment: 'Barbearia & Grooming · Exemplo ilustrativo',
    quote:
      'Antes pedíamos verbalmente e quase ninguém lembrava depois. Com o cartão personalizado com nossa marca, avaliar virou parte natural do atendimento.',
    rating: 5,
    highlight: 'Identidade alinhada',
  },
  {
    id: 'ex-3',
    initials: 'LF',
    name: 'Larissa Fonseca',
    segment: 'Restaurante Contemporâneo · Exemplo ilustrativo',
    quote:
      'Levar o cartão junto à conta elevou a percepção do salão. Quem prefere escanear também usa o QR Code impresso no verso em segundos.',
    rating: 5,
    highlight: 'NFC + QR Code no salão',
  },
  {
    id: 'ex-4',
    initials: 'TB',
    name: 'Thiago Barreto',
    segment: 'Estética Automotiva · Exemplo ilustrativo',
    quote:
      'Na entrega do veículo o cliente aproxima o celular e já cai na tela oficial do Google. Processo limpo, rápido e sem precisar instalar nada.',
    rating: 5,
    highlight: 'Entrega imediata',
  },
];
