import { describe, expect, it } from 'vitest';
import { applyFilter } from '@/components/projects/ProjectExplorer';
import { projectTemplate } from '@/content/projects/_template';
import { projects } from '@/content/projects/projects';
import { toProjectCard } from '@/lib/content/cards';
import {
  filterProjects,
  getCategoryCounts,
  getFeaturedProjects,
  getProject,
  getProjectPageSlugs,
  getPublishedProjects,
  projectHref,
  visibleSections,
} from '@/lib/content/projects';
import type { Project } from '@/lib/content/types';

const base = projects[1]!;
const make = (overrides: Partial<Project>): Project => ({ ...base, ...overrides });

describe('project selection', () => {
  it('never publishes unpublished or planned projects', () => {
    const source = [
      make({ slug: 'a', published: true, status: 'completed' }),
      make({ slug: 'b', published: false, status: 'completed' }),
      make({ slug: 'c', published: true, status: 'planned' }),
      { ...projectTemplate },
    ];
    expect(getPublishedProjects(source).map((p) => p.slug)).toEqual(['a']);
    expect(getProject('b', source)).toBeUndefined();
    expect(getProject(projectTemplate.slug, source)).toBeUndefined();
  });

  it('keeps the template out of the real project list', () => {
    expect(projects.find((p) => p.slug === projectTemplate.slug)).toBeUndefined();
    expect(projectTemplate.published).toBe(false);
  });

  it('lists featured projects only from published ones', () => {
    const source = [make({ slug: 'a', featured: true }), make({ slug: 'b', featured: true, published: false })];
    expect(getFeaturedProjects(source).map((p) => p.slug)).toEqual(['a']);
  });

  it('gives publications no project page', () => {
    expect(getProjectPageSlugs()).not.toContain('movement-stimulation-through-social-media');
    expect(getProjectPageSlugs()).toContain('shoplifting-detection');
  });

  it('links publication cards to the research page', () => {
    const paper = getProject('movement-stimulation-through-social-media')!;
    expect(projectHref(paper)).toBe('/research/movement-stimulation-through-social-media/');
    expect(projectHref(getProject('web-app-test-automation')!)).toBe('/projects/web-app-test-automation/');
  });
});

describe('filters', () => {
  const source = getPublishedProjects();

  it('counts only categories that have projects', () => {
    const counts = getCategoryCounts(source);
    expect(counts.every((c) => c.count > 0)).toBe(true);
    expect(counts.find((c) => c.category === 'creative-technology')).toBeUndefined();
  });

  it('filters by category', () => {
    expect(filterProjects(source, 'all')).toHaveLength(source.length);
    for (const project of filterProjects(source, 'research')) expect(project.categories).toContain('research');
  });

  it('filters card data the same way on the client', () => {
    const cards = source.map((p) => toProjectCard(p, 'en'));
    expect(applyFilter(cards, 'all')).toHaveLength(cards.length);
    expect(applyFilter(cards, '')).toHaveLength(cards.length);
    expect(applyFilter(cards, 'test-automation').map((c) => c.slug)).toEqual(filterProjects(source, 'test-automation').map((p) => p.slug));
  });
});

describe('case studies', () => {
  it('shows only sections with content', () => {
    const project = make({
      sections: [
        { id: 'introduction', body: { en: ['Text'], de: ['Text'] } },
        { id: 'results', body: { en: [], de: [] } },
        { id: 'limitations', points: { en: [], de: [] } },
      ],
    });
    expect(visibleSections(project, 'en').map((s) => s.id)).toEqual(['introduction']);
  });

  it('builds localized cards', () => {
    const card = toProjectCard(getProject('web-app-test-automation')!, 'de');
    expect(card.href).toBe('/de/projects/web-app-test-automation/');
    expect(card.statusLabel).toBe('Abgeschlossen');
    expect(card.categories.map((c) => c.label)).toContain('Testautomatisierung');
  });
});
