import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import HeroStage from './HeroStage';

export default function Hero() {
  const heroContent = (
    <>
      <div className="space-y-4">
        <div className="space-y-1">
          <p className="font-display text-base font-semibold tracking-tight text-[#0B1324] dark:text-[#F4F7FB] sm:text-lg">
            {PROFILE.name}
          </p>
          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-semibold text-sky-800 dark:text-sky-300">
            <span>{PROFILE.role}</span>
            <span className="text-slate-500 dark:text-slate-500" aria-hidden="true">/</span>
            <span className="text-[#1E293B] dark:text-[#CBD5E1]">
              Founder &amp; CEO at {PROFILE.company}
            </span>
          </p>
        </div>

        <h1
          id="hero-heading"
          className="font-display text-[2.25rem] font-bold leading-[1.1] tracking-tight text-[#070D1A] dark:text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
        >
          {PROFILE.heroHeadline}
        </h1>
      </div>

      <p className="max-w-xl text-base font-medium leading-relaxed text-[#18263C] dark:text-[#E2E8F0] sm:text-[1.0625rem] sm:leading-[1.7]">
        {PROFILE.heroDescription}
      </p>

      {/* Primary & Secondary CTAs */}
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Link
          href="/projects/"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0B1324] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-sm transition-colors duration-150 hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300"
        >
          Explore My Projects
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        <Link
          href="/contact/"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-slate-300/95 bg-white/95 px-6 py-3 text-sm font-semibold text-[#0B1324] whitespace-nowrap shrink-0 backdrop-blur-xs transition-colors duration-150 hover:border-sky-600 hover:bg-white hover:text-sky-700 dark:border-slate-700/80 dark:bg-[#0D1424]/92 dark:text-[#F4F7FB] dark:hover:border-sky-400/60 dark:hover:text-sky-300"
        >
          Get In Touch
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Quiet Location & Company Anchor */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 text-xs font-semibold text-[#29384F] dark:text-[#CBD5E1]">
        <a
          href={PROFILE.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 hover:text-[#0B1324] dark:hover:text-[#F4F7FB] transition-colors"
        >
          <MapPin className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400/90" aria-hidden="true" />
          <span>{PROFILE.locationShort}</span>
        </a>
        <span aria-hidden="true" className="hidden sm:inline text-slate-400 dark:text-slate-600">·</span>
        <a
          href={PROFILE.companyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 hover:text-sky-700 dark:hover:text-sky-400 transition-colors"
        >
          <span>{PROFILE.company}</span>
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </>
  );

  const identityStrip = (
    <div className="mt-14 grid grid-cols-1 gap-6 border-t border-slate-200/90 pt-8 dark:border-slate-800/80 sm:grid-cols-2 lg:grid-cols-4">
      <div className="space-y-1">
        <p className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">Identity</p>
        <p className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
          Developer &amp; Builder
        </p>
      </div>
      <div className="space-y-1">
        <p className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">Leadership</p>
        <p className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
          Founder &amp; CEO, Arventa Ventures
        </p>
      </div>
      <div className="space-y-1">
        <p className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">Based In</p>
        <p className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
          Contai, West Bengal, India
        </p>
      </div>
      <div className="space-y-1">
        <p className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">Direct Channel</p>
        <a
          href={`mailto:${PROFILE.email}`}
          className="font-display text-sm font-semibold text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300 transition-colors break-all"
        >
          {PROFILE.email}
        </a>
      </div>
    </div>
  );

  return <HeroStage heroContent={heroContent} identityStrip={identityStrip} />;
}
