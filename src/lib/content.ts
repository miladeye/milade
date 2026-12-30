import settingsData from '../data/settings.json';
import homeData from '../data/home.json';
import projectsData from '../data/projects.json';
import page3d from '../data/pages/3d.json';
import pageEditing from '../data/pages/editing.json';
import pageMotion from '../data/pages/motion-design.json';
import pageWork from '../data/pages/work.json';

export type SiteSettings = {
  brand: string;
  footerText: string;
  footerTags: string;
};

export type FocusItem = {
  title: string;
  text: string;
};

export type PageContent = {
  seoTitle: string;
  seoDescription: string;
  kicker: string;
  heading: string;
  lead: string;
  focus: FocusItem[];
  projectsLabel: string;
  projectsTitle: string;
};

export type Project = {
  title: string;
  category: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  link?: string;
  linkLabel?: string;
};

const pages: Record<string, PageContent> = {
  '3d': page3d,
  'editing': pageEditing,
  'motion-design': pageMotion,
  'work': pageWork,
};

const categoryByPage: Record<string, string | null> = {
  '3d': '3D Art',
  'editing': 'Anime Editing',
  'motion-design': 'Motion Design',
  'work': null,
};

export function getSettings(): SiteSettings {
  return settingsData;
}

export function getHome() {
  return homeData;
}

export function getPage(slug: string): PageContent {
  return pages[slug];
}

export function getProjects(slug: string): Project[] {
  const category = categoryByPage[slug] ?? null;
  const projects = projectsData as Project[];
  return category ? projects.filter((project) => project.category === category) : projects;
}

export function normalizeBase(base: string): string {
  const withLeadingSlash = base.startsWith('/') ? base : `/${base}`;
  return withLeadingSlash.endsWith('/') ? withLeadingSlash : `${withLeadingSlash}/`;
}

export function assetUrl(path: string | undefined, base: string): string {
  if (!path) return '';
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) return path;
  return `${normalizeBase(base)}${path.replace(/^\/+/, '')}`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Turns ==highlighted== words into a gradient span and new lines into <br />.
 * Everything else is escaped before it reaches the page.
 */
export function renderAccent(value: string, accentClass = 'grad'): string {
  const escaped = escapeHtml(value ?? '');
  const safeClass = accentClass === 'grad-cyan' ? 'grad-cyan' : 'grad';
  return escaped
    .replace(/==([^=\n]+)==/g, (_match, highlighted: string) => `<span class="${safeClass}">${highlighted}</span>`)
    .replace(/\r?\n/g, '<br />');
}
