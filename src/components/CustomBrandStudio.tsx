import { useState } from 'react';
import { Wifi } from 'lucide-react';

const AVALIEFACIL_IMAGE_SRC =
  '/assets/aistudio/file_000000007520820e88a49d04d0575915_ab6e751f.png';

export function CustomBrandStudio() {
  const [imageError, setImageError] = useState<boolean>(false);

  return (
    <div className="flex flex-col items-center">
      {/* Mockup realista em perspectiva exibindo o AvalieFacil oficial */}
      <div
        className="relative w-full max-w-[330px] py-4"
        style={{ perspective: '1200px' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-6 rounded-full blur-3xl opacity-50"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.28), transparent 72%)',
          }}
        />

        <div
          className="relative rounded-[26px] p-[1px] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.9)]"
          style={{
            transform: 'rotateY(-8deg) rotateX(4deg)',
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(212,175,55,0.52) 100%)',
          }}
        >
          <div className="relative overflow-hidden rounded-[25px] bg-[#040406]">
            {!imageError ? (
              <img
                src={AVALIEFACIL_IMAGE_SRC}
                alt="AvalieFacil — cartão preto com tecnologia NFC e QR Code"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="block w-full h-auto object-cover"
              />
            ) : (
              <div className="flex aspect-[2/3] w-full flex-col items-center justify-center gap-3 p-8 text-center">
                <Wifi
                  className="h-8 w-8 rotate-90 text-[#D4AF37]"
                  aria-hidden="true"
                />
                <p className="text-xl font-bold text-[#F5F6FA]">AvalieFacil™</p>
                <p className="text-xs text-zinc-400">
                  Cartão de avaliações do Google
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Resumo discreto do produto */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-zinc-400">
        <span className="font-semibold text-[#F5F6FA]">AvalieFacil</span>
        <span aria-hidden="true">·</span>
        <span>Preto</span>
        <span aria-hidden="true">·</span>
        <span>NFC + QR Code</span>
      </div>
    </div>
  );
}
