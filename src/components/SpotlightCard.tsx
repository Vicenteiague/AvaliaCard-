import React from 'react';
import { motion } from 'motion/react';

export const CINEMATIC_EASE: [number, number, number, number] = [
  0.16, 1, 0.3, 1,
];

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  featured?: boolean;
}

export function SpotlightCard({
  children,
  className = '',
  delay = 0,
  featured = false,
}: SpotlightCardProps) {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay, ease: CINEMATIC_EASE }}
      onMouseMove={handleMouseMove}
      className={`spotlight-card group relative rounded-2xl border backdrop-blur-xl transition-transform duration-300 ease-out hover:-translate-y-1 ${
        featured
          ? 'bg-white/95 dark:bg-zinc-900/55 border-indigo-500/40 dark:border-indigo-400/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_50px_-20px_rgba(99,102,241,0.28)]'
          : 'bg-white/85 dark:bg-zinc-900/40 border-zinc-900/[0.08] dark:border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
      } ${className}`}
    >
      {/* Halo radial de fundo acompanhando o cursor */}
      <div
        aria-hidden="true"
        className="spotlight-surface pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      {/* Halo radial iluminando a borda */}
      <div
        aria-hidden="true"
        className="spotlight-border pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
