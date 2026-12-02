/**
 * Pure helper functions for cycling and normalizing hero slideshow indices.
 * Keeps slideshow state transitions deterministic and unit-testable.
 */

export function normalizeSlideIndex(index, total) {
  if (!Number.isInteger(total) || total <= 0) return 0;
  return ((index % total) + total) % total;
}

export function getNextSlideIndex(currentIndex, total) {
  if (!Number.isInteger(total) || total <= 1) return 0;
  return normalizeSlideIndex(currentIndex + 1, total);
}

export function getPrevSlideIndex(currentIndex, total) {
  if (!Number.isInteger(total) || total <= 1) return 0;
  return normalizeSlideIndex(currentIndex - 1, total);
}

export function getSlideDirection(prevIndex, nextIndex, total, forcedDirection) {
  if (typeof forcedDirection === 'number' && forcedDirection !== 0) {
    return forcedDirection > 0 ? 1 : -1;
  }
  const normalizedPrev = normalizeSlideIndex(prevIndex, total);
  const normalizedNext = normalizeSlideIndex(nextIndex, total);
  if (normalizedNext === normalizedPrev) return 1;
  return normalizedNext > normalizedPrev ? 1 : -1;
}
