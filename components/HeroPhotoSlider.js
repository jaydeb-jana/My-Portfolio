'use client';

import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDER_IMAGES } from '../data/images';
import {
  getNextSlideIndex,
  getPrevSlideIndex,
  getSlideDirection,
  normalizeSlideIndex,
} from '../lib/heroSlides';
import TiltCard from './TiltCard';

const slideVariants = {
  enter: (direction) => ({
    x: direction >= 0 ? '100%' : '-100%',
    opacity: 0.35,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction >= 0 ? '-100%' : '100%',
    opacity: 0.35,
  }),
};

/**
 * Manual-control portrait gallery card for the Home hero.
 * Always remains on the primary portrait (01 / 05) unless the user manually
 * changes slides via arrows, bottom indicator bars, touch swipe, or keyboard.
 */
export default function HeroPhotoSlider({ slides = HERO_SLIDER_IMAGES }) {
  const total = slides.length;
  const prefersReducedMotion = useReducedMotion();

  const [[activeIndex, direction], setSlideState] = useState([0, 1]);
  const [failedSrcMap, setFailedSrcMap] = useState({});
  const touchStartXRef = useRef(null);

  const goToSlide = useCallback(
    (nextIndex, forcedDirection) => {
      setSlideState(([prevIndex]) => {
        const normalized = normalizeSlideIndex(nextIndex, total);
        if (normalized === prevIndex) return [prevIndex, 1];
        const dir = getSlideDirection(prevIndex, normalized, total, forcedDirection);
        return [normalized, dir];
      });
    },
    [total]
  );

  const nextSlide = useCallback(() => {
    setSlideState(([prevIndex]) => [getNextSlideIndex(prevIndex, total), 1]);
  }, [total]);

  const prevSlide = useCallback(() => {
    setSlideState(([prevIndex]) => [getPrevSlideIndex(prevIndex, total), -1]);
  }, [total]);

  const currentSlide = slides[activeIndex];
  const resolvedSrc = failedSrcMap[currentSlide.id]
    ? currentSlide.remoteSrc
    : currentSlide.localSrc;

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      nextSlide();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      prevSlide();
    }
  };

  const handleTouchStart = (event) => {
    if (event.touches && event.touches.length > 0) {
      touchStartXRef.current = event.touches[0].clientX;
    }
  };

  const handleTouchEnd = (event) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches?.[0]?.clientX;
    if (typeof endX === 'number') {
      const deltaX = endX - touchStartXRef.current;
      if (Math.abs(deltaX) > 42) {
        if (deltaX < 0) {
          nextSlide();
        } else {
          prevSlide();
        }
      }
    }
    touchStartXRef.current = null;
  };

  const handleImageError = (slide) => {
    if (!failedSrcMap[slide.id] && slide.remoteSrc && slide.remoteSrc !== slide.localSrc) {
      setFailedSrcMap((prev) => ({ ...prev, [slide.id]: true }));
    }
  };

  return (
    <div
      className="relative w-full max-w-[390px]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Jaydeb Jana portrait gallery slider"
      data-testid="hero-portrait-slider"
      data-active-index={activeIndex}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Subtle architectural frame plate */}
      <div
        aria-hidden="true"
        className="absolute -right-2.5 -bottom-2.5 h-full w-full rounded-2xl border border-slate-300/85 bg-white/80 dark:border-slate-800/90 dark:bg-[#0B1120]/75"
      />

      <TiltCard
        maxTilt={4}
        className="relative overflow-hidden rounded-2xl border border-slate-200/95 bg-white surface-shadow dark:border-slate-700/75 dark:bg-[#0D1424]"
      >
        {/* Sliding Portrait Viewport */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#050A14]">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={currentSlide.id}
              custom={direction}
              variants={slideVariants}
              initial={prefersReducedMotion ? { opacity: 0 } : 'enter'}
              animate={prefersReducedMotion ? { opacity: 1 } : 'center'}
              exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
              transition={
                prefersReducedMotion
                  ? { duration: 0.2 }
                  : {
                      x: { type: 'spring', stiffness: 260, damping: 30, mass: 0.9 },
                      opacity: { duration: 0.32, ease: 'easeOut' },
                    }
              }
              className="absolute inset-0 h-full w-full"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={resolvedSrc}
                alt={currentSlide.alt}
                width={currentSlide.width}
                height={currentSlide.height}
                loading={activeIndex === 0 ? 'eager' : 'lazy'}
                decoding="async"
                onError={() => handleImageError(currentSlide)}
                className={`h-full w-full select-none ${
                  currentSlide.fit === 'contain'
                    ? 'object-contain bg-[#050A14] p-2'
                    : `object-cover ${currentSlide.objectPosition || 'object-top'}`
                }`}
              />
            </motion.div>
          </AnimatePresence>

          {/* Top-Left Slide Counter Only (Play/Pause button removed) */}
          <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-3.5 pt-3.5 pointer-events-none">
            <span
              className="rounded-md bg-[#050810]/72 px-2.5 py-1 font-mono text-[11px] font-medium tabular-nums text-[#F4F7FB] backdrop-blur-sm"
              aria-live="polite"
            >
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>

          {/* Left / Right Slide Arrows */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous portrait slide"
            className="absolute left-3 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#050810]/65 text-white backdrop-blur-sm transition-colors hover:border-sky-400/70 hover:bg-[#050810]/90"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next portrait slide"
            className="absolute right-3 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#050810]/65 text-white backdrop-blur-sm transition-colors hover:border-sky-400/70 hover:bg-[#050810]/90"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Bottom Scrim Caption + Manual Slide Indicator Bars */}
          <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#050810]/95 via-[#050810]/72 to-transparent px-5 pt-14 pb-4">
            <p className="font-display text-sm font-semibold text-[#F4F7FB]">
              {currentSlide.slideTitle}
            </p>
            <p className="text-xs text-[#CBD5E1]">{currentSlide.slideSubtitle}</p>

            {/* Interactive Slide Indicators */}
            <div
              className="mt-3 flex items-center gap-1.5"
              role="tablist"
              aria-label="Choose portrait slide"
            >
              {slides.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View slide ${idx + 1}: ${slide.slideSubtitle}`}
                    onClick={() => goToSlide(idx)}
                    className="group relative h-6 flex-1 flex items-center focus-visible:outline-sky-400"
                  >
                    <span
                      className={`block h-1 w-full rounded-full transition-colors duration-200 ${
                        isActive
                          ? 'bg-sky-400'
                          : 'bg-white/25 group-hover:bg-white/45'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </TiltCard>
    </div>
  );
}
