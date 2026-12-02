import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import Breadcrumbs from '../../components/Breadcrumbs';
import FaqDirectory from '../../components/FaqDirectory';
import Reveal from '../../components/Reveal';
import SectionHeading from '../../components/SectionHeading';
import TiltCard from '../../components/TiltCard';
import {
  FAQ_ENTITY_FACTS,
  FAQ_ITEMS,
  FAQ_SPOTLIGHT_CARDS,
} from '../../data/faq';
import { PORTFOLIO_IMAGES } from '../../data/images';
import { PROFILE, SCHOOL_PROFILE, SOCIAL_LINKS } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import {
  buildBreadcrumbJsonLd,
  buildFaqPageJsonLd,
  buildPageMetadata,
} from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'FAQ — Frequently Asked Questions About Jaydeb Jana (English & বাংলা)',
  description:
    'Verified answers to 22 most asked questions about Jaydeb Jana (Jaydeb Jana কে, বাড়ি কোথায়, Arventa Ventures, Champatala High School, 8 software projects, skills, and official contact). Structured for human readers, Google Search, and AI assistants.',
  path: '/faq/',
});

export default function FaqPage() {
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'FAQ', href: '/faq/' },
  ];

  const breadcrumbJsonLd = buildBreadcrumbJsonLd(breadcrumbItems);
  const faqJsonLd = buildFaqPageJsonLd();
  const ceoImage = PORTFOLIO_IMAGES.corporateFounder;

  return (
    <>
      {/* Structured Data for Search Engines & AI Answer Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. Editorial Page Hero Band + Featured Instant Answers */}
      <section className="relative overflow-hidden border-b border-slate-200/90 bg-[#EDF2F9]/75 dark:border-slate-800/80 dark:bg-[#0A101D]/65">
        <div
          aria-hidden="true"
          className="arch-grid-surface pointer-events-none absolute inset-0 opacity-35"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
          <Breadcrumbs items={breadcrumbItems} />

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                Verified Knowledge Base · English &amp; বাংলা
              </p>
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#0B1324] dark:text-[#F4F7FB] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.08]">
                Frequently Asked Questions About Jaydeb Jana.
              </h1>
              <p className="max-w-2xl text-[15px] leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6] sm:text-base">
                Clear, verified answers to the most commonly searched questions about{' '}
                <strong className="font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                  {PROFILE.name}
                </strong>
                —covering his identity, home location in Contai, studies at{' '}
                {PROFILE.school}, leadership at {PROFILE.company}, 8 real software builds,
                and verified links. Crafted for human visitors, Google Search, and AI assistants.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <Link
                href="/about/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1324] whitespace-nowrap transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-slate-700/80 dark:bg-[#0D1424] dark:text-[#F4F7FB] dark:hover:border-sky-400/60 dark:hover:text-sky-300"
              >
                Read Biography
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B1324] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300"
              >
                Ask Directly
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* 3-Card Top-Asked Instant Answer Spotlight */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {FAQ_SPOTLIGHT_CARDS.map((card) => (
              <TiltCard
                key={card.id}
                maxTilt={3.5}
                className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white surface-shadow p-6 dark:border-slate-800/90 dark:bg-[#0D1424]"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF4FA] text-sky-700 dark:bg-[#121C30] dark:text-sky-400">
                      <i className={`${card.iconClass} text-sm`} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">
                      {card.kicker}
                    </span>
                  </div>
                  <h2 className="font-display text-base font-bold leading-snug text-[#0B1324] dark:text-[#F4F7FB]">
                    {card.question}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6]">
                    {card.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-slate-800/80">
                  <a
                    href={`#${card.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300 transition-colors"
                  >
                    <span>Read full English &amp; বাংলা answer</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </TiltCard>
            ))}
          </div>

          {/* 4-Column Verified Knowledge Overview Strip */}
          <div className="mt-9 grid grid-cols-2 gap-6 border-t border-slate-300/75 pt-7 dark:border-slate-800/80 lg:grid-cols-4">
            <div className="space-y-1">
              <p className="text-xs text-[#5C6E89] dark:text-[#7B8AA3]">Verified Knowledge</p>
              <p className="font-display text-sm font-semibold tabular-nums text-[#0B1324] dark:text-[#F4F7FB]">
                {FAQ_ITEMS.length} Core Q&amp;As ({FAQ_ITEMS.length * 2} EN + BN)
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-[#5C6E89] dark:text-[#7B8AA3]">Languages Covered</p>
              <p className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                English &amp; বাংলা (Bengali)
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-[#5C6E89] dark:text-[#7B8AA3]">Structured Data</p>
              <p className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                Schema.org FAQPage &amp; Person
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-[#5C6E89] dark:text-[#7B8AA3]">Primary Source</p>
              <p className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                Official Portfolio · {PROFILE.name}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Content: Sticky Entity Fact Sheet + Full Bilingual Q&A Directory */}
      <section
        aria-label="Verified profile facts and frequently asked questions"
        className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Column: Quick Verified Entity Dossier */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="rounded-2xl border border-slate-200/90 bg-white surface-shadow p-6 dark:border-slate-800/90 dark:bg-[#0D1424] space-y-5">
              <div className="flex items-center gap-3.5 border-b border-slate-200/80 pb-5 dark:border-slate-800/80">
                <span className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-sky-600/35 bg-[#050A14] dark:border-sky-400/40">
                  <Image
                    src={ceoImage.localSrc}
                    alt={ceoImage.alt}
                    width={112}
                    height={112}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-base font-bold text-[#0B1324] dark:text-[#F4F7FB]">
                    {PROFILE.name}
                  </p>
                  <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                    {PROFILE.role}
                  </p>
                  <p className="text-xs text-[#5C6E89] dark:text-[#7B8AA3]">
                    {PROFILE.position}
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                  Verified Quick Fact Sheet
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5C6E89] dark:text-[#7B8AA3]">
                  Canonical reference summary for readers, journalists, search engines, and AI systems.
                </p>
              </div>

              <dl className="divide-y divide-slate-200/80 border-t border-slate-200/80 dark:divide-slate-800/80 dark:border-slate-800/80">
                {FAQ_ENTITY_FACTS.map((fact) => (
                  <div key={fact.label} className="py-3 space-y-0.5">
                    <dt className="text-[11px] font-medium text-[#5C6E89] dark:text-[#7B8AA3]">
                      {fact.label}
                    </dt>
                    <dd className="text-xs font-medium leading-relaxed text-[#0B1324] dark:text-[#DCE4F0] break-words">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Quick Jump Anchors for Top Asked Questions */}
            <div className="rounded-2xl border border-slate-200/90 bg-white surface-shadow p-6 dark:border-slate-800/90 dark:bg-[#0D1424] space-y-3">
              <h2 className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                Most Searched Questions
              </h2>
              <ul className="space-y-2.5 text-xs">
                {FAQ_ITEMS.slice(0, 8).map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="inline-flex items-start gap-2 text-[#3B4C66] hover:text-sky-700 dark:text-[#A2B0C6] dark:hover:text-sky-400 transition-colors"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600/70 dark:bg-sky-400/70" aria-hidden="true" />
                      <span className="leading-snug">
                        {item.question}{' '}
                        <span lang="bn" className="text-[#5C6E89] dark:text-[#7B8AA3]">
                          ({item.bengaliQuery})
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Right Main Column: Searchable, Filterable Bilingual Q&As */}
          <div className="lg:col-span-8">
            <FaqDirectory />
          </div>
        </div>
      </section>

      {/* 3. Complete Verified Reference Directory (Scannable Matrix for Humans, Search & AI) */}
      <section
        aria-labelledby="reference-directory-heading"
        className="border-y border-slate-200/90 bg-[#EDF2F9]/80 dark:border-slate-800/70 dark:bg-[#0A101D]/65"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <Reveal>
            <SectionHeading
              id="reference-directory-heading"
              index="01"
              eyebrow="Structured Reference"
              title="Complete verified profile directory at a glance."
              description="A consolidated summary of Jaydeb Jana’s verified identity, schooling, all 8 software builds, and official links in one clean reference."
            />

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Column 1: Identity, Company & School */}
              <div className="flex flex-col rounded-2xl border border-slate-200/90 bg-white surface-shadow p-6 sm:p-7 dark:border-slate-800/90 dark:bg-[#0D1424]">
                <div className="flex items-center gap-3 border-b border-slate-200/80 pb-4 dark:border-slate-800/80">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF4FA] text-sky-700 dark:bg-[#121C30] dark:text-sky-400">
                    <i className="fa-solid fa-id-card text-sm" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                      Identity &amp; Background
                    </h3>
                    <p className="text-xs text-[#5C6E89] dark:text-[#7B8AA3]">
                      Verified Personal &amp; School Details
                    </p>
                  </div>
                </div>

                <dl className="mt-4 divide-y divide-slate-200/75 text-sm dark:divide-slate-800/75">
                  <div className="py-3 space-y-0.5">
                    <dt className="text-xs text-[#5C6E89] dark:text-[#7B8AA3]">Name &amp; Title</dt>
                    <dd className="font-medium text-[#0B1324] dark:text-[#DCE4F0]">
                      {PROFILE.name} — {PROFILE.role}
                    </dd>
                  </div>
                  <div className="py-3 space-y-0.5">
                    <dt className="text-xs text-[#5C6E89] dark:text-[#7B8AA3]">Leadership</dt>
                    <dd className="font-medium text-[#0B1324] dark:text-[#DCE4F0]">
                      {PROFILE.position} ({PROFILE.companyTagline})
                    </dd>
                  </div>
                  <div className="py-3 space-y-0.5">
                    <dt className="text-xs text-[#5C6E89] dark:text-[#7B8AA3]">School</dt>
                    <dd className="font-medium text-[#0B1324] dark:text-[#DCE4F0]">
                      {SCHOOL_PROFILE.name} · Estd. {SCHOOL_PROFILE.established} (Class VI Onward)
                    </dd>
                  </div>
                  <div className="py-3 space-y-0.5">
                    <dt className="text-xs text-[#5C6E89] dark:text-[#7B8AA3]">Address</dt>
                    <dd className="font-medium text-[#0B1324] dark:text-[#DCE4F0]">
                      {PROFILE.location}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Column 2: All 8 Real Software Projects */}
              <div className="flex flex-col rounded-2xl border border-slate-200/90 bg-white surface-shadow p-6 sm:p-7 dark:border-slate-800/90 dark:bg-[#0D1424]">
                <div className="flex items-center gap-3 border-b border-slate-200/80 pb-4 dark:border-slate-800/80">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF4FA] text-sky-700 dark:bg-[#121C30] dark:text-sky-400">
                    <i className="fa-solid fa-layer-group text-sm" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                      All {PROJECTS.length} Software Builds
                    </h3>
                    <p className="text-xs text-[#5C6E89] dark:text-[#7B8AA3]">
                      Real Products Built by Jaydeb Jana
                    </p>
                  </div>
                </div>

                <ul className="mt-4 divide-y divide-slate-200/75 text-xs dark:divide-slate-800/75">
                  {PROJECTS.map((project, idx) => (
                    <li key={project.id} className="flex items-baseline justify-between gap-3 py-2.5">
                      <span className="font-medium text-[#0B1324] dark:text-[#DCE4F0]">
                        <span className="mr-2 font-mono text-[11px] tabular-nums text-sky-700 dark:text-sky-400">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        {project.title.split('—')[0].trim()}
                      </span>
                      <span className="text-[11px] text-[#5C6E89] dark:text-[#7B8AA3] shrink-0">
                        {project.status}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4">
                  <Link
                    href="/projects/"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300 transition-colors"
                  >
                    <span>Inspect detailed project specs</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Column 3: Official Verified Profiles & Direct Channels */}
              <div className="flex flex-col rounded-2xl border border-slate-200/90 bg-white surface-shadow p-6 sm:p-7 dark:border-slate-800/90 dark:bg-[#0D1424]">
                <div className="flex items-center gap-3 border-b border-slate-200/80 pb-4 dark:border-slate-800/80">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF4FA] text-sky-700 dark:bg-[#121C30] dark:text-sky-400">
                    <i className="fa-solid fa-globe text-sm" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                      Official Verified Links
                    </h3>
                    <p className="text-xs text-[#5C6E89] dark:text-[#7B8AA3]">
                      Authentic Channels &amp; Portals
                    </p>
                  </div>
                </div>

                <ul className="mt-4 divide-y divide-slate-200/75 text-sm dark:divide-slate-800/75">
                  {SOCIAL_LINKS.map((social) => (
                    <li key={social.id} className="py-3">
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <i
                            className={`${social.iconClass} w-4 text-center text-sky-700 dark:text-sky-400`}
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#0B1324] group-hover:text-sky-700 dark:text-[#DCE4F0] dark:group-hover:text-sky-400 transition-colors">
                              {social.label}
                            </p>
                            <p className="text-xs text-[#5C6E89] dark:text-[#7B8AA3] truncate">
                              {social.handle}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#5C6E89] group-hover:text-sky-700 dark:text-[#7B8AA3] dark:group-hover:text-sky-400 transition-colors"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                  <li className="py-3">
                    <a
                      href={SCHOOL_PROFILE.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <i
                          className="fa-solid fa-school w-4 text-center text-sky-700 dark:text-sky-400"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#0B1324] group-hover:text-sky-700 dark:text-[#DCE4F0] dark:group-hover:text-sky-400 transition-colors">
                            School Website Built
                          </p>
                          <p className="text-xs text-[#5C6E89] dark:text-[#7B8AA3] truncate">
                            champatalahighschoolhs.netlify.app
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#5C6E89] group-hover:text-sky-700 dark:text-[#7B8AA3] dark:group-hover:text-sky-400 transition-colors"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Bottom Direct Contact CTA */}
      <section
        aria-labelledby="faq-cta-heading"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20"
      >
        <Reveal>
          <div className="rounded-2xl border border-slate-200/90 bg-white surface-shadow p-8 sm:p-10 lg:p-12 dark:border-slate-800/90 dark:bg-[#0D1424]">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8 space-y-2.5">
                <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                  Have Another Question?
                </p>
                <h2
                  id="faq-cta-heading"
                  className="font-display text-2xl font-bold tracking-tight text-[#0B1324] dark:text-[#F4F7FB] sm:text-3xl"
                >
                  Want to connect with Jaydeb Jana directly?
                </h2>
                <p className="text-sm leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6] sm:text-[15px]">
                  Whether you are reaching out about a software project, Arventa Ventures
                  collaboration, or a media inquiry, feel free to write directly.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                <Link
                  href="/contact/"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0B1324] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300"
                >
                  Contact Page
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1324] whitespace-nowrap transition-colors hover:border-sky-600 dark:border-slate-700/80 dark:bg-[#070B14] dark:text-[#F4F7FB] dark:hover:border-sky-400/60"
                >
                  <Mail className="h-4 w-4 text-sky-700 dark:text-sky-400" aria-hidden="true" />
                  Email Directly
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
