import {
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  FileText,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactFooterProps {
  copiedEmail: boolean;
  onCopyEmail: () => void;
  onOpenResume: () => void;
  onOpenCommandPalette: () => void;
}

export function ContactFooter({
  copiedEmail,
  onCopyEmail,
  onOpenResume,
  onOpenCommandPalette,
}: ContactFooterProps) {
  return (
    <footer id="contact" className="section-hairline bg-[#FAFAFA] dark:bg-[#09090B]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        {/* Direct Recruiter Callout */}
        <div className="surface-card relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-8 sm:p-10 dark:border-white/[0.1] dark:bg-[#111114]">
          {/* Subtle top cyan horizon rim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-500/75 to-transparent dark:via-cyan-400/75"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[420px] -translate-x-1/2 rounded-full bg-cyan-500/[0.06] blur-3xl dark:bg-cyan-400/[0.08]"
          />

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium text-cyan-700 dark:text-cyan-400">
                Contact &amp; Opportunities
              </p>
              <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-zinc-950 [text-wrap:balance] sm:text-3xl dark:text-[#FAFAFA]">
                Looking for an AI/ML Engineer who builds from first principles? Let&apos;s talk.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
                {PROFILE.availability}. Reach out directly for AI/ML Engineering, Deep Learning Research, or Software Engineering Intern &amp; New-Grad conversations.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
              <div className="flex w-full flex-col gap-2.5 sm:flex-row lg:w-auto">
                <button
                  type="button"
                  onClick={onCopyEmail}
                  aria-label="Copy email address to clipboard"
                  className="cta-primary inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-cyan-500 to-cyan-600 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:from-cyan-400 hover:to-cyan-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 whitespace-nowrap dark:from-cyan-400 dark:to-cyan-500 dark:text-zinc-950 dark:hover:from-cyan-300 dark:hover:to-cyan-400 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-900 transition-colors hover:border-cyan-500/45 hover:bg-zinc-50 whitespace-nowrap dark:border-white/[0.12] dark:bg-[#09090B] dark:text-zinc-100 dark:hover:border-cyan-400/40"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Email</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                <span>{PROFILE.email}</span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1 text-zinc-700 underline-offset-4 hover:text-cyan-700 hover:underline dark:text-zinc-300 dark:hover:text-cyan-300 cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Resume</span>
                </button>
              </div>
            </div>
          </div>

          {/* Social Links Row */}
          <div className="relative mt-8 grid grid-cols-1 gap-3 border-t border-zinc-200 pt-6 sm:grid-cols-3 dark:border-white/[0.08]">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-lg border border-zinc-200/80 bg-zinc-50/70 px-4 py-3 text-xs font-medium text-zinc-800 transition-colors hover:border-cyan-500/40 hover:text-zinc-950 dark:border-white/[0.07] dark:bg-[#09090B]/70 dark:text-zinc-200 dark:hover:border-cyan-400/35 dark:hover:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <Github className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-cyan-600 dark:text-zinc-400 dark:group-hover:text-cyan-400" aria-hidden="true" />
                <span>GitHub</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-600 dark:group-hover:text-cyan-400" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-lg border border-zinc-200/80 bg-zinc-50/70 px-4 py-3 text-xs font-medium text-zinc-800 transition-colors hover:border-cyan-500/40 hover:text-zinc-950 dark:border-white/[0.07] dark:bg-[#09090B]/70 dark:text-zinc-200 dark:hover:border-cyan-400/35 dark:hover:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <Linkedin className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-cyan-600 dark:text-zinc-400 dark:group-hover:text-cyan-400" aria-hidden="true" />
                <span>LinkedIn</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-600 dark:group-hover:text-cyan-400" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.socials.huggingface}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-lg border border-zinc-200/80 bg-zinc-50/70 px-4 py-3 text-xs font-medium text-zinc-800 transition-colors hover:border-cyan-500/40 hover:text-zinc-950 dark:border-white/[0.07] dark:bg-[#09090B]/70 dark:text-zinc-200 dark:hover:border-cyan-400/35 dark:hover:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <Cpu className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-cyan-600 dark:text-zinc-400 dark:group-hover:text-cyan-400" aria-hidden="true" />
                <span>Hugging Face</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-600 dark:group-hover:text-cyan-400" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Minimal Footer Bottom Row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-zinc-200/80 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center dark:border-white/[0.08] dark:text-zinc-500">
          <div className="flex flex-wrap items-center gap-2 font-mono">
            <span className="font-semibold text-zinc-900 dark:text-zinc-200">
              vishnusai<span className="text-cyan-600 dark:text-cyan-400">.ai</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.name}</span>
            <span aria-hidden="true">·</span>
            <span>Mohan Babu University &apos;27</span>
          </div>

          <div className="flex items-center gap-4 font-mono">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="transition-colors hover:text-zinc-900 dark:hover:text-cyan-300 cursor-pointer"
            >
              Command Palette (⌘K)
            </button>
            <a
              href="#top"
              className="transition-colors hover:text-zinc-900 dark:hover:text-cyan-300"
            >
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
