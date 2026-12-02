import { useState } from 'react';
import { Check, Smartphone, Wifi } from 'lucide-react';

export function PhysicalCardMockup() {
  const [simulatingTap, setSimulatingTap] = useState(false);
  const [selectedStars, setSelectedStars] = useState<number>(5);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const handleToggleSimulation = () => {
    setSimulatingTap((prev) => {
      const next = !prev;
      if (!next) {
        setReviewSubmitted(false);
      }
      return next;
    });
  };

  return (
    <div className="flex flex-col items-center w-full max-w-[380px] mx-auto">
      {/* Cartão físico AvaliaCard */}
      <div className="relative w-full max-w-[340px]">
        <div
          className={`relative w-full bg-[#070809] text-white rounded-[24px] px-7 pt-8 pb-7 border border-white/15 shadow-[0_28px_60px_rgba(0,0,0,0.45)] text-center transition-transform duration-200 ease-out ${
            simulatingTap ? '-translate-y-1 border-[#c3a55c]/60' : 'hover:-translate-y-1'
          }`}
        >
          {/* Detalhe sutil de chip/NFC no topo direito */}
          <div className="flex items-center justify-between mb-4 text-white/40">
            <span className="text-[11px] tracking-[0.14em] uppercase font-medium">
              NFC + QR
            </span>
            <Wifi className="w-4 h-4 rotate-90 text-[#c3a55c]" aria-hidden="true" />
          </div>

          <div className="flex items-center justify-center gap-3.5 mb-3.5">
            <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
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
              className="text-[#fbbc05] text-xl tracking-[3px]"
              aria-label="Cinco estrelas"
            >
              ★★★★★
            </span>
          </div>

          <div className="text-[28px] font-bold tracking-tight mb-0.5 text-white">
            AvaliaCard
            <sup className="text-[10px] text-neutral-400 font-medium ml-0.5">
              ™
            </sup>
          </div>

          <div className="text-sm text-neutral-300 mb-6">
            cartão de avaliações do{' '}
            <span className="text-[#4285F4] font-medium">G</span>
            <span className="text-[#EA4335] font-medium">o</span>
            <span className="text-[#FBBC05] font-medium">o</span>
            <span className="text-[#4285F4] font-medium">g</span>
            <span className="text-[#34A853] font-medium">l</span>
            <span className="text-[#EA4335] font-medium">e</span>
          </div>

          <div className="w-[158px] h-[158px] bg-white rounded-xl mx-auto mb-6 p-2.5 flex items-center justify-center">
            <svg
              viewBox="0 0 29 29"
              width="138"
              height="138"
              shapeRendering="crispEdges"
              aria-label="QR Code ilustrativo AvaliaCard"
            >
              <rect width="29" height="29" fill="#ffffff" />
              <path
                fill="#000000"
                d="M1,1 h7 v7 h-7 z M2,2 v5 h5 v-5 z M3,3 h3 v3 h-3 z M21,1 h7 v7 h-7 z M22,2 v5 h5 v-5 z M23,3 h3 v3 h-3 z M1,21 h7 v7 h-7 z M2,22 v5 h5 v-5 z M3,23 h3 v3 h-3 z M10,1 h2 v2 h-2 z M13,1 h3 v1 h-3 z M17,1 h2 v3 h-2 z M10,4 h4 v2 h-4 z M15,4 h1 v4 h-1 z M18,5 h2 v2 h-2 z M11,7 h3 v2 h-3 z M1,10 h2 v2 h-2 z M4,9 h4 v2 h-4 z M9,10 h3 v3 h-3 z M14,9 h2 v2 h-2 z M18,10 h4 v2 h-4 z M24,10 h4 v2 h-4 z M1,13 h3 v2 h-3 z M6,13 h2 v4 h-2 z M10,14 h5 v2 h-5 z M17,13 h2 v3 h-2 z M21,13 h2 v2 h-2 z M25,13 h3 v3 h-3 z M1,16 h4 v2 h-4 z M9,17 h2 v2 h-2 z M13,17 h4 v2 h-4 z M19,17 h4 v2 h-4 z M24,18 h4 v2 h-4 z M10,20 h3 v2 h-3 z M15,20 h3 v3 h-3 z M20,20 h2 v2 h-2 z M23,21 h5 v2 h-5 z M10,23 h2 v5 h-2 z M13,24 h4 v2 h-4 z M18,24 h3 v4 h-3 z M22,24 h2 v2 h-2 z M26,24 h2 v4 h-2 z M14,27 h3 v1 h-3 z M22,27 h3 v1 h-3 z"
              />
            </svg>
          </div>

          <div className="text-sm text-neutral-300 leading-snug">
            Aproxime seu celular
            <br />
            ou leia o QR Code
          </div>
        </div>
      </div>

      {/* Controle interativo de demonstração NFC */}
      <button
        type="button"
        onClick={handleToggleSimulation}
        aria-expanded={simulatingTap}
        className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-slate-900/15 dark:border-white/15 bg-white/80 dark:bg-[#0b1c24]/80 text-slate-800 dark:text-slate-100 hover:border-[#b08e3e] dark:hover:border-[#c3a55c] transition-colors duration-150 cursor-pointer whitespace-nowrap"
      >
        <Smartphone className="w-4 h-4 text-[#8f7129] dark:text-[#d2b66d]" aria-hidden="true" />
        <span>{simulatingTap ? 'Fechar simulação NFC' : 'Simular aproximação NFC'}</span>
      </button>

      {/* Prévia da tela do celular do cliente */}
      {simulatingTap && (
        <div
          className="mt-4 w-full max-w-[340px] rounded-2xl border border-slate-900/10 dark:border-white/15 bg-white dark:bg-[#0d1f28] p-5 text-left shadow-lg transition-opacity duration-200"
          role="region"
          aria-label="Prévia da tela de avaliação no celular"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-3">
            <span>Prévia no celular do cliente</span>
            <span>Google Maps</span>
          </div>

          <p className="font-semibold text-slate-900 dark:text-slate-50 text-base">
            Sua Empresa no Google
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 mb-4">
            Toque nas estrelas para registrar sua avaliação pública.
          </p>

          <div className="flex items-center gap-1.5 mb-4" role="radiogroup" aria-label="Selecionar nota de avaliação">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => {
                  setSelectedStars(star);
                  setReviewSubmitted(false);
                }}
                aria-label={`${star} ${star === 1 ? 'estrela' : 'estrelas'}`}
                className={`w-9 h-9 rounded-lg flex items-center justify-center text-xl transition-transform duration-150 hover:scale-105 cursor-pointer ${
                  star <= selectedStars
                    ? 'text-[#e5a817] bg-[#fbbc05]/10'
                    : 'text-slate-300 dark:text-slate-600 bg-slate-100 dark:bg-white/5'
                }`}
              >
                ★
              </button>
            ))}
          </div>

          {reviewSubmitted ? (
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 rounded-lg px-3 py-2.5">
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                Avaliação de {selectedStars} {selectedStars === 1 ? 'estrela' : 'estrelas'} aberta em menos de 3 segundos.
              </span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setReviewSubmitted(true)}
              className="w-full py-2.5 px-4 rounded-lg text-xs font-semibold text-white avaliacard-gold-btn transition-colors duration-150 cursor-pointer"
            >
              Publicar avaliação ({selectedStars} ★)
            </button>
          )}
        </div>
      )}
    </div>
  );
}
