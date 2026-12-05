import type { MouseEvent } from 'react';
import { STACK_CATEGORIES } from '../data/portfolio';

function handleSpotlightMove(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

export function StackSection() {
  return (
    <section
      id="stack"
      className="section-hairline border-b border-zinc-200/80 bg-zinc-100/50 py-20 sm:py-24 dark:border-white/[0.08] dark:bg-[#0B0B0F]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-cyan-700 dark:text-cyan-400">
            Technical Stack Matrix
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-[#FAFAFA]">
            Tools, Runtimes &amp; Frameworks
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
            Organized by engineering layer—from low-level matrix differentiation and local Apple Silicon inference to production APIs.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {STACK_CATEGORIES.map((category, idx) => (
            <div
              key={category.id}
              onMouseMove={handleSpotlightMove}
              className="spotlight-card surface-card surface-card-interactive rounded-xl border border-zinc-200/90 bg-white p-6 hover:border-cyan-500/35 dark:border-white/[0.09] dark:bg-[#111114] dark:hover:border-cyan-400/30"
            >
              <div className="flex items-baseline justify-between gap-3">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[11px] font-semibold tabular-nums text-cyan-700 dark:text-cyan-400">
                    0{idx + 1}
                  </span>
                  <h3 className="text-base font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
                    {category.title}
                  </h3>
                </div>
                <span className="font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
                  {category.items.length} tools
                </span>
              </div>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                {category.subtitle}
              </p>

              {/* Clean typographic matrix — zero skill bars or candy pills */}
              <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-zinc-100 pt-4 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 dark:border-white/[0.07]">
                {category.items.map((tool) => (
                  <li
                    key={tool}
                    className="font-mono text-xs font-medium text-zinc-800 transition-colors hover:text-cyan-700 dark:text-zinc-200 dark:hover:text-cyan-300"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
