'use client';

import { useEffect, useRef } from 'react';

/**
 * Ultra-lightweight 3D hover tilt wrapper with ZERO React state re-renders.
 * Runs exclusively on desktop fine mouse pointers via requestAnimationFrame and stays
 * completely idle on phones, tablets, and reduced-motion devices to keep old hardware fast.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 4,
}) {
  const cardRef = useRef(null);
  const rafRef = useRef(null);
  const canHoverRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    canHoverRef.current = finePointer.matches && !reducedMotion.matches;

    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerMove = (event) => {
    if (!canHoverRef.current || event.pointerType === 'touch') return;
    const node = cardRef.current;
    if (!node) return;

    const clientX = event.clientX;
    const clientY = event.clientY;

    if (rafRef.current) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (clientX - rect.left) / rect.width;
      const py = (clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * (maxTilt * 2);
      const rotateX = (0.5 - py) * (maxTilt * 2);
      node.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.008, 1.008, 1)`;
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const node = cardRef.current;
    if (node) {
      node.style.transform = '';
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`tilt-card-surface relative ${className}`}
    >
      {children}
    </div>
  );
}
