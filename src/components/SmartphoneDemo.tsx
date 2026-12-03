import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Pause, Play, Smartphone, Wifi } from 'lucide-react';
import { EASE_LUXURY } from '../data/reviewCardData';

type DemoStage = 0 | 1 | 2;

const STAGE_LABELS: { title: string; subtitle: string }[] = [
  {
    title: '1. Aproximação NFC',
    subtitle: 'Cartão encosta no topo do aparelho',
  },
  {
    title: '2. Abertura instantânea',
    subtitle: 'Notificação abre o perfil do Google',
  },
  {
    title: '3. Avaliação publicada',
    subtitle: 'Cliente seleciona as estrelas em segundos',
  },
];

export function SmartphoneDemo() {
  const [stage, setStage] = useState<DemoStage>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) {
      setIsPlaying(false);
      return;
    }
    if (!isPlaying) return;

    const timer = window.setInterval(() => {
      setStage((prev) => ((prev + 1) % 3) as DemoStage);
    }, 2900);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  return (
    <div className="mx-auto max-w-5xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Composição central inspirada em Smartphone */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="relative w-full max-w-[330px] sm:max-w-[350px]">
            {/* Brilho difuso ambiente */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 rounded-full blur-3xl opacity-45"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(59, 130, 246, 0.3), rgba(212, 175, 55, 0.16) 60%, transparent 80%)',
              }}
            />

            {/* Cartão NFC deslizando suavemente atrás do topo do celular */}
            <motion.div
              animate={{
                y: stage === 0 ? -18 : stage === 1 ? -4 : -14,
                x: stage === 0 ? 18 : 26,
                rotate: stage === 0 ? -6 : -3,
                opacity: stage === 2 ? 0.65 : 1,
              }}
              transition={{ duration: 0.75, ease: EASE_LUXURY }}
              aria-hidden="true"
              className="pointer-events-none relative z-0 mx-auto mb-[-58px] w-[220px] rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-br from-[#141724] to-[#08090D] p-4 shadow-2xl"
            >
              <div className="flex items-center justify-between text-[10px] font-mono-tech text-zinc-400">
                <span>GOOGLE REVIEW CARD</span>
                <Wifi className="h-3.5 w-3.5 rotate-90 text-[#60A5FA]" />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs font-semibold text-white">
                  Sua Empresa
                </span>
                <span className="text-[11px] text-[#E5C158]">★★★★★</span>
              </div>
            </motion.div>

            {/* Frame do Smartphone */}
            <div className="relative z-10 rounded-[40px] border border-white/15 bg-[#090A0F] p-3 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.16)]">
              {/* Tela interna */}
              <div className="relative overflow-hidden rounded-[31px] bg-gradient-to-b from-[#0F121B] via-[#0B0D14] to-[#07080C] border border-white/[0.06] min-h-[430px] p-5 flex flex-col justify-between">
                {/* Dynamic Island + Status */}
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono-tech text-zinc-400 mb-5">
                    <span>14:08</span>
                    <span className="h-5 w-20 rounded-full bg-black border border-white/10" />
                    <span>5G</span>
                  </div>

                  {/* Banner NFC detectado */}
                  <motion.div
                    animate={{
                      opacity: stage === 0 ? 1 : 0.75,
                      y: stage === 0 ? 0 : -2,
                    }}
                    transition={{ duration: 0.45, ease: EASE_LUXURY }}
                    className="mb-4 flex items-center gap-3 rounded-2xl border border-[#3B82F6]/35 bg-[#3B82F6]/12 px-3.5 py-2.5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#3B82F6]/20 text-[#60A5FA]">
                      <Wifi className="h-4 w-4 rotate-90" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 text-left">
                      <p className="text-xs font-semibold text-white truncate">
                        Link NFC detectado
                      </p>
                      <p className="text-[11px] text-blue-200/80 truncate">
                        g.page/sua-empresa/review
                      </p>
                    </div>
                  </motion.div>

                  {/* Simulação da tela de avaliação do Google */}
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-left backdrop-blur-md">
                    <div className="flex items-center gap-2.5 mb-3">
                      <svg
                        width="20"
                        height="20"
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
                      <div>
                        <p className="text-xs font-semibold text-white">
                          Atelier Lumière
                        </p>
                        <p className="text-[11px] text-zinc-400">
                          Avaliação pública no Google
                        </p>
                      </div>
                    </div>

                    {/* Estrelas animando no estágio 1 e 2 */}
                    <div className="flex items-center gap-1.5 my-3">
                      {[0, 1, 2, 3, 4].map((starIdx) => {
                        const active = stage >= 1;
                        return (
                          <motion.span
                            key={starIdx}
                            animate={{
                              scale:
                                stage === 1
                                  ? [1, 1.18, 1]
                                  : stage === 2
                                    ? 1
                                    : 0.95,
                              color: active ? '#E5C158' : '#3F3F46',
                            }}
                            transition={{
                              duration: 0.4,
                              delay: active ? starIdx * 0.08 : 0,
                              ease: EASE_LUXURY,
                            }}
                            className="text-2xl leading-none"
                            aria-hidden="true"
                          >
                            ★
                          </motion.span>
                        );
                      })}
                    </div>

                    <AnimatePresence mode="wait">
                      {stage === 0 && (
                        <motion.p
                          key="stage-0"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.3 }}
                          className="text-xs text-zinc-400 leading-relaxed"
                        >
                          Aproximando o Google Review Card do leitor NFC do
                          aparelho...
                        </motion.p>
                      )}
                      {stage === 1 && (
                        <motion.div
                          key="stage-1"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-2"
                        >
                          <div className="rounded-lg border border-white/10 bg-black/30 p-2.5 text-xs text-zinc-300">
                            “Atendimento impecável, rápido e ambiente
                            maravilhoso.”
                          </div>
                          <div className="rounded-lg bg-[#3B82F6] py-1.5 text-center text-xs font-semibold text-white">
                            Publicar no Google
                          </div>
                        </motion.div>
                      )}
                      {stage === 2 && (
                        <motion.div
                          key="stage-2"
                          initial={{ opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.35 }}
                          className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/12 px-3 py-2.5 text-xs font-medium text-emerald-300"
                        >
                          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Avaliação publicada com sucesso!</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Barra inferior do smartphone */}
                <div className="pt-4 flex items-center justify-center">
                  <span className="h-1 w-24 rounded-full bg-white/20" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Controles elegantes das etapas da demonstração */}
        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#60A5FA]">
              <Smartphone className="h-4 w-4" aria-hidden="true" />
              <span>Fluxo em tempo real</span>
            </span>

            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={
                isPlaying ? 'Pausar demonstração' : 'Retomar demonstração'
              }
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 text-xs font-medium text-zinc-200 hover:border-white/25 transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pausar</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reproduzir</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-3" role="tablist" aria-label="Etapas da demonstração">
            {STAGE_LABELS.map((item, idx) => {
              const active = stage === idx;
              return (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setStage(idx as DemoStage);
                    setIsPlaying(false);
                  }}
                  className={`w-full min-h-[56px] rounded-2xl border p-4 text-left transition-all duration-250 cursor-pointer ${
                    active
                      ? 'border-[#3B82F6]/50 bg-[#3B82F6]/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                      : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20'
                  }`}
                >
                  <p className="text-sm font-semibold text-[#F5F6FA]">
                    {item.title}
                  </p>
                  <p className="text-xs text-zinc-400 mt-0.5">{item.subtitle}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
