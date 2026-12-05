import type { MouseEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
} from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolio';
import { ProjectCategory, ProjectItem } from '../types/portfolio';
import { filterProjects, getCategoryCounts } from '../utils/portfolioLogic';

interface ProjectsSectionProps {
  activeCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
  onSelectProject: (project: ProjectItem) => void;
}

function handleSpotlightMove(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

function FeaturedSchematic({ type }: { type?: ProjectItem['schematicType'] }) {
  if (type === 'siamese') {
    return (
      <div
        aria-hidden="true"
        className="mt-5 rounded-lg border border-zinc-200/80 bg-zinc-50/90 p-4 dark:border-white/[0.07] dark:bg-[#09090B]/90"
      >
        <div className="mb-3 flex items-center justify-between font-mono text-[10.5px] text-zinc-500 dark:text-zinc-400">
          <span>Shared-Weight Siamese BiLSTM (404K Quora Pairs)</span>
          <span className="font-medium text-cyan-700 dark:text-cyan-400">80.67% Acc · 0.751 F1</span>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
          <div className="flex-1 rounded-md border border-zinc-200 bg-white px-3 py-2.5 dark:border-white/[0.07] dark:bg-[#111114]">
            <div className="font-mono text-[10px] text-zinc-500">Shared Encoder</div>
            <div className="mt-0.5 font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100">
              128-d BiLSTM
            </div>
          </div>
          <div className="hidden items-center text-zinc-400 sm:flex dark:text-zinc-600">
            <ArrowRight className="h-3.5 w-3.5" />
          </div>
          <div className="flex-1 rounded-md border border-cyan-500/35 bg-cyan-500/[0.06] px-3 py-2.5 dark:border-cyan-400/30 dark:bg-cyan-400/[0.08]">
            <div className="font-mono text-[10px] text-cyan-700 dark:text-cyan-400">
              Pair Vector Space
            </div>
            <div className="mt-0.5 font-mono text-xs font-semibold text-zinc-950 dark:text-zinc-50">
              256-d L2 Norm
            </div>
          </div>
          <div className="hidden items-center text-zinc-400 sm:flex dark:text-zinc-600">
            <ArrowRight className="h-3.5 w-3.5" />
          </div>
          <div className="flex-1 rounded-md border border-zinc-200 bg-white px-3 py-2.5 dark:border-white/[0.07] dark:bg-[#111114]">
            <div className="font-mono text-[10px] text-zinc-500">Decision Gate</div>
            <div className="mt-0.5 font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100">
              d &lt; 0.6947
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'seq2seq') {
    return (
      <div
        aria-hidden="true"
        className="mt-5 rounded-lg border border-zinc-200/80 bg-zinc-50/90 p-4 dark:border-white/[0.07] dark:bg-[#09090B]/90"
      >
        <div className="mb-3 flex items-center justify-between font-mono text-[10.5px] text-zinc-500 dark:text-zinc-400">
          <span>Encoder–Decoder Translation Pipeline (EN → FR)</span>
          <span className="font-medium text-cyan-700 dark:text-cyan-400">Greedy Decode</span>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
          <div className="flex-1 rounded-md border border-zinc-200 bg-white px-3 py-2.5 dark:border-white/[0.07] dark:bg-[#111114]">
            <div className="font-mono text-[10px] text-zinc-500">Source Input</div>
            <div className="mt-0.5 font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100">
              LSTM Encoder
            </div>
          </div>
          <div className="hidden items-center text-zinc-400 sm:flex dark:text-zinc-600">
            <ArrowRight className="h-3.5 w-3.5" />
          </div>
          <div className="flex-1 rounded-md border border-cyan-500/35 bg-cyan-500/[0.06] px-3 py-2.5 dark:border-cyan-400/30 dark:bg-cyan-400/[0.08]">
            <div className="font-mono text-[10px] text-cyan-700 dark:text-cyan-400">
              Latent Bridge
            </div>
            <div className="mt-0.5 font-mono text-xs font-semibold text-zinc-950 dark:text-zinc-50">
              Context State
            </div>
          </div>
          <div className="hidden items-center text-zinc-400 sm:flex dark:text-zinc-600">
            <ArrowRight className="h-3.5 w-3.5" />
          </div>
          <div className="flex-1 rounded-md border border-zinc-200 bg-white px-3 py-2.5 dark:border-white/[0.07] dark:bg-[#111114]">
            <div className="font-mono text-[10px] text-zinc-500">Target Output</div>
            <div className="mt-0.5 font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100">
              LSTM Decoder
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export function ProjectsSection({
  activeCategory,
  onCategoryChange,
  onSelectProject,
}: ProjectsSectionProps) {
  const counts = getCategoryCounts(PROJECTS, PROJECT_CATEGORIES);
  const visibleProjects = filterProjects(PROJECTS, activeCategory);

  const isAllView = activeCategory === 'All';
  const featuredProjects = isAllView
    ? visibleProjects.filter((p) => p.featured)
    : [];
  const standardProjects = isAllView
    ? visibleProjects.filter((p) => !p.featured)
    : visibleProjects;

  return (
    <section
      id="projects"
      className="section-hairline border-b border-zinc-200/80 py-20 sm:py-24 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header + Interactive Filter Controls */}
        <div className="flex flex-col gap-6">
          <div>
            <p className="font-mono text-xs font-medium text-cyan-700 dark:text-cyan-400">
              Flagship Engineering
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-[#FAFAFA]">
              Selected AI Systems &amp; Research Builds
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
              Click any architecture card to inspect the problem statement, pipeline design, quantitative metrics, and direct GitHub source links.
            </p>
          </div>

          {/* Interactive category filter bar */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg border border-zinc-200/90 bg-zinc-100/80 p-1 dark:border-white/[0.09] dark:bg-[#111114]"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(category)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                    active
                      ? 'bg-white text-zinc-950 shadow-xs dark:bg-cyan-400/12 dark:text-[#FAFAFA] dark:ring-1 dark:ring-inset dark:ring-cyan-400/25'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[10.5px] tabular-nums ${
                      active
                        ? 'text-cyan-700 dark:text-cyan-400'
                        : 'text-zinc-400 dark:text-zinc-500'
                    }`}
                  >
                    {counts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Large Bento Cards (shown when All is active) */}
        {featuredProjects.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                onMouseMove={handleSpotlightMove}
                className="spotlight-card surface-card surface-card-interactive animate-fade-up group flex flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-6 hover:border-cyan-500/35 dark:border-white/[0.09] dark:bg-[#111114] dark:hover:border-cyan-400/30"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    <span>{project.shortTag}</span>
                    <span className="font-medium text-cyan-700 dark:text-cyan-400">Featured</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="mt-3 block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-sm cursor-pointer"
                  >
                    <h3 className="text-xl font-bold tracking-tight text-zinc-950 transition-colors group-hover:text-cyan-700 dark:text-[#FAFAFA] dark:group-hover:text-cyan-300">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
                      {project.summary}
                    </p>
                  </button>

                  <FeaturedSchematic type={project.schematicType} />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-4 dark:border-white/[0.07]">
                  <p className="font-mono text-[11.5px] text-zinc-500 dark:text-zinc-400">
                    {project.stack.join(' · ')}
                  </p>

                  <div className="flex items-center gap-3 shrink-0">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Code</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-cyan-700 transition-colors hover:text-cyan-600 dark:text-cyan-400 dark:hover:text-cyan-300 cursor-pointer"
                    >
                      <span>Deep Dive</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Standard Bento Grid */}
        <div
          className={`grid grid-cols-1 gap-5 md:grid-cols-2 ${
            standardProjects.length === 1
              ? 'lg:grid-cols-1'
              : standardProjects.length === 2 || standardProjects.length === 4 || standardProjects.length === 8
                ? 'lg:grid-cols-2'
                : 'lg:grid-cols-3'
          } ${featuredProjects.length > 0 ? 'mt-5' : 'mt-10'}`}
        >
          {standardProjects.map((project, idx) => {
            const isFullWidthTail =
              standardProjects.length > 3 &&
              standardProjects.length % 3 === 1 &&
              idx === standardProjects.length - 1 &&
              standardProjects.length !== 4;
            return (
              <article
                key={project.id}
                onMouseMove={handleSpotlightMove}
                className={`spotlight-card surface-card surface-card-interactive animate-fade-up group flex flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-5 hover:border-cyan-500/35 dark:border-white/[0.09] dark:bg-[#111114] dark:hover:border-cyan-400/30 ${
                  isFullWidthTail ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    <span>{project.shortTag}</span>
                    {project.featured && (
                      <span className="font-medium text-cyan-700 dark:text-cyan-400">Featured</span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="mt-2.5 block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-sm cursor-pointer"
                  >
                    <h3 className="text-base font-bold tracking-tight text-zinc-950 transition-colors group-hover:text-cyan-700 dark:text-[#FAFAFA] dark:group-hover:text-cyan-300">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
                      {project.summary}
                    </p>
                  </button>

                  {/* Primary proof metric strip */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-zinc-100 pt-3 dark:border-white/[0.07]">
                    {project.metrics.slice(0, 2).map((metric) => (
                      <div key={metric.label} className="text-xs">
                        <span className="text-zinc-500 dark:text-zinc-500">
                          {metric.label}:{' '}
                        </span>
                        <span className="font-mono font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-3 border-t border-zinc-100 pt-3.5 dark:border-white/[0.07]">
                  <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    {project.stack.join(' · ')}
                  </p>

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} repository on GitHub`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{project.demoLabel ?? 'Live Demo'}</span>
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-cyan-700 transition-colors hover:text-cyan-600 dark:text-cyan-400 dark:hover:text-cyan-300 cursor-pointer"
                    >
                      <span>Architecture</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
