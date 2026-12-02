'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

/**
 * Small reusable button to copy Jaydeb's verified email address to clipboard.
 */
export default function CopyEmailButton({ email }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy email address ${email}`}
      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0B1324] whitespace-nowrap transition-colors hover:border-sky-600/60 hover:text-sky-700 dark:border-slate-700/80 dark:bg-[#111B2E] dark:text-[#F4F7FB] dark:hover:border-sky-400/60 dark:hover:text-sky-300"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-sky-700 dark:text-sky-400" aria-hidden="true" />
          Copied Email
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          Copy Email
        </>
      )}
    </button>
  );
}
