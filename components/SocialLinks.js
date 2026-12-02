import { ArrowUpRight } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/profile';
import TiltCard from './TiltCard';

/**
 * Reusable official social profile showcase using Font Awesome brand icons.
 */
export default function SocialLinks({ variant = 'cards', includeCompany = true }) {
  const items = includeCompany
    ? SOCIAL_LINKS
    : SOCIAL_LINKS.filter((item) => item.id !== 'company');

  if (variant === 'compact') {
    return (
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        {items.map((social) => (
          <a
            key={social.id}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#1E293B] hover:text-sky-700 dark:text-[#DCE4F0] dark:hover:text-sky-400 transition-colors"
          >
            <i className={`${social.iconClass} text-sm text-sky-700 dark:text-sky-400`} aria-hidden="true" />
            <span>{social.label}</span>
            <ArrowUpRight
              className="h-4 w-4 text-[#5C6E89] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-700 dark:text-[#7B8AA3] dark:group-hover:text-sky-400"
              aria-hidden="true"
            />
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((social) => (
        <TiltCard
          key={social.id}
          maxTilt={4}
          className="h-full rounded-xl border border-slate-200/90 bg-white surface-shadow hover:border-sky-600/45 dark:border-slate-800/90 dark:bg-[#0D1424] dark:hover:border-sky-400/40"
        >
          <a
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full flex-col justify-between p-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#EFF4FA] text-sky-700 dark:bg-[#121C30] dark:text-sky-400">
                  <i className={`${social.iconClass} text-lg`} aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#5C6E89] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-700 dark:text-[#7B8AA3] dark:group-hover:text-sky-400"
                  aria-hidden="true"
                />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-base font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                  {social.label}
                </h3>
                <p className="font-mono text-xs text-sky-700 dark:text-sky-400/90 break-all">
                  {social.handle}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6]">
                {social.description}
              </p>
            </div>
            <p className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800/80 text-xs font-medium text-[#1E293B] group-hover:text-sky-700 dark:text-[#DCE4F0] dark:group-hover:text-sky-300 transition-colors">
              Open official profile
            </p>
          </a>
        </TiltCard>
      ))}
    </div>
  );
}
