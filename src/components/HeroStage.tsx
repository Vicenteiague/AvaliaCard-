import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Smartphone, Sparkles, Wifi } from 'lucide-react';
import { CINEMATIC_EASE } from './SpotlightCard';

export function HeroStage() {
  const [tapActive, setTapActive] = useState<boolean>(false);
  const [selectedStars, setSelectedStars] = useState<number>(5);
  const [reviewPublished, setReviewPublished] = useState<boolean>(false);

  const handleSimulateTap = () => {
    setTapActive(true);
    setReviewPublished(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 36, filter: 'blur(10px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.95, delay: 0.35, ease: CINEMATIC_EASE }}
      className="relative mx-auto mt-14 md:mt-20 w-full max-w-5xl"
    >
      {/* Brilho ambiente sob o palco */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -top-8 h-40 rounded-full blur-3xl opacity-45 dark:opacity-65"
        style={{
          background:
            'radial-gradient(50% 60% at 50% 50%, rgba(129, 140, 248, 0.32), rgba(212, 175, 55, 0.1) 60%, transparent 100%)',
        }}
      />

      {/* Palco em Glassmorphism com reflexo especular superior */}
      <div className="relative overflow-hidden rounded-3xl border border-zinc-900/10 dark:border-white/[0.1] bg-white/85 dark:bg-[#09090B]/85 backdrop-blur-2xl shadow-[0_32px_90px_-24px_rgba(0,0,0,0.35)] dark:shadow-[0_40px_110px_-24px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.14)]">
        {/* Linha especular de luz na borda superior */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/70 dark:via-white/50 to-transparent"
        />

        {/* Barra superior de interface do palco */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-900/[0.07] dark:border-white/[0.06] px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="ml-3 font-mono-label text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
              AvaliaCard · Demonstração Interativa NFC + QR
            </span>
          </div>

          <button
            type="button"
            onClick={handleSimulateTap}
            className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 dark:border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1.5 font-mono-label text-[11px] font-medium text-indigo-700 dark:text-indigo-300 hover:bg-indigo-500/15 transition-colors cursor-pointer"
          >
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {tapActive ? 'Aproximação simulada' : 'Testar aproximação NFC'}
            </span>
          </button>
        </div>

        {/* Corpo do palco: Cartão físico + Prévia da tela do cliente */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 p-6 sm:p-8 md:p-10 items-center">
          {/* Coluna Esquerda: Cartão Físico AvaliaCard */}
          <div className="lg:col-span-6 flex justify-center">
            <motion.div
              whileHover={{ y: -6, rotateX: 2, rotateY: -2 }}
              transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
              className="relative w-full max-w-[332px]"
            >
              {/* Ondas sutis de NFC ao simular */}
              {tapActive && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[30px] border border-indigo-400/40 animate-pulse"
                />
              )}

              <div className="relative w-full rounded-[24px] bg-[#060608] text-white px-7 pt-7 pb-7 border border-white/[0.12] shadow-[0_24px_65px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.16)] text-center">
                <div className="flex items-center justify-between mb-4 text-zinc-500">
                  <span className="font-mono-label text-[10px] tracking-[0.2em] uppercase">
                    NFC · QR CODE
                  </span>
                  <Wifi
                    className={`h-4 w-4 rotate-90 transition-colors ${
                      tapActive ? 'text-indigo-400' : 'text-zinc-400'
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <div className="flex items-center justify-center gap-3.5 mb-3">
                  <svg
                    width="44"
                    height="44"
                    viewBox="0 0 48 48"
                    aria-hidden="true"
                  >
                    <path
                      fill="#EA4335"
                      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                    />
                    <path
                      fill="#4285F4"
                      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                    />
                    <path
                      fill="#34A853"
                      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                    />
                  </svg>
                  <span
                    className="text-[#fbbc05] text-lg tracking-[3px]"
                    aria-label="Cinco estrelas"
                  >
                    ★★★★★
                  </span>
                </div>

                <div className="text-[26px] font-bold tracking-tight text-white">
                  AvaliaCard
                  <sup className="text-[10px] text-zinc-400 font-medium ml-0.5">
                    ™
                  </sup>
                </div>

                <div className="text-xs text-zinc-300 mb-5">
                  cartão de avaliações do{' '}
                  <span className="text-[#4285F4] font-medium">G</span>
                  <span className="text-[#EA4335] font-medium">o</span>
                  <span className="text-[#FBBC05] font-medium">o</span>
                  <span className="text-[#4285F4] font-medium">g</span>
                  <span className="text-[#34A853] font-medium">l</span>
                  <span className="text-[#EA4335] font-medium">e</span>
                </div>

                <div className="w-[144px] h-[144px] bg-white rounded-xl mx-auto mb-5 p-2.5 flex items-center justify-center">
                  <svg
                    viewBox="0 0 29 29"
                    width="124"
                    height="124"
                    shapeRendering="crispEdges"
                    aria-label="QR Code ilustrativo do cartão de avaliação do Google AvaliaCard"
                  >
                    <rect width="29" height="29" fill="#ffffff" />
                    <path
                      fill="#000000"
                      d="M1,1 h7 v7 h-7 z M2,2 v5 h5 v-5 z M3,3 h3 v3 h-3 z M21,1 h7 v7 h-7 z M22,2 v5 h5 v-5 z M23,3 h3 v3 h-3 z M1,21 h7 v7 h-7 z M2,22 v5 h5 v-5 z M3,23 h3 v3 h-3 z M10,1 h2 v2 h-2 z M13,1 h3 v1 h-3 z M17,1 h2 v3 h-2 z M10,4 h4 v2 h-4 z M15,4 h1 v4 h-1 z M18,5 h2 v2 h-2 z M11,7 h3 v2 h-3 z M1,10 h2 v2 h-2 z M4,9 h4 v2 h-4 z M9,10 h3 v3 h-3 z M14,9 h2 v2 h-2 z M18,10 h4 v2 h-4 z M24,10 h4 v2 h-4 z M1,13 h3 v2 h-3 z M6,13 h2 v4 h-2 z M10,14 h5 v2 h-5 z M17,13 h2 v3 h-2 z M21,13 h2 v2 h-2 z M25,13 h3 v3 h-3 z M1,16 h4 v2 h-4 z M9,17 h2 v2 h-2 z M13,17 h4 v2 h-4 z M19,17 h4 v2 h-4 z M24,18 h4 v2 h-4 z M10,20 h3 v2 h-3 z M15,20 h3 v3 h-3 z M20,20 h2 v2 h-2 z M23,21 h5 v2 h-5 z M10,23 h2 v5 h-2 z M13,24 h4 v2 h-4 z M18,24 h3 v4 h-3 z M22,24 h2 v2 h-2 z M26,24 h2 v4 h-2 z M14,27 h3 v1 h-3 z M22,27 h3 v1 h-3 z"
                    />
                  </svg>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed">
                  Aproxime seu celular
                  <br />
                  ou leia o QR Code
                </p>
              </div>
            </motion.div>
          </div>

          {/* Coluna Direita: Simulação em Tempo Real no Celular do Cliente */}
          <div className="lg:col-span-6 text-left space-y-5">
            <div>
              <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400 mb-2">
                Experiência do cliente · 0 apps
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white leading-tight">
                Do toque no balcão à{' '}
                <em className="font-serif-accent text-[1.15em] text-indigo-600 dark:text-indigo-200">
                  avaliação pública
                </em>{' '}
                em segundos.
              </h2>
            </div>

            {/* Cartão interativo simulando o popup nativo do Google */}
            <div className="rounded-2xl border border-zinc-900/10 dark:border-white/[0.08] bg-zinc-50/90 dark:bg-[#111115]/90 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 mb-3">
                <span className="inline-flex items-center gap-1.5 font-medium text-zinc-700 dark:text-zinc-200">
                  <Sparkles
                    className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400"
                    aria-hidden="true"
                  />
                  Perfil da Empresa no Google
                </span>
                <span className="font-mono-label text-[11px] tabular-nums">
                  &lt; 3s
                </span>
              </div>

              <p className="text-sm font-medium text-zinc-900 dark:text-white">
                Sua Empresa · Avaliar experiência
              </p>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 mb-4">
                Toque nas estrelas abaixo para testar a abertura instantânea no
                celular do cliente:
              </p>

              <div
                className="flex items-center gap-2 mb-4"
                role="radiogroup"
                aria-label="Testar nota de avaliação"
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => {
                      setTapActive(true);
                      setSelectedStars(star);
                      setReviewPublished(false);
                    }}
                    aria-label={`${star} ${star === 1 ? 'estrela' : 'estrelas'}`}
                    className={`h-10 w-10 rounded-xl flex items-center justify-center text-xl transition-all duration-150 active:scale-95 cursor-pointer ${
                      star <= selectedStars
                        ? 'text-[#fbbc05] bg-[#fbbc05]/12 border border-[#fbbc05]/30'
                        : 'text-zinc-400 dark:text-zinc-600 bg-zinc-200/70 dark:bg-white/[0.04] border border-transparent'
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>

              {reviewPublished ? (
                <div className="flex items-center gap-2.5 rounded-xl bg-emerald-500/12 border border-emerald-500/25 px-3.5 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Avaliação ({selectedStars} ★) registrada diretamente no
                    Google Maps, sem instalar aplicativo.
                  </span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setTapActive(true);
                    setReviewPublished(true);
                  }}
                  className="w-full rounded-xl bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 py-2.5 px-4 text-xs font-semibold transition-all duration-150 hover:opacity-90 active:scale-[0.98] cursor-pointer"
                >
                  Simular envio da avaliação ({selectedStars} ★)
                </button>
              )}
            </div>

            {/* Métricas objetivas em JetBrains Mono */}
            <div className="grid grid-cols-3 gap-3 pt-1">
              <div className="rounded-xl border border-zinc-900/[0.07] dark:border-white/[0.06] bg-zinc-100/70 dark:bg-white/[0.02] px-3.5 py-3">
                <div className="font-mono-label text-base font-semibold text-zinc-950 dark:text-white tabular-nums">
                  1.000+
                </div>
                <div className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">
                  Empresas confiam
                </div>
              </div>
              <div className="rounded-xl border border-zinc-900/[0.07] dark:border-white/[0.06] bg-zinc-100/70 dark:bg-white/[0.02] px-3.5 py-3">
                <div className="font-mono-label text-base font-semibold text-zinc-950 dark:text-white tabular-nums">
                  24h
                </div>
                <div className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">
                  Configuração útil
                </div>
              </div>
              <div className="rounded-xl border border-zinc-900/[0.07] dark:border-white/[0.06] bg-zinc-100/70 dark:bg-white/[0.02] px-3.5 py-3">
                <div className="font-mono-label text-base font-semibold text-zinc-950 dark:text-white tabular-nums">
                  R$ 0
                </div>
                <div className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">
                  Mensalidade / Frete
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
