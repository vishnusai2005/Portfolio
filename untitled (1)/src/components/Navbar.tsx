import { useEffect, useState } from 'react';
import {
  Command,
  FileText,
  Github,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Research & Systems', href: '#research' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
  onOpenResume,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-950/10 bg-[#FAFAFA]/80 backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#09090B]/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line monospace brand */}
        <a
          href="#top"
          className="font-mono text-sm font-semibold tracking-tight text-zinc-950 transition-colors hover:text-cyan-600 dark:text-[#FAFAFA] dark:hover:text-cyan-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-sm"
        >
          <span>vishnusai</span>
          <span className="text-cyan-600 dark:text-cyan-400">.ai</span>
        </a>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-zinc-600 dark:text-[#A1A1AA]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-zinc-950 dark:hover:text-[#FAFAFA] hover:underline underline-offset-8 decoration-cyan-500/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Quick Nav, GitHub, Resume CTA, Theme Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick navigation command palette"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-zinc-950/10 bg-white/90 px-2.5 py-1.5 font-mono text-xs text-zinc-600 transition-colors hover:border-cyan-500/40 hover:text-zinc-950 dark:border-white/[0.09] dark:bg-[#111114] dark:text-[#A1A1AA] dark:hover:border-cyan-400/35 dark:hover:text-[#FAFAFA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 cursor-pointer"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span>K</span>
          </button>

          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Vydhyam Vishnusai on GitHub"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-950/5 hover:text-zinc-950 dark:text-[#A1A1AA] dark:hover:bg-white/[0.06] dark:hover:text-[#FAFAFA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800 dark:bg-[#FAFAFA] dark:text-[#09090B] dark:hover:bg-cyan-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-950/10 bg-white/90 text-zinc-700 transition-colors hover:border-cyan-500/40 hover:text-zinc-950 dark:border-white/[0.09] dark:bg-[#111114] dark:text-[#A1A1AA] dark:hover:border-cyan-400/35 dark:hover:text-[#FAFAFA] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-950/10 bg-white text-zinc-700 transition-colors hover:text-zinc-950 dark:border-white/[0.08] dark:bg-[#111114] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA] lg:hidden shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Whisper-thin compositor-only scroll progress accent line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-gradient-to-r from-cyan-500 via-sky-400 to-indigo-400 transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div className="border-t border-zinc-950/10 bg-[#FAFAFA] px-4 py-4 dark:border-white/[0.08] dark:bg-[#09090B] lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-950/5 hover:text-zinc-950 dark:text-[#A1A1AA] dark:hover:bg-white/[0.05] dark:hover:text-[#FAFAFA]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2 border-t border-zinc-950/10 pt-3 dark:border-white/[0.08]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommandPalette();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-950/10 bg-white px-3 py-2 font-mono text-xs text-zinc-700 dark:border-white/[0.08] dark:bg-[#111114] dark:text-[#FAFAFA] cursor-pointer"
              >
                <Command className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Quick Jump</span>
              </button>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-950/10 bg-white px-3 py-2 text-xs font-medium text-zinc-700 dark:border-white/[0.08] dark:bg-[#111114] dark:text-[#FAFAFA]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
