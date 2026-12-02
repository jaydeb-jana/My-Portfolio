'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/profile';
import ThemeToggle from './ThemeToggle';

function normalizePath(path) {
  if (!path || path === '/') return '/';
  return `/${path.replace(/^\/|\/$/g, '')}/`;
}

export default function Navigation() {
  const pathname = usePathname();
  const [openPathname, setOpenPathname] = useState(null);
  const prefersReducedMotion = useReducedMotion();
  const currentPath = normalizePath(pathname);
  const mobileOpen = openPathname === pathname;

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenPathname(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      {/* Zone 2: Desktop Navigation Links */}
      <nav
        aria-label="Primary navigation"
        className="hidden lg:flex items-center gap-5 xl:gap-6"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = currentPath === normalizePath(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                isActive
                  ? 'text-[#0B1324] dark:text-[#F4F7FB]'
                  : 'text-[#475569] hover:text-[#0B1324] dark:text-[#A2B0C6] dark:hover:text-[#F4F7FB]'
              }`}
            >
              {item.label}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-sky-600 dark:bg-sky-400"
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Zone 3: Theme Toggle + Desktop Primary Action + Mobile Menu Trigger */}
      <div className="flex items-center gap-2.5 shrink-0">
        <ThemeToggle className="h-10 w-10 px-0" />

        <Link
          href="/contact/"
          className="hidden lg:inline-flex items-center gap-1.5 rounded-lg bg-[#0B1324] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300"
        >
          Get in Touch
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        <button
          type="button"
          onClick={() => setOpenPathname((prev) => (prev === pathname ? null : pathname))}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-300/90 bg-white text-[#0B1324] transition-colors hover:border-sky-600/60 dark:border-slate-700/70 dark:bg-[#0D1424] dark:text-[#F4F7FB] dark:hover:border-sky-400/60"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 z-40 border-b border-slate-200 bg-[#F6F8FC] dark:border-slate-800/90 dark:bg-[#070B14] lg:hidden shadow-2xl"
          >
            <nav aria-label="Mobile navigation" className="mx-auto max-w-6xl px-5 py-5">
              <ul className="flex flex-col divide-y divide-slate-200/90 dark:divide-slate-800/70">
                {NAV_ITEMS.map((item) => {
                  const isActive = currentPath === normalizePath(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpenPathname(null)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex min-h-[48px] items-center justify-between py-3 text-base font-medium transition-colors ${
                          isActive
                            ? 'text-sky-700 dark:text-sky-400'
                            : 'text-[#1E293B] hover:text-sky-700 dark:text-[#DCE4F0] dark:hover:text-sky-300'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="text-xs font-mono text-sky-700 dark:text-sky-400">
                            Current
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800/80 flex flex-col gap-3">
                <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-[#0D1424]">
                  <span className="text-xs font-medium text-[#475569] dark:text-[#A2B0C6]">
                    Appearance
                  </span>
                  <ThemeToggle showLabel className="min-h-[36px] px-3" />
                </div>

                <Link
                  href="/contact/"
                  onClick={() => setOpenPathname(null)}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#0B1324] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300"
                >
                  Get in Touch
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-center text-xs text-[#5C6E89] hover:text-sky-700 dark:text-[#9AA6BC] dark:hover:text-sky-300 py-1"
                >
                  {PROFILE.email}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
