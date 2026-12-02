import { useState } from 'react';
import { Wifi } from 'lucide-react';

interface ProductMediaCardProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  caption?: string;
  aspectClass?: string;
  figureClass?: string;
}

export function ProductMediaCard({
  src,
  alt,
  fallbackTitle,
  caption,
  aspectClass = 'aspect-[4/3]',
  figureClass = 'w-full',
}: ProductMediaCardProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={figureClass}>
      <div
        className={`relative ${aspectClass} w-full overflow-hidden rounded-2xl border border-slate-900/10 dark:border-white/10 bg-slate-100 dark:bg-[#091820]`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0d2730] to-[#1a3c35] p-6 text-center text-white">
            <Wifi className="h-7 w-7 rotate-90 text-[#c3a55c]" aria-hidden="true" />
            <span className="font-serif-display text-lg font-medium">
              {fallbackTitle}
            </span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 text-xs text-slate-600 dark:text-slate-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
