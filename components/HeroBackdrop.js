'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

/**
 * Feather-light editorial background photo crossfade for the Home Hero section.
 * Uses strictly local compressed WebP assets and pure opacity crossfading (zero heavy
 * full-bleed scale/translate repaints or permanent will-change layers) so older phones
 * and laptops stay cool and responsive.
 */
export default function HeroBackdrop({ slide, activeIndex }) {
  const prefersReducedMotion = useReducedMotion();

  if (!slide) return null;

  return (
    <div
      aria-hidden="true"
      data-testid="hero-backdrop-slideshow"
      data-active-slide-id={slide.id}
      data-active-index={activeIndex}
      className="pointer-events-none absolute inset-x-0 top-0 h-[700px] sm:h-[780px] lg:h-full overflow-hidden select-none"
    >
      {/* Pure opacity crossfade of compressed local WebP portrait */}
      <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.2 : 0.85,
            ease: 'easeOut',
          }}
          className="absolute inset-0 h-full w-full"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slide.localSrc}
            alt=""
            width={slide.width}
            height={slide.height}
            loading={activeIndex === 0 ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={activeIndex === 0 ? 'high' : 'low'}
            className={`h-full w-full object-cover opacity-[0.55] sm:opacity-[0.48] lg:opacity-[0.38] dark:opacity-[0.52] sm:dark:opacity-[0.46] lg:dark:opacity-[0.38] ${
              slide.backdropPosition || 'object-[50%_18%]'
            }`}
          />
        </motion.div>
      </AnimatePresence>

      {/* Measured directional contrast scrim so the portrait shines while text stays crisp */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#F6F8FC]/76 via-[#F6F8FC]/50 to-[#F6F8FC]/25 dark:from-[#070B14]/78 dark:via-[#070B14]/50 dark:to-[#070B14]/28" />

      {/* Top & bottom vertical blend so header & lower page band merge seamlessly */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F6F8FC]/25 via-transparent via-65% to-[#F6F8FC] dark:from-[#070B14]/32 dark:via-transparent dark:via-65% dark:to-[#070B14]" />

      {/* Subtle architectural grid overlay */}
      <div className="arch-grid-surface absolute inset-0 opacity-18 dark:opacity-18" />
    </div>
  );
}
