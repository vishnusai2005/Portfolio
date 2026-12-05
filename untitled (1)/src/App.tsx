import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ResearchSystemsSection } from './components/ResearchSystemsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { StackSection } from './components/StackSection';
import { ContactFooter } from './components/ContactFooter';
import { ProjectModal } from './components/ProjectModal';
import { CommandPalette } from './components/CommandPalette';
import { ResumeModal } from './components/ResumeModal';
import { PROFILE, PROJECTS } from './data/portfolio';
import { ProjectCategory, ProjectItem } from './types/portfolio';
import { getAdjacentProject } from './utils/portfolioLogic';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark')
        ? 'dark'
        : 'light';
    }
    return 'dark';
  });

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Sync theme class on <html> and persist preference
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('vishnusai-theme', theme);
    } catch {
      // Ignore storage access restrictions in private iframes
    }
  }, [theme]);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleSelectProjectById = useCallback((projectId: string) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) {
      setSelectedProject(found);
    }
  }, []);

  const handleNavigateProject = useCallback((direction: 'prev' | 'next') => {
    setSelectedProject((current) => {
      if (!current) return null;
      return getAdjacentProject(PROJECTS, current.id, direction);
    });
  }, []);

  const handleJumpToSection = useCallback((selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleCopyEmail = useCallback(() => {
    const markCopied = () => {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(PROFILE.email)
        .then(markCopied)
        .catch(() => {
          // Fallback textarea copy
          const el = document.createElement('textarea');
          el.value = PROFILE.email;
          el.setAttribute('readonly', '');
          el.style.position = 'absolute';
          el.style.left = '-9999px';
          document.body.appendChild(el);
          el.select();
          document.execCommand('copy');
          el.remove();
          markCopied();
        });
    } else {
      const el = document.createElement('textarea');
      el.value = PROFILE.email;
      el.setAttribute('readonly', '');
      el.style.position = 'absolute';
      el.style.left = '-9999px';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      el.remove();
      markCopied();
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111114] transition-colors duration-200 dark:bg-[#09090B] dark:text-[#FAFAFA]">
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenCommandPalette={() => setCommandOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <HeroSection
          onOpenResume={() => setResumeOpen(true)}
          onSelectProjectById={handleSelectProjectById}
        />

        <ProjectsSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectProject={setSelectedProject}
        />

        <ResearchSystemsSection />

        <ExperienceSection />

        <StackSection />
      </main>

      <ContactFooter
        copiedEmail={copiedEmail}
        onCopyEmail={handleCopyEmail}
        onOpenResume={() => setResumeOpen(true)}
        onOpenCommandPalette={() => setCommandOpen(true)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={handleNavigateProject}
      />

      <CommandPalette
        isOpen={commandOpen}
        theme={theme}
        onClose={() => setCommandOpen(false)}
        onSelectSection={handleJumpToSection}
        onSelectProject={handleSelectProjectById}
        onToggleTheme={handleToggleTheme}
        onCopyEmail={handleCopyEmail}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      {/* Live region toast when email copied from anywhere */}
      {copiedEmail && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-lg border border-zinc-200 bg-zinc-950 px-4 py-2.5 font-mono text-xs text-white shadow-lg dark:border-white/[0.12] dark:bg-[#FAFAFA] dark:text-[#09090B]"
        >
          Copied {PROFILE.email}
        </div>
      )}
    </div>
  );
}
