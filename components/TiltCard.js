'use client';

import { useRef, useState } from 'react';

/**
 * Tasteful, performance-friendly CSS 3D perspective tilt wrapper.
 * Automatically stays static on touch/coarse devices and respects prefers-reduced-motion.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 4.5,
  glow = true,
}) {
  const cardRef = useRef(null);
  const [transformStyle, setTransformStyle] = useState('rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  const [sheen, setSheen] = useState({ x: 50, y: 50, opacity: 0 });

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const node = cardRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);

    setTransformStyle(
      `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01, 1.01, 1.01)`
    );
    setSheen({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handlePointerLeave = () => {
    setTransformStyle('rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setSheen((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div className="perspective-stage">
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ transform: transformStyle }}
        className={`tilt-card-surface relative ${className}`}
      >
        {glow && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200"
            style={{
              opacity: sheen.opacity,
              background: `radial-gradient(420px circle at ${sheen.x}% ${sheen.y}%, rgba(56, 189, 248, 0.11), transparent 62%)`,
            }}
          />
        )}
        {children}
      </div>
    </div>
  );
}
