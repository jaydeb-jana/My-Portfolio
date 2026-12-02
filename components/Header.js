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
  const ceoImage = PORTFOLIO_IMAGES.corporateFounder;

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-slate-200/90 bg-[#F6F8FC]/95 dark:border-slate-800/80 dark:bg-[#070B14]/95 transition-colors duration-200">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Brand Icon (CEO Portrait) + Single-line Brand Wordmark */}
        <Link
          href="/"
          className="group inline-flex items-center gap-3 whitespace-nowrap shrink-0"
        >
          <span className="relative flex h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-sky-600/35 bg-[#050A14] shadow-sm ring-1 ring-slate-900/5 transition-transform duration-150 group-hover:scale-[1.04] dark:border-sky-400/40 dark:ring-white/10">
            <Image
              src={ceoImage.localSrc}
              alt="Jaydeb Jana — CEO of Arventa Ventures"
              width={72}
              height={72}
              priority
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
