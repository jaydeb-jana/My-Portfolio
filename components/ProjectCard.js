'use client';

import Image from 'next/image';
import { ArrowUpRight, Eye } from 'lucide-react';
import TiltCard from './TiltCard';

/**
 * Reusable project showcase card with subtle 3D hover tilt and Font Awesome domain icons.
 * Never displays personal photographs as project screenshots.
 */
export default function ProjectCard({ project, onInspect }) {
  return (
    <TiltCard
      maxTilt={4}
      className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white surface-shadow hover:border-sky-600/45 dark:border-slate-800/90 dark:bg-[#0D1424] dark:hover:border-sky-400/40"
    >
      {/* Visual Preview / Architectural Banner (16:10) */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200/80 bg-[#EFF4FA] dark:border-slate-800/80 dark:bg-[#09101E]">
        {project.screenshotPath ? (
          <Image
            src={project.screenshotPath}
            alt={`${project.title} preview screenshot`}
            width={800}
            height={500}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="arch-grid-surface relative flex h-full w-full flex-col justify-between p-5">
            <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#5C6E89] dark:text-[#7B8AA3]">
              <span>Project {project.slotNumber}</span>
              <span className="text-sky-700 dark:text-sky-400">{project.status}</span>
            </div>

            <div className="my-auto flex flex-col items-start gap-2.5 py-2">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-sky-700 shadow-xs dark:border-slate-700/70 dark:bg-[#0D1424] dark:text-sky-400">
                <i
                  className={`${project.iconClass || 'fa-solid fa-code'} text-lg`}
                  aria-hidden="true"
                />
              </div>
              <p className="font-mono text-[11px] text-sky-700/90 dark:text-sky-300/90">
                {project.accentLabel}
              </p>
              <p className="max-w-[28ch] text-xs leading-relaxed text-[#3B4C66] dark:text-[#9AA6BC]">
                {project.screenshotLabel}
              </p>
            </div>

            <div className="h-px w-full bg-gradient-to-r from-sky-600/40 via-indigo-500/25 to-transparent dark:from-sky-400/35 dark:via-indigo-400/20" />
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div className="space-y-3">
          {/* Unboxed Metadata Line (Zero-Pill Rule) */}
          <p className="flex flex-wrap items-center gap-2 text-xs text-[#5C6E89] dark:text-[#7B8AA3]">
            <span className="font-medium text-sky-700 dark:text-sky-400">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.status}</span>
          </p>

          <h3 className="font-display text-lg font-semibold leading-snug text-[#0B1324] dark:text-[#F4F7FB]">
            {project.title}
          </h3>

          <p className="text-sm leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6]">
            {project.summary}
          </p>

          {/* Technologies as clean unboxed typographic list */}
          <p className="pt-1 text-xs font-mono text-[#5C6E89] dark:text-[#8B9AB3]">
            {project.technologies.join(' · ')}
          </p>
        </div>

        {/* Working Actions Row */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
          {typeof onInspect === 'function' && (
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300/90 bg-[#F8FAFD] px-3.5 py-2 text-xs font-semibold text-[#0B1324] whitespace-nowrap transition-colors hover:border-sky-600/60 hover:text-sky-700 dark:border-slate-700/80 dark:bg-[#111B2E] dark:text-[#F4F7FB] dark:hover:border-sky-400/60 dark:hover:text-sky-300"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              Project Details
            </button>
          )}

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0B1324] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300"
            >
              <span>{project.liveDemoLabel || 'Live Site'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 px-2 py-2 text-xs font-medium text-[#3B4C66] whitespace-nowrap transition-colors hover:text-[#0B1324] dark:text-[#A2B0C6] dark:hover:text-[#F4F7FB]"
            >
              <i className="fa-brands fa-github text-sm" aria-hidden="true" />
              <span>{project.githubLabel || 'GitHub'}</span>
            </a>
          )}
        </div>
      </div>
    </TiltCard>
  );
}
