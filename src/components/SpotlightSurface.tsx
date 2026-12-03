import React, { useState } from 'react';
import { motion } from 'motion/react';
import { EASE_LUXURY } from '../data/reviewCardData';

interface SpotlightSurfaceProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  tiltOnHover?: boolean;
  featured?: boolean;
}

export function SpotlightSurface({
  children,
  className = '',
  delay = 0,
  tiltOnHover = false,
  featured = false,
}: SpotlightSurfaceProps) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);

    if (tiltOnHover) {
      const px = (x / rect.width - 0.5) * 2;
      const py = (y / rect.height - 0.5) * 2;
      setTilt({
        rotateX: Number((-py * 3.2).toFixed(2)),
        rotateY: Number((px * 3.2).toFixed(2)),
      });
    }
  };

  const handleMouseLeave = () => {
    if (tiltOnHover) {
      setTilt({ rotateX: 0, rotateY: 0 });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: EASE_LUXURY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        tiltOnHover
          ? {
              transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
            }
          : undefined
      }
      className={`luxury-card group backdrop-blur-xl transition-transform duration-300 ${
        featured
          ? 'border-[#3B82F6]/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_28px_70px_-24px_rgba(59,130,246,0.28)]'
          : ''
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="card-spotlight pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />
      <div
        aria-hidden="true"
        className="card-border-glow pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
