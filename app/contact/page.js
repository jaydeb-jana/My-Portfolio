import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Building2, Mail, MapPin } from 'lucide-react';
import Breadcrumbs from '../../components/Breadcrumbs';
import ContactComposer from '../../components/ContactComposer';
import CopyEmailButton from '../../components/CopyEmailButton';
import SocialLinks from '../../components/SocialLinks';
import SectionHeading from '../../components/SectionHeading';
import Reveal from '../../components/Reveal';
import TiltCard from '../../components/TiltCard';
import PortfolioImage from '../../components/PortfolioImage';
import { CONTACT_COLLAB_AREAS, PROFILE } from '../../data/profile';
import { PORTFOLIO_IMAGES } from '../../data/images';
import {
  buildBreadcrumbJsonLd,
  buildContactPageJsonLd,
  buildPageMetadata,
} from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'Contact Jaydeb Jana — Software Developer & Founder, CEO of Arventa Ventures',
  description:
    'Connect directly with Jaydeb Jana via ceo@arventaventures.online, explore collaboration for web, SaaS, and automation builds, view verified Contai location details, or follow official profiles.',
  path: '/contact/',
});

export default function ContactPage() {
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Contact', href: '/contact/' },
  ];
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(breadcrumbItems);
  const contactJsonLd = buildContactPageJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />

      {/* Editorial Opening Band */}
      <section
        aria-labelledby="contact-heading"
        className="relative overflow-hidden border-b border-slate-200/90 dark:border-slate-800/75"
      >
        <div
          aria-hidden="true"
          className="arch-grid-surface pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_35%,transparent_100%)]"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-5 pt-10 pb-14 sm:px-8 lg:pt-14 lg:pb-20">
          <Breadcrumbs items={breadcrumbItems} />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="space-y-1">
                <p className="font-display text-sm font-semibold tracking-tight text-[#0B1324] dark:text-[#F4F7FB]">
                  {PROFILE.name}
                </p>
                <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-sky-700 dark:text-sky-400">
                  <span>Direct Communication</span>
                  <span className="text-slate-400 dark:text-slate-600" aria-hidden="true">/</span>
                  <span className="text-[#475569] dark:text-[#A2B0C6]">
                    {PROFILE.position}
                  </span>
                </p>
              </div>

              <h1
                id="contact-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#0B1324] dark:text-[#F4F7FB] sm:text-4xl lg:text-[3.1rem] lg:leading-[1.09]"
              >
                Let&apos;s Build Something Useful Together.
              </h1>

              <p className="max-w-2xl text-[15px] leading-[1.75] text-[#3B4C66] dark:text-[#A2B0C6] sm:text-base">
                Whether you have a web application idea, need custom business or WhatsApp
                automation, want to partner with Arventa Ventures, or simply want to connect—reach
                out directly through any verified channel below.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#0B1324] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email {PROFILE.email}
                </a>
                <CopyEmailButton email={PROFILE.email} />
              </div>
            </div>

            {/* Founder Direct Identity Card */}
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <div className="w-full max-w-md rounded-2xl border border-slate-200/95 bg-white surface-shadow p-5 sm:p-6 dark:border-slate-800/90 dark:bg-[#0D1424]">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-[#050A14] dark:border-slate-700/80">
                    <PortfolioImage
                      image={PORTFOLIO_IMAGES.corporateFounder}
                      priority
                      fit="cover"
                      sizes="64px"
                      className="h-full w-full aspect-square"
                      imgClassName="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <p className="font-display text-base font-bold text-[#0B1324] dark:text-[#F4F7FB]">
                      {PROFILE.name}
                    </p>
                    <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                      {PROFILE.role} · {PROFILE.position}
                    </p>
                    <p className="text-xs text-[#5C6E89] dark:text-[#7B8AA3] truncate">
                      {PROFILE.locationShort}
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-200/80 pt-4 text-xs dark:border-slate-800/80">
                  <a
                    href={PROFILE.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-lg border border-slate-200/90 bg-[#F6F8FC] px-3 py-2 font-semibold text-[#0B1324] transition-colors hover:border-sky-600/60 hover:text-sky-700 dark:border-slate-800 dark:bg-[#080D19] dark:text-[#F4F7FB] dark:hover:border-sky-400/60 dark:hover:text-sky-300"
                  >
                    <span>Arventa</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="https://github.com/jaydeb-jana"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-lg border border-slate-200/90 bg-[#F6F8FC] px-3 py-2 font-semibold text-[#0B1324] transition-colors hover:border-sky-600/60 hover:text-sky-700 dark:border-slate-800 dark:bg-[#080D19] dark:text-[#F4F7FB] dark:hover:border-sky-400/60 dark:hover:text-sky-300"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ways We Can Collaborate Strip */}
      <section
        aria-labelledby="collab-heading"
        className="mx-auto max-w-6xl px-5 pt-14 sm:px-8 lg:pt-16"
      >
        <Reveal>
          <SectionHeading
            id="collab-heading"
            index="01"
            eyebrow="How We Can Work Together"
            title="Topics & collaborations I welcome."
          />

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CONTACT_COLLAB_AREAS.map((area) => (
              <TiltCard
                key={area.title}
                maxTilt={3}
                className="rounded-2xl border border-slate-200/90 bg-white surface-shadow p-6 dark:border-slate-800/90 dark:bg-[#0D1424]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF4FA] text-sky-700 dark:bg-[#121C30] dark:text-sky-400">
                  <i className={`${area.iconClass} text-sm`} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-[#0B1324] dark:text-[#F4F7FB]">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6]">
                  {area.description}
                </p>
              </TiltCard>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Main Split: Verified Details + Clean Email Composer */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Verified Direct Info Cards */}
          <div className="lg:col-span-5 space-y-5">
            {/* Email Card */}
            <TiltCard
              maxTilt={2.5}
              className="rounded-2xl border border-slate-200/90 bg-white surface-shadow p-6 space-y-4 dark:border-slate-800/90 dark:bg-[#0D1424]"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF4FA] text-sky-700 dark:bg-[#121C30] dark:text-sky-400">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-[#5C6E89] dark:text-[#7B8AA3]">Professional Email</p>
                  <p className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                    {PROFILE.name}
                  </p>
                </div>
              </div>

              <p className="font-mono text-sm font-medium text-sky-700 dark:text-sky-400 break-all">
                {PROFILE.email}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#0B1324] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300"
                >
                  Send Email
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <CopyEmailButton email={PROFILE.email} />
              </div>
            </TiltCard>

            {/* Location Card */}
            <TiltCard
              maxTilt={2.5}
              className="rounded-2xl border border-slate-200/90 bg-white surface-shadow p-6 space-y-4 dark:border-slate-800/90 dark:bg-[#0D1424]"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF4FA] text-sky-700 dark:bg-[#121C30] dark:text-sky-400">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-[#5C6E89] dark:text-[#7B8AA3]">Location</p>
                  <p className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                    {PROFILE.locationShort}
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6]">
                {PROFILE.location}
              </p>

              <a
                href={PROFILE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0B1324] whitespace-nowrap transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-slate-700/80 dark:bg-[#111B2E] dark:text-[#F4F7FB] dark:hover:border-sky-400/60 dark:hover:text-sky-300"
              >
                Open in Google Maps
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </TiltCard>

            {/* Company Card */}
            <TiltCard
              maxTilt={2.5}
              className="rounded-2xl border border-slate-200/90 bg-white surface-shadow p-6 space-y-4 dark:border-slate-800/90 dark:bg-[#0D1424]"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF4FA] text-sky-700 dark:bg-[#121C30] dark:text-sky-400">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-[#5C6E89] dark:text-[#7B8AA3]">{PROFILE.positionShort}</p>
                  <p className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                    {PROFILE.company}
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6]">
                Explore official venture initiatives, digital products, and business solutions at
                Arventa Ventures ({PROFILE.companyTagline}).
              </p>

              <a
                href={PROFILE.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0B1324] whitespace-nowrap transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-slate-700/80 dark:bg-[#111B2E] dark:text-[#F4F7FB] dark:hover:border-sky-400/60 dark:hover:text-sky-300"
              >
                Visit arventaventures.online
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </TiltCard>
          </div>

          {/* Right Column: Clean Interactive Email Composer */}
          <div className="lg:col-span-7">
            <ContactComposer />
          </div>
        </div>
      </section>

      {/* Official Social Profiles Section */}
      <section
        aria-labelledby="contact-social-heading"
        className="border-t border-slate-200/90 bg-[#EDF2F9]/85 dark:border-slate-800/75 dark:bg-[#0A101D]/65"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20 space-y-12">
          <Reveal>
            <SectionHeading
              id="contact-social-heading"
              index="02"
              eyebrow="Social Channels"
              title="Official social profiles."
              description="Connect directly on GitHub, Instagram, Facebook, or visit the Arventa Ventures website."
            />
            <div className="mt-8">
              <SocialLinks variant="cards" />
            </div>
          </Reveal>

          <Reveal>
            <div className="flex flex-col gap-4 rounded-2xl border border-slate-200/95 bg-white surface-shadow p-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800/90 dark:bg-[#0D1424]">
              <p className="text-sm text-[#3B4C66] dark:text-[#A2B0C6]">
                Want to learn more about my background or inspect recent builds before reaching out?
              </p>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/projects/"
                  className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300 transition-colors"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
                <Link
                  href="/about/"
                  className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-semibold text-[#0B1324] hover:text-sky-700 dark:text-[#F4F7FB] dark:hover:text-sky-300 transition-colors"
                >
                  About Jaydeb
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
