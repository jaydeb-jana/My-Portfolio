'use client';

import { motion, useReducedMotion } from 'motion/react';

/**
 * Lightweight scroll reveal using compositor-only opacity and transform.
 * Renders immediately without motion when prefers-reduced-motion is active.
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 18,
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.48,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
