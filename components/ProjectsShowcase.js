'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';
import { filterProjectsByCategory, getCategoryCounts } from '../lib/projectsFilter';
import ProjectCard from './ProjectCard';

export default function ProjectsShowcase() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects = filterProjectsByCategory(PROJECTS, activeCategory);
  const categoryCounts = getCategoryCounts(PROJECTS, PROJECT_CATEGORIES);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <div className="space-y-10">
      {/* Filter Toolbar */}
      <div className="flex flex-col gap-4 border-y border-slate-200/90 py-5 dark:border-slate-800/80 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                  isSelected
                    ? 'bg-[#0B1324] text-white dark:bg-sky-400 dark:text-[#06101F]'
                    : 'bg-white text-[#3B4C66] border border-slate-200 hover:border-slate-400 hover:text-[#0B1324] dark:bg-[#0D1424] dark:text-[#A2B0C6] dark:border-slate-800 dark:hover:border-slate-600 dark:hover:text-[#F4F7FB]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono tabular-nums text-[11px] ${
                    isSelected
                      ? 'text-white/80 dark:text-[#06101F]/80'
                      : 'text-[#5C6E89] dark:text-[#7B8AA3]'
                  }`}
                >
                  {categoryCounts[category]}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-xs font-mono tabular-nums text-[#5C6E89] dark:text-[#7B8AA3]">
          Showing {visibleProjects.length} of {PROJECTS.length} entries
        </p>
      </div>

      {/* Filtered Project Grid */}
      {visibleProjects.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center space-y-4 dark:border-slate-800/80 dark:bg-[#0D1424]">
          <p className="text-base font-medium text-[#0B1324] dark:text-[#F4F7FB]">
            No projects match the selected category yet.
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory('All')}
            className="inline-flex min-h-[42px] items-center rounded-lg bg-[#0B1324] px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300"
          >
            Show All Entries
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspect={setSelectedProject}
            />
          ))}
        </div>
      )}

      {/* Accessible Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl space-y-6 dark:border-slate-700/80 dark:bg-[#0C1322]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF4FA] text-sky-700 dark:bg-[#121C30] dark:text-sky-400">
                  <i className={`${selectedProject.iconClass} text-base`} aria-hidden="true" />
                </span>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                    {selectedProject.category}
                    <span className="mx-2 text-slate-400 dark:text-slate-600" aria-hidden="true">·</span>
                    <span className="text-[#5C6E89] dark:text-[#9AA6BC]">{selectedProject.status}</span>
                  </p>
                  <h2
                    id="project-modal-title"
                    className="font-display text-xl font-bold text-[#0B1324] dark:text-[#F4F7FB] sm:text-2xl"
                  >
                    {selectedProject.title}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#0B1324] hover:border-sky-600 hover:text-sky-700 dark:border-slate-700/80 dark:bg-[#111B2E] dark:text-[#DCE4F0] dark:hover:border-sky-400/60 dark:hover:text-sky-300"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6]">
              <p>{selectedProject.summary}</p>
              <p>{selectedProject.details}</p>
            </div>

            {selectedProject.problemSolved && (
              <div className="rounded-xl border border-slate-200/85 bg-[#F6F8FC] p-4 space-y-1 dark:border-slate-800 dark:bg-[#070C17]">
                <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                  Core Problem Solved
                </p>
                <p className="text-sm leading-relaxed text-[#0B1324] dark:text-[#DCE4F0]">
                  {selectedProject.problemSolved}
                </p>
              </div>
            )}

            {selectedProject.keyCapabilities && selectedProject.keyCapabilities.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5C6E89] dark:text-[#7B8AA3]">
                  Key Capabilities
                </p>
                <ul className="space-y-2 text-sm text-[#3B4C66] dark:text-[#A2B0C6]">
                  {selectedProject.keyCapabilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-sky-700 dark:text-sky-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="space-y-2 border-t border-slate-200/90 pt-4 dark:border-slate-800/80">
              <p className="text-xs font-medium text-[#5C6E89] dark:text-[#7B8AA3]">
                Technologies &amp; Focus
              </p>
              <p className="font-mono text-xs text-[#0B1324] dark:text-[#DCE4F0]">
                {selectedProject.technologies.join(' · ')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {selectedProject.liveDemoUrl && (
                <a
                  href={selectedProject.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B1324] px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300"
                >
                  <span>{selectedProject.liveDemoLabel || 'Visit Live Site'}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1324] hover:border-sky-600 dark:border-slate-700/80 dark:bg-[#111B2E] dark:text-[#F4F7FB] dark:hover:border-sky-400/60"
              >
                <i className="fa-brands fa-github text-base" aria-hidden="true" />
                <span>{selectedProject.githubLabel || 'GitHub Profile'}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
