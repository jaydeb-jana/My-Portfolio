/**
 * Pure theme resolution & persistence helpers for Jaydeb Jana Personal Portfolio.
 *
 * Theme priority:
 * 1. Explicit user choice saved in localStorage ('light' or 'dark')
 * 2. Device / browser color-scheme preference (prefers-color-scheme: dark -> 'dark', light -> 'light')
 * 3. Fallback default when browser cannot detect system theme -> 'light'
 */

export const THEME_STORAGE_KEY = 'jaydeb-portfolio-theme';
export const DEFAULT_THEME = 'light';

export function resolveInitialTheme(storedValue, systemPrefersDark = false) {
  if (storedValue === 'light' || storedValue === 'dark') {
    return storedValue;
  }
  if (systemPrefersDark === true) {
    return 'dark';
  }
  return DEFAULT_THEME;
}

export function getNextTheme(currentTheme) {
  return currentTheme === 'light' ? 'dark' : 'light';
}
