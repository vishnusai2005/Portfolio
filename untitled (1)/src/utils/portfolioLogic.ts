import {
  CommandItem,
  ExperienceMilestone,
  ProjectCategory,
  ProjectItem,
  StackCategory,
} from '../types/portfolio';

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getCategoryCounts(
  projects: ProjectItem[],
  categories: ProjectCategory[]
): Record<ProjectCategory, number> {
  const counts = {} as Record<ProjectCategory, number>;
  for (const cat of categories) {
    counts[cat] =
      cat === 'All'
        ? projects.length
        : projects.filter((p) => p.category === cat).length;
  }
  return counts;
}

export function getAdjacentProject(
  projects: ProjectItem[],
  currentId: string,
  direction: 'next' | 'prev'
): ProjectItem | null {
  if (projects.length === 0) return null;
  const idx = projects.findIndex((p) => p.id === currentId);
  if (idx === -1) return projects[0];
  const delta = direction === 'next' ? 1 : -1;
  const nextIndex = (idx + delta + projects.length) % projects.length;
  return projects[nextIndex];
}

export function buildCommandItems(
  projects: ProjectItem[],
  socials: { github: string; linkedin: string; huggingface: string }
): CommandItem[] {
  const navigation: CommandItem[] = [
    {
      id: 'nav-projects',
      label: 'Projects Showcase',
      description: 'Jump to flagship AI/ML systems and architecture case studies',
      group: 'Navigation',
      keywords: ['projects', 'work', 'bento', 'portfolio', 'models'],
      actionType: 'section',
      target: '#projects',
    },
    {
      id: 'nav-research',
      label: 'Research & Systems Philosophy',
      description: 'First-principles deep learning, Apple Silicon AI, full pipelines',
      group: 'Navigation',
      keywords: ['research', 'systems', 'architecture', 'think', 'numpy', 'mlx'],
      actionType: 'section',
      target: '#research',
    },
    {
      id: 'nav-experience',
      label: 'Experience & Milestones',
      description: 'IIT Tirupati Boot Camp, National Hackathons, B.Tech CSE (AI & ML)',
      group: 'Navigation',
      keywords: ['experience', 'milestones', 'iit', 'hackathon', 'education', 'cgpa'],
      actionType: 'section',
      target: '#experience',
    },
    {
      id: 'nav-stack',
      label: 'Technical Stack Matrix',
      description: 'PyTorch, Apple MLX, ONNX, FAISS, FastAPI, LangChain, Gradio',
      group: 'Navigation',
      keywords: ['stack', 'skills', 'tools', 'pytorch', 'onnx', 'faiss', 'langchain'],
      actionType: 'section',
      target: '#stack',
    },
    {
      id: 'nav-contact',
      label: 'Contact & Recruiter Links',
      description: 'Copy email address and view GitHub, LinkedIn, and Hugging Face',
      group: 'Navigation',
      keywords: ['contact', 'email', 'hire', 'recruiter', 'talk'],
      actionType: 'section',
      target: '#contact',
    },
  ];

  const projectCommands: CommandItem[] = projects.map((project) => ({
    id: `proj-${project.id}`,
    label: project.title,
    description: `${project.shortTag} — ${project.stack.slice(0, 4).join(', ')}`,
    group: 'Flagship Projects',
    keywords: [
      project.title,
      project.shortTag,
      project.category,
      project.repoSlug,
      ...project.stack,
    ],
    actionType: 'project',
    target: project.id,
  }));

  const actions: CommandItem[] = [
    {
      id: 'act-resume',
      label: 'View / Download Resume',
      description: 'Open structured engineering resume preview and download HTML/PDF',
      group: 'Quick Actions',
      keywords: ['resume', 'cv', 'download', 'pdf'],
      actionType: 'resume',
      target: 'resume',
    },
    {
      id: 'act-copy-email',
      label: 'Copy Email Address',
      description: 'Copy a20056vishnusai_5@icloud.com to clipboard',
      group: 'Quick Actions',
      keywords: ['copy', 'email', 'mail', 'contact'],
      actionType: 'copy-email',
      target: 'email',
    },
    {
      id: 'act-theme',
      label: 'Toggle Light / Dark Theme',
      description: 'Switch between obsidian dark mode and crisp light mode',
      group: 'Quick Actions',
      keywords: ['theme', 'dark', 'light', 'mode', 'appearance'],
      actionType: 'theme',
      target: 'theme',
    },
    {
      id: 'act-github',
      label: 'Open GitHub Profile',
      description: 'github.com/vishnusai2005',
      group: 'Quick Actions',
      keywords: ['github', 'code', 'repos', 'git'],
      actionType: 'external',
      target: socials.github,
    },
    {
      id: 'act-linkedin',
      label: 'Open LinkedIn Profile',
      description: 'linkedin.com/in/vishnusai-vydhyam',
      group: 'Quick Actions',
      keywords: ['linkedin', 'network', 'profile'],
      actionType: 'external',
      target: socials.linkedin,
    },
    {
      id: 'act-hf',
      label: 'Open Hugging Face Spaces',
      description: 'huggingface.co/v2005',
      group: 'Quick Actions',
      keywords: ['hugging face', 'huggingface', 'spaces', 'gradio', 'models'],
      actionType: 'external',
      target: socials.huggingface,
    },
  ];

  return [...navigation, ...projectCommands, ...actions];
}

export function searchCommandItems(items: CommandItem[], query: string): CommandItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return items;

  const tokens = normalized.split(/\s+/).filter(Boolean);

  return items
    .map((item) => {
      const labelLower = item.label.toLowerCase();
      const descLower = item.description.toLowerCase();
      const keywordsLower = item.keywords.join(' ').toLowerCase();
      const haystack = `${labelLower} ${descLower} ${keywordsLower}`;

      const allMatch = tokens.every((token) => haystack.includes(token));
      if (!allMatch) return null;

      let score = 0;
      if (labelLower.startsWith(normalized)) score += 100;
      else if (labelLower.includes(normalized)) score += 60;
      else if (keywordsLower.includes(normalized)) score += 40;
      else score += 20;

      if (item.group === 'Flagship Projects') score += 5;
      return { item, score };
    })
    .filter((entry): entry is { item: CommandItem; score: number } => entry !== null)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildResumeHtml(
  profile: {
    name: string;
    role: string;
    education: string;
    email: string;
    socials: { github: string; linkedin: string; huggingface: string };
  },
  projects: ProjectItem[],
  experience: ExperienceMilestone[],
  stack: StackCategory[]
): string {
  const projectRows = projects
    .slice(0, 6)
    .map(
      (p) => `
      <div class="item">
        <div class="row">
          <strong>${escapeHtml(p.title)}</strong>
          <span class="mono">${escapeHtml(p.stack.join(' · '))}</span>
        </div>
        <p>${escapeHtml(p.summary)}</p>
      </div>`
    )
    .join('');

  const expRows = experience
    .map(
      (e) => `
      <div class="item">
        <div class="row">
          <strong>${escapeHtml(e.role)} — ${escapeHtml(e.organization)}</strong>
          <span class="mono">${escapeHtml(e.period)} · ${escapeHtml(e.location)}</span>
        </div>
        <ul>${e.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>
      </div>`
    )
    .join('');

  const stackRows = stack
    .map(
      (cat) => `
      <p><strong>${escapeHtml(cat.title)}:</strong> ${escapeHtml(cat.items.join(', '))}</p>`
    )
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(profile.name)} — Resume</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #111114; max-width: 820px; margin: 32px auto; padding: 0 24px; line-height: 1.5; }
    header { border-bottom: 1px solid #e4e4e7; padding-bottom: 16px; margin-bottom: 20px; }
    h1 { margin: 0; font-size: 26px; letter-spacing: -0.02em; }
    h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #52525b; border-bottom: 1px solid #f4f4f5; padding-bottom: 6px; margin: 22px 0 12px; }
    .meta { font-size: 13px; color: #52525b; margin-top: 6px; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; color: #52525b; }
    .row { display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    .item { margin-bottom: 12px; }
    p, li { font-size: 13.5px; margin: 4px 0; }
    ul { margin: 4px 0 0 18px; padding: 0; }
  </style>
</head>
<body>
  <header>
    <h1>${escapeHtml(profile.name)}</h1>
    <div class="meta">${escapeHtml(profile.role)} · ${escapeHtml(profile.education)}</div>
    <div class="meta mono">${escapeHtml(profile.email)} · ${escapeHtml(profile.socials.github)} · ${escapeHtml(profile.socials.linkedin)} · ${escapeHtml(profile.socials.huggingface)}</div>
  </header>
  <section>
    <h2>Experience, Hackathons & Education</h2>
    ${expRows}
  </section>
  <section>
    <h2>Flagship AI/ML Systems</h2>
    ${projectRows}
  </section>
  <section>
    <h2>Technical Stack</h2>
    ${stackRows}
  </section>
</body>
</html>`;
}
