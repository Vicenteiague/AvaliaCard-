import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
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
  HOW_IT_WORKS_STEPS,
  IMAGE_ASSETS,
  KIWIFY_CHECKOUT_URL,
  PRODUCT_OFFERS,
  WHATSAPP_NUMBER,
  type ProductId,
} from './config';
import { PhysicalCardMockup } from './components/PhysicalCardMockup';
import { ProductMediaCard } from './components/ProductMediaCard';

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
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Estado do formulário de solicitação via WhatsApp
  const [selectedProduct, setSelectedProduct] = useState<ProductId>('avaliacard');
  const [companyName, setCompanyName] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [preparedRequest, setPreparedRequest] = useState<{
    whatsappUrl: string;
    plainMessage: string;
  } | null>(null);
  const [copiedMessage, setCopiedMessage] = useState<boolean>(false);

  // Mantém a classe .dark sincronizada no <html> para o Tailwind v4 @custom-variant dark
  useEffect(() => {
    document.documentElement.classList.toggle('dark', !lightMode);
  }, [lightMode]);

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

    const setMeta = (selector: string, attr: 'property' | 'name', key: string, content: string) => {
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
    document.querySelector('#solicitar')?.scrollIntoView({ behavior: 'smooth' });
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

  const isExternalCheckout = KIWIFY_CHECKOUT_URL.startsWith('http');

  return (
    <div
      className={`min-h-screen relative overflow-x-hidden transition-colors duration-200 ${
        lightMode
          ? 'avaliacard-light-canvas text-slate-900'
          : 'avaliacard-dark-canvas text-slate-50'
      }`}
    >
      {/* NAVBAR — Contrato de 3 zonas em linha única */}
      <header className="sticky top-0 z-50 backdrop-blur-md border-b border-slate-900/10 dark:border-white/10 bg-white/88 dark:bg-[#081926]/88">
        <div className="max-w-6xl mx-auto px-5 h-[68px] flex items-center justify-between gap-8">
          {/* Zona 1: Wordmark */}
          <a
            href="#hero"
            className="font-serif-display text-xl font-semibold tracking-tight whitespace-nowrap shrink-0 text-slate-900 dark:text-slate-50"
          >
            Avalia{' '}
            <span className="text-[#8f7129] dark:text-[#d2b66d]">Card</span>
          </a>

          {/* Zona 2: Links limpos em linha única */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            <a
              href="#como-funciona"
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Como Funciona
            </a>
            <a
              href="#plaquinhas"
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Plaquinhas
            </a>
            <a
              href="#conectacard"
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              ConectaCard
            </a>
            <a
              href="#comprar"
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Preços
            </a>
            <a
              href="#faq"
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Dúvidas
            </a>
          </nav>

          {/* Zona 3: Ação principal + alternador de tema */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setLightMode((prev) => !prev)}
              aria-label={
                lightMode ? 'Ativar tema escuro' : 'Ativar tema claro'
              }
              title={lightMode ? 'Ativar tema escuro' : 'Ativar tema claro'}
              className="w-10 h-10 rounded-lg border border-slate-900/15 dark:border-white/15 bg-slate-900/5 dark:bg-white/5 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:border-[#b08e3e] dark:hover:border-[#c3a55c] transition-colors cursor-pointer"
            >
              {lightMode ? (
                <Moon className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Sun className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <a
              href="#comprar"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-semibold text-white avaliacard-gold-btn transition-colors whitespace-nowrap shrink-0"
            >
              Pedir agora
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 rounded-lg border border-slate-900/15 dark:border-white/15 bg-slate-900/5 dark:bg-white/5 flex items-center justify-center text-slate-800 dark:text-slate-100 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navegação mobile"
            className="md:hidden flex flex-col gap-1 px-5 py-4 border-t border-slate-900/10 dark:border-white/10 bg-white dark:bg-[#081926]"
          >
            <a
              href="#como-funciona"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-900/5 dark:hover:bg-white/5"
            >
              Como Funciona
            </a>
            <a
              href="#plaquinhas"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-900/5 dark:hover:bg-white/5"
            >
              Plaquinhas de Balcão
            </a>
            <a
              href="#conectacard"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-900/5 dark:hover:bg-white/5"
            >
              ConectaCard Digital
            </a>
            <a
              href="#comprar"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-semibold text-[#8f7129] dark:text-[#d2b66d]"
            >
              Preços (a partir de R$ 79,00)
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-900/5 dark:hover:bg-white/5"
            >
              Perguntas Frequentes
            </a>
          </nav>
        )}
      </header>

      <main>
        {/* HERO — Split 2 colunas no desktop com mockup físico interativo */}
        <section id="hero" className="py-14 md:py-20 px-5">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 text-left">
              <p className="text-sm font-medium text-[#8f7129] dark:text-[#d2b66d] mb-4">
                AvaliaCard · Cartão de avaliação do Google com NFC e QR Code
              </p>

              <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.1] tracking-tight text-slate-950 dark:text-slate-50 mb-5">
                Sua empresa no topo do{' '}
                <em className="text-[#8f7129] dark:text-[#d2b66d] italic">
                  Google
                </em>{' '}
                sem gastar nada com anúncios
              </h1>

              <p className="font-serif-display italic text-xl sm:text-2xl text-slate-800 dark:text-slate-200 mb-4">
                Receba avaliações 5 estrelas com um toque.
              </p>

              <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl mb-8">
                O AvaliaCard é seu cartão de avaliação do Google com NFC e QR
                Code. Facilite o acesso ao link de avaliações do Perfil da
                Empresa no Google — antigo Google Meu Negócio.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8">
                <a
                  href="#comprar"
                  className="inline-flex items-center justify-center gap-2 text-white font-semibold px-7 py-4 rounded-xl avaliacard-gold-btn shadow-lg shadow-[#987f42]/25 transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <span>Quero o Meu AvaliaCard</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#como-funciona"
                  className="inline-flex items-center justify-center font-semibold px-7 py-4 rounded-xl border border-slate-900/20 dark:border-white/25 text-slate-800 dark:text-slate-100 hover:border-[#8f7129] dark:hover:border-[#d2b66d] transition-colors whitespace-nowrap"
                >
                  Ver Como Funciona
                </a>
              </div>

              {/* Prova social limpa sem pílulas */}
              <div className="pt-6 border-t border-slate-900/10 dark:border-white/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600 dark:text-slate-300">
                <span
                  className="text-[#c99518] dark:text-[#e5b84b] tracking-widest text-base"
                  aria-label="Avaliação cinco estrelas"
                >
                  ★★★★★
                </span>
                <span>
                  Mais de <strong className="text-slate-900 dark:text-white tabular-nums">1.000+</strong> empresas confiam
                </span>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span>Envio com frete grátis para todo o Brasil</span>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span>Sem mensalidade</span>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <PhysicalCardMockup />
            </div>
          </div>
        </section>

        {/* COMO FUNCIONA — Mecanismo em 3 passos com foto editorial */}
        <section
          id="como-funciona"
          className="py-16 md:py-24 px-5 border-t border-slate-900/10 dark:border-white/10"
        >
          <div className="max-w-6xl mx-auto">
            <div className="max-w-3xl mb-12">
              <p className="text-sm font-medium text-[#8f7129] dark:text-[#d2b66d] mb-3">
                Processo simples e sem aplicativo
              </p>
              <h2 className="font-serif-display text-3xl md:text-4xl font-semibold leading-tight text-slate-950 dark:text-slate-50 mb-4">
                Como Conseguir Mais Avaliações no Google Meu Negócio
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                Com o AvaliaCard, transforme cada interação em uma oportunidade
                de fortalecer sua reputação local. Sem links perdidos no
                WhatsApp e sem pedir para o cliente procurar sua loja no mapa.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-6">
                <ProductMediaCard
                  src={IMAGE_ASSETS.counterScene}
                  alt="Cliente aproximando o celular do cartão de avaliação do Google AvaliaCard com NFC sobre o balcão"
                  fallbackTitle="Aproximação NFC em segundos"
                  caption="Leitura instantânea por aproximação NFC ou câmera QR Code no momento do atendimento."
                />
              </div>

              <div className="lg:col-span-6 divide-y divide-slate-900/10 dark:divide-white/10">
                {HOW_IT_WORKS_STEPS.map((step) => (
                  <div key={step.number} className="py-6 first:pt-0 last:pb-0">
                    <div className="flex items-baseline gap-4">
                      <span className="font-serif-display text-xl font-semibold text-[#8f7129] dark:text-[#d2b66d] tabular-nums shrink-0">
                        {step.number}
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold text-slate-950 dark:text-slate-50 mb-2">
                          {step.title}
                        </h3>
                        <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CONTEÚDO INFORMATIVO + LINHA DE PRODUTOS (PLAQUINHAS & CONECTACARD) */}
        <section
          id="plaquinhas"
          className="py-16 md:py-24 px-5 border-t border-slate-900/10 dark:border-white/10"
        >
          <div className="max-w-6xl mx-auto space-y-16">
            {/* Bloco 1: O que é + Cartão ou Plaquinha */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <h2 className="font-serif-display text-3xl md:text-4xl font-semibold leading-tight text-slate-950 dark:text-slate-50 mb-4">
                    O que é um cartão de avaliação do Google?
                  </h2>
                  <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    O cartão de avaliação do Google é um cartão físico com NFC e
                    QR Code que abre o link de avaliações do Perfil da Empresa
                    no Google, antes chamado Google Meu Negócio. O AvaliaCard
                    facilita esse acesso: o cliente aproxima um celular
                    compatível com NFC ou escaneia o QR Code e registra sua
                    opinião no Google.
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-900/10 dark:border-white/10">
                  <h3 className="font-serif-display text-2xl font-semibold text-slate-950 dark:text-slate-50 mb-3">
                    Cartão ou plaquinha?
                  </h3>
                  <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    O cartão AvaliaCard é portátil e custa{' '}
                    <strong className="text-slate-900 dark:text-white tabular-nums">
                      R$89,00
                    </strong>{' '}
                    por unidade. A{' '}
                    <a
                      href="#comprar"
                      className="text-[#8f7129] dark:text-[#d2b66d] underline underline-offset-4 hover:opacity-80"
                    >
                      plaquinha de avaliação do Google
                    </a>{' '}
                    custa{' '}
                    <strong className="text-slate-900 dark:text-white tabular-nums">
                      R$79,00
                    </strong>{' '}
                    e fica no balcão de atendimento. Ambos usam NFC e QR Code
                    para abrir o link de avaliações.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <ProductMediaCard
                  src={IMAGE_ASSETS.plaquinhaStand}
                  alt="Plaquinha de balcão em acrílico Nos Avalie no Google com QR Code e NFC"
                  fallbackTitle="Plaquinha de Balcão NFC + QR Code"
                  caption="Plaquinha de balcão: presença fixa em clínicas, cafés, lojas e recepções."
                  aspectClass="aspect-[3/4]"
                  figureClass="w-full max-w-md mx-auto"
                />
              </div>
            </div>

            {/* Bloco 2: Avaliações, visibilidade local e ConectaCard */}
            <div
              id="conectacard"
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-12 border-t border-slate-900/10 dark:border-white/10"
            >
              <div className="lg:col-span-6 order-2 lg:order-1">
                <ProductMediaCard
                  src={IMAGE_ASSETS.conectaCard}
                  alt="ConectaCard cartão de visita digital NFC preto fosco ao lado de smartphone"
                  fallbackTitle="ConectaCard — Cartão de Visita Digital"
                  caption="ConectaCard: compartilhe WhatsApp, Instagram, site e contato salvo na agenda em um toque."
                />
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
                <div>
                  <h3 className="font-serif-display text-2xl md:text-3xl font-semibold text-slate-950 dark:text-slate-50 mb-3">
                    Avaliações e visibilidade local
                  </h3>
                  <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    O cartão facilita o pedido de uma avaliação honesta, mas não
                    garante cinco estrelas nem a primeira posição no Google. A
                    nota é escolhida pelo cliente. Não ofereça recompensas por
                    avaliações nem solicite apenas opiniões positivas.
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-900/10 dark:border-white/10">
                  <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300 mb-5">
                    Quer compartilhar seus contatos em vez de receber
                    avaliações? Conheça o{' '}
                    <button
                      type="button"
                      onClick={() => handleSelectOffer('conectacard')}
                      className="text-[#8f7129] dark:text-[#d2b66d] underline underline-offset-4 hover:opacity-80 cursor-pointer"
                    >
                      ConectaCard, cartão de visitas digital
                    </button>
                    . Para mais informações, consulte as{' '}
                    <a
                      href="https://support.google.com/contributionpolicy/answer/7400114"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#8f7129] dark:text-[#d2b66d] underline underline-offset-4 hover:opacity-80 inline-flex items-center gap-1"
                    >
                      <span>orientações do Google sobre avaliações</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    .
                  </p>

                  <button
                    type="button"
                    onClick={() => handleSelectOffer('conectacard')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100 border border-slate-900/20 dark:border-white/20 px-5 py-2.5 rounded-lg hover:border-[#8f7129] dark:hover:border-[#d2b66d] transition-colors cursor-pointer"
                  >
                    <span>Solicitar informações do ConectaCard</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PREÇOS E ESCOLHA DO MODELO */}
        <section
          id="comprar"
          className="py-16 md:py-24 px-5 border-t border-slate-900/10 dark:border-white/10"
        >
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-medium text-[#8f7129] dark:text-[#d2b66d] mb-3">
                Pagamento único · Configuração em 24h úteis · Frete grátis
              </p>
              <h2 className="font-serif-display text-3xl md:text-4xl font-semibold leading-tight text-slate-950 dark:text-slate-50 mb-4">
                Escolha o formato ideal para o seu atendimento
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300">
                Todos os modelos funcionam sem mensalidade e combinam leitura
                NFC por aproximação com QR Code impresso.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {PRODUCT_OFFERS.map((offer) => (
                <article
                  key={offer.id}
                  className={`flex flex-col justify-between rounded-2xl p-7 border transition-colors ${
                    offer.featured
                      ? 'bg-white/95 dark:bg-[#0d222c]/95 border-[#b08e3e] dark:border-[#c3a55c]'
                      : 'bg-white/85 dark:bg-[#0a1a22]/85 border-slate-900/10 dark:border-white/10'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4 mb-2">
                      <h3 className="font-serif-display text-2xl font-semibold text-slate-950 dark:text-slate-50">
                        {offer.name}
                      </h3>
                      {offer.featured && (
                        <span className="text-xs font-semibold text-[#8f7129] dark:text-[#d2b66d] whitespace-nowrap">
                          Mais escolhido
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-300 mb-6 min-h-[42px]">
                      {offer.subtitle}
                    </p>

                    <div className="pb-6 mb-6 border-b border-slate-900/10 dark:border-white/10">
                      <div className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white tabular-nums">
                        {offer.price}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {offer.priceNote}
                      </p>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {offer.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200 leading-snug"
                        >
                          <Check
                            className="w-4 h-4 text-[#8f7129] dark:text-[#d2b66d] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {isExternalCheckout ? (
                    <a
                      href={KIWIFY_CHECKOUT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                        offer.featured
                          ? 'text-white avaliacard-gold-btn'
                          : 'border border-slate-900/20 dark:border-white/25 text-slate-900 dark:text-slate-50 hover:border-[#8f7129] dark:hover:border-[#d2b66d]'
                      }`}
                    >
                      <span>{offer.ctaLabel}</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleSelectOffer(offer.id)}
                      className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        offer.featured
                          ? 'text-white avaliacard-gold-btn'
                          : 'border border-slate-900/20 dark:border-white/25 text-slate-900 dark:text-slate-50 hover:border-[#8f7129] dark:hover:border-[#d2b66d]'
                      }`}
                    >
                      <span>{offer.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </article>
              ))}
            </div>

            {/* Tabela comparativa estruturada para consulta rápida (SEO + GEO) */}
            <div className="mt-14 pt-12 border-t border-slate-900/10 dark:border-white/10">
              <div className="max-w-2xl mb-6">
                <h3 className="font-serif-display text-2xl font-semibold text-slate-950 dark:text-slate-50 mb-2">
                  Comparativo técnico: Cartão de Avaliação do Google vs. Plaquinha
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Especificações diretas de cada modelo da linha AvaliaCard para
                  o Perfil da Empresa no Google.
                </p>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white/85 dark:bg-[#0a1a22]/85">
                <table className="w-full min-w-[640px] text-left border-collapse text-sm">
                  <caption className="sr-only">
                    Comparativo entre AvaliaCard, Plaquinha de Balcão e Kit
                    Empresa para avaliações no Google
                  </caption>
                  <thead>
                    <tr className="border-b border-slate-900/10 dark:border-white/10 text-slate-950 dark:text-slate-50">
                      <th scope="col" className="py-4 px-5 font-semibold">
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
                  <tbody className="divide-y divide-slate-900/10 dark:divide-white/10 text-slate-700 dark:text-slate-300">
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.spec}>
                        <th
                          scope="row"
                          className="py-3.5 px-5 font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap"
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
            </div>
          </div>
        </section>

        {/* FORMULÁRIO DE SOLICITAÇÃO VIA WHATSAPP */}
        <section
          id="solicitar"
          className="py-16 md:py-24 px-5 border-t border-slate-900/10 dark:border-white/10"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#8f7129] dark:text-[#d2b66d] mb-3">
                Atendimento direto no WhatsApp
              </p>
              <h2 className="font-serif-display text-3xl md:text-4xl font-semibold leading-tight text-slate-950 dark:text-slate-50 mb-4">
                Solicite seu AvaliaCard personalizado
              </h2>
              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300 mb-6">
                Preencha o nome da sua empresa como aparece no Google e seu
                WhatsApp. Validamos o link de avaliação com você antes da
                gravação do chip NFC e da impressão do QR Code.
              </p>

              <div className="pt-6 border-t border-slate-900/10 dark:border-white/10 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <p>
                  <strong className="text-slate-900 dark:text-white">
                    Prazo de produção:
                  </strong>{' '}
                  até 24 horas úteis após confirmação.
                </p>
                <p>
                  <strong className="text-slate-900 dark:text-white">
                    Envio:
                  </strong>{' '}
                  frete grátis para todo o Brasil via Correios com rastreio.
                </p>
                <p>
                  <strong className="text-slate-900 dark:text-white">
                    Suporte:
                  </strong>{' '}
                  conferimos seu Perfil da Empresa no Google junto com você.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-900/10 dark:border-white/15 bg-white/92 dark:bg-[#0b1c24]/90 p-6 sm:p-8">
                <form onSubmit={handleSubmitWhatsApp} noValidate className="space-y-5">
                  {/* Seletor interativo do modelo */}
                  <div>
                    <span className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-2">
                      Modelo desejado
                    </span>
                    <div
                      className="grid grid-cols-2 gap-2"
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
                            className={`px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-medium border text-left transition-colors cursor-pointer ${
                              active
                                ? 'border-[#b08e3e] dark:border-[#c3a55c] bg-[#c3a55c]/15 text-slate-950 dark:text-white'
                                : 'border-slate-900/10 dark:border-white/15 text-slate-600 dark:text-slate-300 hover:border-slate-900/25 dark:hover:border-white/30'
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
                      className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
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
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-[#07131a]/85 text-slate-900 dark:text-slate-50 placeholder:text-slate-400 focus:outline-none focus:border-[#b08e3e] dark:focus:border-[#c3a55c]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="customer-name"
                        className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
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
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-[#07131a]/85 text-slate-900 dark:text-slate-50 placeholder:text-slate-400 focus:outline-none focus:border-[#b08e3e] dark:focus:border-[#c3a55c]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="customer-phone"
                        className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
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
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-[#07131a]/85 text-slate-900 dark:text-slate-50 placeholder:text-slate-400 tabular-nums focus:outline-none focus:border-[#b08e3e] dark:focus:border-[#c3a55c]"
                      />
                    </div>
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="text-sm font-medium text-red-700 dark:text-red-300 bg-red-500/10 border border-red-500/25 rounded-lg px-3.5 py-2.5"
                    >
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl text-sm sm:text-base font-semibold text-white avaliacard-gold-btn shadow-lg shadow-[#987f42]/20 transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>Gerar pedido para WhatsApp</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </form>

                {/* Estado de confirmação imediato com link direto para o WhatsApp */}
                {preparedRequest && (
                  <div
                    role="status"
                    className="mt-6 pt-6 border-t border-slate-900/10 dark:border-white/15 space-y-4"
                  >
                    <div className="flex items-start gap-2.5 text-sm text-emerald-800 dark:text-emerald-300">
                      <Check
                        className="w-4 h-4 shrink-0 mt-0.5"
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
                        className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                      >
                        <span>Enviar pedido no WhatsApp</span>
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl border border-slate-900/15 dark:border-white/20 text-sm font-medium text-slate-800 dark:text-slate-100 hover:border-[#8f7129] dark:hover:border-[#d2b66d] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>
                          {copiedMessage ? 'Mensagem copiada' : 'Copiar resumo'}
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* PERGUNTAS FREQUENTES */}
        <section
          id="faq"
          className="py-16 md:py-24 px-5 border-t border-slate-900/10 dark:border-white/10"
        >
          <div className="max-w-3xl mx-auto">
            <div className="mb-10">
              <p className="text-sm font-medium text-[#8f7129] dark:text-[#d2b66d] mb-3">
                Dúvidas comuns
              </p>
              <h2 className="font-serif-display text-3xl md:text-4xl font-semibold leading-tight text-slate-950 dark:text-slate-50">
                Perguntas Frequentes
              </h2>
            </div>

            <div className="divide-y divide-slate-900/10 dark:divide-white/10 border-y border-slate-900/10 dark:border-white/10">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="text-base sm:text-lg font-medium text-slate-900 dark:text-slate-50 group-hover:text-[#8f7129] dark:group-hover:text-[#d2b66d] transition-colors">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-slate-500 dark:text-slate-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#8f7129] dark:text-[#d2b66d]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="pb-6 pr-8 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* RODAPÉ DISCRETO */}
      <footer className="py-12 px-5 border-t border-slate-900/10 dark:border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-sm text-slate-600 dark:text-slate-400">
          <div>
            <a
              href="#hero"
              className="font-serif-display text-lg font-semibold text-slate-900 dark:text-slate-50"
            >
              Avalia{' '}
              <span className="text-[#8f7129] dark:text-[#d2b66d]">Card</span>
            </a>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Cartões e plaquinhas NFC + QR Code para o Perfil da Empresa no
              Google.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
            <a
              href="#como-funciona"
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Como Funciona
            </a>
            <a
              href="#plaquinhas"
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Plaquinhas
            </a>
            <a
              href="#comprar"
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Preços
            </a>
            <a
              href="#solicitar"
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Solicitar
            </a>
            <a
              href="https://support.google.com/contributionpolicy/answer/7400114"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Diretrizes do Google
            </a>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} AvaliaCard. Todos os direitos
            reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
