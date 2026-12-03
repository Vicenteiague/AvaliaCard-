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
        className={`relative ${aspectClass} w-full overflow-hidden rounded-2xl border border-zinc-900/10 dark:border-white/[0.08] bg-zinc-100 dark:bg-[#0c0d12]`}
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
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0d0e14] to-[#171926] p-6 text-center text-white">
            <Wifi
              className="h-7 w-7 rotate-90 text-indigo-400"
              aria-hidden="true"
            />
            <span className="font-serif-accent text-xl">{fallbackTitle}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
