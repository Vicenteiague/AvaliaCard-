import { useState } from 'react';
import { QrCode, Wifi } from 'lucide-react';
import {
  CARD_FINISHES,
  FICTIONAL_BRAND_PRESETS,
} from '../data/reviewCardData';
import { SpotlightSurface } from './SpotlightSurface';

const AVALIEFACIL_IMAGE_SRC =
  '/assets/aistudio/file_000000007520820e88a49d04d0575915_ab6e751f.png';

export function CustomBrandStudio() {
  const [selectedFinishId, setSelectedFinishId] = useState<string>('obsidian');
  const [brandName, setBrandName] = useState<string>(FICTIONAL_BRAND_PRESETS[0]);
  const [showQrCode, setShowQrCode] = useState<boolean>(true);
  const [imageError, setImageError] = useState<boolean>(false);

  const finish =
    CARD_FINISHES.find((item) => item.id === selectedFinishId) ??
    CARD_FINISHES[0];
  const displayBrand = brandName.trim() || 'Sua Marca Aqui';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Mockup realista em perspectiva exibindo o AvalieFacil oficial */}
      <div className="lg:col-span-6 flex flex-col items-center">
        <div
          className="relative w-full max-w-[330px] py-4"
          style={{ perspective: '1200px' }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-full blur-3xl opacity-50 transition-colors duration-300"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${finish.accentHex}45, transparent 72%)`,
            }}
          />

          <div
            className="relative rounded-[26px] p-[1px] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.9)] transition-all duration-300"
            style={{
              transform: 'rotateY(-8deg) rotateX(4deg)',
              background: `linear-gradient(135deg, rgba(255,255,255,0.22) 0%, ${finish.accentHex}85 100%)`,
            }}
          >
            <div className="relative overflow-hidden rounded-[25px] bg-[#040406]">
              {!imageError ? (
                <img
                  src={AVALIEFACIL_IMAGE_SRC}
                  alt={`AvalieFacil configurado para ${displayBrand} no acabamento ${finish.name}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="block w-full h-auto object-cover"
                />
              ) : (
                <div className="flex aspect-[2/3] w-full flex-col items-center justify-center gap-3 p-8 text-center">
                  <Wifi
                    className="h-8 w-8 rotate-90"
                    style={{ color: finish.accentHex }}
                    aria-hidden="true"
                  />
                  <p className="text-xl font-bold text-[#F5F6FA]">AvalieFacil™</p>
                  <p className="text-xs text-zinc-400">{displayBrand}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Resumo discreto da configuração selecionada */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-zinc-400">
          <span className="font-semibold text-[#F5F6FA]">{displayBrand}</span>
          <span aria-hidden="true">·</span>
          <span>{finish.name}</span>
          <span aria-hidden="true">·</span>
          <span>{showQrCode ? 'NFC + QR Code' : 'Somente NFC'}</span>
        </div>
      </div>

      {/* Controles de personalização */}
      <div className="lg:col-span-6">
        <SpotlightSurface className="p-6 sm:p-8 space-y-6">
          <div>
            <label
              htmlFor="custom-brand-input"
              className="block text-sm font-medium text-[#F5F6FA] mb-2"
            >
              Nome da empresa vinculada ao AvalieFacil
            </label>
            <input
              id="custom-brand-input"
              type="text"
              maxLength={28}
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="Digite um nome fictício ou da sua empresa"
              className="w-full min-h-[48px] rounded-xl border border-white/12 bg-[#050507]/85 px-4 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#3B82F6]"
            />
            <div className="mt-2.5 flex flex-wrap gap-2">
              {FICTIONAL_BRAND_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setBrandName(preset)}
                  className={`min-h-[36px] px-3 rounded-lg text-xs border transition-colors cursor-pointer ${
                    brandName === preset
                      ? 'border-[#3B82F6]/60 bg-[#3B82F6]/15 text-white'
                      : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-sm font-medium text-[#F5F6FA] mb-3">
              Cor e acabamento
            </span>
            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              role="radiogroup"
              aria-label="Selecionar acabamento do cartão"
            >
              {CARD_FINISHES.map((option) => {
                const active = option.id === selectedFinishId;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedFinishId(option.id)}
                    className={`min-h-[56px] flex items-center gap-3 rounded-xl border p-3 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-[#D4AF37]/60 bg-white/[0.07]'
                        : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-7 w-7 shrink-0 rounded-lg border ${option.swatchClass}`}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">
                        {option.name}
                      </p>
                      <p className="text-[11px] text-zinc-400 truncate">
                        {option.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 pt-2 border-t border-white/[0.08]">
            <div className="flex items-center gap-2.5 text-sm text-zinc-300">
              <QrCode className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
              <span>Incluir QR Code integrado no cartão</span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={showQrCode}
              onClick={() => setShowQrCode((prev) => !prev)}
              className={`min-h-[44px] px-4 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                showQrCode
                  ? 'border-[#3B82F6]/50 bg-[#3B82F6]/15 text-white'
                  : 'border-white/12 bg-white/[0.03] text-zinc-400'
              }`}
            >
              {showQrCode ? 'Ativo' : 'Oculto'}
            </button>
          </div>
        </SpotlightSurface>
      </div>
    </div>
  );
}
