'use client';

import { motion, useReducedMotion } from 'motion/react';

/**
 * Ultra-lightweight scroll reveal using fast compositor-only opacity and small translateY.
 * Keeps older phones and laptops snappy with zero heavy spring physics.
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 10,
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.28,
        delay: Math.min(delay, 0.12),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
