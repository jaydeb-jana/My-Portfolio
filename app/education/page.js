import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  Globe,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import Breadcrumbs from '../../components/Breadcrumbs';
import SectionHeading from '../../components/SectionHeading';
import Reveal from '../../components/Reveal';
import TiltCard from '../../components/TiltCard';
import PortfolioImage from '../../components/PortfolioImage';
import {
  EDUCATION_STUDY_DOMAINS,
  EDUCATION_TIMELINE,
  LEARNING_PILLARS,
  PROFILE,
  SCHOOL_PROFILE,
} from '../../data/profile';
import { SCHOOL_IMAGES } from '../../data/images';
import {
  buildBreadcrumbJsonLd,
  buildEducationPageJsonLd,
  buildPageMetadata,
} from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'Education — Jaydeb Jana | Champatala High School (H.S.) & Technical Study',
  description:
    'Academic foundation of Jaydeb Jana at Champatala High School (H.S.) (Estd. 1949, Contai, Purba Medinipur) from Class VI onward—including the live website he built for his school—alongside ongoing software engineering study.',
  path: '/education/',
});

export default function EducationPage() {
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Education', href: '/education/' },
  ];
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(breadcrumbItems);
  const educationJsonLd = buildEducationPageJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(educationJsonLd) }}
      />

      {/* Editorial Opening Band */}
      <section
        aria-labelledby="education-heading"
        className="relative overflow-hidden border-b border-slate-200/90 dark:border-slate-800/75"
      >
        <div
          aria-hidden="true"
          className="arch-grid-surface pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_35%,transparent_100%)]"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-5 pt-10 pb-14 sm:px-8 lg:pt-14 lg:pb-20">
          <Breadcrumbs items={breadcrumbItems} />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="space-y-1">
                <p className="font-display text-sm font-semibold tracking-tight text-[#0B1324] dark:text-[#F4F7FB]">
                  {PROFILE.name}
                </p>
                <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-sky-700 dark:text-sky-400">
                  <span>Academic Foundation &amp; Technical Study</span>
                  <span className="text-slate-400 dark:text-slate-600" aria-hidden="true">/</span>
                  <span className="text-[#475569] dark:text-[#A2B0C6]">
                    {SCHOOL_PROFILE.name}
                  </span>
                </p>
              </div>

              <h1
                id="education-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#0B1324] dark:text-[#F4F7FB] sm:text-4xl lg:text-[3.1rem] lg:leading-[1.09]"
              >
                Education, School Roots &amp; Continuous Learning.
              </h1>

              <p className="max-w-2xl text-[15px] leading-[1.75] text-[#3B4C66] dark:text-[#A2B0C6] sm:text-base">
                Studying at{' '}
                <strong className="font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                  {SCHOOL_PROFILE.name}
                </strong>{' '}
                since Class VI—combining strong school academics in Contai, Purba Medinipur with
                hands-on software engineering, AI automation, and real-world product building.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
              <p className="inline-flex items-center gap-2 text-xs font-medium text-[#475569] dark:text-[#A2B0C6]">
                <MapPin className="h-4 w-4 text-sky-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
                <span>Deshapran Block, Contai, West Bengal</span>
              </p>
              <a
                href={SCHOOL_PROFILE.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#0B1324] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                Visit School Website I Built
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 4-Column Quick Academic Facts Strip */}
          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-200/90 pt-7 dark:border-slate-800/80 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">Institution</p>
              <p className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                {SCHOOL_PROFILE.name}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">Student Since</p>
              <p className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                Class VI Onward
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">School Heritage</p>
              <p className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                Established {SCHOOL_PROFILE.established} · WBBSE &amp; WBCHSE
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">Digital Contribution</p>
              <a
                href={SCHOOL_PROFILE.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-display text-sm font-semibold text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300 transition-colors"
              >
                <span>Built Live School Portal</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured School Spotlight — Real Campus Photos & Verified Institution Profile */}
      <section
        aria-labelledby="school-spotlight-heading"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24"
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Authentic Champatala High School Campus Photographs */}
            <div className="lg:col-span-6 space-y-4">
              <TiltCard
                maxTilt={3}
                className="overflow-hidden rounded-2xl border border-slate-200/95 bg-white surface-shadow dark:border-slate-800/90 dark:bg-[#0D1424]"
              >
                <figure>
                  <PortfolioImage
                    image={SCHOOL_IMAGES.campusMain}
                    priority
                    sizes="(max-width: 1024px) 94vw, 560px"
                    className="w-full aspect-[4/3]"
                  />
                  <figcaption className="flex items-center justify-between gap-3 border-t border-slate-200/80 px-4 py-3 text-xs text-[#475569] dark:border-slate-800/80 dark:text-[#A2B0C6]">
                    <span className="font-medium text-[#0B1324] dark:text-[#F4F7FB]">
                      {SCHOOL_IMAGES.campusMain.caption}
                    </span>
                    <span className="font-mono text-[11px] text-sky-700 dark:text-sky-400 shrink-0">
                      Estd. {SCHOOL_PROFILE.established}
                    </span>
                  </figcaption>
                </figure>
              </TiltCard>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <figure className="overflow-hidden rounded-xl border border-slate-200/90 bg-white surface-shadow dark:border-slate-800/90 dark:bg-[#0D1424]">
                  <PortfolioImage
                    image={SCHOOL_IMAGES.campusMural}
                    sizes="(max-width: 640px) 92vw, 270px"
                    className="w-full aspect-[4/3]"
                  />
                  <figcaption className="border-t border-slate-200/80 px-3.5 py-2.5 text-[11px] font-medium text-[#3B4C66] dark:border-slate-800/80 dark:text-[#A2B0C6]">
                    Heritage Wall Mural &amp; Indoor Complex
                  </figcaption>
                </figure>

                <figure className="overflow-hidden rounded-xl border border-slate-200/90 bg-white surface-shadow dark:border-slate-800/90 dark:bg-[#0D1424]">
                  <PortfolioImage
                    image={SCHOOL_IMAGES.campusCourtyard}
                    sizes="(max-width: 640px) 92vw, 270px"
                    className="w-full aspect-[4/3]"
                  />
                  <figcaption className="border-t border-slate-200/80 px-3.5 py-2.5 text-[11px] font-medium text-[#3B4C66] dark:border-slate-800/80 dark:text-[#A2B0C6]">
                    Campus Grounds &amp; Walkways
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Right Column: School Emblem, Class 6 Story, Official Codes & Website Built */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm dark:border-slate-700/80">
                  <PortfolioImage
                    image={SCHOOL_IMAGES.logo}
                    fit="contain"
                    sizes="64px"
                    className="h-full w-full aspect-square bg-white dark:bg-white"
                  />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                    Alma Mater &amp; Current School
                  </p>
                  <h2
                    id="school-spotlight-heading"
                    className="font-display text-2xl font-bold tracking-tight text-[#0B1324] dark:text-[#F4F7FB] sm:text-3xl"
                  >
                    {SCHOOL_PROFILE.name}
                  </h2>
                </div>
              </div>

              <div className="space-y-4 text-[15px] leading-[1.75] text-[#3B4C66] dark:text-[#A2B0C6]">
                <p>{SCHOOL_PROFILE.studentJourneyNote}</p>
                <p>
                  Founded in{' '}
                  <strong className="font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                    {SCHOOL_PROFILE.established}
                  </strong>
                  , {SCHOOL_PROFILE.name} is a government-sponsored co-educational higher secondary
                  institution in Deshapran Block (Contai–II), Purba Medinipur, dedicated to
                  academic quality, discipline, and holistic student growth from Classes V to XII.
                </p>
              </div>

              {/* Verified Institution Details Grid */}
              <dl className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200/90 bg-white surface-shadow p-5 dark:border-slate-800/90 dark:bg-[#0D1424] sm:grid-cols-2">
                <div className="space-y-0.5">
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-[#5C6E89] dark:text-[#7B8AA3]">
                    Recognition &amp; Boards
                  </dt>
                  <dd className="text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                    {SCHOOL_PROFILE.boards}
                  </dd>
                </div>
                <div className="space-y-0.5">
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-[#5C6E89] dark:text-[#7B8AA3]">
                    Classes &amp; Medium
                  </dt>
                  <dd className="text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                    {SCHOOL_PROFILE.medium}
                  </dd>
                </div>
                <div className="space-y-0.5">
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-[#5C6E89] dark:text-[#7B8AA3]">
                    U-DISE Code
                  </dt>
                  <dd className="font-mono text-sm font-semibold tabular-nums text-[#0B1324] dark:text-[#F4F7FB]">
                    {SCHOOL_PROFILE.udiseCode}
                  </dd>
                </div>
                <div className="space-y-0.5">
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-[#5C6E89] dark:text-[#7B8AA3]">
                    WBBSE / WBCHSE Codes
                  </dt>
                  <dd className="font-mono text-sm font-semibold tabular-nums text-[#0B1324] dark:text-[#F4F7FB]">
                    {SCHOOL_PROFILE.wbbseIndex} · {SCHOOL_PROFILE.wbchseCode}
                  </dd>
                </div>
                <div className="sm:col-span-2 space-y-0.5 border-t border-slate-200/80 pt-3 dark:border-slate-800/80">
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-[#5C6E89] dark:text-[#7B8AA3]">
                    Campus Location
                  </dt>
                  <dd className="text-xs leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6] sm:text-sm">
                    {SCHOOL_PROFILE.location}
                  </dd>
                </div>
              </dl>

              {/* Dedicated School Website Project Highlight Card */}
              <div className="rounded-2xl border border-sky-600/30 bg-[#EFF4FA]/90 p-5 sm:p-6 dark:border-sky-400/25 dark:bg-[#0B1528]">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <p className="inline-flex items-center gap-2 text-xs font-semibold text-sky-700 dark:text-sky-400">
                      <i className="fa-solid fa-code" aria-hidden="true" />
                      <span>Built by Jaydeb Jana for His School</span>
                    </p>
                    <h3 className="font-display text-base font-bold text-[#0B1324] dark:text-[#F4F7FB]">
                      Champatala High School Web Portal
                    </h3>
                    <p className="text-xs leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6]">
                      A clean, fast, responsive school website showcasing campus heritage, academic
                      structure, and essential information for students and visitors.
                    </p>
                  </div>
                  <a
                    href={SCHOOL_PROFILE.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#0B1324] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300"
                  >
                    <span>Open Live Site</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 01. Structured Academic & Technical Journey Timeline */}
      <section
        aria-labelledby="timeline-heading"
        className="border-y border-slate-200/90 bg-[#EDF2F9]/85 dark:border-slate-800/75 dark:bg-[#0A101D]/65"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <Reveal>
            <SectionHeading
              id="timeline-heading"
              index="01"
              eyebrow="Academic & Engineering Path"
              title="Formal schooling paired with hands-on software engineering."
              description="How school fundamentals, self-directed coding, and building real products reinforce one another every day."
            />

            <div className="relative mt-12 space-y-6 before:hidden md:before:block md:before:absolute md:before:top-4 md:before:bottom-4 md:before:left-6 md:before:w-px md:before:bg-slate-300/90 dark:md:before:bg-slate-800">
              {EDUCATION_TIMELINE.map((entry) => (
                <div key={entry.id} className="relative md:pl-16">
                  <div
                    aria-hidden="true"
                    className="hidden md:flex absolute left-0 top-6 h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-sky-700 shadow-sm dark:border-slate-700/80 dark:bg-[#0D1424] dark:text-sky-400"
                  >
                    <i className={`${entry.iconClass} text-base`} />
                  </div>

                  <TiltCard
                    maxTilt={2.5}
                    className="rounded-2xl border border-slate-200/90 bg-white surface-shadow p-6 sm:p-8 dark:border-slate-800/90 dark:bg-[#0D1424]"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-1.5">
                        <p className="flex flex-wrap items-center gap-2 text-xs font-medium">
                          <span className="font-mono text-sky-700 dark:text-sky-400">
                            {entry.index}
                          </span>
                          <span className="text-slate-400 dark:text-slate-600" aria-hidden="true">·</span>
                          <span className="text-sky-700 dark:text-sky-400">{entry.stage}</span>
                        </p>
                        <h3 className="font-display text-xl font-bold text-[#0B1324] dark:text-[#F4F7FB] sm:text-2xl">
                          {entry.institution}
                        </h3>
                        <p className="text-xs text-[#5C6E89] dark:text-[#7B8AA3]">{entry.location}</p>
                      </div>

                      <p className="font-mono text-xs font-medium text-[#3B4C66] dark:text-[#A2B0C6] sm:text-right shrink-0">
                        {entry.period}
                      </p>
                    </div>

                    <p className="mt-4 text-sm leading-[1.75] text-[#3B4C66] dark:text-[#A2B0C6] sm:text-[15px]">
                      {entry.details}
                    </p>

                    <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-5 dark:border-slate-800/80 sm:grid-cols-3">
                      {entry.highlights.map((field) => (
                        <div key={field.label} className="space-y-1">
                          <dt className="text-xs text-[#5C6E89] dark:text-[#7B8AA3]">
                            {field.label}
                          </dt>
                          <dd className="text-xs font-semibold text-[#0B1324] dark:text-[#DCE4F0] sm:text-sm">
                            {field.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </TiltCard>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 02. Applied Technical Study Domains */}
      <section
        aria-labelledby="study-domains-heading"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24"
      >
        <Reveal>
          <SectionHeading
            id="study-domains-heading"
            index="02"
            eyebrow="Applied Engineering Study"
            title="Core technical areas I study by building."
            description="Every subject I learn gets applied directly inside live web portals, automation tools, and SaaS systems."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {EDUCATION_STUDY_DOMAINS.map((domain) => (
              <TiltCard
                key={domain.index}
                maxTilt={3}
                className="rounded-2xl border border-slate-200/90 bg-white surface-shadow p-7 dark:border-slate-800/90 dark:bg-[#0D1424]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF4FA] text-sky-700 dark:bg-[#121C30] dark:text-sky-400">
                    <i className={`${domain.iconClass} text-base`} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#5C6E89] dark:text-[#7B8AA3]">
                    {domain.index}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                  {domain.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.7] text-[#3B4C66] dark:text-[#A2B0C6] sm:text-[15px]">
                  {domain.summary}
                </p>
              </TiltCard>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 03. Learning Interests & Future Direction */}
      <section
        aria-labelledby="learning-pillars-heading"
        className="border-t border-slate-200/90 bg-[#EDF2F9]/85 dark:border-slate-800/75 dark:bg-[#0A101D]/65"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24 space-y-14">
          <Reveal>
            <SectionHeading
              id="learning-pillars-heading"
              index="03"
              eyebrow="Ongoing Curiosity"
              title="Current learning focus & future goals."
            />

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {LEARNING_PILLARS.map((pillar, idx) => {
                const Icon = idx === 0 ? BookOpen : GraduationCap;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-slate-200/90 bg-white surface-shadow p-7 space-y-5 dark:border-slate-800/90 dark:bg-[#0D1424]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF4FA] text-sky-700 dark:bg-[#121C30] dark:text-sky-400">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-lg font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                        {pillar.title}
                      </h3>
                    </div>

                    <ul className="space-y-3 border-t border-slate-200/80 pt-4 text-sm leading-relaxed text-[#3B4C66] dark:border-slate-800/80 dark:text-[#A2B0C6]">
                      {pillar.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600/80 dark:bg-sky-400/80"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Next Page CTA */}
          <Reveal>
            <div className="flex flex-col gap-5 rounded-2xl border border-slate-200/95 bg-white surface-shadow p-7 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800/90 dark:bg-[#0D1424]">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                  Next Step
                </p>
                <h2 className="font-display text-xl font-bold text-[#0B1324] dark:text-[#F4F7FB]">
                  See how this learning turns into real software
                </h2>
                <p className="text-sm text-[#3B4C66] dark:text-[#A2B0C6]">
                  Explore AI Voice Assistant, BillingMaster, AppForge, Rankaro, FastifyBot, and the
                  Champatala High School website.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/projects/"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B1324] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300 transition-colors"
                >
                  View Real Projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact/"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1324] whitespace-nowrap hover:border-sky-600 dark:border-slate-700/80 dark:bg-[#070B14] dark:text-[#F4F7FB] dark:hover:border-sky-400/60 transition-colors"
                >
                  Get In Touch
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
