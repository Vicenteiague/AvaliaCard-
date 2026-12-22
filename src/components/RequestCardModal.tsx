import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Loader2, X } from 'lucide-react';
import { CARD_FINISHES, EASE_LUXURY } from '../data/reviewCardData';

interface RequestCardModalProps {
  open: boolean;
  onClose: () => void;
  productLabel?: string;
}

export function RequestCardModal({
  open,
  onClose,
  productLabel,
}: RequestCardModalProps) {
  const isPlaquinha = Boolean(productLabel?.toLowerCase().includes('plaquinha'));
  const displayProduct = productLabel || 'AvalieFacil — R$ 89,00';
  const [company, setCompany] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [finishId, setFinishId] = useState('obsidian');
  const [quantity, setQuantity] = useState('2');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const isFormValid =
    company.trim().length >= 2 &&
    contactName.trim().length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isFormValid) {
      setErrorMsg('Preencha o nome da empresa, seu nome e um e-mail válido.');
      return;
    }

    setErrorMsg('');
    setStatus('loading');

    window.setTimeout(() => {
      setStatus('success');
    }, 850);
  };

  const handleResetAndClose = () => {
    setStatus('idle');
    setErrorMsg('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="request-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleResetAndClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: EASE_LUXURY }}
            className="relative w-full max-w-lg rounded-[26px] border border-white/12 bg-[#0B0D13] p-6 sm:p-8 shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
          >
            <button
              type="button"
              onClick={handleResetAndClose}
              aria-label="Fechar janela de solicitação"
              className="absolute right-5 top-5 h-11 w-11 rounded-xl border border-white/10 bg-white/[0.04] flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#60A5FA] mb-2">
              Orçamento &amp; Pedido Personalizado
            </p>
            <h2
              id="request-modal-title"
              className="text-2xl font-bold tracking-tight text-[#F5F6FA] pr-10"
            >
              {isPlaquinha ? 'Solicitar Plaquinha de Balcão' : 'Solicitar AvalieFacil'}
            </h2>
            <p className="text-sm text-zinc-400 mt-1.5 mb-6">
              Produto selecionado:{' '}
              <strong className="text-zinc-200">{displayProduct}</strong>. Informe
              os dados da sua empresa para configurarmos seu NFC e QR Code sob
              medida.
            </p>

            {status === 'success' ? (
              <div className="space-y-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-left">
                <div className="flex items-center gap-3 text-emerald-300">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-white">
                      Solicitação registrada com sucesso
                    </p>
                    <p className="text-xs text-emerald-200/80">
                      Prévia e instruções enviadas para {email}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Produto: <strong className="text-white">{displayProduct}</strong> ·
                  Empresa: <strong className="text-white">{company}</strong> ·
                  Quantidade:{' '}
                  <strong className="text-white">{quantity} un.</strong> ·
                  Acabamento:{' '}
                  <strong className="text-white">
                    {CARD_FINISHES.find((f) => f.id === finishId)?.name}
                  </strong>
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="w-full btn-luxury-secondary px-5 text-sm font-semibold cursor-pointer"
                >
                  Voltar para a página
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="modal-company"
                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                  >
                    Nome da empresa no Google
                  </label>
                  <input
                    id="modal-company"
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Ex: Atelier Lumière"
                    className="w-full min-h-[48px] rounded-xl border border-white/12 bg-[#050507] px-4 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#3B82F6]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="modal-name"
                      className="block text-xs font-medium text-zinc-300 mb-1.5"
                    >
                      Seu nome
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Nome completo"
                      className="w-full min-h-[48px] rounded-xl border border-white/12 bg-[#050507] px-4 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#3B82F6]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="modal-email"
                      className="block text-xs font-medium text-zinc-300 mb-1.5"
                    >
                      E-mail comercial
                    </label>
                    <input
                      id="modal-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="contato@empresa.com"
                      className="w-full min-h-[48px] rounded-xl border border-white/12 bg-[#050507] px-4 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#3B82F6]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="modal-finish"
                      className="block text-xs font-medium text-zinc-300 mb-1.5"
                    >
                      Acabamento
                    </label>
                    <select
                      id="modal-finish"
                      value={finishId}
                      onChange={(e) => setFinishId(e.target.value)}
                      className="w-full min-h-[48px] rounded-xl border border-white/12 bg-[#050507] px-4 text-sm text-white focus:outline-none focus:border-[#3B82F6]"
                    >
                      {CARD_FINISHES.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="modal-qty"
                      className="block text-xs font-medium text-zinc-300 mb-1.5"
                    >
                      Quantidade de cartões
                    </label>
                    <select
                      id="modal-qty"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full min-h-[48px] rounded-xl border border-white/12 bg-[#050507] px-4 text-sm text-white focus:outline-none focus:border-[#3B82F6]"
                    >
                      <option value="1">1 cartão</option>
                      <option value="2">2 cartões</option>
                      <option value="5">5 cartões (equipe)</option>
                      <option value="10">10+ cartões (unidades)</option>
                    </select>
                  </div>
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-200"
                  >
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={!isFormValid || status === 'loading'}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 text-sm font-semibold btn-luxury-primary cursor-pointer"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Preparando solicitação...</span>
                    </>
                  ) : (
                    <>
                      <span>
                        {isPlaquinha
                          ? 'Solicitar minha plaquinha'
                          : 'Solicitar meu cartão'}
                      </span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
