import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Menu, Wifi, X } from 'lucide-react';
import { EASE_LUXURY, NAV_LINKS } from '../data/reviewCardData';

interface NavbarProps {
  onOpenRequest: () => void;
  onNavigateHome?: (href?: string) => void;
}

export function Navbar({ onOpenRequest, onNavigateHome }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050507]/82 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_12px_40px_rgba(0,0,0,0.55)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 h-[76px] flex items-center justify-between gap-6">
        {/* Logo elegante à esquerda */}
        <a
          href="#hero"
          onClick={(e) => {
            if (onNavigateHome) {
              e.preventDefault();
              onNavigateHome('#hero');
            }
          }}
          className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-[#F5F6FA] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6] rounded-lg"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-[#3B82F6]/30 to-[#D4AF37]/25"
          >
            <Wifi className="h-4 w-4 rotate-90 text-[#E5C158]" />
          </span>
          <span className="text-electric-gold font-bold">AvalieFacil</span>
        </a>

        {/* Links centralizados */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center justify-center gap-8 text-sm font-medium text-zinc-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                if (onNavigateHome) {
                  e.preventDefault();
                  onNavigateHome(link.href);
                }
              }}
              className="py-2 hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6] rounded-md"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Botão principal à direita + toggle mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenRequest}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 text-sm font-semibold btn-luxury-primary cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
          >
            <span>Solicitar cartão</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden h-11 w-11 rounded-xl border border-white/12 bg-white/[0.04] flex items-center justify-center text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menu Mobile Overlay com animação */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: EASE_LUXURY }}
            className="lg:hidden fixed inset-x-0 top-[76px] bottom-0 z-40 bg-[#050507]/95 backdrop-blur-2xl border-t border-white/[0.08] px-6 py-8 flex flex-col justify-between"
          >
            <nav
              aria-label="Navegação mobile"
              className="flex flex-col gap-2"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    setMobileOpen(false);
                    if (onNavigateHome) {
                      e.preventDefault();
                      onNavigateHome(link.href);
                    }
                  }}
                  className="min-h-[48px] flex items-center justify-between px-4 rounded-xl text-base font-medium text-zinc-200 hover:bg-white/[0.05] hover:text-white transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowRight
                    className="h-4 w-4 text-zinc-500"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </nav>

            <div className="pt-6 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenRequest();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-6 text-base font-semibold btn-luxury-primary cursor-pointer"
              >
                <span>Solicitar cartão</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
