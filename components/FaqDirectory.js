'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Link2, Search, X } from 'lucide-react';
import {
  FAQ_CATEGORIES,
  FAQ_CATEGORY_ICONS,
  FAQ_ITEMS,
  FAQ_POPULAR_QUERIES,
} from '../data/faq';
import { filterFaqItems, getFaqCategoryCounts } from '../lib/faqFilter';

const READING_MODES = [
  { id: 'both', label: 'EN + বাংলা' },
  { id: 'en', label: 'English' },
  { id: 'bn', label: 'বাংলা' },
];

/**
 * Interactive, search-engine- and AI-friendly Q&A Directory for Jaydeb Jana.
 * Defaults to showing BOTH English & Bengali answers directly in the static HTML DOM
 * so human readers, Google Search, and AI answer engines index 100% of verified facts.
 */
export default function FaqDirectory() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [readingMode, setReadingMode] = useState('both');
  const [copiedId, setCopiedId] = useState(null);

  const categoryCounts = useMemo(
    () => getFaqCategoryCounts(FAQ_ITEMS, FAQ_CATEGORIES),
    []
  );

  const filteredItems = useMemo(
    () => filterFaqItems(FAQ_ITEMS, { category: activeCategory, query }),
    [activeCategory, query]
  );

  const handleCopyAnchor = async (id) => {
    try {
      const shareUrl = `${window.location.origin}${window.location.pathname}#${id}`;
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2200);
    } catch {
      window.history.replaceState(null, '', `#${id}`);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2200);
    }
  };

  const resetFilters = () => {
    setActiveCategory('All');
    setQuery('');
  };

  const applyQuickQuery = (value) => {
    setActiveCategory('All');
    setQuery(value);
  };

  const showEnglish = readingMode === 'both' || readingMode === 'en';
  const showBengali = readingMode === 'both' || readingMode === 'bn';

  return (
    <div className="space-y-7">
      {/* Control Deck: Search, Language Reading Mode, Quick Prompts & Category Tabs */}
      <div className="rounded-2xl border border-slate-200/90 bg-white surface-shadow p-5 sm:p-6 dark:border-slate-800/90 dark:bg-[#0D1424] space-y-5">
        {/* Top Row: Search Input + Language Reading Switcher */}
        <div className="flex flex-col gap-3.5 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <label htmlFor="faq-search-input" className="sr-only">
              Search questions about Jaydeb Jana in English or Bengali
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C6E89] dark:text-[#7B8AA3]"
              aria-hidden="true"
            />
            <input
              id="faq-search-input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder='Search in English or বাংলা (e.g., "Jaydeb Jana কে", "বাড়ি কোথায়", "AppForge")...'
              className="min-h-[46px] w-full rounded-lg border border-slate-300/90 bg-[#F6F8FC] pl-10 pr-10 text-sm text-[#0B1324] placeholder:text-[#64748B] transition-colors focus:border-sky-600 focus:bg-white focus:outline-none dark:border-slate-700/80 dark:bg-[#070B14] dark:text-[#F4F7FB] dark:placeholder:text-[#7B8AA3] dark:focus:border-sky-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#5C6E89] hover:bg-slate-200/70 hover:text-[#0B1324] dark:text-[#94A3B8] dark:hover:bg-slate-800 dark:hover:text-[#F4F7FB]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Language View Segmented Control */}
          <div
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200/90 bg-[#EFF4FA] p-1 self-start md:self-auto shrink-0 dark:border-slate-800 dark:bg-[#070B14]"
            role="group"
            aria-label="Reading language preference"
          >
            {READING_MODES.map((mode) => {
              const isSelected = readingMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setReadingMode(mode.id)}
                  className={`min-h-[36px] rounded-md px-3 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'bg-white text-[#0B1324] shadow-xs dark:bg-[#121C30] dark:text-sky-300'
                      : 'text-[#475569] hover:text-[#0B1324] dark:text-[#94A3B8] dark:hover:text-[#F4F7FB]'
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* One-Tap Popular Queries */}
        <div className="flex flex-wrap items-center gap-2 border-y border-slate-200/80 py-3.5 dark:border-slate-800/80">
          <span className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3] mr-1">
            Popular:
          </span>
          {FAQ_POPULAR_QUERIES.map((prompt) => {
            const isSelected = query.trim().toLowerCase() === prompt.value.toLowerCase();
            return (
              <button
                key={prompt.value}
                type="button"
                onClick={() => (isSelected ? setQuery('') : applyQuickQuery(prompt.value))}
                className={`min-h-[32px] rounded-md border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-400/70 dark:bg-sky-400/15 dark:text-sky-300'
                    : 'border-slate-200/90 bg-[#F8FAFC] text-[#3B4C66] hover:border-sky-500/60 hover:text-[#0B1324] dark:border-slate-800 dark:bg-[#070B14]/80 dark:text-[#A2B0C6] dark:hover:border-sky-400/50 dark:hover:text-[#F4F7FB]'
                }`}
              >
                {prompt.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Category Tabs + Result Counter */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter questions by topic"
          >
            {FAQ_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#0B1324] text-white dark:bg-sky-400 dark:text-[#06101F]'
                      : 'bg-[#EFF4FA] text-[#3B4C66] hover:bg-slate-200/80 hover:text-[#0B1324] dark:bg-[#121C30] dark:text-[#A2B0C6] dark:hover:bg-[#1A2742] dark:hover:text-[#F4F7FB]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive
                        ? 'text-sky-300 dark:text-[#06101F]/75'
                        : 'text-[#5C6E89] dark:text-[#7B8AA3]'
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>

          <p
            className="text-xs font-mono tabular-nums text-[#5C6E89] dark:text-[#7B8AA3] whitespace-nowrap shrink-0"
            aria-live="polite"
            data-testid="faq-result-count"
          >
            Showing {filteredItems.length} of {FAQ_ITEMS.length} verified Q&amp;As
          </p>
        </div>
      </div>

      {/* Q&A Articles List */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-10 text-center surface-shadow dark:border-slate-800/90 dark:bg-[#0D1424] space-y-4">
          <p className="font-display text-lg font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
            No matching questions found
          </p>
          <p className="mx-auto max-w-md text-sm text-[#3B4C66] dark:text-[#A2B0C6]">
            Try searching with keywords like &ldquo;Jaydeb Jana&rdquo;, &ldquo;Arventa Ventures&rdquo;,
            &ldquo;Contai&rdquo;, &ldquo;Champatala&rdquo;, or &ldquo;বাড়ি কোথায়&rdquo;.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#0B1324] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300"
          >
            Reset Search &amp; Filters
          </button>
        </div>
      ) : (
        <div className="space-y-5" data-testid="faq-list">
          {filteredItems.map((item, idx) => {
            const numberLabel = String(idx + 1).padStart(2, '0');
            const isCopied = copiedId === item.id;
            const iconClass = FAQ_CATEGORY_ICONS[item.category] || 'fa-solid fa-circle-question';

            return (
              <article
                key={item.id}
                id={item.id}
                className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white surface-shadow p-6 sm:p-8 dark:border-slate-800/90 dark:bg-[#0D1424] transition-colors hover:border-slate-300 dark:hover:border-slate-700"
              >
                {/* Clean Unboxed Metadata Row with Category Icon */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#5C6E89] dark:text-[#7B8AA3]">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#EFF4FA] text-sky-700 dark:bg-[#121C30] dark:text-sky-400">
                      <i className={`${iconClass} text-xs`} aria-hidden="true" />
                    </span>
                    <span className="font-mono font-semibold tabular-nums text-sky-700 dark:text-sky-400">
                      Q{numberLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#3B4C66] dark:text-[#A2B0C6]">
                      {item.category}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyAnchor(item.id)}
                    aria-label={`Copy direct link to question: ${item.question}`}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-[#5C6E89] transition-colors hover:bg-[#EFF4FA] hover:text-[#0B1324] dark:text-[#7B8AA3] dark:hover:bg-[#121C30] dark:hover:text-[#F4F7FB]"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-700 dark:text-emerald-400">Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Question Headings (Respects reading mode while defaulting to both) */}
                <div className="mt-4 space-y-1.5">
                  {showEnglish && (
                    <h2 className="font-display text-lg font-bold leading-snug text-[#0B1324] dark:text-[#F4F7FB] sm:text-xl">
                      {item.question}
                    </h2>
                  )}
                  {showBengali && item.bengaliQuery && (
                    <p
                      lang="bn"
                      className={
                        showEnglish
                          ? 'text-sm font-medium text-sky-700 dark:text-sky-400'
                          : 'font-display text-lg font-bold leading-snug text-[#0B1324] dark:text-[#F4F7FB] sm:text-xl'
                      }
                    >
                      {item.bengaliQuery}
                    </p>
                  )}
                </div>

                {/* Verified Answers */}
                <div className="mt-4 space-y-4">
                  {showEnglish && (
                    <p className="text-[15px] leading-[1.78] text-[#25364E] dark:text-[#CBD5E1] sm:text-base">
                      {item.answer}
                    </p>
                  )}

                  {showBengali && item.bengaliAnswer && (
                    <div
                      lang="bn"
                      className="rounded-xl border border-slate-200/80 bg-[#F6F8FC] px-4 py-3.5 text-sm leading-[1.82] text-[#3B4C66] dark:border-slate-800/80 dark:bg-[#070B14]/75 dark:text-[#A2B0C6]"
                    >
                      <span className="mr-2 font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                        বাংলায় উত্তর:
                      </span>
                      {item.bengaliAnswer}
                    </div>
                  )}
                </div>

                {/* Verified Related Links */}
                {item.relatedLinks && item.relatedLinks.length > 0 && (
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                    {item.relatedLinks.map((link) =>
                      link.external ? (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300 transition-colors"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300 transition-colors"
                        >
                          <span>{link.label}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
