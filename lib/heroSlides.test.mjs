import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getNextSlideIndex,
  getPrevSlideIndex,
  getSlideDirection,
  normalizeSlideIndex,
} from './heroSlides.js';

test('normalizeSlideIndex wraps positive and negative indices cleanly', () => {
  assert.equal(normalizeSlideIndex(0, 5), 0);
  assert.equal(normalizeSlideIndex(5, 5), 0);
  assert.equal(normalizeSlideIndex(7, 5), 2);
  assert.equal(normalizeSlideIndex(-1, 5), 4);
  assert.equal(normalizeSlideIndex(2, 0), 0);
});

test('getNextSlideIndex and getPrevSlideIndex advance cyclically', () => {
  assert.equal(getNextSlideIndex(0, 5), 1);
  assert.equal(getNextSlideIndex(4, 5), 0);
  assert.equal(getPrevSlideIndex(0, 5), 4);
  assert.equal(getPrevSlideIndex(3, 5), 2);
  assert.equal(getNextSlideIndex(0, 1), 0);
});

test('getSlideDirection infers forward/backward direction and honors forced direction', () => {
  assert.equal(getSlideDirection(1, 3, 5), 1);
  assert.equal(getSlideDirection(3, 1, 5), -1);
  assert.equal(getSlideDirection(4, 0, 5, 1), 1);
  assert.equal(getSlideDirection(0, 4, 5, -1), -1);
});
