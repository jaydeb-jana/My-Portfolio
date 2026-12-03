import Link from 'next/link';
import { ArrowUpRight, Mail, ShieldCheck } from 'lucide-react';
import Breadcrumbs from '../../components/Breadcrumbs';
import { PROFILE, SOCIAL_LINKS } from '../../data/profile';
import { buildPageMetadata } from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'Privacy Policy — Jaydeb Jana Personal Portfolio',
  description:
    'Transparent privacy policy describing how Jaydeb Jana’s static personal developer portfolio operates without backend data storage, tracking scripts, or advertising cookies.',
  path: '/privacy-policy/',
});

const POLICY_SECTIONS = [
  { id: 'overview', label: '1. Website Information' },
  { id: 'data-collection', label: '2. Data Collection & Storage' },
  { id: 'cookies-tracking', label: '3. Local Preferences & Cookies' },
  { id: 'contact-communication', label: '4. Contact Communication' },
  { id: 'external-links', label: '5. External & Third-Party Links' },
  { id: 'policy-updates', label: '6. Policy Updates' },
  { id: 'contact-details', label: '7. Contact Information' },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Privacy Policy', href: '/privacy-policy/' },
        ]}
      />

      {/* Document Header */}
      <header className="max-w-3xl space-y-4 border-b border-slate-200/90 pb-10 dark:border-slate-800/80">
        <p className="flex items-center gap-2 text-sm font-medium text-sky-700 dark:text-sky-400">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          <span>Static Website Privacy Disclosure</span>
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#0B1324] dark:text-[#F4F7FB] sm:text-4xl lg:text-5xl">
          Privacy Policy
        </h1>
        <p className="text-base leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6]">
          This Privacy Policy accurately explains how this static personal developer portfolio for{' '}
          <strong className="font-semibold text-[#0B1324] dark:text-[#F4F7FB]">{PROFILE.name}</strong>{' '}
          handles visitor privacy, local theme preference, email communication, and external links.
        </p>
        <p className="text-xs font-mono text-[#5C6E89] dark:text-[#7B8AA3]">
          Website Type: Pure Static Site · Backend Databases: None · Tracking Scripts: None
        </p>
      </header>

      {/* Two-Column Editorial Document Layout */}
      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Sticky Table of Contents */}
        <aside aria-label="Policy sections" className="lg:col-span-4">
          <div className="lg:sticky lg:top-24 rounded-xl border border-slate-200/90 bg-white surface-shadow p-6 space-y-4 dark:border-slate-800/90 dark:bg-[#0D1424]">
            <h2 className="font-display text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
              On This Page
            </h2>
            <ul className="space-y-2.5 text-sm">
              {POLICY_SECTIONS.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="block py-1 text-[#3B4C66] hover:text-sky-700 dark:text-[#A2B0C6] dark:hover:text-sky-400 transition-colors"
                  >
                    {sec.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Policy Body */}
        <article className="lg:col-span-8 space-y-12 text-[15px] leading-[1.75] text-[#3B4C66] dark:text-[#A2B0C6] sm:text-base">
          <section id="overview" className="scroll-mt-24 space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0B1324] dark:text-[#F4F7FB] sm:text-2xl">
              1. Website Information
            </h2>
            <p>
              This website is the personal developer portfolio of{' '}
              <strong className="text-[#0B1324] dark:text-[#F4F7FB]">{PROFILE.name}</strong> (
              {PROFILE.position}). It is built and exported as a static website (HTML, CSS, and
              client-side JavaScript) intended solely to present personal biography, educational
              background, project showcase information, and verified contact channels.
            </p>
          </section>

          <section
            id="data-collection"
            className="scroll-mt-24 space-y-3 border-t border-slate-200/90 pt-8 dark:border-slate-800/70"
          >
            <h2 className="font-display text-xl font-bold text-[#0B1324] dark:text-[#F4F7FB] sm:text-2xl">
              2. Data Collection &amp; Storage
            </h2>
            <p>
              This website does <strong className="text-[#0B1324] dark:text-[#F4F7FB]">not</strong>{' '}
              operate a user account database, advertising profile store, or automated tracking
              pipeline. If you choose to use the optional Jaydeb AI chat assistant (powered by
              Arventa Ventures using Google Gemini API), the messages you send are processed solely
              to generate an immediate reply and are not stored in any database by this portfolio.
            </p>
            <p>
              Please note that standard static web hosting providers (such as shared hosting,
              cPanel, Netlify, or similar infrastructure) may maintain routine server access logs
              such as IP addresses, request timestamps, and user-agent strings for security and
              uptime purposes under the hosting provider&apos;s own policies.
            </p>
          </section>

          <section
            id="cookies-tracking"
            className="scroll-mt-24 space-y-3 border-t border-slate-200/90 pt-8 dark:border-slate-800/70"
          >
            <h2 className="font-display text-xl font-bold text-[#0B1324] dark:text-[#F4F7FB] sm:text-2xl">
              3. Local Preferences &amp; Cookies
            </h2>
            <p>
              This website does <strong className="text-[#0B1324] dark:text-[#F4F7FB]">not</strong>{' '}
              use advertising cookies, behavioral profiling cookies, or third-party analytics
              tracking scripts.
            </p>
            <p>
              To remember your chosen Light Mode or Dark Mode display preference across visits, your
              browser stores a single non-personal preference value (
              <code className="font-mono text-xs text-sky-700 dark:text-sky-300">
                jaydeb-portfolio-theme
              </code>
              ) strictly inside your browser&apos;s local storage. This value never leaves your
              device and can be cleared anytime through your browser settings.
            </p>
          </section>

          <section
            id="contact-communication"
            className="scroll-mt-24 space-y-3 border-t border-slate-200/90 pt-8 dark:border-slate-800/70"
          >
            <h2 className="font-display text-xl font-bold text-[#0B1324] dark:text-[#F4F7FB] sm:text-2xl">
              4. Contact Communication
            </h2>
            <p>
              If you choose to contact Jaydeb Jana using the{' '}
              <Link
                href="/contact/"
                className="text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300 underline underline-offset-4"
              >
                Contact page
              </Link>{' '}
              or by emailing{' '}
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300 underline underline-offset-4"
              >
                {PROFILE.email}
              </a>
              , the contact composer operates purely in your browser to open a{' '}
              <code className="font-mono text-xs text-sky-700 dark:text-sky-300">mailto:</code>{' '}
              draft inside your own email client.
            </p>
            <p>
              Any information you voluntarily send by email (such as your name, email address, and
              message contents) is received through normal email communication and used solely to
              respond to your inquiry.
            </p>
          </section>

          <section
            id="external-links"
            className="scroll-mt-24 space-y-3 border-t border-slate-200/90 pt-8 dark:border-slate-800/70"
          >
            <h2 className="font-display text-xl font-bold text-[#0B1324] dark:text-[#F4F7FB] sm:text-2xl">
              5. External Social &amp; Third-Party Websites
            </h2>
            <p>
              This portfolio contains links to official external platforms and services, including
              GitHub, Instagram, Facebook, Google Maps, and the Arventa Ventures website. Once you
              click an external link and leave this website, your interactions are governed by the
              privacy policies and terms of those respective third-party platforms.
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section
            id="policy-updates"
            className="scroll-mt-24 space-y-3 border-t border-slate-200/90 pt-8 dark:border-slate-800/70"
          >
            <h2 className="font-display text-xl font-bold text-[#0B1324] dark:text-[#F4F7FB] sm:text-2xl">
              6. Policy Updates
            </h2>
            <p>
              If this portfolio introduces new functionality in the future—such as privacy-focused
              analytics or a dedicated contact backend—this Privacy Policy will be updated to
              accurately reflect those practices before any data collection begins.
            </p>
          </section>

          <section
            id="contact-details"
            className="scroll-mt-24 space-y-4 border-t border-slate-200/90 pt-8 dark:border-slate-800/70"
          >
            <h2 className="font-display text-xl font-bold text-[#0B1324] dark:text-[#F4F7FB] sm:text-2xl">
              7. Contact Information
            </h2>
            <p>
              For any questions regarding this Privacy Policy or this personal portfolio, please
              contact:
            </p>
            <div className="rounded-xl border border-slate-200/90 bg-white surface-shadow p-6 space-y-2 text-sm dark:border-slate-800/90 dark:bg-[#0D1424]">
              <p className="font-display text-base font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
                {PROFILE.name}
              </p>
              <p className="text-[#3B4C66] dark:text-[#A2B0C6]">{PROFILE.position}</p>
              <p className="text-[#5C6E89] dark:text-[#9AA6BC]">{PROFILE.location}</p>
              <div className="pt-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 font-medium text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>
              </div>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
