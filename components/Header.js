import Link from 'next/link';
import Image from 'next/image';
import Navigation from './Navigation';
import { PROFILE } from '../data/profile';
import { PORTFOLIO_IMAGES } from '../data/images';

/**
 * Consistent sticky header across all six pages.
 * Features Jaydeb Jana's official CEO portrait as the header brand icon alongside clean wordmark,
 * single-line navigation links, theme switcher, and primary CTA.
 */
export default function Header() {
  const brandLogo = PORTFOLIO_IMAGES.brandLogo;

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-slate-200/90 bg-[#F6F8FC]/98 dark:border-slate-800/80 dark:bg-[#070B14]/98 transition-colors duration-200">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Official Main Brand Logo + Single-line Brand Wordmark */}
        <Link
          href="/"
          className="group inline-flex items-center gap-3 whitespace-nowrap shrink-0"
        >
          <span className="relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#050A14] shadow-sm ring-1 ring-sky-500/35 transition-transform duration-150 group-hover:scale-[1.04] dark:ring-sky-400/45">
            <Image
              src={brandLogo.localSrc}
              alt={brandLogo.alt}
              width={80}
              height={80}
              priority
              sizes="40px"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#0B1324] transition-colors group-hover:text-sky-700 dark:text-[#F4F7FB] dark:group-hover:text-sky-300">
            {PROFILE.name}
          </span>
        </Link>

        {/* Zones 2 & 3: Nav Links + Theme Switcher & Primary CTA / Mobile Drawer */}
        <Navigation />
      </div>
    </header>
  );
}
