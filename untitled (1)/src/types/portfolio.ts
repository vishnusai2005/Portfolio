export type ProjectCategory =
  | 'All'
  | 'Deep Learning & NLP'
  | 'Computer Vision & ML';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTag: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured?: boolean;
  summary: string;
  problem: string;
  architecture: string;
  pipelineSteps: string[];
  metrics: ProjectMetric[];
  stack: string[];
  repoSlug: string;
  repoUrl: string;
  demoUrl?: string;
  demoLabel?: string;
  schematicType?: 'siamese' | 'seq2seq' | 'naivebayes' | 'sequence' | 'default';
}

export interface HeroMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
  targetSection: string;
  targetProjectId?: string;
}

export interface ArchitectureSpec {
  id: string;
  filename: string;
  title: string;
  runtime: string;
  summary: string;
  stages: { step: string; detail: string }[];
  metrics: { label: string; value: string }[];
  projectId: string;
}

export interface EngineeringPrinciple {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  proof: string;
}

export interface ExperienceMilestone {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  kind: string;
  highlights: string[];
}

export interface StackCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface CommandItem {
  id: string;
  label: string;
  description: string;
  group: 'Navigation' | 'Flagship Projects' | 'Quick Actions';
  keywords: string[];
  actionType: 'section' | 'project' | 'theme' | 'copy-email' | 'resume' | 'external';
  target: string;
}
