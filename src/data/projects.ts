import rawData from './projects.json';

export type ProjectStatus = 'live' | 'completed' | 'launching-soon' | 'in-progress' | (string & {});

export type ProjectCardData = {
  headline: string;
  summary: string;
  image: string;
  imageAlt?: string;
  theme?: 'dark' | 'light';
};

export type ProjectHeroData = {
  label?: string;
  stack?: string[];
  image?: string;
};

export type ProjectResult = {
  value: string;
  label: string;
};

export type ProjectGalleryItem = {
  src: string;
  alt?: string;
  caption?: string;
};

export type ProjectTestimonial = {
  quote: string;
  name: string;
  role?: string;
  company?: string;
  avatar?: string;
};

export type ProjectLinks = {
  live?: string | null;
  caseStudy?: string | null;
};

export type ProjectSeo = {
  title?: string;
  description?: string;
  ogImage?: string;
};

export type PortfolioProject = {
  published?: boolean;
  slug: string;
  status: ProjectStatus;
  title: string;
  category: string;
  year?: string;
  role?: string;
  industry?: string;
  card: ProjectCardData;
  hero?: ProjectHeroData;
  overview?: string;
  problem?: string;
  solution?: string[];
  results?: ProjectResult[];
  stack?: string[];
  links?: ProjectLinks;
  gallery?: ProjectGalleryItem[];
  testimonial?: ProjectTestimonial | null;
  seo?: ProjectSeo;
  isDraft?: boolean;
};

export type ProjectsSettings = {
  heroProject: string;
  homeFeatured: string[];
  categories: string[];
  statusLabels: Record<string, string>;
};

type RawProjectsFile = {
  settings: ProjectsSettings;
  projects: PortfolioProject[];
};

const file = rawData as RawProjectsFile;
export const PROJECT_SETTINGS: ProjectsSettings = file.settings;

// Single source of truth: mark unpublished entries as drafts; hide them in production UI
const allProjects: PortfolioProject[] = (file.projects ?? []).map((p) => {
  const isPublished = p.published !== false;
  return {
    ...p,
    published: isPublished,
    isDraft: !isPublished,
  };
});

const visibleProjects: PortfolioProject[] = import.meta.env.DEV
  ? allProjects
  : allProjects.filter((p) => p.published !== false);

// Dev-only config integrity checks (never throw or crash the page)
if (import.meta.env.DEV) {
  const pubCount = allProjects.filter((p) => !p.isDraft).length;
  const draftCount = allProjects.filter((p) => p.isDraft).length;
  console.log(`Loaded ${pubCount} published and ${draftCount} draft projects`);

  const bySlug = new Map<string, PortfolioProject>();
  for (const p of allProjects) {
    if (bySlug.has(p.slug)) {
      console.error(`[projects] Duplicate project slug: "${p.slug}"`);
    }
    bySlug.set(p.slug, p);
  }

  if (PROJECT_SETTINGS.heroProject && !bySlug.has(PROJECT_SETTINGS.heroProject)) {
    console.error(
      `[projects] settings.heroProject "${PROJECT_SETTINGS.heroProject}" not found in projects.json.`,
    );
  }

  const seenFeatured = new Set<string>();
  for (const slug of PROJECT_SETTINGS.homeFeatured ?? []) {
    if (seenFeatured.has(slug)) {
      console.error(`[projects] Duplicate slug "${slug}" in settings.homeFeatured.`);
      continue;
    }
    seenFeatured.add(slug);
    if (!bySlug.has(slug)) {
      console.error(`[projects] settings.homeFeatured slug "${slug}" not found in projects.json.`);
    }
  }
}

/** Kept as a no-op hook for existing consumers now that projects live in one JSON file. */
export function useProjectsSync(): boolean {
  return true;
}

/** Returns all visible projects (published only in production; published + drafts in dev). */
export function getProjects(): PortfolioProject[] {
  return visibleProjects;
}

/** Returns a visible project by slug, or undefined. */
export function getProject(slug: string | undefined): PortfolioProject | undefined {
  if (!slug) return undefined;
  return visibleProjects.find((p) => p.slug === slug);
}

/** Returns homepage featured projects in settings.homeFeatured order (skipping missing/duplicates). */
export function getHomeFeatured(): PortfolioProject[] {
  const bySlug = new Map(visibleProjects.map((p) => [p.slug, p]));
  const result: PortfolioProject[] = [];
  const seen = new Set<string>();
  for (const slug of PROJECT_SETTINGS.homeFeatured ?? []) {
    if (seen.has(slug)) continue;
    seen.add(slug);
    const found = bySlug.get(slug);
    if (found) result.push(found);
  }
  return result;
}

/** Returns the hero featured project (falls back gracefully to first visible project if missing). */
export function getHeroProject(): PortfolioProject | undefined {
  return (
    visibleProjects.find((p) => p.slug === PROJECT_SETTINGS.heroProject) ?? visibleProjects[0]
  );
}

/** Returns only categories that have at least one visible project, ordered by settings.categories. */
export function getCategories(): string[] {
  const active = new Set(visibleProjects.map((p) => p.category).filter(Boolean));
  return (PROJECT_SETTINGS.categories ?? []).filter((cat) => active.has(cat));
}

/** Returns previous and next visible projects wrapping around. */
export function getAdjacent(slug: string): {
  prev: PortfolioProject | null;
  next: PortfolioProject | null;
} {
  const idx = visibleProjects.findIndex((p) => p.slug === slug);
  if (idx === -1 || visibleProjects.length < 2) {
    return { prev: null, next: null };
  }
  return {
    prev: visibleProjects[(idx - 1 + visibleProjects.length) % visibleProjects.length],
    next: visibleProjects[(idx + 1) % visibleProjects.length],
  };
}

/** Resolves a human-readable status label from settings.statusLabels. */
export function getStatusLabel(status: string | undefined): string | null {
  if (!status) return null;
  return PROJECT_SETTINGS.statusLabels?.[status] ?? null;
}
