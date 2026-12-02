'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeProvider';

/**
 * Accessible Light/Dark theme toggle button with crisp icon and label state.
 */
export default function ThemeToggle({ showLabel = false, className = '' }) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted && theme === 'dark';
  const isLight = !isDark;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      aria-pressed={isLight}
      title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
      className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-slate-300/90 bg-white/95 px-2.5 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-sky-600/60 hover:text-sky-700 dark:border-slate-700/80 dark:bg-[#0D1424] dark:text-[#F4F7FB] dark:hover:border-sky-400/60 dark:hover:text-sky-300 ${className}`}
    >
      {isLight ? (
        <Moon className="h-4 w-4 text-slate-700" aria-hidden="true" />
      ) : (
        <Sun className="h-4 w-4 text-sky-400" aria-hidden="true" />
      )}
      {showLabel && (
        <span>{isLight ? 'Dark Mode' : 'Light Mode'}</span>
      )}
    </button>
  );
}
