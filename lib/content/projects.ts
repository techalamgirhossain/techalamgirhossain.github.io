import { projects as allProjects } from '@/content/projects/projects';
import type { Locale } from '@/lib/i18n/config';
import type { Project, ProjectCategory } from './types';

/** Filter order on the projects page. */
export const projectCategories: ProjectCategory[] = [
  'quality-assurance',
  'test-automation',
  'artificial-intelligence',
  'computer-vision',
  'research',
  'creative-technology',
];

export function getPublishedProjects(source: Project[] = allProjects): Project[] {
  return source.filter((project) => project.published && project.status !== 'planned');
}

export function getFeaturedProjects(source: Project[] = allProjects): Project[] {
  return getPublishedProjects(source).filter((project) => project.featured);
}

export function getProject(slug: string, source: Project[] = allProjects): Project | undefined {
  return getPublishedProjects(source).find((project) => project.slug === slug);
}

/** Projects with their own page under /projects/<slug>/ (publications live under /research/). */
export function getProjectPageSlugs(source: Project[] = allProjects): string[] {
  return getPublishedProjects(source)
    .filter((project) => project.layout !== 'publication')
    .map((project) => project.slug);
}

export function filterProjects(projects: Project[], category: ProjectCategory | 'all'): Project[] {
  if (category === 'all') return projects;
  return projects.filter((project) => project.categories.includes(category));
}

/** Categories that have at least one published project, in filter order, with counts. */
export function getCategoryCounts(projects: Project[]): { category: ProjectCategory; count: number }[] {
  return projectCategories
    .map((category) => ({ category, count: filterProjects(projects, category).length }))
    .filter((entry) => entry.count > 0);
}

/** Where a project card leads. */
export function projectHref(project: Project): string {
  if (project.layout === 'publication' && project.publication) return `/research/${project.publication}/`;
  return `/projects/${project.slug}/`;
}

/** Case-study sections that have something to show in the given language. */
export function visibleSections(project: Project, locale: Locale) {
  return project.sections.filter(
    (section) => (section.body?.[locale]?.length ?? 0) > 0 || (section.points?.[locale]?.length ?? 0) > 0,
  );
}
