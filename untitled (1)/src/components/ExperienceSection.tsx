import { EXPERIENCE_MILESTONES } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="section-hairline border-b border-zinc-200/80 py-20 sm:py-24 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Sticky Summary Column */}
          <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <p className="font-mono text-xs font-medium text-cyan-700 dark:text-cyan-400">
              Experience &amp; Milestones
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-[#FAFAFA]">
              Execution Across Hackathons, Ventures &amp; Research
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
              Validating technical MVPs at IIT Tirupati, shipping end-to-end prototypes in national hackathons, and maintaining strong academic rigor in AI &amp; ML.
            </p>
          </div>

          {/* Right Vertical Timeline */}
          <div className="relative lg:col-span-8">
            {/* Subtle gradient timeline spine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 left-0 top-4 w-px bg-gradient-to-b from-cyan-500/70 via-zinc-300 to-transparent dark:from-cyan-400/65 dark:via-white/[0.12] dark:to-transparent"
            />
            <ol className="relative space-y-6 pl-6 sm:pl-8">
              {EXPERIENCE_MILESTONES.map((item) => (
                <li
                  key={item.id}
                  className="surface-card surface-card-interactive relative rounded-xl border border-zinc-200/90 bg-white p-6 hover:border-cyan-500/35 dark:border-white/[0.09] dark:bg-[#111114] dark:hover:border-cyan-400/30"
                >
                  {/* Crisp luminous timeline node marker */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-7 h-2.5 w-2.5 rounded-full border-2 border-cyan-600 bg-[#FAFAFA] ring-4 ring-cyan-500/15 sm:-left-[37px] dark:border-cyan-400 dark:bg-[#09090B] dark:ring-cyan-400/15"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-medium text-cyan-700 dark:text-cyan-400">{item.kind}</span>
                    <span className="tabular-nums">
                      {item.period} · {item.location}
                    </span>
                  </div>

                  <h3 className="mt-2 text-base font-bold tracking-tight text-zinc-950 sm:text-lg dark:text-[#FAFAFA]">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {item.organization}
                  </p>

                  <ul className="mt-3.5 space-y-1.5 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-600/70 dark:bg-cyan-400/70"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
