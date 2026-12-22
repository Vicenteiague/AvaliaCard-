import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ShieldAlert } from 'lucide-react';
import { EASE_LUXURY, FAQ_ITEMS } from '../data/reviewCardData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-[72px] lg:py-[110px] px-6 lg:px-12 border-t border-white/[0.08]"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE_LUXURY }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
            Perguntas Frequentes
          </p>
          <h2
            className="font-bold tracking-[-0.03em] leading-[1.1] text-[#F5F6FA] mb-4"
            style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.85rem)' }}
          >
            Dúvidas sobre o <span className="text-electric-gold">AvalieFacil</span>
          </h2>
          <p className="text-base leading-relaxed text-zinc-400">
            Respostas diretas sobre funcionamento, compatibilidade, produção,
            envio e boas práticas nas avaliações do Google.
          </p>
        </motion.div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="rounded-2xl border border-white/[0.09] bg-[#0A0B10]/90 overflow-hidden transition-colors hover:border-white/20"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#3B82F6]"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#F5F6FA]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#E5C158] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: EASE_LUXURY }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-zinc-300 border-t border-white/[0.06] pt-4">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Aviso dedicado sobre Políticas do Google (destino do link no rodapé) */}
        <div
          id="politicas-google"
          className="mt-8 scroll-mt-24 rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/[0.06] p-6 sm:p-7 flex flex-col sm:flex-row items-start gap-4"
        >
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/15">
            <ShieldAlert
              className="h-5 w-5 text-[#E5C158]"
              aria-hidden="true"
            />
          </span>
          <div className="space-y-1.5">
            <h3 className="text-sm sm:text-base font-semibold text-[#F5F6FA]">
              Aviso sobre as Políticas do Google
            </h3>
            <p className="text-sm leading-relaxed text-zinc-300">
              O AvalieFacil facilita o pedido de avaliação honesta e espontânea
              diretamente no Perfil da Empresa no Google, sem garantir nota 5
              estrelas nem posição nos resultados de busca. Em respeito às
              diretrizes do Google, não se deve oferecer brindes, descontos ou
              qualquer recompensa em troca de avaliações.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
