'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { HERO_SLIDER_IMAGES } from '../data/images';
import { getNextSlideIndex } from '../lib/heroSlides';
import HeroBackdrop from './HeroBackdrop';
import HeroPhotoSlider from './HeroPhotoSlider';

const BACKDROP_AUTO_SLIDE_MS = 4600;

/**
 * Renders the Home hero with:
 * 1. An automatically transitioning, subtle personal portrait backdrop (HeroBackdrop).
 * 2. A manual-only foreground portrait showcase (HeroPhotoSlider) that stays on the
 *    primary portrait unless the visitor explicitly switches slides.
 */
export default function HeroStage({ heroContent, identityStrip }) {
  const slides = HERO_SLIDER_IMAGES;
  const total = slides.length;
  const prefersReducedMotion = useReducedMotion();

  const [backdropIndex, setBackdropIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || total <= 1) return undefined;

    const timer = window.setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      setBackdropIndex((prev) => getNextSlideIndex(prev, total));
    }, BACKDROP_AUTO_SLIDE_MS);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, total]);

  const currentBackdropSlide = slides[backdropIndex];

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-slate-200/90 dark:border-slate-800/70"
    >
      {/* Subtle auto-changing personal portrait background */}
      <HeroBackdrop
        slide={currentBackdropSlide}
        activeIndex={backdropIndex}
        durationMs={BACKDROP_AUTO_SLIDE_MS}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-12 pb-14 sm:px-8 sm:pt-16 lg:pt-20 lg:pb-20">
        {/* Asymmetric 2-Column Editorial Split */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Typography & Actions (Server-rendered children) */}
          <div className="lg:col-span-7 space-y-6">{heroContent}</div>

          {/* Right Column: Manual Portrait Showcase (stays on primary photo unless user changes) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <HeroPhotoSlider slides={slides} />
          </div>
        </div>

        {/* Full-Width 4-Column Identity Strip Below Hero Split */}
        {identityStrip}
      </div>
    </section>
  );
}
