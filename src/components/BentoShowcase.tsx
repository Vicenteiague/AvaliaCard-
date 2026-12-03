import { motion } from 'motion/react';
import {
  ArrowRight,
  ExternalLink,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wifi,
} from 'lucide-react';
import {
  HOW_IT_WORKS_STEPS,
  IMAGE_ASSETS,
  type ProductId,
} from '../config';
import { CINEMATIC_EASE, SpotlightCard } from './SpotlightCard';
import { ProductMediaCard } from './ProductMediaCard';
import { SecondaryGlassButton } from './TactileButtons';

interface BentoShowcaseProps {
  onSelectOffer: (productId: ProductId) => void;
}

export function BentoShowcase({ onSelectOffer }: BentoShowcaseProps) {
  return (
    <>
      {/* COMO FUNCIONA — Bento Grid Assimétrico 12 colunas */}
      <section
        id="como-funciona"
        className="py-24 md:py-36 px-6 md:px-10"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: CINEMATIC_EASE }}
            className="max-w-3xl mb-14 md:mb-16"
          >
            <p className="font-mono-label uppercase tracking-[0.2em] text-xs text-indigo-600 dark:text-indigo-400 mb-4">
              Como Funciona · Processo sem fricção
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.04em] leading-[1.06] bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-600 dark:from-white dark:via-white dark:to-white/55 bg-clip-text text-transparent mb-5">
              Como Conseguir Mais Avaliações no{' '}
              <em className="font-serif-accent text-zinc-900 dark:text-indigo-200 not-italic font-normal italic">
                Google Meu Negócio
              </em>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-2xl">
              Com o AvaliaCard, transforme cada interação em uma oportunidade de
              fortalecer sua reputação local. Sem links perdidos no WhatsApp e
              sem pedir para o cliente procurar sua loja no mapa.
            </p>
          </motion.div>

          {/* Bento Grid Assimétrico: 7 + 5 na linha superior, 4 + 4 + 4 nos passos */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
            {/* Card Principal Foto + Contexto (7 cols) */}
            <SpotlightCard className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between">
              <div className="mb-6">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                    <Wifi className="h-5 w-5 rotate-90" aria-hidden="true" />
                  </span>
                  <span className="font-mono-label uppercase tracking-[0.18em] text-[11px] text-zinc-500 dark:text-zinc-400">
                    NFC + QR CODE NATIVO
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-white mb-2">
                  Um toque no balcão abre a tela oficial do Google
                </h3>
                <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Aproxime o celular compatível com NFC ou aponte a câmera para
                  o QR Code impresso. O cliente avalia na hora, enquanto a boa
                  experiência ainda está fresca na memória.
                </p>
              </div>

              <ProductMediaCard
                src={IMAGE_ASSETS.counterScene}
                alt="Cliente aproximando o celular do cartão de avaliação do Google AvaliaCard com NFC sobre o balcão"
                fallbackTitle="Aproximação NFC em segundos"
                caption="Leitura instantânea por aproximação NFC ou câmera QR Code no momento do atendimento."
              />
            </SpotlightCard>

            {/* Card Técnico SVG + Compatibilidade (5 cols) */}
            <SpotlightCard
              delay={0.08}
              className="md:col-span-5 p-6 md:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-300">
                    <Smartphone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono-label uppercase tracking-[0.18em] text-[11px] text-zinc-500 dark:text-zinc-400">
                    IOS & ANDROID
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-white mb-2">
                  Zero aplicativos. Leitura dupla garantida.
                </h3>
                <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                  Funciona nativamente via NFC na maioria dos iPhones (XR/XS+) e
                  Androids modernos. Se o aparelho não tiver NFC ativo, o QR
                  Code de alto contraste garante 100% de compatibilidade.
                </p>
              </div>

              {/* Gráfico Vetorial SVG de alta precisão (sinal NFC + fluxo) */}
              <div className="rounded-xl border border-zinc-900/[0.08] dark:border-white/[0.06] bg-zinc-100/75 dark:bg-[#050507]/80 p-5">
                <div className="flex items-center justify-between text-[11px] font-mono-label text-zinc-500 dark:text-zinc-400 mb-3">
                  <span>FLUXO DE LEITURA</span>
                  <span className="text-emerald-600 dark:text-emerald-400">
                    100% WEB / MAPS
                  </span>
                </div>

                <svg
                  viewBox="0 0 320 130"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Diagrama vetorial do fluxo de aproximação NFC e abertura do Perfil da Empresa no Google"
                >
                  <defs>
                    <linearGradient
                      id="nfcLineGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#818cf8" stopOpacity="0.3" />
                      <stop offset="50%" stopColor="#818cf8" stopOpacity="1" />
                      <stop offset="100%" stopColor="#34d399" stopOpacity="1" />
                    </linearGradient>
                  </defs>

                  {/* Ondas concêntricas NFC */}
                  <circle
                    cx="56"
                    cy="65"
                    r="38"
                    fill="none"
                    stroke="currentColor"
                    className="text-indigo-500/15"
                    strokeWidth="1"
                  />
                  <circle
                    cx="56"
                    cy="65"
                    r="26"
                    fill="none"
                    stroke="currentColor"
                    className="text-indigo-500/30"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx="56"
                    cy="65"
                    r="14"
                    fill="currentColor"
                    className="text-indigo-500/20"
                  />
                  <circle
                    cx="56"
                    cy="65"
                    r="5"
                    fill="currentColor"
                    className="text-indigo-500 dark:text-indigo-400"
                  />

                  {/* Linha de sinal */}
                  <path
                    d="M 96 65 C 140 65, 160 65, 224 65"
                    fill="none"
                    stroke="url(#nfcLineGrad)"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />

                  {/* Ponto destino Google Review */}
                  <rect
                    x="228"
                    y="35"
                    width="76"
                    height="60"
                    rx="12"
                    fill="currentColor"
                    className="text-white dark:text-zinc-900"
                    stroke="currentColor"
                    strokeOpacity="0.18"
                  />
                  <text
                    x="266"
                    y="60"
                    textAnchor="middle"
                    fill="#fbbc05"
                    fontSize="12"
                    letterSpacing="1.5"
                  >
                    ★★★★★
                  </text>
                  <text
                    x="266"
                    y="78"
                    textAnchor="middle"
                    fill="currentColor"
                    className="text-zinc-600 dark:text-zinc-400"
                    fontSize="8.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    GOOGLE MAPS
                  </text>

                  {/* Rótulo inferior */}
                  <text
                    x="56"
                    y="118"
                    textAnchor="middle"
                    fill="currentColor"
                    className="text-zinc-500 dark:text-zinc-400"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    NFC / QR
                  </text>
                  <text
                    x="160"
                    y="54"
                    textAnchor="middle"
                    fill="currentColor"
                    className="text-indigo-600 dark:text-indigo-300"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    ~2 SEGUNDOS
                  </text>
                </svg>

                <div className="mt-3 pt-3 border-t border-zinc-900/[0.06] dark:border-white/[0.06] flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
                  <span>Sem limite de leituras</span>
                  <span className="font-mono-label text-zinc-900 dark:text-zinc-200">
                    ∞ SCANS
                  </span>
                </div>
              </div>
            </SpotlightCard>

            {/* 3 Passos em Bento Cards (4 + 4 + 4 cols) */}
            {HOW_IT_WORKS_STEPS.map((step, index) => (
              <SpotlightCard
                key={step.number}
                delay={0.08 * (index + 1)}
                className="md:col-span-4 p-6 md:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono-label text-xs uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
                      Etapa {step.number}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500/60" />
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {step.description}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Divisor de luz ultrafino */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-zinc-900/12 dark:via-white/15 to-transparent"
      />

      {/* ECOSSISTEMA DE PRODUTOS & CONTEÚDO INFORMATIVO (PLAQUINHAS + CONECTACARD) */}
      <section
        id="plaquinhas"
        className="py-24 md:py-36 px-6 md:px-10"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: CINEMATIC_EASE }}
            className="max-w-3xl mb-14 md:mb-16"
          >
            <p className="font-mono-label uppercase tracking-[0.2em] text-xs text-indigo-600 dark:text-indigo-400 mb-4">
              Linha Completa · Cartão, Plaquinha e ConectaCard
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.04em] leading-[1.06] bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-600 dark:from-white dark:via-white dark:to-white/55 bg-clip-text text-transparent mb-5">
              O que é um cartão de avaliação do{' '}
              <em className="font-serif-accent text-zinc-900 dark:text-indigo-200 font-normal italic">
                Google?
              </em>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-2xl">
              O cartão de avaliação do Google é um cartão físico com NFC e QR
              Code que abre o link de avaliações do Perfil da Empresa no Google,
              antes chamado Google Meu Negócio. O AvaliaCard facilita esse
              acesso: o cliente aproxima um celular compatível com NFC ou
              escaneia o QR Code e registra sua opinião no Google.
            </p>
          </motion.div>

          {/* Bento Grid Assimétrico: Plaquinha (5 cols) + Explicativo & Políticas (7 cols) + ConectaCard (12 cols split) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
            {/* Plaquinha de Balcão — Foto Real Anexada (5 cols) */}
            <SpotlightCard className="md:col-span-5 p-6 md:p-8 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                  <QrCode className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono-label uppercase tracking-[0.18em] text-[11px] text-zinc-500 dark:text-zinc-400">
                  PLAQUINHA · R$ 79,00
                </span>
              </div>

              <ProductMediaCard
                src={IMAGE_ASSETS.plaquinhaStand}
                alt="Plaquinha de balcão em acrílico Nos Avalie no Google com QR Code e NFC"
                fallbackTitle="Plaquinha de Balcão NFC + QR Code"
                caption="Plaquinha de balcão: presença fixa em clínicas, cafés, lojas e recepções."
                aspectClass="aspect-[3/4]"
                figureClass="w-full max-w-sm mx-auto"
              />
            </SpotlightCard>

            {/* Coluna Direita (7 cols): Cartão vs Plaquinha + Conformidade Google */}
            <div className="md:col-span-7 flex flex-col gap-6 md:gap-8">
              <SpotlightCard delay={0.08} className="p-6 md:p-8 flex-1">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-300">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono-label uppercase tracking-[0.18em] text-[11px] text-zinc-500 dark:text-zinc-400">
                    PORTÁTIL OU FIXO
                  </span>
                </div>

                <h3 className="text-2xl font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white mb-3">
                  Cartão ou{' '}
                  <em className="font-serif-accent font-normal italic text-indigo-600 dark:text-indigo-200">
                    plaquinha?
                  </em>
                </h3>

                <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400 mb-6">
                  O cartão AvaliaCard é portátil e custa{' '}
                  <strong className="font-semibold text-zinc-950 dark:text-white tabular-nums">
                    R$89,00
                  </strong>{' '}
                  por unidade. A{' '}
                  <a
                    href="#comprar"
                    className="text-indigo-600 dark:text-indigo-300 underline underline-offset-4 hover:opacity-80"
                  >
                    plaquinha de avaliação do Google
                  </a>{' '}
                  custa{' '}
                  <strong className="font-semibold text-zinc-950 dark:text-white tabular-nums">
                    R$79,00
                  </strong>{' '}
                  e fica no balcão de atendimento. Ambos usam NFC e QR Code para
                  abrir o link de avaliações.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-xl border border-zinc-900/[0.07] dark:border-white/[0.06] bg-zinc-100/70 dark:bg-white/[0.02] p-4">
                    <div className="font-mono-label text-[11px] uppercase tracking-[0.15em] text-zinc-500 dark:text-zinc-400">
                      AvaliaCard Portátil
                    </div>
                    <div className="mt-1 text-lg font-semibold text-zinc-950 dark:text-white tabular-nums">
                      R$ 89,00
                    </div>
                    <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                      Ideal para levar à mesa, entregas e visitas externas.
                    </p>
                  </div>

                  <div className="rounded-xl border border-zinc-900/[0.07] dark:border-white/[0.06] bg-zinc-100/70 dark:bg-white/[0.02] p-4">
                    <div className="font-mono-label text-[11px] uppercase tracking-[0.15em] text-zinc-500 dark:text-zinc-400">
                      Plaquinha de Balcão
                    </div>
                    <div className="mt-1 text-lg font-semibold text-zinc-950 dark:text-white tabular-nums">
                      R$ 79,00
                    </div>
                    <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                      Exposição fixa no caixa, recepção e sala de espera.
                    </p>
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard delay={0.14} className="p-6 md:p-8 flex-1">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono-label uppercase tracking-[0.18em] text-[11px] text-zinc-500 dark:text-zinc-400">
                    BOAS PRÁTICAS GOOGLE
                  </span>
                </div>

                <h3 className="text-2xl font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white mb-3">
                  Avaliações e visibilidade{' '}
                  <em className="font-serif-accent font-normal italic text-indigo-600 dark:text-indigo-200">
                    local
                  </em>
                </h3>

                <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400 mb-4">
                  O cartão facilita o pedido de uma avaliação honesta, mas não
                  garante cinco estrelas nem a primeira posição no Google. A
                  nota é escolhida pelo cliente. Não ofereça recompensas por
                  avaliações nem solicite apenas opiniões positivas.
                </p>

                <a
                  href="https://support.google.com/contributionpolicy/answer/7400114"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-300 underline underline-offset-4 hover:opacity-80"
                >
                  <span>
                    Consultar orientações oficiais do Google sobre avaliações
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </SpotlightCard>
            </div>

            {/* Card Largo ConectaCard (12 cols) */}
            <SpotlightCard
              delay={0.18}
              className="md:col-span-12 p-6 md:p-10"
            >
              <div
                id="conectacard"
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 items-center scroll-mt-24"
              >
                <div className="lg:col-span-5">
                  <ProductMediaCard
                    src={IMAGE_ASSETS.conectaCard}
                    alt="ConectaCard cartão de visita digital NFC preto fosco ao lado de smartphone"
                    fallbackTitle="ConectaCard — Cartão de Visita Digital"
                    caption="ConectaCard: compartilhe WhatsApp, Instagram, site e contato salvo na agenda em um toque."
                  />
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <p className="font-mono-label uppercase tracking-[0.2em] text-xs text-indigo-600 dark:text-indigo-400">
                    Networking NFC · ConectaCard
                  </p>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-zinc-950 dark:text-white">
                    Prefere compartilhar seus contatos com um{' '}
                    <em className="font-serif-accent font-normal italic text-indigo-600 dark:text-indigo-200">
                      toque?
                    </em>
                  </h3>
                  <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-xl">
                    Quer compartilhar seus contatos em vez de receber
                    avaliações? Conheça o{' '}
                    <strong className="font-semibold text-zinc-950 dark:text-white">
                      ConectaCard, cartão de visitas digital
                    </strong>{' '}
                    com chip NFC integrado para abrir seu WhatsApp, Instagram,
                    site e cartão de contato instantaneamente no celular de
                    clientes e parceiros.
                  </p>

                  <div className="pt-2">
                    <SecondaryGlassButton
                      onClick={() => onSelectOffer('conectacard')}
                      className="px-6 py-3 text-sm"
                    >
                      <span>Solicitar informações do ConectaCard</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </SecondaryGlassButton>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>
    </>
  );
}
