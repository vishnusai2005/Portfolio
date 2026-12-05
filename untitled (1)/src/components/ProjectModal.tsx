import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  X,
} from 'lucide-react';
import { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function ProjectModal({
  project,
  onClose,
  onNavigate,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate('next');
      } else if (event.key === 'ArrowLeft') {
        onNavigate('prev');
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-end bg-zinc-950/65 backdrop-blur-xs sm:p-4 md:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-slide-in-right flex h-full w-full max-w-2xl flex-col overflow-hidden border border-zinc-200 bg-white shadow-2xl sm:max-h-[92vh] sm:rounded-xl dark:border-white/[0.1] dark:bg-[#111114]"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-6 py-5 dark:border-white/[0.08]">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="text-cyan-700 dark:text-cyan-400">
                {project.shortTag}
              </span>
            </div>
            <h2
              id="project-modal-title"
              className="mt-2 text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl dark:text-[#FAFAFA]"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project deep dive"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-white/[0.08] dark:text-zinc-400 dark:hover:border-white/20 dark:hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Case Study Body */}
        <div className="flex-1 space-y-7 overflow-y-auto px-6 py-6">
          {/* Metrics Strip */}
          <div
            className={`grid grid-cols-2 gap-3 ${
              project.metrics.length === 4 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
            }`}
          >
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg border border-zinc-200 bg-zinc-50 p-3.5 dark:border-white/[0.07] dark:bg-[#09090B]"
              >
                <div className="font-mono text-[10.5px] text-zinc-500 dark:text-zinc-500">
                  {metric.label}
                </div>
                <div className="mt-1 font-mono text-xs font-semibold tabular-nums text-zinc-950 dark:text-zinc-100">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>

          {/* Problem */}
          <section>
            <h3 className="font-mono text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              01. Problem &amp; Motivation
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {project.problem}
            </p>
          </section>

          {/* Architecture */}
          <section>
            <h3 className="font-mono text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              02. System Architecture
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {project.architecture}
            </p>
          </section>

          {/* Pipeline Data Flow */}
          <section>
            <h3 className="font-mono text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              03. Execution Pipeline
            </h3>
            <ol className="mt-3 space-y-2">
              {project.pipelineSteps.map((step, idx) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-lg border border-zinc-200/80 bg-zinc-50/70 px-3.5 py-2.5 text-xs dark:border-white/[0.06] dark:bg-[#09090B]/80"
                >
                  <span className="font-mono font-semibold tabular-nums text-cyan-700 dark:text-cyan-400">
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-zinc-800 dark:text-zinc-200">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          {/* Tech Stack */}
          <section>
            <h3 className="font-mono text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              04. Tech Stack &amp; Tooling
            </h3>
            <p className="mt-2 font-mono text-xs leading-relaxed text-zinc-800 dark:text-zinc-200">
              {project.stack.join(' · ')}
            </p>
          </section>
        </div>

        {/* Modal Footer: Links & Case Study Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 bg-zinc-50/80 px-6 py-4 dark:border-white/[0.08] dark:bg-[#09090B]/90">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-[#FAFAFA] dark:text-[#09090B] dark:hover:bg-zinc-200 whitespace-nowrap"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View on GitHub</span>
            </a>

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:border-zinc-400 dark:border-white/[0.12] dark:bg-[#111114] dark:text-zinc-100 dark:hover:border-white/25 whitespace-nowrap"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{project.demoLabel ?? 'Live Demo'}</span>
              </a>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              aria-label="Previous project case study"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-600 transition-colors hover:text-zinc-950 dark:border-white/[0.08] dark:bg-[#111114] dark:text-zinc-400 dark:hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('next')}
              aria-label="Next project case study"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-600 transition-colors hover:text-zinc-950 dark:border-white/[0.08] dark:bg-[#111114] dark:text-zinc-400 dark:hover:text-white cursor-pointer"
            >
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
