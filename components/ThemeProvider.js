'use client';

import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from 'react';
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  getNextTheme,
  resolveInitialTheme,
} from '../lib/themePreference';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const ThemeContext = createContext({
  theme: DEFAULT_THEME,
  mounted: false,
  toggleTheme: () => {},
  setTheme: () => {},
});

function applyThemeToDocument(theme) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  root.setAttribute('data-theme', theme);
  root.style.colorScheme = theme;
}

function readStoredTheme() {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function readSystemPrefersDark() {
  try {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches === true;
  } catch {
    return false;
  }
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(DEFAULT_THEME);
  const [mounted, setMounted] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const saved = readStoredTheme();
    const systemPrefersDark = readSystemPrefersDark();
    const resolved = resolveInitialTheme(saved, systemPrefersDark);
    setThemeState(resolved);
    applyThemeToDocument(resolved);
    setMounted(true);

    const handleStorage = (event) => {
      if (event.key === THEME_STORAGE_KEY) {
        const synced = resolveInitialTheme(event.newValue, readSystemPrefersDark());
        setThemeState(synced);
        applyThemeToDocument(synced);
      }
    };

    let mediaQuery = null;
    const handleSystemThemeChange = (event) => {
      // Only auto-switch with device theme when the user has not manually pinned a choice
      if (readStoredTheme() === null) {
        const nextTheme = resolveInitialTheme(null, Boolean(event.matches));
        setThemeState(nextTheme);
        applyThemeToDocument(nextTheme);
      }
    };

    window.addEventListener('storage', handleStorage);
    if (typeof window.matchMedia === 'function') {
      mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      if (typeof mediaQuery.addEventListener === 'function') {
        mediaQuery.addEventListener('change', handleSystemThemeChange);
      } else if (typeof mediaQuery.addListener === 'function') {
        mediaQuery.addListener(handleSystemThemeChange);
      }
    }

    return () => {
      window.removeEventListener('storage', handleStorage);
      if (mediaQuery) {
        if (typeof mediaQuery.removeEventListener === 'function') {
          mediaQuery.removeEventListener('change', handleSystemThemeChange);
        } else if (typeof mediaQuery.removeListener === 'function') {
          mediaQuery.removeListener(handleSystemThemeChange);
        }
      }
    };
  }, []);

  const setTheme = (nextTheme) => {
    const resolved = resolveInitialTheme(nextTheme, readSystemPrefersDark());
    setThemeState(resolved);
    applyThemeToDocument(resolved);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, resolved);
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  };

  const toggleTheme = () => {
    setTheme(getNextTheme(theme));
  };

  return (
    <ThemeContext.Provider value={{ theme, mounted, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
