import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  Mail,
  MapPin,
  Quote,
} from 'lucide-react';
import Breadcrumbs from '../../components/Breadcrumbs';
import SectionHeading from '../../components/SectionHeading';
import Reveal from '../../components/Reveal';
import TiltCard from '../../components/TiltCard';
import PortfolioImage from '../../components/PortfolioImage';
import AboutGallery from '../../components/AboutGallery';
import SocialLinks from '../../components/SocialLinks';
import {
  ABOUT_PERSPECTIVES,
  ABOUT_PRINCIPLES,
  ABOUT_VENTURE_PILLARS,
  JOURNEY_MILESTONES,
  PROFILE,
} from '../../data/profile';
import { PORTFOLIO_IMAGES } from '../../data/images';
import { PROJECTS } from '../../data/projects';
import {
  buildAboutProfileJsonLd,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'About Jaydeb Jana — Software Developer & Founder, CEO of Arventa Ventures',
  description:
    'Discover the story, engineering principles, real software products, Arventa Ventures leadership, and personal photography of Jaydeb Jana—Software Developer from Contai, West Bengal, India.',
  path: '/about/',
});

const PRODUCT_PILLARS = [
  {
    category: 'AI & Messaging Automation',
    iconClass: 'fa-solid fa-robot',
    description:
      'Conversational voice workflows, automated WhatsApp communication, and authentic Google Business Profile growth tools.',
    projectIds: ['ai-voice-assistant', 'fastify-bot', 'rankaro'],
  },
  {
    category: 'Business & Operations Software',
    iconClass: 'fa-solid fa-file-invoice-dollar',
    description:
      'Full-cycle operational software for billing, stock inventory, restaurant customer relationships, and recharge workflows.',
    projectIds: ['billing-master', 'restaurant-crm', 'zentro-money'],
  },
  {
    category: 'Custom Native & Community Web',
    iconClass: 'fa-solid fa-mobile-screen-button',
    description:
      'Proprietary web-to-app conversion technology with native capabilities alongside live community web engineering.',
    projectIds: ['appforge', 'champatala-high-school'],
  },
];

export default function AboutPage() {
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about/' },
  ];

  const profileJsonLd = buildAboutProfileJsonLd();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(breadcrumbItems);
  const projectsById = Object.fromEntries(PROJECTS.map((item) => [item.id, item]));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Top Editorial Opening Band */}
      <section
        aria-labelledby="about-heading"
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
                  <span>Biography &amp; Personal Identity</span>
                  <span className="text-slate-400 dark:text-slate-600" aria-hidden="true">/</span>
                  <span className="text-[#475569] dark:text-[#A2B0C6]">
                    {PROFILE.role} &amp; {PROFILE.position}
                  </span>
                </p>
              </div>

              <h1
                id="about-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#0B1324] dark:text-[#F4F7FB] sm:text-4xl lg:text-[3.1rem] lg:leading-[1.09]"
              >
                Building practical software with curiosity, clarity, and modern web craft.
              </h1>

              <p className="max-w-2xl text-[15px] leading-[1.75] text-[#3B4C66] dark:text-[#A2B0C6] sm:text-base">
                From early curiosity in Contai, West Bengal to engineering billing suites, AI voice
                tools, custom web-to-app technology, and leading Arventa Ventures—this is the story
                and philosophy behind my work.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
              <a
                href={PROFILE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#3B4C66] hover:text-sky-700 dark:text-[#A2B0C6] dark:hover:text-sky-400 transition-colors"
              >
                <MapPin className="h-4 w-4 text-sky-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
                <span>{PROFILE.locationShort}</span>
              </a>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/projects/"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B1324] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300"
                >
                  View Real Projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact/"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0B1324] whitespace-nowrap transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-slate-700/80 dark:bg-[#0D1424] dark:text-[#F4F7FB] dark:hover:border-sky-400/60"
                >
                  Contact
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Signature Wide Minimalist Portrait Frame */}
          <figure className="mt-10 overflow-hidden rounded-2xl border border-slate-200/95 bg-white surface-shadow dark:border-slate-800/90 dark:bg-[#0D1424]">
            <PortfolioImage
              image={PORTFOLIO_IMAGES.personalWide}
              priority
              sizes="(max-width: 1200px) 94vw, 1120px"
              className="w-full"
            />
            <figcaption className="flex flex-col gap-2 border-t border-slate-200/85 bg-white/95 px-5 py-3.5 text-xs text-[#475569] dark:border-slate-800/85 dark:bg-[#0B1220] dark:text-[#A2B0C6] sm:flex-row sm:items-center sm:justify-between">
              <span className="font-medium text-[#0B1324] dark:text-[#F4F7FB]">
                {PROFILE.name} — {PROFILE.role} &amp; {PROFILE.position}
              </span>
              <span className="font-mono text-[11px] text-[#5C6E89] dark:text-[#7B8AA3]">
                {PROFILE.locationShort} · {PROFILE.companyTagline}
              </span>
            </figcaption>
          </figure>

          {/* Clean 4-Column Verified Identity Strip */}
          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-200/90 pt-7 dark:border-slate-800/80 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">Full Name</p>
              <p className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                {PROFILE.name}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">Leadership</p>
              <p className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                {PROFILE.position}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">School Foundation</p>
              <p className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                {PROFILE.school}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">Direct Email</p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-display text-sm font-semibold text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300 transition-colors break-all"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 01. Deep Biography & Verified Profile Dossier */}
      <section
        aria-labelledby="story-heading"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24"
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Sticky Verified Profile Dossier */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-24 rounded-2xl border border-slate-200/90 bg-white surface-shadow p-6 dark:border-slate-800/90 dark:bg-[#0D1424] space-y-6">
                <div className="flex items-center gap-3.5 border-b border-slate-200/80 pb-5 dark:border-slate-800/80">
                  <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-[#050A14] dark:border-slate-700/80">
                    <PortfolioImage
                      image={PORTFOLIO_IMAGES.corporateFounder}
                      fit="cover"
                      sizes="56px"
                      className="h-full w-full aspect-square"
                      imgClassName="object-cover object-top"
                    />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-display text-base font-bold text-[#0B1324] dark:text-[#F4F7FB] truncate">
                      {PROFILE.name}
                    </h2>
                    <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                      {PROFILE.role}
                    </p>
                    <p className="text-xs text-[#5C6E89] dark:text-[#7B8AA3] truncate">
                      {PROFILE.position}
                    </p>
                  </div>
                </div>

                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">Venture</dt>
                    <dd className="mt-0.5">
                      <a
                        href={PROFILE.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#0B1324] hover:text-sky-700 dark:text-[#F4F7FB] dark:hover:text-sky-400 transition-colors"
                      >
                        {PROFILE.company}
                        <ArrowUpRight className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">
                      School Foundation
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#0B1324] dark:text-[#F4F7FB]">
                      {PROFILE.school}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">
                      Verified Address
                    </dt>
                    <dd className="mt-0.5 text-[13px] leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6]">
                      {PROFILE.location}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">GitHub</dt>
                    <dd className="mt-0.5">
                      <a
                        href="https://github.com/jaydeb-jana"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300"
                      >
                        <i className="fa-brands fa-github text-sm" aria-hidden="true" />
                        <span>github.com/jaydeb-jana</span>
                      </a>
                    </dd>
                  </div>
                </dl>

                <div className="border-t border-slate-200/80 pt-4 dark:border-slate-800/80 flex flex-col gap-2.5">
                  <Link
                    href="/education/"
                    className="inline-flex min-h-[42px] w-full items-center justify-between rounded-lg border border-slate-200/90 bg-[#F6F8FC] px-3.5 py-2 text-xs font-semibold text-[#0B1324] transition-colors hover:border-sky-600/60 hover:text-sky-700 dark:border-slate-800 dark:bg-[#090F1C] dark:text-[#F4F7FB] dark:hover:border-sky-400/60 dark:hover:text-sky-300"
                  >
                    <span className="inline-flex items-center gap-2">
                      <BookOpen className="h-3.5 w-3.5 text-sky-700 dark:text-sky-400" aria-hidden="true" />
                      Education &amp; Learning Path
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={PROFILE.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] w-full items-center justify-between rounded-lg border border-slate-200/90 bg-[#F6F8FC] px-3.5 py-2 text-xs font-semibold text-[#0B1324] transition-colors hover:border-sky-600/60 hover:text-sky-700 dark:border-slate-800 dark:bg-[#090F1C] dark:text-[#F4F7FB] dark:hover:border-sky-400/60 dark:hover:text-sky-300"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-sky-700 dark:text-sky-400" aria-hidden="true" />
                      Open Location on Maps
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>

            {/* Multi-Chapter Editorial Biography */}
            <div className="lg:col-span-8 space-y-10">
              <SectionHeading
                id="story-heading"
                index="01"
                eyebrow="Personal Story"
                title="Who I am, where I started, and why I build."
                className="max-w-none"
              />

              <div className="space-y-8 text-[15px] leading-[1.8] text-[#3B4C66] dark:text-[#A2B0C6] sm:text-[16px]">
                <div className="space-y-3">
                  <h3 className="font-display text-lg font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                    Roots in Contai &amp; Early Curiosity
                  </h3>
                  <p>
                    Hello—I&apos;m{' '}
                    <strong className="font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                      {PROFILE.name}
                    </strong>
                    , a software developer from Purba Gopinathpur, Chapatala More in Contai, West
                    Bengal, India, and the Founder &amp; CEO of{' '}
                    <strong className="font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                      {PROFILE.company}
                    </strong>
                    . My journey with technology began during my school years at{' '}
                    <strong className="font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                      {PROFILE.school}
                    </strong>
                    , where curiosity about how websites and digital tools work quickly turned into
                    hands-on building.
                  </p>
                  <p>
                    That connection to my roots remains central to what I create—one of my proudest
                    community web projects is designing and launching a dedicated live website for
                    my own school,{' '}
                    <a
                      href="https://champatalahighschoolhs.netlify.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-sky-700 underline decoration-sky-600/35 underline-offset-4 hover:text-sky-600 dark:text-sky-400 dark:decoration-sky-400/40 dark:hover:text-sky-300"
                    >
                      Champatala High School
                    </a>
                    , built for clean accessibility on everyday phones and desktop browsers.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display text-lg font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                    From Web Fundamentals to Real Software Products
                  </h3>
                  <p>
                    Over time, my work expanded far beyond static pages into complete business and
                    automation products. I focus on building tools that eliminate manual friction:
                    full billing, stock, and invoice automation through{' '}
                    <strong className="font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                      BillingMaster
                    </strong>
                    ; hospitality customer workflows in{' '}
                    <strong className="font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                      Restaurant CRM
                    </strong>
                    ; digital recharge operations in{' '}
                    <strong className="font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                      Zentro-Money
                    </strong>
                    ; and conversational voice automation in{' '}
                    <strong className="font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                      AI Voice Assistant
                    </strong>
                    .
                  </p>
                  <p>
                    I especially enjoy creating proprietary engines from scratch—including{' '}
                    <strong className="font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                      AppForge
                    </strong>
                    , my custom web-to-app converter with native mobile features and push
                    notifications;{' '}
                    <strong className="font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                      Rankaro
                    </strong>
                    , an authentic Google review collection SaaS for Google Business automation; and{' '}
                    <strong className="font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                      FastifyBot
                    </strong>
                    , my self-built WhatsApp automation platform.
                  </p>
                </div>

                {/* Refined Editorial Quote Block */}
                <blockquote className="rounded-2xl border border-slate-200/90 bg-[#EFF4FA]/75 p-6 sm:p-7 dark:border-slate-800/90 dark:bg-[#0B1221]">
                  <Quote
                    className="h-5 w-5 text-sky-700 dark:text-sky-400 mb-3"
                    aria-hidden="true"
                  />
                  <p className="font-display text-lg font-semibold leading-snug text-[#0B1324] dark:text-[#F4F7FB] sm:text-xl">
                    &ldquo;Great software feels calm, fast, and purposeful—turning complex workflows
                    into simple tools people can genuinely rely on every day.&rdquo;
                  </p>
                  <footer className="mt-3 text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">
                    — {PROFILE.name}, {PROFILE.position}
                  </footer>
                </blockquote>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 02. Engineering Philosophy & Working Principles */}
      <section
        aria-labelledby="principles-heading"
        className="border-y border-slate-200/90 bg-[#EDF2F9]/85 dark:border-slate-800/75 dark:bg-[#0A101D]/65"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <Reveal>
            <SectionHeading
              id="principles-heading"
              index="02"
              eyebrow="How I Build"
              title="Engineering principles behind every product."
              description="Four grounded standards that shape how I architect interfaces, automation systems, and business software."
            />

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {ABOUT_PRINCIPLES.map((principle) => (
                <TiltCard
                  key={principle.index}
                  maxTilt={3.5}
                  className="rounded-2xl border border-slate-200/90 bg-white surface-shadow p-7 dark:border-slate-800/90 dark:bg-[#0D1424]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF4FA] text-sky-700 dark:bg-[#121C30] dark:text-sky-400">
                      <i className={`${principle.iconClass} text-base`} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs tabular-nums text-[#5C6E89] dark:text-[#7B8AA3]">
                      {principle.index}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.7] text-[#3B4C66] dark:text-[#A2B0C6] sm:text-[15px]">
                    {principle.summary}
                  </p>
                </TiltCard>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 03. What I Have Built — Real Products Architecture Map */}
      <section
        aria-labelledby="builds-overview-heading"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24"
      >
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              id="builds-overview-heading"
              index="03"
              eyebrow="Selected Real Builds"
              title="Software domains I actively engineer."
              description="An organized look at the verified products I have built across AI automation, business operations, custom native tech, and community web."
            />
            <Link
              href="/projects/"
              className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300 whitespace-nowrap shrink-0 transition-colors"
            >
              Explore All {PROJECTS.length}+ Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PRODUCT_PILLARS.map((pillar) => (
              <div
                key={pillar.category}
                className="flex flex-col rounded-2xl border border-slate-200/90 bg-white surface-shadow p-6 sm:p-7 dark:border-slate-800/90 dark:bg-[#0D1424]"
              >
                <div className="flex items-center gap-3 border-b border-slate-200/80 pb-4 dark:border-slate-800/80">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF4FA] text-sky-700 dark:bg-[#121C30] dark:text-sky-400">
                    <i className={`${pillar.iconClass} text-sm`} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-base font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                    {pillar.category}
                  </h3>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#5C6E89] dark:text-[#8E9DB5]">
                  {pillar.description}
                </p>

                <ul className="mt-5 divide-y divide-slate-200/80 dark:divide-slate-800/75">
                  {pillar.projectIds.map((pid) => {
                    const project = projectsById[pid];
                    if (!project) return null;
                    const primaryHref = project.liveDemoUrl || project.githubUrl;
                    const isSpecificLink =
                      Boolean(project.liveDemoUrl) ||
                      (project.githubUrl && project.githubUrl !== 'https://github.com/jaydeb-jana');

                    return (
                      <li key={project.id} className="py-3.5 first:pt-1 last:pb-0">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-2.5 min-w-0">
                            <i
                              className={`${project.iconClass} mt-1 text-xs text-sky-700 dark:text-sky-400 shrink-0`}
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                                {project.title}
                              </p>
                              <p className="mt-0.5 text-xs text-[#5C6E89] dark:text-[#7B8AA3]">
                                {project.accentLabel}
                              </p>
                            </div>
                          </div>
                          {isSpecificLink && primaryHref && (
                            <a
                              href={primaryHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open ${project.title}`}
                              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-sky-700 hover:border-sky-600 dark:border-slate-700/80 dark:text-sky-400 dark:hover:border-sky-400"
                            >
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 04. Arventa Ventures — Founder & CEO Executive Feature */}
      <section
        aria-labelledby="about-arventa-heading"
        className="border-y border-slate-200/90 bg-[#EDF2F9]/85 dark:border-slate-800/75 dark:bg-[#0A101D]/65"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <Reveal>
            <div className="rounded-2xl border border-slate-200/95 bg-white surface-shadow p-6 sm:p-10 lg:p-12 dark:border-slate-800/90 dark:bg-[#0B1221]">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-6 space-y-6">
                  <SectionHeading
                    id="about-arventa-heading"
                    index="04"
                    eyebrow="Founder & CEO Leadership"
                    title="Arventa Ventures — Turning Ideas Into Impact."
                    className="max-w-none"
                  />

                  <p className="text-sm font-medium text-sky-700 dark:text-sky-400">
                    {PROFILE.company}
                    <span className="mx-2 text-slate-400 dark:text-slate-600" aria-hidden="true">·</span>
                    <span className="text-[#1E293B] dark:text-[#DCE4F0]">{PROFILE.companyTagline}</span>
                  </p>

                  <p className="text-[15px] leading-[1.75] text-[#3B4C66] dark:text-[#A2B0C6] sm:text-base">
                    As Founder &amp; CEO of{' '}
                    <strong className="font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                      {PROFILE.company}
                    </strong>
                    , I guide both the technical architecture and product direction behind the
                    venture—combining practical software engineering with steady, disciplined
                    execution.
                  </p>

                  <div className="space-y-3 pt-1">
                    {ABOUT_VENTURE_PILLARS.map((item) => (
                      <div
                        key={item.title}
                        className="flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-[#F6F8FC]/80 p-4 dark:border-slate-800/80 dark:bg-[#070C17]"
                      >
                        <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-sky-700 border border-slate-200/80 dark:border-slate-800 dark:bg-[#0D1424] dark:text-sky-400">
                          <i className={`${item.iconClass} text-xs`} aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href={PROFILE.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#0B1324] px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300 transition-colors"
                    >
                      Explore Arventa Ventures
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <Link
                      href="/contact/"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1324] hover:border-sky-600 dark:border-slate-700/80 dark:bg-[#0D1424] dark:text-[#F4F7FB] dark:hover:border-sky-400/60 transition-colors"
                    >
                      Connect With Me
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <TiltCard
                    maxTilt={3.5}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-[#050A14] surface-shadow dark:border-slate-700/75"
                  >
                    <PortfolioImage
                      image={PORTFOLIO_IMAGES.corporateFounder}
                      fit="contain"
                      sizes="(max-width: 1024px) 92vw, 520px"
                      className="w-full aspect-square bg-[#050A14] dark:bg-[#050A14]"
                    />
                  </TiltCard>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 05. Journey Progression & Personal Perspectives */}
      <section
        aria-labelledby="perspectives-heading"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24"
      >
        <Reveal>
          <SectionHeading
            id="perspectives-heading"
            index="05"
            eyebrow="Journey & Perspectives"
            title="Milestones and what inspires me beyond code."
            description="A transparent look at my progression so far alongside the creative and technical interests that keep me learning."
          />

          {/* Compact 4-Step Verified Journey Row */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_MILESTONES.map((step) => (
              <div
                key={step.index}
                className="rounded-xl border border-slate-200/90 bg-white p-5 dark:border-slate-800/90 dark:bg-[#0D1424]"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold tabular-nums text-sky-700 dark:text-sky-400">
                    {step.index}
                  </span>
                  <span className="font-mono text-[11px] text-[#5C6E89] dark:text-[#7B8AA3]">
                    {step.timeframe}
                  </span>
                </div>
                <p className="mt-3 text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">
                  {step.phase}
                </p>
                <h3 className="mt-1 font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                  {step.title}
                </h3>
              </div>
            ))}
          </div>

          {/* 4 Perspective Cards */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {ABOUT_PERSPECTIVES.map((item) => (
              <TiltCard
                key={item.index}
                maxTilt={3}
                className="rounded-2xl border border-slate-200/90 bg-white surface-shadow p-7 dark:border-slate-800/90 dark:bg-[#0D1424]"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF4FA] text-sky-700 dark:bg-[#121C30] dark:text-sky-400">
                    <i className={`${item.iconClass} text-sm`} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3.5 text-sm leading-[1.7] text-[#3B4C66] dark:text-[#A2B0C6] sm:text-[15px]">
                  {item.body}
                </p>
              </TiltCard>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 06. Curated Personal Photography Gallery */}
      <section
        aria-labelledby="gallery-heading"
        className="border-y border-slate-200/90 bg-[#EDF2F9]/85 dark:border-slate-800/75 dark:bg-[#0A101D]/65"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <Reveal>
            <SectionHeading
              id="gallery-heading"
              index="06"
              eyebrow="Personal Photographs"
              title="Moments beyond the code editor."
              description="A curated selection of personal photographs from everyday moments. Click any frame to inspect it cleanly in fullscreen mode."
            />
            <div className="mt-10">
              <AboutGallery />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 07. Official Profiles & Next Page Invitation */}
      <section
        aria-labelledby="about-social-heading"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20 space-y-12"
      >
        <Reveal>
          <SectionHeading
            id="about-social-heading"
            index="07"
            eyebrow="Stay Connected"
            title="Verified profiles & direct links."
            description="Follow my code repositories, personal updates, and company work across official channels."
          />
          <div className="mt-8">
            <SocialLinks variant="cards" />
          </div>
        </Reveal>

        <Reveal>
          <div className="flex flex-col gap-6 rounded-2xl border border-slate-200/95 bg-white surface-shadow p-7 sm:p-10 dark:border-slate-800/90 dark:bg-[#0D1424] lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                Continue Exploring
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1324] dark:text-[#F4F7FB]">
                Want to see the software I build or discuss a collaboration?
              </h2>
              <p className="text-sm leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6] sm:text-[15px]">
                Browse all {PROJECTS.length}+ real builds on the Projects page, review my academic
                foundation, or reach out directly via email.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/projects/"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#0B1324] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1324] whitespace-nowrap transition-colors hover:border-sky-600 dark:border-slate-700/80 dark:bg-[#070B14] dark:text-[#F4F7FB] dark:hover:border-sky-400/60"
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
