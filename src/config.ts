// =====================================================
// CONFIGURE SEUS LINKS AQUI
// =====================================================
export const WHATSAPP_NUMBER = '5567999999999'; // DDI + DDD + Número
export const KIWIFY_CHECKOUT_URL = '#solicitar'; // Cole aqui seu link da Kiwify (ex: https://pay.kiwify.com.br/...)

export const IMAGE_ASSETS = {
  counterScene: '/src/assets/images/avaliacard_counter_scene_1796249205338.jpg',
  plaquinhaStand: '/assets/aistudio/plaquinha-google_56172706.png',
  conectaCard: '/src/assets/images/conectacard_business_nfc_1796249212264.jpg',
} as const;

export type ProductId = 'avaliacard' | 'plaquinha' | 'kit' | 'conectacard';

export interface ProductOffer {
  id: ProductId;
  name: string;
  shortLabel: string;
  subtitle: string;
  price: string;
  priceNote: string;
  featured?: boolean;
  highlights: string[];
  ctaLabel: string;
}

export const PRODUCT_OFFERS: ProductOffer[] = [
  {
    id: 'avaliacard',
    name: 'AvaliaCard',
    shortLabel: 'AvaliaCard (R$ 89)',
    subtitle: 'Cartão físico portátil com NFC e QR Code para levar no atendimento.',
    price: 'R$ 89,00',
    priceNote: 'Pagamento único · Sem mensalidade',
    featured: true,
    highlights: [
      'Tecnologia NFC por aproximação + QR Code impresso',
      'Configurado com o link de avaliação da sua empresa no Google',
      'Acabamento rígido fosco de alta durabilidade',
      'Preparação em até 24h úteis com frete grátis para todo o Brasil',
    ],
    ctaLabel: 'Quero o AvaliaCard',
  },
  {
    id: 'plaquinha',
    name: 'Plaquinha de Balcão',
    shortLabel: 'Plaquinha (R$ 79)',
    subtitle: 'Display de mesa para caixa, recepção e pontos de espera.',
    price: 'R$ 79,00',
    priceNote: 'Pagamento único · Sem mensalidade',
    highlights: [
      'Leitura por aproximação NFC e câmera QR Code no balcão',
      'Base firme para exposição permanente na recepção',
      'Pronta para uso ao sair da embalagem, sem aplicativo',
      'Configuração inclusa em até 24h úteis com frete grátis',
    ],
    ctaLabel: 'Quero a Plaquinha',
  },
  {
    id: 'kit',
    name: 'Kit Empresa',
    shortLabel: 'Kit Empresa (R$ 149)',
    subtitle: 'Um AvaliaCard portátil + uma Plaquinha de Balcão configurados juntos.',
    price: 'R$ 149,00',
    priceNote: 'Economize R$ 19,00 · Frete grátis',
    highlights: [
      '1 Cartão AvaliaCard para equipe em atendimento externo ou mesa',
      '1 Plaquinha de Balcão fixa no caixa ou recepção',
      'Ambos vinculados ao seu Perfil da Empresa no Google',
      'Envio conjunto rastreado sem taxa de manutenção',
    ],
    ctaLabel: 'Quero o Kit Empresa',
  },
];

export const FORM_PRODUCT_OPTIONS: { id: ProductId; label: string }[] = [
  { id: 'avaliacard', label: 'AvaliaCard — R$ 89' },
  { id: 'plaquinha', label: 'Plaquinha — R$ 79' },
  { id: 'kit', label: 'Kit Empresa — R$ 149' },
  { id: 'conectacard', label: 'ConectaCard Digital' },
];

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    number: '01.',
    title: 'Envie os dados da sua empresa',
    description:
      'Após o pedido, você informa o nome exato do seu Perfil da Empresa no Google. Nossa equipe localiza e valida o link direto da tela de avaliação.',
  },
  {
    number: '02.',
    title: 'Configuramos NFC e QR Code em 24h úteis',
    description:
      'Gravamos o chip NFC e imprimimos o QR Code exclusivo do seu negócio no cartão ou na plaquinha. O envio sai pronto para usar, com frete grátis para todo o Brasil.',
  },
  {
    number: '03.',
    title: 'O cliente aproxima o celular e avalia na hora',
    description:
      'No fim do atendimento, basta aproximar o smartphone ou apontar a câmera. A tela de avaliação do Google abre diretamente no aparelho, sem instalar nenhum aplicativo.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Como funciona o Cartão de Avaliação do Google?',
    answer:
      'O cartão possui tecnologia NFC e um QR Code impresso configurados diretamente com o link de avaliação do seu Perfil da Empresa no Google. Basta o cliente aproximar o celular ou apontar a câmera para o QR Code e a tela de avaliação abre na hora.',
  },
  {
    question: 'O cartão NFC funciona em qualquer celular?',
    answer:
      'Funciona na grande maioria dos iPhones (iPhone XR/XS e superiores nativamente; 7/8/X via leitor) e aparelhos Android com NFC ativo. Caso o celular do cliente não possua NFC, ele pode simplesmente escanear o QR Code impresso no cartão.',
  },
  {
    question: 'Quanto tempo leva para receber o cartão?',
    answer:
      'Após a confirmação do pedido e envio dos dados da sua empresa, configuramos seu cartão em até 24 horas úteis e enviamos com frete grátis para todo o Brasil. O prazo dos Correios varia conforme sua região.',
  },
  {
    question: 'O cartão precisa de algum aplicativo instalado?',
    answer:
      'Não! Nem você nem o seu cliente precisam instalar nenhum aplicativo. Tanto a leitura por aproximação NFC quanto o escaneamento do QR Code abrem diretamente no navegador padrão ou no app do Google Maps.',
  },
  {
    question: 'Existe alguma mensalidade ou taxa recorrente?',
    answer:
      'Não. Você paga apenas uma vez pelo cartão ou plaquinha. Não há assinaturas, taxas mensais ou limite de leituras NFC e escaneamentos de QR Code.',
  },
  {
    question: 'Posso usar mais de um cartão para o mesmo negócio?',
    answer:
      'Sim. Muitas empresas mantêm uma plaquinha fixa no balcão do caixa e cartões portáteis com atendentes, consultores ou técnicos externos — todos apontando para o mesmo Perfil da Empresa no Google.',
  },
  {
    question:
      'Usar um cartão de avaliação do Google segue as diretrizes do Google?',
    answer:
      'Sim, desde que seja usado apenas para facilitar o acesso ao link oficial de avaliação do seu Perfil da Empresa no Google. O cliente escolhe livremente a nota e o comentário, sem recompensas, descontos em troca de avaliações ou filtro apenas de opiniões positivas.',
  },
];

export interface ComparisonRow {
  spec: string;
  avaliacard: string;
  plaquinha: string;
  kit: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    spec: 'Preço único',
    avaliacard: 'R$ 89,00',
    plaquinha: 'R$ 79,00',
    kit: 'R$ 149,00',
  },
  {
    spec: 'Tecnologia',
    avaliacard: 'NFC + QR Code',
    plaquinha: 'NFC + QR Code',
    kit: 'NFC + QR Code (ambos)',
  },
  {
    spec: 'Melhor indicação',
    avaliacard: 'Portátil (equipe, mesa e externo)',
    plaquinha: 'Fixo no balcão, caixa ou recepção',
    kit: 'Balcão fixo + atendimento móvel',
  },
  {
    spec: 'Mensalidade ou limite',
    avaliacard: 'Sem mensalidade · Ilimitado',
    plaquinha: 'Sem mensalidade · Ilimitado',
    kit: 'Sem mensalidade · Ilimitado',
  },
  {
    spec: 'Compatibilidade',
    avaliacard: 'iPhone e Android sem app',
    plaquinha: 'iPhone e Android sem app',
    kit: 'iPhone e Android sem app',
  },
  {
    spec: 'Configuração e envio',
    avaliacard: 'Até 24h úteis · Frete grátis BR',
    plaquinha: 'Até 24h úteis · Frete grátis BR',
    kit: 'Até 24h úteis · Frete grátis BR',
  },
];
