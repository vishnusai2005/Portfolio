import type { MouseEvent } from 'react';
import { ENGINEERING_PRINCIPLES } from '../data/portfolio';

function handleSpotlightMove(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

export function ResearchSystemsSection() {
  return (
    <section
      id="research"
      className="section-hairline border-b border-zinc-200/80 bg-zinc-100/50 py-20 sm:py-24 dark:border-white/[0.08] dark:bg-[#0B0B0F]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-cyan-700 dark:text-cyan-400">
            Research &amp; Systems
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-[#FAFAFA]">
            How I Think About AI Engineering
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
            Three principles that guide every model, training loop, and inference service I build.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {ENGINEERING_PRINCIPLES.map((principle) => (
            <article
              key={principle.index}
              onMouseMove={handleSpotlightMove}
              className="spotlight-card surface-card surface-card-interactive group flex flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-6 hover:border-cyan-500/35 dark:border-white/[0.09] dark:bg-[#111114] dark:hover:border-cyan-400/30"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-2xl font-bold tracking-tight tabular-nums text-cyan-700/90 transition-colors group-hover:text-cyan-600 dark:text-cyan-400/85 dark:group-hover:text-cyan-300">
                    {principle.index}
                  </span>
                  <span className="text-right font-mono text-[11px] text-zinc-500 dark:text-zinc-500">
                    {principle.subtitle}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
                  {principle.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
                  {principle.description}
                </p>
              </div>

              <div className="mt-6 border-t border-zinc-100 pt-4 font-mono text-[11px] text-zinc-500 dark:border-white/[0.07] dark:text-zinc-400">
                {principle.proof}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
