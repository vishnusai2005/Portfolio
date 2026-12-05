import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Compass,
  Copy,
  ExternalLink,
  FileText,
  Layers,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { CommandItem } from '../types/portfolio';
import { buildCommandItems, searchCommandItems } from '../utils/portfolioLogic';

interface CommandPaletteProps {
  isOpen: boolean;
  theme: 'dark' | 'light';
  onClose: () => void;
  onSelectSection: (selector: string) => void;
  onSelectProject: (projectId: string) => void;
  onToggleTheme: () => void;
  onCopyEmail: () => void;
  onOpenResume: () => void;
}

export function CommandPalette({
  isOpen,
  theme,
  onClose,
  onSelectSection,
  onSelectProject,
  onToggleTheme,
  onCopyEmail,
  onOpenResume,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allItems = useMemo(
    () => buildCommandItems(PROJECTS, PROFILE.socials),
    []
  );

  const filteredItems = useMemo(
    () => searchCommandItems(allItems, query),
    [allItems, query]
  );

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setSelectedIndex(0);
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const executeItem = (item: CommandItem) => {
    onClose();
    switch (item.actionType) {
      case 'section':
        onSelectSection(item.target);
        break;
      case 'project':
        onSelectProject(item.target);
        break;
      case 'theme':
        onToggleTheme();
        break;
      case 'copy-email':
        onCopyEmail();
        break;
      case 'resume':
        onOpenResume();
        break;
      case 'external':
        window.location.assign(item.target);
        break;
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setSelectedIndex((prev) =>
          filteredItems.length === 0 ? 0 : (prev + 1) % filteredItems.length
        );
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setSelectedIndex((prev) =>
          filteredItems.length === 0
            ? 0
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      } else if (event.key === 'Enter' && filteredItems[selectedIndex]) {
        event.preventDefault();
        executeItem(filteredItems[selectedIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredItems, selectedIndex]);

  if (!isOpen) return null;

  const groups: CommandItem['group'][] = [
    'Navigation',
    'Flagship Projects',
    'Quick Actions',
  ];

  const renderIcon = (item: CommandItem) => {
    switch (item.actionType) {
      case 'section':
        return <Compass className="h-4 w-4 text-zinc-400" aria-hidden="true" />;
      case 'project':
        return <Layers className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />;
      case 'resume':
        return <FileText className="h-4 w-4 text-zinc-400" aria-hidden="true" />;
      case 'copy-email':
        return <Copy className="h-4 w-4 text-zinc-400" aria-hidden="true" />;
      case 'theme':
        return theme === 'dark' ? (
          <Sun className="h-4 w-4 text-zinc-400" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4 text-zinc-400" aria-hidden="true" />
        );
      case 'external':
        return <ExternalLink className="h-4 w-4 text-zinc-400" aria-hidden="true" />;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-zinc-950/65 px-4 pt-[12vh] backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-white/[0.12] dark:bg-[#111114]"
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3.5 dark:border-white/[0.08]">
          <Search className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
          <label htmlFor="command-palette-input" className="sr-only">
            Search projects, sections, or actions
          </label>
          <input
            ref={inputRef}
            id="command-palette-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to projects, architecture, PyTorch, MLX, or contact..."
            className="w-full bg-transparent text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none dark:text-[#FAFAFA] dark:placeholder:text-zinc-500"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-white/[0.06] dark:hover:text-zinc-200 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[56vh] overflow-y-auto p-2">
          {filteredItems.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-zinc-500 dark:text-zinc-400">
              No matching sections or projects for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            groups.map((groupName) => {
              const itemsInGroup = filteredItems.filter(
                (item) => item.group === groupName
              );
              if (itemsInGroup.length === 0) return null;

              return (
                <div key={groupName} className="mb-2 last:mb-0">
                  <div className="px-3 py-1.5 font-mono text-[10.5px] font-medium text-zinc-400 dark:text-zinc-500">
                    {groupName}
                  </div>
                  <div className="space-y-0.5">
                    {itemsInGroup.map((item) => {
                      const flatIndex = filteredItems.findIndex(
                        (entry) => entry.id === item.id
                      );
                      const active = flatIndex === selectedIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(flatIndex)}
                          onClick={() => executeItem(item)}
                          className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-zinc-100 text-zinc-950 dark:bg-white/[0.08] dark:text-[#FAFAFA]'
                              : 'text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-white/[0.04]'
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="shrink-0">{renderIcon(item)}</span>
                            <div className="min-w-0">
                              <div className="truncate text-sm font-medium">
                                {item.label}
                              </div>
                              <div className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                                {item.description}
                              </div>
                            </div>
                          </div>
                          <ArrowRight
                            className={`h-3.5 w-3.5 shrink-0 transition-opacity ${
                              active ? 'opacity-80' : 'opacity-0'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Keyboard Legend */}
        <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50/70 px-4 py-2.5 font-mono text-[11px] text-zinc-500 dark:border-white/[0.08] dark:bg-[#09090B]/70 dark:text-zinc-500">
          <span>↑↓ Navigate · Enter Select</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
