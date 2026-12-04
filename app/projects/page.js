import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ExternalLink, Mail } from 'lucide-react';
import Breadcrumbs from '../../components/Breadcrumbs';
import ProjectsShowcase from '../../components/ProjectsShowcase';
import SectionHeading from '../../components/SectionHeading';
import Reveal from '../../components/Reveal';
import TiltCard from '../../components/TiltCard';
import { PROFILE } from '../../data/profile';
import { PROJECTS, PROJECT_WORKFLOW_STEPS } from '../../data/projects';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildProjectsPageJsonLd,
} from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'Projects — Jaydeb Jana | AI, SaaS, Automation & Web Builds',
  description:
    'Explore real software projects built by Jaydeb Jana: AI Voice Assistant, Restaurant CRM, Zentro-Money, BillingMaster, AppForge, Rankaro, FastifyBot, and the Champatala High School website.',
  path: '/projects/',
});

const LIVE_HIGHLIGHTS = [
  {
    id: 'ai-voice',
    badge: 'Open-Source Repository',
    iconClass: 'fa-solid fa-microphone-lines',
    title: 'AI Voice Assistant',
    summary:
      'Hands-free conversational AI voice assistant engineered to capture speech commands and respond intelligently—publicly inspectable on GitHub.',
    href: 'https://github.com/jaydeb-jana/AI-Voice-Assistant',
    cta: 'Inspect GitHub Repo',
  },
  {
    id: 'school-site',
    badge: 'Live Community Deployment',
    iconClass: 'fa-solid fa-graduation-cap',
    title: 'Champatala High School Website',
    summary:
      'Dedicated institutional web portal designed and launched by Jaydeb Jana for his own school, Champatala High School (H.S.), built for mobile speed.',
    href: 'https://champatalahighschoolhs.netlify.app/',
    cta: 'Open Live Website',
  },
];

export default function ProjectsPage() {
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects/' },
  ];
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(breadcrumbItems);
  const projectsJsonLd = buildProjectsPageJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsJsonLd) }}
      />

      {/* Editorial Opening Band */}
      <section
        aria-labelledby="projects-heading"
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
                  <span>Real Software &amp; Product Portfolio</span>
                  <span className="text-slate-400 dark:text-slate-600" aria-hidden="true">/</span>
                  <span className="text-[#475569] dark:text-[#A2B0C6]">
                    AI, SaaS, Automation &amp; Custom Engines
                  </span>
                </p>
              </div>

              <h1
                id="projects-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#0B1324] dark:text-[#F4F7FB] sm:text-4xl lg:text-[3.1rem] lg:leading-[1.09]"
              >
                Projects &amp; Custom Technology Built for Real Work.
              </h1>

              <p className="max-w-2xl text-[15px] leading-[1.75] text-[#3B4C66] dark:text-[#A2B0C6] sm:text-base">
                Every software system below solves a concrete everyday challenge—spanning voice AI,
                automated billing &amp; stock control, restaurant CRM, recharge platforms, WhatsApp
                &amp; Google Business automation, custom web-to-app technology, and live web portals.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
              <a
                href="https://github.com/jaydeb-jana"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#0B1324] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300"
              >
                <i className="fa-brands fa-github text-base" aria-hidden="true" />
                GitHub Profile
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/contact/"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1324] whitespace-nowrap transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-slate-700/80 dark:bg-[#0D1424] dark:text-[#F4F7FB] dark:hover:border-sky-400/60"
              >
                Start a Project
              </Link>
            </div>
          </div>

          {/* 4-Column Factual Portfolio Strip */}
          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-200/90 pt-7 dark:border-slate-800/80 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">Featured Showcase</p>
              <p className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                {PROJECTS.length}+ Real Software Builds
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">Primary Categories</p>
              <p className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                AI · Business SaaS · Native Tools
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">Proprietary Engines</p>
              <p className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                AppForge · FastifyBot · Rankaro
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">Venture Umbrella</p>
              <a
                href={PROFILE.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-display text-sm font-semibold text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300 transition-colors"
              >
                <span>{PROFILE.company}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Publicly Verifiable Live & Open-Source Spotlight */}
      <section
        aria-labelledby="public-highlights-heading"
        className="mx-auto max-w-6xl px-5 pt-14 sm:px-8 lg:pt-16"
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {LIVE_HIGHLIGHTS.map((item) => (
              <TiltCard
                key={item.id}
                maxTilt={3}
                className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/95 bg-white surface-shadow p-6 sm:p-7 dark:border-slate-800/90 dark:bg-[#0D1424]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF4FA] text-sky-700 dark:bg-[#121C30] dark:text-sky-400">
                      <i className={`${item.iconClass} text-sm`} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] font-medium text-sky-700 dark:text-sky-400">
                      {item.badge}
                    </span>
                  </div>
                  <h2
                    id={item.id === 'ai-voice' ? 'public-highlights-heading' : undefined}
                    className="font-display text-xl font-bold text-[#0B1324] dark:text-[#F4F7FB]"
                  >
                    {item.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300 transition-colors"
                  >
                    <span>{item.cta}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </TiltCard>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Interactive Filterable Grid + Detail Modal */}
      <section
        aria-labelledby="all-projects-heading"
        className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20 space-y-8"
      >
        <SectionHeading
          id="all-projects-heading"
          index="01"
          eyebrow="Complete Directory"
          title="Filter by domain & inspect project architecture."
          description="Select any category below or click Project Details on any card to read the problem solved, core capabilities, and tech focus."
        />
        <ProjectsShowcase />
      </section>

      {/* 02. How Every Project Ships — Engineering Workflow */}
      <section
        aria-labelledby="workflow-heading"
        className="border-y border-slate-200/90 bg-[#EDF2F9]/85 dark:border-slate-800/75 dark:bg-[#0A101D]/65"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <Reveal>
            <SectionHeading
              id="workflow-heading"
              index="02"
              eyebrow="Build Process"
              title="How each product moves from idea to deployment."
              description="A practical, four-step engineering rhythm used across my SaaS products, automation tools, and web builds."
            />

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {PROJECT_WORKFLOW_STEPS.map((step) => (
                <TiltCard
                  key={step.index}
                  maxTilt={3}
                  className="rounded-2xl border border-slate-200/90 bg-white surface-shadow p-6 dark:border-slate-800/90 dark:bg-[#0D1424]"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF4FA] text-sky-700 dark:bg-[#121C30] dark:text-sky-400">
                      <i className={`${step.iconClass} text-sm`} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs tabular-nums text-[#5C6E89] dark:text-[#7B8AA3]">
                      {step.index}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-base font-bold text-[#0B1324] dark:text-[#F4F7FB]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6]">
                    {step.summary}
                  </p>
                </TiltCard>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bottom Invitation: More Projects & Custom Collaboration */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <Reveal>
          <div className="flex flex-col gap-6 rounded-2xl border border-slate-200/95 bg-white surface-shadow p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between dark:border-slate-800/90 dark:bg-[#0D1424]">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                More Projects &amp; Custom Builds
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1324] dark:text-[#F4F7FB]">
                Need a custom SaaS tool, automation bot, or high-speed website?
              </h2>
              <p className="text-sm leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6] sm:text-[15px]">
                These eight featured projects represent part of a growing catalog of software and
                venture builds. Explore more code on GitHub, visit{' '}
                <strong className="font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                  {PROFILE.company}
                </strong>
                , or send a direct inquiry.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/contact/"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#0B1324] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300 transition-colors"
              >
                Discuss a Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1324] whitespace-nowrap hover:border-sky-600 dark:border-slate-700/80 dark:bg-[#070B14] dark:text-[#F4F7FB] dark:hover:border-sky-400/60 transition-colors"
              >
                <Mail className="h-4 w-4 text-sky-700 dark:text-sky-400" aria-hidden="true" />
                Email Directly
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
