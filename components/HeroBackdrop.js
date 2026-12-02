'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

/**
 * Subtle, editorial full-bleed background photo slideshow for the Home Hero section.
 * Framed to the primary above-the-fold hero viewport on mobile (preventing excessive
 * vertical crop distortion) and full-bleed on desktop, using compositor-only opacity +
 * gentle Ken Burns motion with measured dual-theme scrims for crisp readability.
 */
export default function HeroBackdrop({
  slide,
  activeIndex,
  durationMs = 4600,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [failedSrcMap, setFailedSrcMap] = useState({});

  if (!slide) return null;

  const resolvedSrc = failedSrcMap[slide.id] ? slide.remoteSrc : slide.localSrc;
  const kenBurnsDuration = Math.max(durationMs / 1000 + 1.4, 5.4);
  const driftX = activeIndex % 2 === 0 ? -10 : 10;

  const handleImageError = () => {
    if (!failedSrcMap[slide.id] && slide.remoteSrc && slide.remoteSrc !== slide.localSrc) {
      setFailedSrcMap((prev) => ({ ...prev, [slide.id]: true }));
    }
  };

  return (
    <div
      aria-hidden="true"
      data-testid="hero-backdrop-slideshow"
      data-active-slide-id={slide.id}
      data-active-index={activeIndex}
      className="pointer-events-none absolute inset-x-0 top-0 h-[700px] sm:h-[780px] lg:h-full overflow-hidden select-none"
    >
      {/* Crossfading & smoothly drifting personal portrait canvas */}
      <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={slide.id}
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.07, x: -driftX }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 1, scale: 1.01, x: driftX }
          }
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.035 }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0.35, ease: 'easeOut' }
              : {
                  opacity: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
                  scale: { duration: kenBurnsDuration, ease: 'easeOut' },
                  x: { duration: kenBurnsDuration, ease: 'easeInOut' },
                }
          }
          className="absolute inset-0 h-full w-full will-change-transform"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={resolvedSrc}
            alt=""
            width={slide.width}
            height={slide.height}
            loading={activeIndex === 0 ? 'eager' : 'lazy'}
            decoding="async"
            onError={handleImageError}
            className={`h-full w-full object-cover opacity-[0.58] saturate-[0.95] contrast-[1.04] sm:opacity-[0.50] lg:opacity-[0.40] dark:opacity-[0.56] sm:dark:opacity-[0.48] lg:dark:opacity-[0.40] dark:saturate-[0.96] ${
              slide.backdropPosition || 'object-[50%_18%]'
            }`}
          />
        </motion.div>
      </AnimatePresence>

      {/* Measured directional contrast scrim so the portrait shines clearly while text stays crisp */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#F6F8FC]/74 via-[#F6F8FC]/48 to-[#F6F8FC]/24 dark:from-[#070B14]/76 dark:via-[#070B14]/48 dark:to-[#070B14]/26" />

      {/* Top & bottom vertical blend so header & lower page band merge seamlessly */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F6F8FC]/25 via-transparent via-65% to-[#F6F8FC] dark:from-[#070B14]/32 dark:via-transparent dark:via-65% dark:to-[#070B14]" />

      {/* Subtle architectural grid overlay preserved over the atmospheric portrait */}
      <div className="arch-grid-surface absolute inset-0 opacity-20 dark:opacity-20 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_35%,transparent_100%)]" />
    </div>
  );
}
