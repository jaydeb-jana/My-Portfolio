'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { NAV_ITEMS, PROFILE, SOCIAL_LINKS } from '../data/profile';
import { PORTFOLIO_IMAGES } from '../data/images';

/**
 * Consistent editorial footer across all six pages with dynamically generated current year.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();
  const brandLogo = PORTFOLIO_IMAGES.brandLogo;

  return (
    <footer className="border-t border-slate-200/90 bg-[#EBF0F7] text-[#3B4C66] dark:border-slate-800/80 dark:bg-[#050810] dark:text-[#A2B0C6] transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-12">
          {/* Identity Column */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 font-display text-xl font-bold tracking-tight text-[#0B1324] dark:text-[#F4F7FB]"
            >
              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full">
                <Image
                  src={brandLogo.localSrc}
                  alt={brandLogo.alt}
                  width={512}
                  height={512}
                  quality={100}
                  sizes="256px"
                  referrerPolicy="no-referrer"
                  className="h-full w-full rounded-full object-contain drop-shadow-[0_2px_6px_rgba(2,132,199,0.22)]"
                />
              </span>
              <span>{PROFILE.name}</span>
            </Link>

            <div className="space-y-1 text-sm">
              <p className="text-[#0B1324] dark:text-[#DCE4F0] font-medium">
                Personal Developer Portfolio
              </p>
              <p>{PROFILE.position}</p>
            </div>
            <div className="pt-2 space-y-2.5 text-sm">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-[#0B1324] hover:text-sky-700 dark:text-[#DCE4F0] dark:hover:text-sky-400 transition-colors break-all"
              >
                <Mail className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
              <div>
                <a
                  href={PROFILE.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 text-[#475569] hover:text-sky-700 dark:text-[#9AA6BC] dark:hover:text-sky-400 transition-colors"
                >
                  <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Site Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-0.5 text-[#3B4C66] hover:text-[#0B1324] dark:text-[#A2B0C6] dark:hover:text-[#F4F7FB] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Profiles Column */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
              Official Profiles
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 py-0.5 text-[#3B4C66] hover:text-[#0B1324] dark:text-[#A2B0C6] dark:hover:text-[#F4F7FB] transition-colors"
                  >
                    <span>{social.label}</span>
                    <span className="text-[#64748B] dark:text-[#7B8AA3]" aria-hidden="true">·</span>
                    <span className="text-xs text-[#5C6E89] group-hover:text-sky-700 dark:text-[#7B8AA3] dark:group-hover:text-sky-400 transition-colors">
                      {social.handle}
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#5C6E89] group-hover:text-sky-700 dark:text-[#7B8AA3] dark:group-hover:text-sky-400 transition-colors"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 flex flex-col gap-3 border-t border-slate-300/80 pt-7 text-xs text-[#5C6E89] dark:border-slate-800/80 dark:text-[#7B8AA3] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {PROFILE.name}. All rights reserved.
          </p>
          <p className="flex flex-wrap items-center gap-2">
            <span>{PROFILE.position}</span>
            <span aria-hidden="true">·</span>
            <Link
              href="/privacy-policy/"
              className="hover:text-[#0B1324] dark:hover:text-[#F4F7FB] transition-colors"
            >
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
