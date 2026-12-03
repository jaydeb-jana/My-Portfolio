'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ImageOff } from 'lucide-react';

/**
 * High-performance local WebP image component.
 * Serves strictly self-hosted local /public/images/*.webp assets with
 * clean architectural fallback if an asset ever fails to decode.
 */
export default function PortfolioImage({
  image,
  className = '',
  imgClassName = '',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  fit = 'cover',
}) {
  const [hasError, setHasError] = useState(false);

  if (!image) {
    return null;
  }

  const fitClass = fit === 'contain' ? 'object-contain' : 'object-cover';

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={image.alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-slate-100 text-center p-6 border border-slate-200 dark:bg-[#0F172A] dark:border-slate-800/80 ${image.aspectClass || 'aspect-[4/3]'} ${className}`}
      >
        <div className="arch-grid-surface absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative z-10 flex flex-col items-center gap-3 max-w-xs">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-slate-200 text-sky-700 dark:bg-slate-900/90 dark:border-slate-700/60 dark:text-sky-400">
            <ImageOff className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="text-sm font-medium text-[#0B1324] dark:text-slate-200">
            {image.caption || 'Jaydeb Jana'}
          </p>
          <p className="text-xs text-[#5C6E89] dark:text-slate-400">
            Image preview currently unavailable
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-slate-100 dark:bg-[#0D1424] ${image.aspectClass || ''} ${className}`}
    >
      <Image
        src={image.localSrc}
        alt={image.alt}
        width={image.width}
        height={image.height}
        priority={priority}
        loading={priority ? undefined : 'lazy'}
        sizes={sizes}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full ${fitClass} ${image.objectPosition || 'object-center'} ${imgClassName}`}
      />
    </div>
  );
}
