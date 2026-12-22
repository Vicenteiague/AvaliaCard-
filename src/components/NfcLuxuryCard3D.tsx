import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Wifi } from 'lucide-react';
import { EASE_LUXURY } from '../data/reviewCardData';

const AVALIEFACIL_IMAGE_SRC =
  '/assets/aistudio/file_000000007520820e88a49d04d0575915_ab6e751f.png';

export function NfcLuxuryCard3D() {
  const [tilt, setTilt] = useState({
    rotateX: 4,
    rotateY: -6,
    glareX: 55,
    glareY: 30,
  });
  const [imageError, setImageError] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setTilt({
      rotateX: Number(((0.5 - y) * 14).toFixed(2)),
      rotateY: Number(((x - 0.5) * 16).toFixed(2)),
      glareX: Math.round(x * 100),
      glareY: Math.round(y * 100),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 4, rotateY: -6, glareX: 55, glareY: 30 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.2, ease: EASE_LUXURY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto w-full max-w-[235px] sm:max-w-[330px] py-1 sm:py-4 select-none"
      style={{ perspective: '1200px' }}
    >
      {/* Aura difusa azul elétrico + dourado atrás do cartão */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full blur-3xl opacity-60"
        style={{
          background:
            'radial-gradient(circle at 35% 35%, rgba(59, 130, 246, 0.34), rgba(212, 175, 55, 0.22) 58%, transparent 78%)',
        }}
      />

      {/* Moldura 3D física com a arte oficial do AvalieFacil */}
      <div
        className="relative rounded-[26px] p-[1px] shadow-[0_38px_90px_-20px_rgba(0,0,0,0.9)]"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition: 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)',
          background:
            'linear-gradient(135deg, rgba(255,255,255,0.28) 0%, rgba(59,130,246,0.35) 45%, rgba(212,175,55,0.45) 100%)',
        }}
      >
        <div className="relative overflow-hidden rounded-[25px] bg-[#040406]">
          {!imageError ? (
            <img
              src={AVALIEFACIL_IMAGE_SRC}
              alt="AvalieFacil — cartão de avaliações do Google com NFC e QR Code"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="block w-full h-auto object-cover"
            />
          ) : (
            <div className="flex aspect-[2/3] w-full flex-col items-center justify-center gap-3 p-8 text-center">
              <Wifi
                className="h-8 w-8 rotate-90 text-[#E5C158]"
                aria-hidden="true"
              />
              <p className="text-xl font-bold text-[#F5F6FA]">AvalieFacil™</p>
              <p className="text-xs text-zinc-400">
                Cartão de avaliações do Google
              </p>
            </div>
          )}

          {/* Reflexo especular acompanhando o mouse */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.16), rgba(59,130,246,0.06) 35%, transparent 65%)`,
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}
