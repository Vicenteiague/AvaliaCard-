import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import {
  COMPARISON_ROWS,
  FAQ_ITEMS,
  FORM_PRODUCT_OPTIONS,
  IMAGE_ASSETS,
  KIWIFY_CHECKOUT_URL,
  PRODUCT_OFFERS,
  WHATSAPP_NUMBER,
  type ProductId,
} from './config';
import { HeroStage } from './components/HeroStage';
import { BentoShowcase } from './components/BentoShowcase';
import { CINEMATIC_EASE, SpotlightCard } from './components/SpotlightCard';
import {
  PrimaryTactileButton,
  PrimaryTactileLink,
  SecondaryGlassButton,
  SecondaryGlassLink,
} from './components/TactileButtons';

function formatBrazilianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length > 6) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }
  if (digits.length > 2) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  }
  if (digits.length > 0) {
    return `(${digits}`;
  }
  return '';
}

export default function App() {
  const [lightMode, setLightMode] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Estado do formulário de solicitação via WhatsApp
  const [selectedProduct, setSelectedProduct] =
    useState<ProductId>('avaliacard');
  const [companyName, setCompanyName] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [preparedRequest, setPreparedRequest] = useState<{
    whatsappUrl: string;
    plainMessage: string;
  } | null>(null);
  const [copiedMessage, setCopiedMessage] = useState<boolean>(false);

  // Mantém a classe .dark sincronizada no <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', !lightMode);
  }, [lightMode]);

  // Adapta o Navbar flutuante suavemente ao scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sincroniza URL canônica e metadados OpenGraph/Twitter dinamicamente (SEO + GEO)
  useEffect(() => {
    const canonicalUrl = window.location.origin + window.location.pathname;
    const ogImageUrl = `${window.location.origin}${IMAGE_ASSETS.plaquinhaStand}`;

    let canonicalLink = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const setMeta = (
      selector: string,
      attr: 'property' | 'name',
      key: string,
      content: string,
    ) => {
      let tag = document.querySelector<HTMLMetaElement>(selector);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);
  }, []);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomerPhone(formatBrazilianPhone(e.target.value));
    if (formError) setFormError('');
  };

  const handleSelectOffer = (productId: ProductId) => {
    setSelectedProduct(productId);
    setPreparedRequest(null);
    document
      .querySelector('#solicitar')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmitWhatsApp = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const cleanCompany = companyName.trim();
    const cleanName = customerName.trim();
    const phoneDigits = customerPhone.replace(/\D/g, '');

    if (cleanCompany.length < 2) {
      setFormError('Informe o nome da sua empresa no Google.');
      return;
    }
    if (cleanName.length < 2) {
      setFormError('Informe o seu nome para atendimento.');
      return;
    }
    if (phoneDigits.length < 10) {
      setFormError('Informe um número de WhatsApp válido com DDD.');
      return;
    }

    setFormError('');
    setCopiedMessage(false);

    const productLabel =
      FORM_PRODUCT_OPTIONS.find((item) => item.id === selectedProduct)?.label ??
      'AvaliaCard';

    const plainMessage = [
      'Olá! Gostaria de solicitar meu AvaliaCard.',
      `Produto: ${productLabel}`,
      `Empresa no Google: ${cleanCompany}`,
      `Nome: ${cleanName}`,
      `WhatsApp: ${customerPhone.trim()}`,
    ].join('\n');

    const encodedMessage =
      `Olá! Gostaria de solicitar meu AvaliaCard.%0A` +
      `*Produto:* ${encodeURIComponent(productLabel)}%0A` +
      `*Empresa no Google:* ${encodeURIComponent(cleanCompany)}%0A` +
      `*Nome:* ${encodeURIComponent(cleanName)}%0A` +
      `*WhatsApp:* ${encodeURIComponent(customerPhone.trim())}`;

    setPreparedRequest({
      whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`,
      plainMessage,
    });
  };

  const handleCopyMessage = async () => {
    if (!preparedRequest) return;
    try {
      await navigator.clipboard.writeText(preparedRequest.plainMessage);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      setCopiedMessage(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isExternalCheckout = KIWIFY_CHECKOUT_URL.startsWith('http');

  return (
    <div
      className={`cinema-grain min-h-screen relative overflow-x-hidden transition-colors duration-300 ${
        lightMode
          ? 'bg-[#FAFAFA] text-zinc-950'
          : 'bg-[#030305] text-[#FAFAFA]'
      }`}
    >
      {/* NAVBAR FLUTUANTE COM VIDRO FOSCO ADAPTÁVEL AO SCROLL */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'backdrop-blur-xl bg-white/85 dark:bg-black/65 border-b border-zinc-900/[0.08] dark:border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
            : 'backdrop-blur-xl bg-white/60 dark:bg-black/40 border-b border-zinc-900/[0.05] dark:border-white/[0.06]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-[70px] flex items-center justify-between gap-8">
          {/* Zona 1: Wordmark */}
          <a
            href="#hero"
            className="text-xl font-semibold tracking-tight whitespace-nowrap shrink-0 text-zinc-950 dark:text-white"
          >
            Avalia{' '}
            <span className="font-serif-accent text-[24px] font-normal text-indigo-600 dark:text-indigo-200">
              Card
            </span>
          </a>

          {/* Zona 2: Links limpos em linha única */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600 dark:text-zinc-400"
          >
            <a
              href="#como-funciona"
              className="hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Como Funciona
            </a>
            <a
              href="#plaquinhas"
              className="hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Plaquinhas
            </a>
            <a
              href="#conectacard"
              className="hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              ConectaCard
            </a>
            <a
              href="#comprar"
              className="hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Preços
            </a>
            <a
              href="#faq"
              className="hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Dúvidas
            </a>
          </nav>

          {/* Zona 3: Alternador de tema + CTA principal */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setLightMode((prev) => !prev)}
              aria-label={
                lightMode ? 'Ativar tema escuro' : 'Ativar tema claro'
              }
              title={lightMode ? 'Ativar tema escuro' : 'Ativar tema claro'}
              className="h-10 w-10 rounded-full border border-zinc-900/12 dark:border-white/[0.1] bg-zinc-900/[0.03] dark:bg-white/[0.04] flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:border-indigo-400/60 transition-colors cursor-pointer"
            >
              {lightMode ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <PrimaryTactileLink
              href="#comprar"
              className="hidden sm:inline-flex px-5 py-2.5 text-sm"
            >
              <span>Pedir agora</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </PrimaryTactileLink>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden h-10 w-10 rounded-full border border-zinc-900/12 dark:border-white/[0.1] bg-zinc-900/[0.03] dark:bg-white/[0.04] flex items-center justify-center text-zinc-800 dark:text-zinc-200 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
              aria-label="Navegação mobile"
              className="md:hidden overflow-hidden border-t border-zinc-900/10 dark:border-white/[0.08] bg-white/95 dark:bg-[#09090B]/95 backdrop-blur-xl"
            >
              <div className="flex flex-col gap-1 px-6 py-4">
                <a
                  href="#como-funciona"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-900/5 dark:hover:bg-white/5"
                >
                  Como Funciona
                </a>
                <a
                  href="#plaquinhas"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-900/5 dark:hover:bg-white/5"
                >
                  Plaquinhas de Balcão
                </a>
                <a
                  href="#conectacard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-900/5 dark:hover:bg-white/5"
                >
                  ConectaCard Digital
                </a>
                <a
                  href="#comprar"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-semibold text-indigo-600 dark:text-indigo-300"
                >
                  Preços (a partir de R$ 79,00)
                </a>
                <a
                  href="#faq"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-900/5 dark:hover:bg-white/5"
                >
                  Perguntas Frequentes
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main className="relative z-10">
        {/* HERO SECTION CINEMATOGRÁFICA (ACIMA DA DOBRA) */}
        <section
          id="hero"
          className="relative min-h-[92dvh] pt-32 pb-20 md:pt-40 md:pb-32 px-6 md:px-10 flex flex-col justify-center overflow-hidden"
        >
          {/* Grade de perspectiva com máscara radial */}
          <div
            aria-hidden="true"
            className="hero-grid-bg pointer-events-none absolute inset-0"
          />

          {/* Orbes de luz volumétrica (Aurora / Mesh Gradient) */}
          <div
            aria-hidden="true"
            className="animate-aurora-slow pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[480px] w-[780px] max-w-[95vw] rounded-full blur-[120px] opacity-30 dark:opacity-55"
            style={{
              background:
                'radial-gradient(circle at 40% 45%, rgba(99, 102, 241, 0.45), rgba(56, 189, 248, 0.18) 55%, transparent 75%)',
            }}
          />
          <div
            aria-hidden="true"
            className="animate-aurora-reverse pointer-events-none absolute top-40 right-1/4 h-[340px] w-[420px] rounded-full blur-[130px] opacity-20 dark:opacity-35"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.3), transparent 72%)',
            }}
          />

          <div className="relative z-10 max-w-7xl mx-auto w-full text-center flex flex-col items-center">
            {/* Pill Badge iluminado com ponto pulsante */}
            <motion.div
              initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, ease: CINEMATIC_EASE }}
              className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-zinc-900/12 dark:border-white/[0.12] bg-white/80 dark:bg-white/[0.04] backdrop-blur-md px-4 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono-label uppercase tracking-[0.18em] text-[11px] text-zinc-700 dark:text-zinc-300">
                AvaliaCard · Cartão de Avaliação do Google NFC + QR
              </span>
            </motion.div>

            {/* Headline Monumental com gradiente metálico e Instrument Serif itálico */}
            <motion.h1
              initial={{ opacity: 0, y: 24, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, delay: 0.08, ease: CINEMATIC_EASE }}
              className="max-w-4xl text-4xl sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.04em] leading-[1.04] bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-600 dark:from-white dark:via-white dark:to-white/50 bg-clip-text text-transparent mb-6"
            >
              Sua empresa no topo do{' '}
              <em className="font-serif-accent text-[1.08em] font-normal italic text-indigo-600 dark:text-indigo-200 bg-none [-webkit-text-fill-color:initial]">
                Google
              </em>{' '}
              sem gastar nada com anúncios
            </motion.h1>

            {/* Subtítulo editorial em itálico + descrição controlada */}
            <motion.p
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, delay: 0.16, ease: CINEMATIC_EASE }}
              className="font-serif-accent text-2xl sm:text-3xl text-zinc-800 dark:text-zinc-200 mb-4"
            >
              Receba avaliações 5 estrelas com um toque.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, delay: 0.22, ease: CINEMATIC_EASE }}
              className="max-w-2xl text-base sm:text-lg font-light leading-relaxed text-zinc-600 dark:text-zinc-400 mb-10"
            >
              O AvaliaCard é seu cartão de avaliação do Google com NFC e QR
              Code. Facilite o acesso ao link de avaliações do Perfil da Empresa
              no Google — antigo Google Meu Negócio.
            </motion.p>

            {/* Botões Táteis de Última Geração */}
            <motion.div
              initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, delay: 0.28, ease: CINEMATIC_EASE }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
            >
              <PrimaryTactileLink
                href="#comprar"
                className="w-full sm:w-auto px-8 py-4 text-sm sm:text-base"
              >
                <span>Quero o Meu AvaliaCard</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </PrimaryTactileLink>

              <SecondaryGlassLink
                href="#como-funciona"
                className="w-full sm:w-auto px-8 py-4 text-sm sm:text-base"
              >
                <span>Ver Como Funciona</span>
              </SecondaryGlassLink>
            </motion.div>

            {/* Palco Interativo 3D Glassmorphism */}
            <HeroStage />
          </div>
        </section>

        {/* Divisor de luz ultrafino */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-zinc-900/12 dark:via-white/15 to-transparent"
        />

        {/* BENTO GRID ASSIMÉTRICO: COMO FUNCIONA + ECOSSISTEMA PLAQUINHAS & CONECTACARD */}
        <BentoShowcase onSelectOffer={handleSelectOffer} />

        {/* Divisor de luz ultrafino */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-zinc-900/12 dark:via-white/15 to-transparent"
        />

        {/* PREÇOS E TABELA COMPARATIVA TÉCNICA (SEO + GEO) */}
        <section id="comprar" className="py-24 md:py-36 px-6 md:px-10">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: CINEMATIC_EASE }}
              className="max-w-3xl mb-14 md:mb-16"
            >
              <p className="font-mono-label uppercase tracking-[0.2em] text-xs text-indigo-600 dark:text-indigo-400 mb-4">
                Pagamento único · Preparo em 24h úteis · Frete grátis BR
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.04em] leading-[1.06] bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-600 dark:from-white dark:via-white dark:to-white/55 bg-clip-text text-transparent mb-5">
                Escolha o formato ideal para o seu{' '}
                <em className="font-serif-accent text-zinc-900 dark:text-indigo-200 font-normal italic">
                  atendimento
                </em>
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-2xl">
                Todos os modelos funcionam sem mensalidade e combinam leitura
                NFC por aproximação com QR Code impresso.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch">
              {PRODUCT_OFFERS.map((offer, index) => (
                <SpotlightCard
                  key={offer.id}
                  delay={0.08 * index}
                  featured={offer.featured}
                  className="p-7 md:p-8 flex flex-col"
                >
                  <div className="flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <h3 className="text-2xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-white">
                          {offer.name}
                        </h3>
                        {offer.featured && (
                          <span className="font-mono-label uppercase tracking-[0.15em] text-[10px] font-medium px-2.5 py-1 rounded-full border border-indigo-500/35 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 whitespace-nowrap">
                            Mais escolhido
                          </span>
                        )}
                      </div>

                      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 mb-7 min-h-[42px]">
                        {offer.subtitle}
                      </p>

                      <div className="pb-6 mb-6 border-b border-zinc-900/[0.08] dark:border-white/[0.08]">
                        <div className="font-mono-label text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white tabular-nums">
                          {offer.price}
                        </div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5">
                          {offer.priceNote}
                        </p>
                      </div>

                      <ul className="space-y-3.5 mb-8">
                        {offer.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300 leading-snug"
                          >
                            <Check
                              className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {isExternalCheckout ? (
                      offer.featured ? (
                        <PrimaryTactileLink
                          href={KIWIFY_CHECKOUT_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-3.5 px-6 text-sm"
                        >
                          <span>{offer.ctaLabel}</span>
                          <ExternalLink
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </PrimaryTactileLink>
                      ) : (
                        <SecondaryGlassLink
                          href={KIWIFY_CHECKOUT_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-3.5 px-6 text-sm"
                        >
                          <span>{offer.ctaLabel}</span>
                          <ExternalLink
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        </SecondaryGlassLink>
                      )
                    ) : offer.featured ? (
                      <PrimaryTactileButton
                        onClick={() => handleSelectOffer(offer.id)}
                        className="w-full py-3.5 px-6 text-sm"
                      >
                        <span>{offer.ctaLabel}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </PrimaryTactileButton>
                    ) : (
                      <SecondaryGlassButton
                        onClick={() => handleSelectOffer(offer.id)}
                        className="w-full py-3.5 px-6 text-sm"
                      >
                        <span>{offer.ctaLabel}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </SecondaryGlassButton>
                    )}
                  </div>
                </SpotlightCard>
              ))}
            </div>

            {/* Tabela Comparativa Técnica (SEO + GEO) */}
            <SpotlightCard delay={0.12} className="mt-12 md:mt-16 p-6 md:p-8">
              <div className="max-w-2xl mb-6">
                <p className="font-mono-label uppercase tracking-[0.2em] text-[11px] text-indigo-600 dark:text-indigo-400 mb-2">
                  Especificações Técnicas
                </p>
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-white mb-2">
                  Comparativo técnico: Cartão de Avaliação do Google vs.{' '}
                  <em className="font-serif-accent font-normal italic text-indigo-600 dark:text-indigo-200">
                    Plaquinha
                  </em>
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Especificações diretas de cada modelo da linha AvaliaCard para
                  o Perfil da Empresa no Google.
                </p>
              </div>

              <div className="overflow-x-auto rounded-xl border border-zinc-900/[0.08] dark:border-white/[0.07]">
                <table className="w-full min-w-[640px] text-left border-collapse text-sm">
                  <caption className="sr-only">
                    Comparativo entre AvaliaCard, Plaquinha de Balcão e Kit
                    Empresa para avaliações no Google
                  </caption>
                  <thead>
                    <tr className="border-b border-zinc-900/[0.08] dark:border-white/[0.08] bg-zinc-100/70 dark:bg-white/[0.03] text-zinc-950 dark:text-white">
                      <th
                        scope="col"
                        className="py-4 px-5 font-mono-label text-xs uppercase tracking-[0.12em] font-medium"
                      >
                        Característica
                      </th>
                      <th scope="col" className="py-4 px-5 font-semibold">
                        AvaliaCard (Cartão)
                      </th>
                      <th scope="col" className="py-4 px-5 font-semibold">
                        Plaquinha de Balcão
                      </th>
                      <th scope="col" className="py-4 px-5 font-semibold">
                        Kit Empresa
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-900/[0.06] dark:divide-white/[0.06] text-zinc-700 dark:text-zinc-300">
                    {COMPARISON_ROWS.map((row) => (
                      <tr
                        key={row.spec}
                        className="hover:bg-zinc-900/[0.02] dark:hover:bg-white/[0.02] transition-colors"
                      >
                        <th
                          scope="row"
                          className="py-3.5 px-5 font-medium text-zinc-950 dark:text-zinc-100 whitespace-nowrap"
                        >
                          {row.spec}
                        </th>
                        <td className="py-3.5 px-5 tabular-nums">
                          {row.avaliacard}
                        </td>
                        <td className="py-3.5 px-5 tabular-nums">
                          {row.plaquinha}
                        </td>
                        <td className="py-3.5 px-5 tabular-nums">{row.kit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SpotlightCard>
          </div>
        </section>

        {/* Divisor de luz ultrafino */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-zinc-900/12 dark:via-white/15 to-transparent"
        />

        {/* FORMULÁRIO DE SOLICITAÇÃO VIA WHATSAPP */}
        <section id="solicitar" className="py-24 md:py-36 px-6 md:px-10">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: CINEMATIC_EASE }}
              className="lg:col-span-5"
            >
              <p className="font-mono-label uppercase tracking-[0.2em] text-xs text-indigo-600 dark:text-indigo-400 mb-4">
                Atendimento Direto · WhatsApp
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.04em] leading-[1.06] bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-600 dark:from-white dark:via-white dark:to-white/55 bg-clip-text text-transparent mb-5">
                Solicite seu AvaliaCard{' '}
                <em className="font-serif-accent text-zinc-900 dark:text-indigo-200 font-normal italic">
                  personalizado
                </em>
              </h2>
              <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400 mb-8 max-w-xl">
                Preencha o nome da sua empresa como aparece no Google e seu
                WhatsApp. Validamos o link de avaliação com você antes da
                gravação do chip NFC e da impressão do QR Code.
              </p>

              <div className="space-y-4 pt-6 border-t border-zinc-900/[0.08] dark:border-white/[0.08] text-sm text-zinc-600 dark:text-zinc-400">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono-label text-xs uppercase tracking-[0.15em] text-zinc-500">
                    Produção
                  </span>
                  <span className="text-right text-zinc-900 dark:text-zinc-200 font-medium">
                    Até 24 horas úteis após confirmação
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono-label text-xs uppercase tracking-[0.15em] text-zinc-500">
                    Entrega
                  </span>
                  <span className="text-right text-zinc-900 dark:text-zinc-200 font-medium">
                    Frete grátis para todo o Brasil via Correios
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono-label text-xs uppercase tracking-[0.15em] text-zinc-500">
                    Validação
                  </span>
                  <span className="text-right text-zinc-900 dark:text-zinc-200 font-medium">
                    Conferimos seu link do Google com você
                  </span>
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-7">
              <SpotlightCard className="p-6 sm:p-8 md:p-10">
                <form
                  onSubmit={handleSubmitWhatsApp}
                  noValidate
                  className="space-y-6"
                >
                  {/* Seletor interativo do modelo */}
                  <div>
                    <span className="block font-mono-label uppercase tracking-[0.16em] text-[11px] text-zinc-600 dark:text-zinc-400 mb-3">
                      Modelo desejado
                    </span>
                    <div
                      className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                      role="radiogroup"
                      aria-label="Selecionar modelo desejado"
                    >
                      {FORM_PRODUCT_OPTIONS.map((option) => {
                        const active = selectedProduct === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => {
                              setSelectedProduct(option.id);
                              setPreparedRequest(null);
                            }}
                            className={`px-4 py-3 rounded-xl text-sm font-medium border text-left transition-all duration-150 cursor-pointer ${
                              active
                                ? 'border-indigo-500/60 dark:border-indigo-400/60 bg-indigo-500/12 text-zinc-950 dark:text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]'
                                : 'border-zinc-900/10 dark:border-white/[0.08] bg-zinc-50/70 dark:bg-white/[0.02] text-zinc-600 dark:text-zinc-400 hover:border-zinc-900/25 dark:hover:border-white/25'
                            }`}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="company-name"
                      className="block text-sm font-medium text-zinc-800 dark:text-zinc-200 mb-2"
                    >
                      Nome da empresa no Google
                    </label>
                    <input
                      id="company-name"
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => {
                        setCompanyName(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder="Ex: Clínica Odonto Sorriso — Campo Grande"
                      className="w-full px-4 py-3.5 rounded-xl border border-zinc-300 dark:border-white/[0.1] bg-white dark:bg-[#050507] text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-400 transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="customer-name"
                        className="block text-sm font-medium text-zinc-800 dark:text-zinc-200 mb-2"
                      >
                        Seu nome
                      </label>
                      <input
                        id="customer-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          if (formError) setFormError('');
                        }}
                        placeholder="Como podemos te chamar"
                        className="w-full px-4 py-3.5 rounded-xl border border-zinc-300 dark:border-white/[0.1] bg-white dark:bg-[#050507] text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="customer-phone"
                        className="block text-sm font-medium text-zinc-800 dark:text-zinc-200 mb-2"
                      >
                        Seu WhatsApp
                      </label>
                      <input
                        id="customer-phone"
                        type="tel"
                        inputMode="numeric"
                        required
                        value={customerPhone}
                        onChange={handlePhoneChange}
                        placeholder="(67) 99999-9999"
                        className="w-full px-4 py-3.5 rounded-xl border border-zinc-300 dark:border-white/[0.1] bg-white dark:bg-[#050507] text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 font-mono-label tabular-nums focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-400 transition-colors"
                      />
                    </div>
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="text-sm font-medium text-red-700 dark:text-red-300 bg-red-500/10 border border-red-500/25 rounded-xl px-4 py-3"
                    >
                      {formError}
                    </p>
                  )}

                  <PrimaryTactileButton
                    type="submit"
                    className="w-full py-4 px-6 text-sm sm:text-base"
                  >
                    <span>Gerar pedido para WhatsApp</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </PrimaryTactileButton>
                </form>

                {/* Estado de confirmação imediato com link direto para o WhatsApp */}
                <AnimatePresence>
                  {preparedRequest && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease: CINEMATIC_EASE }}
                      role="status"
                      className="mt-6 pt-6 border-t border-zinc-900/10 dark:border-white/[0.1] space-y-4"
                    >
                      <div className="flex items-start gap-2.5 text-sm text-emerald-700 dark:text-emerald-300">
                        <Check
                          className="h-4 w-4 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>
                          Pedido pronto! Clique abaixo para abrir a conversa no
                          WhatsApp com seus dados preenchidos.
                        </span>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <a
                          href={preparedRequest.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-all duration-150 active:scale-[0.98] whitespace-nowrap"
                        >
                          <span>Enviar pedido no WhatsApp</span>
                          <ExternalLink
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        </a>

                        <SecondaryGlassButton
                          onClick={handleCopyMessage}
                          className="px-5 py-3.5 text-sm"
                        >
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>
                            {copiedMessage
                              ? 'Mensagem copiada'
                              : 'Copiar resumo'}
                          </span>
                        </SecondaryGlassButton>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </SpotlightCard>
            </div>
          </div>
        </section>

        {/* Divisor de luz ultrafino */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-zinc-900/12 dark:via-white/15 to-transparent"
        />

        {/* PERGUNTAS FREQUENTES */}
        <section id="faq" className="py-24 md:py-36 px-6 md:px-10">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: CINEMATIC_EASE }}
              className="mb-12 md:mb-14"
            >
              <p className="font-mono-label uppercase tracking-[0.2em] text-xs text-indigo-600 dark:text-indigo-400 mb-4">
                Dúvidas Frequentes
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.04em] leading-[1.06] bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-600 dark:from-white dark:via-white dark:to-white/55 bg-clip-text text-transparent">
                Perguntas{' '}
                <em className="font-serif-accent text-zinc-900 dark:text-indigo-200 font-normal italic">
                  Frequentes
                </em>
              </h2>
            </motion.div>

            <div className="divide-y divide-zinc-900/[0.08] dark:divide-white/[0.08] border-y border-zinc-900/[0.08] dark:border-white/[0.08]">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="w-full py-6 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="text-base sm:text-lg font-medium text-zinc-950 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-zinc-500 dark:text-zinc-400 transition-transform duration-300 ${
                          isOpen
                            ? 'rotate-180 text-indigo-600 dark:text-indigo-300'
                            : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35, ease: CINEMATIC_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pb-6 pr-8 text-sm sm:text-base font-light leading-relaxed text-zinc-600 dark:text-zinc-400">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Divisor de luz ultrafino acima do Footer */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-zinc-900/12 dark:via-white/15 to-transparent"
      />

      {/* FOOTER MONUMENTAL & MINIMALISTA */}
      <footer className="relative z-10 pt-20 pb-10 px-6 md:px-10 overflow-hidden bg-zinc-100/50 dark:bg-[#050507]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-16">
            {/* Coluna da marca + selo operacional */}
            <div className="md:col-span-5 space-y-5">
              <a
                href="#hero"
                className="inline-block text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white"
              >
                Avalia{' '}
                <span className="font-serif-accent text-[28px] font-normal text-indigo-600 dark:text-indigo-200">
                  Card
                </span>
              </a>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-sm">
                Cartões e plaquinhas NFC + QR Code configurados para o Perfil da
                Empresa no Google. Pagamento único e frete grátis para todo o
                Brasil.
              </p>

              {/* Selo sutil de status operacional */}
              <div className="inline-flex items-center gap-2.5 rounded-full border border-zinc-900/[0.08] dark:border-white/[0.08] bg-white/80 dark:bg-white/[0.03] px-3.5 py-1.5">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span className="font-mono-label text-[11px] text-zinc-700 dark:text-zinc-300">
                  Todos os sistemas operacionais
                </span>
              </div>
            </div>

            {/* Colunas de navegação */}
            <div className="md:col-span-2 space-y-3">
              <h3 className="font-mono-label uppercase tracking-[0.2em] text-[11px] text-zinc-500 dark:text-zinc-500">
                Produtos
              </h3>
              <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
                <li>
                  <a
                    href="#hero"
                    className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    AvaliaCard NFC
                  </a>
                </li>
                <li>
                  <a
                    href="#plaquinhas"
                    className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    Plaquinha de Balcão
                  </a>
                </li>
                <li>
                  <a
                    href="#comprar"
                    className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    Kit Empresa
                  </a>
                </li>
                <li>
                  <a
                    href="#conectacard"
                    className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    ConectaCard Digital
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h3 className="font-mono-label uppercase tracking-[0.2em] text-[11px] text-zinc-500 dark:text-zinc-500">
                Recursos
              </h3>
              <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
                <li>
                  <a
                    href="#como-funciona"
                    className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    Como Funciona
                  </a>
                </li>
                <li>
                  <a
                    href="#comprar"
                    className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    Comparativo Técnico
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    Perguntas Frequentes
                  </a>
                </li>
                <li>
                  <a
                    href="https://support.google.com/contributionpolicy/answer/7400114"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    Diretrizes do Google
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="font-mono-label uppercase tracking-[0.2em] text-[11px] text-zinc-500 dark:text-zinc-500">
                Pedido e Suporte
              </h3>
              <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
                <li>
                  <a
                    href="#solicitar"
                    className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    Solicitar via WhatsApp
                  </a>
                </li>
                <li className="text-xs text-zinc-500 dark:text-zinc-500">
                  Configuração em até 24h úteis
                </li>
                <li className="text-xs text-zinc-500 dark:text-zinc-500">
                  Envio grátis para todo o Brasil
                </li>
              </ul>
            </div>
          </div>

          {/* Tipografia gigante em marca d'água com máscara de gradiente vertical */}
          <div
            aria-hidden="true"
            className="footer-watermark select-none pointer-events-none text-center overflow-hidden pt-4 pb-2"
          >
            <span className="block font-semibold tracking-[-0.06em] leading-[0.82] text-[clamp(3.75rem,14vw,11.5rem)] text-zinc-950/[0.08] dark:text-white/[0.08] whitespace-nowrap">
              AVALIACARD
            </span>
          </div>

          {/* Barra discreta de copyright + Voltar ao topo */}
          <div className="mt-6 pt-6 border-t border-zinc-900/[0.08] dark:border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-500">
            <p>
              © {new Date().getFullYear()} AvaliaCard. Todos os direitos
              reservados.
            </p>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-900/12 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-indigo-400/60 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
            >
              <span>Voltar ao topo</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
