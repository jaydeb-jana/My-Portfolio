import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import Hero from '../components/Hero';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import TiltCard from '../components/TiltCard';
import PortfolioImage from '../components/PortfolioImage';
import ProjectCard from '../components/ProjectCard';
import SocialLinks from '../components/SocialLinks';
import HomeContextSection from '../components/HomeContextSection';
import {
  DEVELOPER_FOCUS_AREAS,
  JOURNEY_MILESTONES,
  PROFILE,
  SKILLS_GROUPS,
} from '../data/profile';
import { PORTFOLIO_IMAGES } from '../data/images';
import { PROJECTS } from '../data/projects';
import { buildHomeKnowledgeJsonLd, buildPageMetadata } from '../lib/seo';

export const metadata = buildPageMetadata({
  title: 'Jaydeb Jana — Software Developer & Founder, CEO of Arventa Ventures',
  description:
    'Official personal developer portfolio of Jaydeb Jana, Software Developer and Founder & CEO of Arventa Ventures from Contai, West Bengal, India. Creator of AI Voice Assistant, BillingMaster, AppForge, Rankaro, FastifyBot, Zentro-Money, Restaurant CRM, and Champatala High School website.',
  path: '/',
});

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((item) => item.featured).slice(0, 6);
  const knowledgeJsonLd = buildHomeKnowledgeJsonLd();

  return (
    <>
      {/* Home FAQPage & SoftwareApplication ItemList JSON-LD for SEO & AI Answer Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(knowledgeJsonLd) }}
      />

      {/* 1. Hero Section with Three.js 3D Architectural Sculpture */}
      <Hero />

      {/* 2. Personal Introduction & 3. Developer Profile */}
      <section
        aria-labelledby="intro-heading"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24"
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5 space-y-5">
              <SectionHeading
                id="intro-heading"
                index="01"
                eyebrow="Personal Introduction"
                title="Focused on clarity, craft, and practical digital solutions."
                className="max-w-none"
              />
              <div className="space-y-4 text-[15px] leading-[1.7] text-[#3B4C66] dark:text-[#A2B0C6] sm:text-base">
                <p>
                  I am <strong className="font-semibold text-[#0B1324] dark:text-[#F4F7FB]">{PROFILE.name}</strong>,
                  a software developer based in Contai, West Bengal, India, and the{' '}
                  <strong className="font-semibold text-[#0B1324] dark:text-[#F4F7FB]">{PROFILE.position}</strong>.
                </p>
                <p>
                  My work sits at the intersection of modern software engineering, automation, and
                  venture building—developing real tools like BillingMaster, AppForge, Rankaro,
                  FastifyBot, AI Voice Assistant, Zentro-Money, and Restaurant CRM.
                </p>
              </div>
              <div className="pt-2">
                <Link
                  href="/about/"
                  className="inline-flex min-h-[42px] items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300 transition-colors"
                >
                  Read full biography on About page
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Developer Profile Areas */}
            <div className="lg:col-span-7 divide-y divide-slate-200/90 border-y border-slate-200/90 dark:divide-slate-800/80 dark:border-slate-800/80">
              {DEVELOPER_FOCUS_AREAS.map((area) => (
                <article
                  key={area.index}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6 first:pt-6 last:pb-6"
                >
                  <div className="sm:col-span-3 flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF4FA] text-sky-700 dark:bg-[#121C30] dark:text-sky-400">
                      <i className={`${area.iconClass} text-sm`} aria-hidden="true" />
                    </span>
                    <span className="text-xs text-[#5C6E89] dark:text-[#7B8AA3]">{area.note}</span>
                  </div>
                  <div className="sm:col-span-9 space-y-1.5">
                    <h3 className="font-display text-lg font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                      {area.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6]">
                      {area.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. Professional Journey */}
      <section
        aria-labelledby="journey-heading"
        className="border-y border-slate-200/90 bg-[#EDF2F9]/85 dark:border-slate-800/70 dark:bg-[#0A101D]/65"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <Reveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                id="journey-heading"
                index="02"
                eyebrow="Professional Journey"
                title="From Chapatalta High School to building real products."
                description="A steady path from early curiosity in web development to shipping SaaS tools, automation platforms, and leading Arventa Ventures."
              />
              <Link
                href="/education/"
                className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300 whitespace-nowrap shrink-0 transition-colors"
              >
                Explore Education
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {JOURNEY_MILESTONES.map((step) => (
                <TiltCard
                  key={step.index}
                  maxTilt={3.5}
                  className="flex h-full flex-col justify-between rounded-xl border border-slate-200/90 bg-white surface-shadow p-6 dark:border-slate-800/90 dark:bg-[#0D1424]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono tabular-nums text-sky-700 dark:text-sky-400">
                        {step.index}
                      </span>
                      <span className="font-mono text-[11px] text-[#5C6E89] dark:text-[#7B8AA3]">
                        {step.timeframe}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">
                        {step.phase}
                      </p>
                      <h3 className="font-display text-base font-semibold leading-snug text-[#0B1324] dark:text-[#F4F7FB]">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6]">
                      {step.description}
                    </p>
                  </div>
                </TiltCard>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Skills & Technologies (With Font Awesome Programming & Domain Icons) */}
      <section
        aria-labelledby="skills-heading"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24"
      >
        <Reveal>
          <SectionHeading
            id="skills-heading"
            index="03"
            eyebrow="Skills & Technologies"
            title="Core languages, automation stack, and execution."
            description="Technologies and engineering domains powering my real-world web platforms, SaaS tools, and Arventa Ventures products."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SKILLS_GROUPS.map((group) => (
              <div
                key={group.category}
                className="flex flex-col rounded-xl border border-slate-200/90 bg-white surface-shadow p-6 sm:p-7 dark:border-slate-800/90 dark:bg-[#0D1424]"
              >
                <div className="flex items-baseline justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-slate-800/80">
                  <h3 className="font-display text-base font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                    {group.category}
                  </h3>
                  <span className="text-xs font-mono text-sky-700 dark:text-sky-400">
                    {group.status}
                  </span>
                </div>

                <ul className="mt-4 divide-y divide-slate-200/80 dark:divide-slate-800/70">
                  {group.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-start gap-3.5 py-3.5 first:pt-1 last:pb-0"
                    >
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF4FA] text-sky-700 dark:bg-[#121C30] dark:text-sky-400">
                        <i className={`${skill.iconClass} text-sm`} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#0B1324] dark:text-[#DCE4F0]">
                          {skill.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#5C6E89] dark:text-[#7B8AA3]">
                          {skill.note}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 6. Featured Real Projects Preview */}
      <section
        aria-labelledby="featured-projects-heading"
        className="border-y border-slate-200/90 bg-[#EDF2F9]/85 dark:border-slate-800/70 dark:bg-[#0A101D]/65"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <Reveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                id="featured-projects-heading"
                index="04"
                eyebrow="Selected Real Work"
                title="Software products, SaaS builds, and live platforms."
                description="Highlights from my real projects—including AI Voice Assistant, BillingMaster, AppForge, Rankaro, FastifyBot, and the Champatala High School website—with more available on the Projects page."
              />
              <Link
                href="/projects/"
                className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300 whitespace-nowrap shrink-0 transition-colors"
              >
                Explore All {PROJECTS.length}+ Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Arventa Ventures — Founder & CEO Section */}
      <section
        aria-labelledby="arventa-heading"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24"
      >
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Preserved 1:1 Uncropped Corporate Portrait */}
            <div className="lg:col-span-6">
              <TiltCard
                maxTilt={4}
                className="overflow-hidden rounded-2xl border border-slate-200/90 bg-[#050A14] surface-shadow dark:border-slate-700/75"
              >
                <PortfolioImage
                  image={PORTFOLIO_IMAGES.corporateFounder}
                  fit="contain"
                  sizes="(max-width: 1024px) 92vw, 560px"
                  className="w-full aspect-square bg-[#050A14] dark:bg-[#050A14]"
                />
              </TiltCard>
            </div>

            {/* Founder & Company Narrative */}
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                id="arventa-heading"
                index="05"
                eyebrow="Founder & CEO"
                title="Leading Arventa Ventures with purpose and execution."
                className="max-w-none"
              />

              <p className="text-sm font-medium text-sky-700 dark:text-sky-400">
                {PROFILE.company}
                <span className="mx-2 text-slate-400 dark:text-slate-600" aria-hidden="true">·</span>
                <span className="text-[#1E293B] dark:text-[#DCE4F0]">{PROFILE.companyTagline}</span>
              </p>

              <div className="space-y-4 text-[15px] leading-[1.7] text-[#3B4C66] dark:text-[#A2B0C6] sm:text-base">
                <p>
                  As the Founder &amp; CEO of{' '}
                  <strong className="font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                    {PROFILE.company}
                  </strong>
                  , I focus on turning ideas into practical digital impact—bridging thoughtful
                  technology with structured execution.
                </p>
                <p>
                  Whether building business automation software, SaaS platforms, or custom web-to-app
                  tools, my goal is to create reliable digital experiences grounded in real utility.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={PROFILE.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#0B1324] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300"
                >
                  Visit Arventa Ventures
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <Link
                  href="/about/"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1324] whitespace-nowrap transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-slate-700/80 dark:bg-[#0D1424] dark:text-[#F4F7FB] dark:hover:border-sky-400/60 dark:hover:text-sky-300"
                >
                  About My Journey
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 8. Social Profile Section */}
      <section
        aria-labelledby="social-heading"
        className="border-y border-slate-200/90 bg-[#EDF2F9]/85 dark:border-slate-800/70 dark:bg-[#0A101D]/65"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <Reveal>
            <SectionHeading
              id="social-heading"
              index="06"
              eyebrow="Official Channels"
              title="Connect across verified profiles."
              description="Direct links to my official GitHub, Instagram, Facebook, and Arventa Ventures pages."
            />
            <div className="mt-10">
              <SocialLinks variant="cards" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. Structured Context & FAQ for SEO & AI Answer Engines */}
      <HomeContextSection />

      {/* 10. Contact CTA with Lightweight Architectural Surface */}
      <section
        aria-labelledby="cta-heading"
        className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 lg:pb-24"
      >
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white surface-shadow p-8 sm:p-12 lg:p-14 dark:border-slate-800/90 dark:bg-[#0D1424]">
            <div
              aria-hidden="true"
              className="arch-grid-surface pointer-events-none absolute inset-0 opacity-45 dark:opacity-35"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-sky-500/10 dark:bg-sky-400/10"
            />
            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8 space-y-3">
                <p className="text-sm font-medium text-sky-700 dark:text-sky-400">
                  Start a Conversation
                </p>
                <h2
                  id="cta-heading"
                  className="font-display text-2xl font-bold tracking-tight text-[#0B1324] dark:text-[#F4F7FB] sm:text-3xl"
                >
                  Have a web project, SaaS idea, or automation workflow in mind?
                </h2>
                <p className="max-w-2xl text-[15px] leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6] sm:text-base">
                  Reach out directly via email or visit the Contact page for verified location
                  details and social channels.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                <Link
                  href="/contact/"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0B1324] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300"
                >
                  Contact Page
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1324] whitespace-nowrap transition-colors hover:border-sky-600 dark:border-slate-700/80 dark:bg-[#070B14] dark:text-[#F4F7FB] dark:hover:border-sky-400/60"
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
