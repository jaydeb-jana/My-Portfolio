import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  getNextTheme,
  resolveInitialTheme,
} from './themePreference.js';

test('resolveInitialTheme defaults to light when browser cannot detect dark scheme', () => {
  assert.equal(DEFAULT_THEME, 'light');
  assert.equal(resolveInitialTheme(null, false), 'light');
  assert.equal(resolveInitialTheme(undefined, false), 'light');
  assert.equal(resolveInitialTheme('', undefined), 'light');
  assert.equal(resolveInitialTheme('invalid', null), 'light');
});

test('resolveInitialTheme follows device system dark preference when no saved override exists', () => {
  assert.equal(resolveInitialTheme(null, true), 'dark');
  assert.equal(resolveInitialTheme(undefined, true), 'dark');
  assert.equal(resolveInitialTheme('', true), 'dark');
  assert.equal(resolveInitialTheme(null, false), 'light');
});

test('resolveInitialTheme respects explicit saved user preference over device theme', () => {
  assert.equal(resolveInitialTheme('light', true), 'light');
  assert.equal(resolveInitialTheme('dark', false), 'dark');
  assert.equal(resolveInitialTheme('light', false), 'light');
  assert.equal(resolveInitialTheme('dark', true), 'dark');
});

test('getNextTheme toggles cleanly between light and dark', () => {
  assert.equal(getNextTheme('dark'), 'light');
  assert.equal(getNextTheme('light'), 'dark');
  assert.ok(THEME_STORAGE_KEY.length > 0);
});
