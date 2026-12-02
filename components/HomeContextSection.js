import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { HOME_AI_FAQ, HOME_CONTEXT_SUMMARY } from '../data/profile';

/**
 * Semantic Entity Context & FAQ block on the Home page.
 * Renders clean, readable verified facts in the static HTML DOM so both human readers,
 * Google Search, and AI search assistants can accurately understand Jaydeb Jana and his work.
 */
export default function HomeContextSection() {
  return (
    <section
      aria-labelledby="context-heading"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left Column: Structured Profile Context Summary */}
        <div className="lg:col-span-5 space-y-6">
          <SectionHeading
            id="context-heading"
            index="07"
            eyebrow="Overview & Quick Facts"
            title="About Jaydeb Jana — Verified Summary."
            className="max-w-none"
          />

          <p className="text-[15px] leading-[1.75] text-[#3B4C66] dark:text-[#A2B0C6] sm:text-base">
            {HOME_CONTEXT_SUMMARY.lead}
          </p>

          <dl className="divide-y divide-slate-200/90 border-y border-slate-200/90 dark:divide-slate-800/80 dark:border-slate-800/80">
            {HOME_CONTEXT_SUMMARY.highlights.map((row) => (
              <div key={row.label} className="py-4 space-y-1">
                <dt className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">
                  {row.label}
                </dt>
                <dd className="text-sm font-medium leading-relaxed text-[#0B1324] dark:text-[#DCE4F0]">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Column: Semantic Frequently Asked Questions (All answers visible in HTML for SEO/AI) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-lg font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
              Frequently Asked Questions
            </h3>
            <Link
              href="/faq/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300 transition-colors"
            >
              <span>View all verified Q&amp;As</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="divide-y divide-slate-200/90 rounded-2xl border border-slate-200/90 bg-white surface-shadow dark:divide-slate-800/80 dark:border-slate-800/90 dark:bg-[#0D1424]">
            {HOME_AI_FAQ.map((item) => (
              <article key={item.question} className="p-6 space-y-2">
                <h4 className="font-display text-base font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                  {item.question}
                </h4>
                <p className="text-sm leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6]">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
