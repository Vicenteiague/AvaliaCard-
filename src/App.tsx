import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Palette,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Truck,
  Wifi,
} from 'lucide-react';
import {
  BENEFITS_LIST,
  COMPARISON_ROWS,
  EASE_LUXURY,
  EXAMPLE_TESTIMONIALS,
  INFINITEPAY_CHECKOUT_URL,
  SIMPLICITY_STEPS,
  SOCIAL_METRICS,
  type BenefitIconKey,
} from './data/reviewCardData';
import { Navbar } from './components/Navbar';
import { NfcLuxuryCard3D } from './components/NfcLuxuryCard3D';
import { SpotlightSurface } from './components/SpotlightSurface';
import { SmartphoneDemo } from './components/SmartphoneDemo';
import { CustomBrandStudio } from './components/CustomBrandStudio';
import { RequestCardModal } from './components/RequestCardModal';

function renderBenefitIcon(icon: BenefitIconKey) {
  const cls = 'h-5 w-5 text-[#60A5FA]';
  switch (icon) {
    case 'trending':
      return <TrendingUp className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'mapPin':
      return <MapPin className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={cls} aria-hidden="true" />;
    case 'palette':
      return <Palette className={cls} aria-hidden="true" />;
  }
}

export default function App() {
  const [requestModalOpen, setRequestModalOpen] = useState<boolean>(false);

  return (
    <div className="editorial-grain min-h-screen bg-[#050507] text-[#F5F6FA] relative overflow-x-hidden">
      {/* 1. NAVBAR */}
      <Navbar onOpenRequest={() => setRequestModalOpen(true)} />

      <main>
        {/* 2. HERO SECTION (~100vh) */}
        <section
          id="hero"
          className="relative min-h-screen pt-28 pb-16 lg:pt-32 lg:pb-20 flex items-center overflow-hidden"
        >
          {/* Grade espacial e luz ambiente */}
          <div
            aria-hidden="true"
            className="spatial-grid pointer-events-none absolute inset-0"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/3 h-[460px] w-[620px] max-w-[95vw] rounded-full blur-[130px] opacity-45"
            style={{
              background:
                'radial-gradient(circle, rgba(59, 130, 246, 0.34) 0%, rgba(212, 175, 55, 0.14) 55%, transparent 78%)',
            }}
          />

          <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 text-left">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_LUXURY }}
                className="mb-6 inline-block overflow-hidden rounded-2xl border border-white/10 bg-black px-4 pt-2 shadow-[0_14px_36px_-12px_rgba(0,0,0,0.8)]"
              >
                <img
                  src="/assets/aistudio/file_00000000c094820ea718e05b6a4a67ff_9672c6b7.png"
                  alt="Logo AvalieFacil — cartão de avaliações do Google"
                  referrerPolicy="no-referrer"
                  className="block w-[220px] sm:w-[255px] h-auto object-contain -mb-[24%]"
                />
              </motion.div>

              <div>
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: EASE_LUXURY }}
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 mb-7 backdrop-blur-md"
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#D4AF37]"
                  />
                  <span className="text-xs font-medium tracking-wide text-zinc-200">
                    A nova experiência em avaliações
                  </span>
                </motion.div>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.08, ease: EASE_LUXURY }}
                className="font-bold tracking-[-0.035em] leading-[1.06] text-[#F5F6FA] mb-6"
                style={{ fontSize: 'clamp(2.35rem, 4.6vw, 4.1rem)' }}
              >
                Avaliações no Google com{' '}
                <span className="text-electric-gold">um toque de presença</span>{' '}
                para sua marca
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.16, ease: EASE_LUXURY }}
                className="text-base sm:text-lg leading-relaxed text-zinc-300 max-w-xl mb-9"
              >
                Com o AvalieFacil Card físico ou digital, seu cliente aproxima o
                celular, abre o perfil da empresa no Google e deixa uma
                avaliação em poucos segundos.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.24, ease: EASE_LUXURY }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
              >
                <button
                  type="button"
                  onClick={() => setRequestModalOpen(true)}
                  className="btn-luxury-primary inline-flex items-center justify-center gap-2.5 px-7 text-sm sm:text-base font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
                >
                  <span>Quero meu cartão</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="#demonstracao"
                  className="btn-luxury-secondary inline-flex items-center justify-center px-7 text-sm sm:text-base font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
                >
                  Ver demonstração
                </a>
              </motion.div>
            </div>

            {/* Cartão NFC de luxo 3D acompanhando o mouse */}
            <div className="lg:col-span-5">
              <NfcLuxuryCard3D />
            </div>
          </div>
        </section>

        {/* 3. PROVA SOCIAL */}
        <section
          aria-label="Métricas e avaliações verificadas"
          className="border-y border-white/[0.08] bg-[#08090E]/80"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EASE_LUXURY }}
            className="max-w-[1280px] mx-auto px-6 lg:px-12 py-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
          >
            <div className="flex items-center gap-4">
              <span
                className="text-lg tracking-[3px] text-[#E5C158]"
                aria-label="Avaliação cinco estrelas"
              >
                ★★★★★
              </span>
              <div className="text-sm">
                <p className="font-semibold text-[#F5F6FA]">
                  Avaliações verificadas por negócios locais
                </p>
                <p className="text-xs text-zinc-400">
                  Tecnologia NFC e QR Code pronta para uso imediato
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-10 w-full lg:w-auto">
              {SOCIAL_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="border-t sm:border-t-0 sm:border-l border-white/[0.08] pt-4 sm:pt-0 sm:pl-6"
                >
                  <p className="font-mono-tech text-xl font-semibold text-electric-gold tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-sm font-medium text-[#F5F6FA] mt-0.5">
                    {metric.label}
                  </p>
                  <p className="text-xs text-zinc-400 mt-0.5">{metric.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 4. SEÇÃO "SIMPLICIDADE" */}
        <section
          id="como-funciona"
          className="py-[72px] lg:py-[120px] px-6 lg:px-12"
        >
          <div className="max-w-[1280px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: EASE_LUXURY }}
              className="max-w-2xl mb-14"
            >
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
                Simplicidade em três etapas
              </p>
              <h2
                className="font-bold tracking-[-0.03em] leading-[1.1] text-[#F5F6FA] mb-4"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 3rem)' }}
              >
                Avalie em segundos.{' '}
                <span className="text-electric-gold">Cresça por anos.</span>
              </h2>
              <p className="text-base leading-relaxed text-zinc-400">
                Um fluxo natural integrado ao encerramento do atendimento, sem
                precisar ditar endereços ou enviar links depois.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {SIMPLICITY_STEPS.map((step, idx) => (
                <SpotlightSurface
                  key={step.number}
                  delay={0.08 * idx}
                  className="p-7 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <span className="font-mono-tech text-4xl sm:text-5xl font-bold tracking-tight text-electric-gold tabular-nums">
                        {step.number}
                      </span>
                      <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-zinc-400">
                        {step.tag}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight text-[#F5F6FA] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-400">
                      {step.description}
                    </p>
                  </div>
                </SpotlightSurface>
              ))}
            </div>
          </div>
        </section>

        {/* 5. DEMONSTRAÇÃO VISUAL */}
        <section
          id="demonstracao"
          className="py-[72px] lg:py-[120px] px-6 lg:px-12 border-t border-white/[0.08] bg-[#07080C]"
        >
          <div className="max-w-[1280px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: EASE_LUXURY }}
              className="text-center max-w-2xl mx-auto mb-14"
            >
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#E5C158] mb-3">
                Demonstração Visual
              </p>
              <h2
                className="font-bold tracking-[-0.03em] leading-[1.1] text-[#F5F6FA] mb-4"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 3rem)' }}
              >
                Veja o toque NFC abrir a tela oficial de avaliação
              </h2>
              <p className="text-base leading-relaxed text-zinc-400">
                Simulação contínua da jornada do cliente: da aproximação do
                cartão até a publicação da nota no Google.
              </p>
            </motion.div>

            <SmartphoneDemo />
          </div>
        </section>

        {/* 6. BENEFÍCIOS */}
        <section
          id="beneficios"
          className="py-[72px] lg:py-[120px] px-6 lg:px-12 border-t border-white/[0.08]"
        >
          <div className="max-w-[1280px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: EASE_LUXURY }}
              className="max-w-2xl mb-14"
            >
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
                Benefícios
              </p>
              <h2
                className="font-bold tracking-[-0.03em] leading-[1.1] text-[#F5F6FA] mb-4"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 3rem)' }}
              >
                Engenharia discreta desenhada para{' '}
                <span className="text-electric-gold">gerar autoridade</span>
              </h2>
              <p className="text-base leading-relaxed text-zinc-400">
                Cada detalhe foi projetado para reduzir atrito, elevar a
                percepção do cliente e fortalecer a presença da sua empresa no
                Google.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {BENEFITS_LIST.map((benefit, idx) => (
                <SpotlightSurface
                  key={benefit.id}
                  delay={0.06 * idx}
                  tiltOnHover
                  className="p-7 sm:p-8"
                >
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                      {renderBenefitIcon(benefit.icon)}
                    </span>
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                      {benefit.meta}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-[#F5F6FA] mb-2.5">
                    {benefit.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-400">
                    {benefit.description}
                  </p>
                </SpotlightSurface>
              ))}
            </div>
          </div>
        </section>

        {/* 7. SEÇÃO PERSONALIZADA */}
        <section
          id="personalizacao"
          className="py-[72px] lg:py-[120px] px-6 lg:px-12 border-t border-white/[0.08] bg-[#07080C]"
        >
          <div className="max-w-[1280px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: EASE_LUXURY }}
              className="max-w-2xl mb-14"
            >
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#E5C158] mb-3">
                Personalização Exclusiva
              </p>
              <h2
                className="font-bold tracking-[-0.03em] leading-[1.1] text-[#F5F6FA] mb-4"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 3rem)' }}
              >
                Um cartão que representa{' '}
                <span className="text-electric-gold">
                  visualmente a sua marca
                </span>
              </h2>
              <p className="text-base leading-relaxed text-zinc-400">
                Escolha o acabamento, personalize o nome da sua empresa e
                combine o chip NFC com o QR Code para manter consistência total
                com a estética do seu negócio.
              </p>
            </motion.div>

            <CustomBrandStudio />
          </div>
        </section>

        {/* 8. COMPARAÇÃO */}
        <section
          id="comparacao"
          className="py-[72px] lg:py-[120px] px-6 lg:px-12 border-t border-white/[0.08]"
        >
          <div className="max-w-[1280px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: EASE_LUXURY }}
              className="max-w-2xl mb-14"
            >
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
                Comparação
              </p>
              <h2
                className="font-bold tracking-[-0.03em] leading-[1.1] text-[#F5F6FA] mb-4"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 3rem)' }}
              >
                Por que substituir métodos tradicionais pelo{' '}
                <span className="text-electric-gold">Google Review Card</span>
              </h2>
              <p className="text-base leading-relaxed text-zinc-400">
                Compare velocidade, taxa de conclusão e percepção de marca em
                relação às abordagens comuns.
              </p>
            </motion.div>

            {/* Tabela Premium Desktop */}
            <div className="hidden md:block overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#0A0B10]/90 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)]">
              <table className="w-full text-left border-collapse text-sm">
                <caption className="sr-only">
                  Comparação entre solicitação verbal, impressos em papel, QR
                  Code simples e Cartão Google Review
                </caption>
                <thead>
                  <tr className="border-b border-white/[0.08]">
                    <th
                      scope="col"
                      className="py-5 px-6 font-mono-tech text-xs uppercase tracking-[0.14em] text-zinc-400"
                    >
                      Critério
                    </th>
                    <th scope="col" className="py-5 px-5 font-medium text-zinc-400">
                      Solicitação verbal
                    </th>
                    <th scope="col" className="py-5 px-5 font-medium text-zinc-400">
                      Impressos em papel
                    </th>
                    <th scope="col" className="py-5 px-5 font-medium text-zinc-400">
                      QR Code simples
                    </th>
                    <th
                      scope="col"
                      className="py-5 px-6 font-semibold text-[#F5F6FA] bg-gradient-to-b from-[#3B82F6]/20 to-[#3B82F6]/5 border-l border-[#3B82F6]/30"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Wifi
                          className="h-4 w-4 rotate-90 text-[#E5C158]"
                          aria-hidden="true"
                        />
                        <span>Cartão Google Review</span>
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.criterion}>
                      <th
                        scope="row"
                        className="py-4 px-6 font-semibold text-[#F5F6FA]"
                      >
                        {row.criterion}
                      </th>
                      <td className="py-4 px-5 text-zinc-400">{row.verbal}</td>
                      <td className="py-4 px-5 text-zinc-400">{row.printed}</td>
                      <td className="py-4 px-5 text-zinc-400">{row.simpleQr}</td>
                      <td className="py-4 px-6 font-medium text-[#F5F6FA] bg-[#3B82F6]/[0.06] border-l border-[#3B82F6]/25">
                        <span className="inline-flex items-start gap-2">
                          <Check
                            className="h-4 w-4 text-[#E5C158] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{row.googleReviewCard}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Cards em Mobile */}
            <div className="grid grid-cols-1 gap-5 md:hidden">
              {COMPARISON_ROWS.map((row) => (
                <SpotlightSurface key={row.criterion} className="p-6 space-y-4">
                  <h3 className="text-base font-semibold text-[#F5F6FA]">
                    {row.criterion}
                  </h3>
                  <div className="space-y-2.5 text-xs">
                    <div className="flex justify-between gap-3 text-zinc-400 border-b border-white/[0.06] pb-2">
                      <span className="font-medium text-zinc-500">Verbal:</span>
                      <span className="text-right">{row.verbal}</span>
                    </div>
                    <div className="flex justify-between gap-3 text-zinc-400 border-b border-white/[0.06] pb-2">
                      <span className="font-medium text-zinc-500">Papel:</span>
                      <span className="text-right">{row.printed}</span>
                    </div>
                    <div className="flex justify-between gap-3 text-zinc-400 border-b border-white/[0.06] pb-2">
                      <span className="font-medium text-zinc-500">QR simples:</span>
                      <span className="text-right">{row.simpleQr}</span>
                    </div>
                    <div className="rounded-xl border border-[#3B82F6]/35 bg-[#3B82F6]/10 p-3 text-[#F5F6FA]">
                      <span className="block font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#E5C158] mb-1">
                        Cartão Google Review
                      </span>
                      <span className="font-medium">{row.googleReviewCard}</span>
                    </div>
                  </div>
                </SpotlightSurface>
              ))}
            </div>
          </div>
        </section>

        {/* 9. DEPOIMENTOS (Claramente identificados como exemplos ilustrativos) */}
        <section
          id="depoimentos"
          className="py-[72px] lg:py-[120px] px-6 lg:px-12 border-t border-white/[0.08] bg-[#07080C]"
        >
          <div className="max-w-[1280px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: EASE_LUXURY }}
              className="max-w-2xl mb-14"
            >
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#E5C158] mb-3">
                Depoimentos · Exemplos de Aplicação
              </p>
              <h2
                className="font-bold tracking-[-0.03em] leading-[1.1] text-[#F5F6FA] mb-4"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 3rem)' }}
              >
                Como diferentes segmentos utilizam no{' '}
                <span className="text-electric-gold">dia a dia</span>
              </h2>
              <p className="text-base leading-relaxed text-zinc-400">
                Cenários ilustrativos demonstrando o impacto do cartão no
                fechamento do atendimento presencial.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {EXAMPLE_TESTIMONIALS.map((item, idx) => (
                <SpotlightSurface
                  key={item.id}
                  delay={0.07 * idx}
                  className="p-7 sm:p-8 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="flex flex-col justify-between h-full gap-6">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-5">
                        <span
                          className="text-base tracking-[2px] text-[#E5C158]"
                          aria-label={`${item.rating} de 5 estrelas`}
                        >
                          ★★★★★
                        </span>
                        <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-zinc-400">
                          {item.highlight}
                        </span>
                      </div>

                      <p className="text-base leading-relaxed text-zinc-200">
                        “{item.quote}”
                      </p>
                    </div>

                    <div className="pt-5 border-t border-white/[0.08] flex items-center gap-3.5">
                      <span
                        aria-hidden="true"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-[#3B82F6]/30 to-[#D4AF37]/25 text-xs font-bold text-white"
                      >
                        {item.initials}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#F5F6FA]">
                          {item.name}
                        </p>
                        <p className="text-xs text-zinc-400">{item.segment}</p>
                      </div>
                    </div>
                  </div>
                </SpotlightSurface>
              ))}
            </div>
          </div>
        </section>

        {/* 10. CTA FINAL — CARD DE PREÇO + BOTÃO DE CADASTRO */}
        <section
          id="oferta"
          className="relative py-[72px] lg:py-[120px] px-6 lg:px-12 border-t border-white/[0.08] overflow-hidden"
        >
          {/* Raio de luz cinematográfico decorativo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[340px] w-[720px] max-w-[95vw] opacity-55 blur-[110px]"
            style={{
              background:
                'radial-gradient(ellipse at top, rgba(59, 130, 246, 0.35), rgba(212, 175, 55, 0.22) 48%, transparent 78%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-px w-[min(680px,90%)] bg-gradient-to-r from-transparent via-[#60A5FA]/70 to-transparent"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: EASE_LUXURY }}
            className="relative z-10 max-w-4xl mx-auto text-center"
          >
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#E5C158] mb-4">
              Comece hoje mesmo
            </p>
            <h2
              className="font-bold tracking-[-0.035em] leading-[1.06] text-[#F5F6FA] mb-10"
              style={{ fontSize: 'clamp(2rem, 4.2vw, 3.4rem)' }}
            >
              Transforme cada visita em{' '}
              <span className="text-electric-gold">reputação.</span>
            </h2>

            {/* Card de Preço inspirado na referência */}
            <SpotlightSurface
              featured
              className="mx-auto max-w-[440px] p-8 sm:p-10 text-center"
            >
              <h3 className="font-bold tracking-[-0.02em] text-xl sm:text-2xl uppercase text-[#F5F6FA] leading-snug">
                Quero o Meu
                <br />
                Review Card
              </h3>

              <p className="mt-7 font-mono-tech text-xs uppercase tracking-[0.2em] text-zinc-300">
                1 Unidade
              </p>

              <div className="mt-2 flex items-baseline justify-center gap-0.5 tabular-nums">
                <span className="text-5xl sm:text-6xl font-bold tracking-tight text-[#D4AF37]">
                  R$89
                </span>
                <span className="text-2xl sm:text-3xl font-bold text-[#D4AF37]">
                  ,00
                </span>
              </div>

              <p className="mt-4 text-sm text-zinc-300 leading-relaxed max-w-[260px] mx-auto">
                Leve apenas uma unidade pelo valor normal
              </p>

              <div className="mt-6 inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.05] px-6 py-2.5 text-sm font-medium text-[#E5C158]">
                Frete Grátis
              </div>

              <div className="mt-7 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-6 text-left">
                <div className="flex items-center justify-center gap-2.5 text-xs text-zinc-200">
                  <Truck
                    className="h-4 w-4 shrink-0 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                  <span className="leading-tight">Entrega rápida</span>
                </div>
                <div className="flex items-center justify-center gap-2.5 text-xs text-zinc-200">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <span className="leading-tight">Compra segura</span>
                </div>
              </div>

              <div className="mt-7 space-y-3">
                {INFINITEPAY_CHECKOUT_URL.startsWith('http') ? (
                  <a
                    href={INFINITEPAY_CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-luxury-primary w-full inline-flex items-center justify-center gap-2 px-6 text-sm sm:text-base font-bold tracking-wide uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
                  >
                    <span>Quero 1 Cartão</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setRequestModalOpen(true)}
                    className="btn-luxury-primary w-full inline-flex items-center justify-center gap-2 px-6 text-sm sm:text-base font-bold tracking-wide uppercase cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
                  >
                    <span>Quero 1 Cartão</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}

                <p className="text-xs font-mono-tech text-zinc-400 pt-0.5">
                  InfinitePay | Compra Segura
                </p>

                {/* Botão de cadastro mantido conforme solicitado */}
                <button
                  type="button"
                  onClick={() => setRequestModalOpen(true)}
                  className="btn-luxury-secondary w-full inline-flex items-center justify-center gap-2 px-6 text-sm font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
                >
                  <span>Solicitar meu cartão (Cadastro)</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </SpotlightSurface>
          </motion.div>
        </section>
      </main>

      {/* 11. FOOTER (Fundo quase preto, 4 colunas, redes sociais, links legais, ano automático) */}
      <footer className="bg-[#030304] border-t border-white/[0.08] py-16 lg:py-20 px-6 lg:px-12">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-white/[0.08]">
            {/* Coluna 1: Marca */}
            <div className="space-y-4">
              <a
                href="#hero"
                className="inline-flex items-center gap-2.5 text-lg font-semibold text-[#F5F6FA]"
              >
                <Wifi
                  className="h-4 w-4 rotate-90 text-[#E5C158]"
                  aria-hidden="true"
                />
                <span>
                  Google Review{' '}
                  <span className="text-electric-gold font-bold">Card</span>
                </span>
              </a>
              <p className="text-sm leading-relaxed text-zinc-400">
                Cartões físicos e digitais com NFC e QR Code para ampliar a
                prova social de empresas no Google com elegância.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href="#hero"
                  aria-label="Instagram"
                  className="h-11 w-11 rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-300 hover:text-white hover:border-white/25 transition-colors"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#hero"
                  aria-label="LinkedIn"
                  className="h-11 w-11 rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-300 hover:text-white hover:border-white/25 transition-colors"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Coluna 2: Produto */}
            <div className="space-y-3">
              <h3 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-zinc-500">
                Produto
              </h3>
              <ul className="space-y-2.5 text-sm text-zinc-400">
                <li>
                  <a
                    href="#como-funciona"
                    className="hover:text-white transition-colors"
                  >
                    Como funciona
                  </a>
                </li>
                <li>
                  <a
                    href="#demonstracao"
                    className="hover:text-white transition-colors"
                  >
                    Demonstração NFC
                  </a>
                </li>
                <li>
                  <a
                    href="#personalizacao"
                    className="hover:text-white transition-colors"
                  >
                    Personalização da marca
                  </a>
                </li>
                <li>
                  <a
                    href="#comparacao"
                    className="hover:text-white transition-colors"
                  >
                    Comparação
                  </a>
                </li>
              </ul>
            </div>

            {/* Coluna 3: Empresa */}
            <div className="space-y-3">
              <h3 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-zinc-500">
                Empresa
              </h3>
              <ul className="space-y-2.5 text-sm text-zinc-400">
                <li>
                  <a
                    href="#beneficios"
                    className="hover:text-white transition-colors"
                  >
                    Benefícios
                  </a>
                </li>
                <li>
                  <a
                    href="#depoimentos"
                    className="hover:text-white transition-colors"
                  >
                    Exemplos de uso
                  </a>
                </li>
                <li>
                  <a
                    href="https://support.google.com/contributionpolicy/answer/7400114"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Políticas do Google
                  </a>
                </li>
              </ul>
            </div>

            {/* Coluna 4: Contato */}
            <div className="space-y-3">
              <h3 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-zinc-500">
                Contato
              </h3>
              <ul className="space-y-2.5 text-sm text-zinc-400">
                <li>
                  <button
                    type="button"
                    onClick={() => setRequestModalOpen(true)}
                    className="inline-flex items-center gap-2 text-zinc-200 hover:text-white transition-colors cursor-pointer"
                  >
                    <Mail className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                    <span>Solicitar orçamento</span>
                  </button>
                </li>
                <li className="text-xs text-zinc-500">
                  Atendimento comercial em todo o Brasil
                </li>
                <li className="text-xs text-zinc-500">
                  Configuração NFC + QR Code inclusa
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
            <p>
              © {new Date().getFullYear()} Google Review Card. Todos os direitos
              reservados.
            </p>
            <p className="text-zinc-400">
              Feito por <strong className="font-semibold text-[#F5F6FA]">BiositesAi</strong> com ♥️{' '}
              <span aria-hidden="true" className="mx-1.5 text-zinc-600">·</span>{' '}
              <a
                href="https://wa.me/5567993174612"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech text-zinc-300 hover:text-white transition-colors"
              >
                67993174612
              </a>
            </p>
            <div className="flex items-center gap-6">
              <a href="#hero" className="hover:text-zinc-300 transition-colors">
                Termos de Uso
              </a>
              <a href="#hero" className="hover:text-zinc-300 transition-colors">
                Privacidade
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Modal interativo de orçamento / solicitação */}
      <RequestCardModal
        open={requestModalOpen}
        onClose={() => setRequestModalOpen(false)}
      />
    </div>
  );
}
