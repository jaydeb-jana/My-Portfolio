'use client';

import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { buildMailtoUrl, validateContactForm } from '../lib/contactMailto';

const SUBJECT_PRESETS = [
  'Web / SaaS Project Inquiry',
  'Automation & Bot Development',
  'Arventa Ventures Collaboration',
  'General Hello',
];

export default function ContactComposer() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [preparedDraft, setPreparedDraft] = useState(null);
  const [copiedKey, setCopiedKey] = useState('');

  const handleFieldChange = (field) => (event) => {
    const value = event.target.value;
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleApplyPreset = (presetSubject) => {
    setFormState((prev) => ({ ...prev, subject: presetSubject }));
    if (errors.subject) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.subject;
        return next;
      });
    }
  };

  const handleCopy = async (text, key) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(''), 2400);
      }
    } catch {
      setCopiedKey('');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = validateContactForm(formState);

    if (!result.isValid) {
      setErrors(result.errors);
      setPreparedDraft(null);
      return;
    }

    setErrors({});
    const draft = buildMailtoUrl(PROFILE.email, result.sanitized);
    setPreparedDraft({
      ...draft,
      subject: result.sanitized.subject,
    });

    // Open the user's configured default email application with the pre-filled message
    window.location.href = draft.mailtoHref;
  };

  const handleReset = () => {
    setFormState({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setPreparedDraft(null);
  };

  return (
    <div className="rounded-2xl border border-slate-200/95 bg-white surface-shadow p-6 sm:p-8 space-y-6 dark:border-slate-800/90 dark:bg-[#0D1424]">
      <div className="space-y-2 border-b border-slate-200/80 pb-5 dark:border-slate-800/80">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
          Direct Message
        </p>
        <h2 className="font-display text-xl font-bold text-[#0B1324] dark:text-[#F4F7FB] sm:text-2xl">
          Send a Message to Jaydeb Jana
        </h2>
        <p className="text-sm leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6]">
          Share your project details or question below to open a pre-addressed email to{' '}
          <span className="font-semibold text-[#0B1324] dark:text-[#F4F7FB]">{PROFILE.email}</span>.
        </p>
      </div>

      {/* Helpful Quick Subject Selector */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">
          Quick Topic (Optional)
        </p>
        <div className="flex flex-wrap gap-2">
          {SUBJECT_PRESETS.map((preset) => {
            const isSelected = formState.subject === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => handleApplyPreset(preset)}
                className={`inline-flex min-h-[36px] items-center rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-[#0B1324] text-white dark:bg-sky-400 dark:text-[#06101F]'
                    : 'border border-slate-200 bg-[#F8FAFD] text-[#3B4C66] hover:border-sky-600/60 hover:text-[#0B1324] dark:border-slate-800 dark:bg-[#080D19] dark:text-[#A2B0C6] dark:hover:border-sky-400/60 dark:hover:text-[#F4F7FB]'
                }`}
              >
                {preset}
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-[#1E293B] dark:text-[#DCE4F0]"
            >
              Your Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              value={formState.name}
              onChange={handleFieldChange('name')}
              placeholder="Enter your full name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              className="w-full min-h-[46px] rounded-lg border border-slate-300 bg-[#F8FAFD] px-4 py-2.5 text-sm text-[#0B1324] placeholder:text-slate-400 transition-colors focus:border-sky-600 dark:border-slate-700/80 dark:bg-[#070B14] dark:text-[#F4F7FB] dark:placeholder:text-slate-500 dark:focus:border-sky-400"
            />
            {errors.name && (
              <p id="contact-name-error" role="alert" className="text-xs text-rose-600 dark:text-rose-400">
                {errors.name}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-email"
              className="block text-sm font-medium text-[#1E293B] dark:text-[#DCE4F0]"
            >
              Your Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              value={formState.email}
              onChange={handleFieldChange('email')}
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              className="w-full min-h-[46px] rounded-lg border border-slate-300 bg-[#F8FAFD] px-4 py-2.5 text-sm text-[#0B1324] placeholder:text-slate-400 transition-colors focus:border-sky-600 dark:border-slate-700/80 dark:bg-[#070B14] dark:text-[#F4F7FB] dark:placeholder:text-slate-500 dark:focus:border-sky-400"
            />
            {errors.email && (
              <p id="contact-email-error" role="alert" className="text-xs text-rose-600 dark:text-rose-400">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-subject"
            className="block text-sm font-medium text-[#1E293B] dark:text-[#DCE4F0]"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={formState.subject}
            onChange={handleFieldChange('subject')}
            placeholder="Project inquiry, collaboration, or question"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
            className="w-full min-h-[46px] rounded-lg border border-slate-300 bg-[#F8FAFD] px-4 py-2.5 text-sm text-[#0B1324] placeholder:text-slate-400 transition-colors focus:border-sky-600 dark:border-slate-700/80 dark:bg-[#070B14] dark:text-[#F4F7FB] dark:placeholder:text-slate-500 dark:focus:border-sky-400"
          />
          {errors.subject && (
            <p id="contact-subject-error" role="alert" className="text-xs text-rose-600 dark:text-rose-400">
              {errors.subject}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-[#1E293B] dark:text-[#DCE4F0]"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={formState.message}
            onChange={handleFieldChange('message')}
            placeholder="Tell me about your idea, project scope, or how we can work together..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            className="w-full rounded-lg border border-slate-300 bg-[#F8FAFD] px-4 py-3 text-sm leading-relaxed text-[#0B1324] placeholder:text-slate-400 transition-colors focus:border-sky-600 dark:border-slate-700/80 dark:bg-[#070B14] dark:text-[#F4F7FB] dark:placeholder:text-slate-500 dark:focus:border-sky-400"
          />
          {errors.message && (
            <p id="contact-message-error" role="alert" className="text-xs text-rose-600 dark:text-rose-400">
              {errors.message}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0B1324] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Open in Email App
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-[#0B1324] whitespace-nowrap transition-colors hover:border-slate-400 dark:border-slate-700/80 dark:bg-[#111B2E] dark:text-[#DCE4F0] dark:hover:border-slate-500"
          >
            Reset Form
          </button>
        </div>
      </form>

      {/* Honest Prepared Email Draft Helper */}
      {preparedDraft && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-sky-600/35 bg-sky-50/70 p-5 space-y-4 dark:border-sky-400/35 dark:bg-[#081326]"
        >
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#0B1324] dark:text-[#F4F7FB]">
              Email Draft Ready for Your Mail App
            </p>
            <p className="text-xs leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6]">
              Your default email application should open with your message pre-addressed to{' '}
              <span className="font-medium text-[#0B1324] dark:text-[#F4F7FB]">{PROFILE.email}</span>.
              If it did not open automatically, click Launch Email Link or copy your message below.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={preparedDraft.mailtoHref}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#0B1324] px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300"
            >
              Launch Email Link
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => handleCopy(preparedDraft.formattedBody, 'body')}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0B1324] hover:border-sky-600 dark:border-slate-700 dark:bg-[#0D1424] dark:text-[#F4F7FB] dark:hover:border-sky-400/60"
            >
              {copiedKey === 'body' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-sky-700 dark:text-sky-400" aria-hidden="true" />
                  Message Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy Message Text
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
