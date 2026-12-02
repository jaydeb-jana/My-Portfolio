'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { ABOUT_GALLERY_IMAGES } from '../data/images';
import PortfolioImage from './PortfolioImage';
import TiltCard from './TiltCard';

/**
 * Balanced editorial personal photography gallery for the About page
 * with keyboard- and mouse-accessible fullscreen Lightbox.
 * Uses a 6-column desktop layout (3 portrait frames on row 1, 2 balanced frames on row 2)
 * so there is never an awkward trailing blank slot.
 */
export default function AboutGallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % ABOUT_GALLERY_IMAGES.length);
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === 0 ? ABOUT_GALLERY_IMAGES.length - 1 : prev - 1
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const activeImage = activeIndex !== null ? ABOUT_GALLERY_IMAGES[activeIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
        {ABOUT_GALLERY_IMAGES.map((img, idx) => {
          const isSecondRowWide = idx >= 3;
          const colSpanClass = isSecondRowWide
            ? 'sm:col-span-1 lg:col-span-3'
            : idx === 2
              ? 'sm:col-span-2 lg:col-span-2'
              : 'sm:col-span-1 lg:col-span-2';
          const aspectClass = isSecondRowWide
            ? 'aspect-[4/3] sm:aspect-[4/3]'
            : 'aspect-[4/5]';

          return (
            <div key={img.id} className={colSpanClass}>
              <TiltCard
                maxTilt={3.5}
                className="group h-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white surface-shadow transition-colors hover:border-sky-600/45 dark:border-slate-800/90 dark:bg-[#0D1424] dark:hover:border-sky-400/45"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View full photograph: ${img.caption}`}
                  className="block w-full text-left"
                >
                  <div className="relative overflow-hidden bg-[#060A13]">
                    <PortfolioImage
                      image={img}
                      sizes={
                        isSecondRowWide
                          ? '(max-width: 640px) 92vw, 48vw'
                          : '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw'
                      }
                      className={`w-full ${aspectClass}`}
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#050810]/72 text-[#F4F7FB] backdrop-blur-sm opacity-90 transition-all duration-200 group-hover:border-sky-400/70 group-hover:bg-sky-500 group-hover:text-[#06101F]"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-slate-200/80 px-4 py-3.5 dark:border-slate-800/80">
                    <span className="truncate text-xs font-medium text-[#0B1324] dark:text-[#DCE4F0]">
                      {img.caption}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#5C6E89] dark:text-[#7B8AA3]">
                      0{idx + 1} / 0{ABOUT_GALLERY_IMAGES.length}
                    </span>
                  </div>
                </button>
              </TiltCard>
            </div>
          );
        })}
      </div>

      {/* Fullscreen Accessible Lightbox */}
      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photograph viewer: ${activeImage.caption}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 sm:p-8 backdrop-blur-md"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative flex w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0B1220] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-3.5">
              <p className="text-sm font-medium text-[#F4F7FB]">
                {activeImage.caption}
                <span className="ml-2 font-mono text-xs tabular-nums text-[#9AA6BC]">
                  ({activeIndex + 1} / {ABOUT_GALLERY_IMAGES.length})
                </span>
              </p>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photograph viewer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-[#111B2E] text-[#F4F7FB] hover:border-sky-400/60"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex max-h-[72vh] items-center justify-center bg-[#060A13] p-4">
              <PortfolioImage
                image={activeImage}
                fit="contain"
                sizes="90vw"
                className="max-h-[66vh] w-auto max-w-full bg-transparent dark:bg-transparent"
                imgClassName="max-h-[66vh] w-auto object-contain"
              />
            </div>

            <div className="flex items-center justify-between border-t border-slate-800/80 px-5 py-3.5">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === 0 ? ABOUT_GALLERY_IMAGES.length - 1 : prev - 1
                  )
                }
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#111B2E] px-3.5 py-2 text-xs font-semibold text-[#F4F7FB] hover:border-sky-400/60"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % ABOUT_GALLERY_IMAGES.length)
                }
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#111B2E] px-3.5 py-2 text-xs font-semibold text-[#F4F7FB] hover:border-sky-400/60"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
