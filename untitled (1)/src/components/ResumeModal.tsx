import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  EXPERIENCE_MILESTONES,
  PROFILE,
  PROJECTS,
  STACK_CATEGORIES,
} from '../data/portfolio';
import { buildResumeHtml } from '../utils/portfolioLogic';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadHtml = () => {
    const html = buildResumeHtml(
      PROFILE,
      PROJECTS,
      EXPERIENCE_MILESTONES,
      STACK_CATEGORIES
    );
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'Vydhyam_Vishnusai_AI_ML_Resume.html';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-white/[0.1] dark:bg-[#111114]"
      >
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-6 py-4 dark:border-white/[0.08]">
          <div>
            <p className="font-mono text-xs text-cyan-700 dark:text-cyan-400">
              Engineering Resume
            </p>
            <h2
              id="resume-modal-title"
              className="text-lg font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA]"
            >
              {PROFILE.name} — Curriculum Vitae
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadHtml}
              className="inline-flex items-center gap-1.5 rounded-md bg-cyan-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-cyan-500 dark:bg-cyan-500 dark:text-zinc-950 dark:hover:bg-cyan-400 whitespace-nowrap cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:border-white/[0.1] dark:bg-[#09090B] dark:text-zinc-300 dark:hover:text-white whitespace-nowrap cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 text-zinc-600 transition-colors hover:text-zinc-950 dark:border-white/[0.1] dark:text-zinc-400 dark:hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Resume Content Preview */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6 text-sm">
          <div className="border-b border-zinc-200 pb-4 dark:border-white/[0.08]">
            <div className="text-xl font-bold text-zinc-950 dark:text-zinc-50">
              {PROFILE.name}
            </div>
            <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              {PROFILE.role} · {PROFILE.education}
            </div>
            <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              <span>{PROFILE.email}</span>
              <span aria-hidden="true">·</span>
              <span>github.com/vishnusai2005</span>
              <span aria-hidden="true">·</span>
              <span>linkedin.com/in/vishnusai-vydhyam</span>
              <span aria-hidden="true">·</span>
              <span>huggingface.co/v2005</span>
            </div>
          </div>

          <section>
            <h3 className="font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-400">
              Experience &amp; Education
            </h3>
            <div className="mt-3 space-y-3.5">
              {EXPERIENCE_MILESTONES.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="font-semibold text-zinc-950 dark:text-zinc-100">
                      {item.role} ·{' '}
                      <span className="font-normal text-zinc-600 dark:text-zinc-400">
                        {item.organization}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {item.period} · {item.location}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.highlights[0]}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-400">
              Flagship AI/ML Projects
            </h3>
            <div className="mt-3 space-y-3">
              {PROJECTS.slice(0, 6).map((project) => (
                <div key={project.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold text-zinc-950 dark:text-zinc-100">
                      {project.title}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {project.stack.slice(0, 4).join(' · ')}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-400">
              Technical Stack
            </h3>
            <div className="mt-2.5 space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
              {STACK_CATEGORIES.map((category) => (
                <p key={category.id}>
                  <strong className="text-zinc-950 dark:text-zinc-100">
                    {category.title}:
                  </strong>{' '}
                  <span className="font-mono">{category.items.join(', ')}</span>
                </p>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
