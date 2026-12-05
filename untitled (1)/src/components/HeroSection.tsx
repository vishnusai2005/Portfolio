import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  FileDown,
  Github,
  Linkedin,
  Terminal,
} from 'lucide-react';
import { ARCHITECTURE_SPECS, HERO_METRICS, PROFILE } from '../data/portfolio';

interface HeroSectionProps {
  onOpenResume: () => void;
  onSelectProjectById: (projectId: string) => void;
}

export function HeroSection({
  onOpenResume,
  onSelectProjectById,
}: HeroSectionProps) {
  const [activeSpecId, setActiveSpecId] = useState(ARCHITECTURE_SPECS[0].id);
  const activeSpec =
    ARCHITECTURE_SPECS.find((s) => s.id === activeSpecId) ?? ARCHITECTURE_SPECS[0];

  const handleMetricClick = (targetSection: string, targetProjectId?: string) => {
    if (targetProjectId) {
      onSelectProjectById(targetProjectId);
      return;
    }
    const el = document.querySelector(targetSection);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      className="hero-atmosphere relative overflow-hidden border-b border-zinc-200/80 dark:border-white/[0.08]"
    >
      {/* Radial-masked architectural grid layer */}
      <div
        aria-hidden="true"
        className="engineering-grid pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:pb-20 lg:pt-20">
        {/* Top split: Typographic hero (7 cols) + Interactive Architecture Inspector (5 cols) */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="animate-fade-up flex flex-col justify-between lg:col-span-7">
            <div>
              {/* Availability status line */}
              <div className="mb-6 inline-flex items-center gap-2.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span className="font-mono tracking-tight">
                  {PROFILE.availability}
                </span>
              </div>

              {/* Bold headline with balanced wrapping and metallic accent on second clause */}
              <h1 className="max-w-2xl text-4xl font-extrabold tracking-[-0.035em] text-zinc-950 [text-wrap:balance] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.07] dark:text-[#FAFAFA]">
                Building efficient AI systems—
                <span className="headline-accent">from scratch to inference.</span>
              </h1>

              {/* Concise 2-line pitch */}
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-[17px] dark:text-[#A1A1AA]">
                I&apos;m <strong className="font-semibold text-zinc-950 dark:text-zinc-100">{PROFILE.name}</strong>, an AI/ML Engineer &amp; Deep Learning Builder (B.Tech CSE–AIML, Mohan Babu University &apos;27) engineering PyTorch Transformer &amp; BiLSTM architectures, local Apple Silicon LLM inference, RAG/Agentic workflows, and pure-NumPy deep learning engines.
              </p>

              {/* Primary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="cta-primary inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-cyan-500 to-cyan-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:from-cyan-400 hover:to-cyan-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 whitespace-nowrap shrink-0 dark:from-cyan-400 dark:to-cyan-500 dark:text-zinc-950 dark:hover:from-cyan-300 dark:hover:to-cyan-400"
                >
                  <span>Explore Flagship Work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="surface-card inline-flex items-center gap-2 rounded-lg border border-zinc-300/90 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 transition-colors duration-150 hover:border-cyan-500/45 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 whitespace-nowrap shrink-0 cursor-pointer dark:border-white/[0.12] dark:bg-[#111114] dark:text-zinc-100 dark:hover:border-cyan-400/40 dark:hover:bg-[#16161C]"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              </div>
            </div>

            {/* Social profiles bar */}
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-zinc-200/80 pt-5 text-xs font-medium text-zinc-600 dark:border-white/[0.08] dark:text-zinc-400">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 transition-colors hover:text-zinc-950 dark:hover:text-cyan-300"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 transition-colors hover:text-zinc-950 dark:hover:text-cyan-300"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>
              <a
                href={PROFILE.socials.huggingface}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 transition-colors hover:text-zinc-950 dark:hover:text-cyan-300"
              >
                <Cpu className="h-4 w-4" aria-hidden="true" />
                <span>Hugging Face</span>
                <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Interactive Systems & Inference Terminal Inspector */}
          <div className="surface-card animate-fade-up relative flex flex-col overflow-hidden rounded-xl border border-zinc-200/90 bg-white lg:col-span-5 dark:border-white/[0.1] dark:bg-[#111114]">
            {/* Crisp top cyan accent hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-500/70 to-transparent dark:via-cyan-400/70"
            />

            {/* Interactive file/spec tabs */}
            <div className="flex items-center justify-between gap-2 border-b border-zinc-200/90 bg-zinc-50/70 px-3 py-2.5 dark:border-white/[0.08] dark:bg-white/[0.02]">
              <div
                role="tablist"
                aria-label="Inspect flagship architectures"
                className="flex items-center gap-1 overflow-x-auto"
              >
                {ARCHITECTURE_SPECS.map((spec) => {
                  const isActive = spec.id === activeSpec.id;
                  return (
                    <button
                      key={spec.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSpecId(spec.id)}
                      className={`rounded-md px-2 py-1 font-mono text-[11px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-zinc-900 text-zinc-50 shadow-xs dark:bg-cyan-400/12 dark:text-cyan-300 dark:ring-1 dark:ring-inset dark:ring-cyan-400/25'
                          : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                      }`}
                    >
                      {spec.filename}
                    </button>
                  );
                })}
              </div>
              <Terminal
                className="hidden h-3.5 w-3.5 shrink-0 text-zinc-400 sm:block dark:text-cyan-400/60"
                aria-hidden="true"
              />
            </div>

            {/* Active architecture spec body */}
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                    {activeSpec.title}
                  </h2>
                  <span className="font-mono text-[11px] font-medium text-cyan-700 dark:text-cyan-400">
                    {activeSpec.runtime}
                  </span>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {activeSpec.summary}
                </p>

                {/* Pipeline stages */}
                <div className="mt-4 space-y-2.5 border-t border-zinc-100 pt-4 dark:border-white/[0.07]">
                  {activeSpec.stages.map((stage) => (
                    <div
                      key={stage.step}
                      className="flex items-start gap-3 font-mono text-xs"
                    >
                      <span className="w-24 shrink-0 whitespace-nowrap text-cyan-700/80 dark:text-cyan-400/75">
                        {stage.step}
                      </span>
                      <span className="text-zinc-800 dark:text-zinc-200">
                        {stage.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Spec metrics + direct deep-dive action */}
              <div className="mt-5 border-t border-zinc-100 pt-4 dark:border-white/[0.07]">
                <div className="grid grid-cols-3 gap-3">
                  {activeSpec.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="font-mono text-[10px] text-zinc-500 dark:text-zinc-500">
                        {metric.label}
                      </div>
                      <div className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-zinc-950 dark:text-zinc-50">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProjectById(activeSpec.projectId)}
                  className="group mt-4 inline-flex w-full items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50/90 px-3 py-2 font-mono text-xs font-medium text-zinc-800 transition-colors hover:border-cyan-500/50 hover:bg-cyan-50/50 hover:text-cyan-800 cursor-pointer dark:border-white/[0.09] dark:bg-white/[0.03] dark:text-zinc-200 dark:hover:border-cyan-400/45 dark:hover:bg-cyan-400/[0.06] dark:hover:text-cyan-300"
                >
                  <span>Inspect architecture case study</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column Recruiter Proof Metrics Strip */}
        <div className="surface-card mt-10 grid grid-cols-1 divide-y divide-zinc-200/90 overflow-hidden rounded-xl border border-zinc-200/90 bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x dark:divide-white/[0.08] dark:border-white/[0.09] dark:bg-[#111114]">
          {HERO_METRICS.map((metric, idx) => (
            <button
              key={metric.id}
              type="button"
              onClick={() =>
                handleMetricClick(metric.targetSection, metric.targetProjectId)
              }
              className={`group relative flex flex-col items-start p-5 text-left transition-colors hover:bg-zinc-50/90 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-cyan-500 cursor-pointer dark:hover:bg-white/[0.03] ${
                idx === 2 ? 'sm:border-t sm:border-zinc-200 lg:border-t-0 dark:sm:border-white/[0.08]' : ''
              } ${
                idx === 3 ? 'sm:border-t sm:border-zinc-200 lg:border-t-0 dark:sm:border-white/[0.08]' : ''
              } ${
                idx % 2 === 1 ? 'sm:border-l sm:border-zinc-200 dark:sm:border-white/[0.08]' : ''
              }`}
            >
              {/* Subtle top hover accent indicator */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-500/75 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100 dark:via-cyan-400/80"
              />
              <div className="flex w-full items-center justify-between gap-2">
                <span className="font-mono text-lg font-semibold tracking-tight tabular-nums text-zinc-950 transition-colors group-hover:text-cyan-700 dark:text-zinc-50 dark:group-hover:text-cyan-300">
                  {metric.value}
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-cyan-600 opacity-0 transition-all duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 dark:text-cyan-400"
                  aria-hidden="true"
                />
              </div>
              <span className="mt-1 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                {metric.label}
              </span>
              <span className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                {metric.detail}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
