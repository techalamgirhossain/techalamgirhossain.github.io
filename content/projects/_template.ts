/**
 * TEMPLATE FOR A NEW PROJECT. Not imported anywhere, so nothing here is
 * published.
 *
 * 1. Copy the object below into the `projects` list in projects.ts.
 * 2. Keep `published: false` until the work exists and the links work.
 * 3. Fill only the case-study sections you can back up. Empty sections are
 *    not shown, so leave a section out rather than guess.
 *
 * Ideas noted for later (not started, therefore not on the site):
 *   - Playwright end-to-end automation framework
 *   - REST API testing framework
 *   - Performance testing dashboard
 *   - AI model validation framework
 *   - Computer vision evaluation toolkit
 */
import type { Project } from '@/lib/content/types';

export const projectTemplate: Project = {
  slug: 'my-new-project',
  published: false,
  title: { en: 'Project title', de: 'Projekttitel' },
  summary: { en: 'One or two sentences on what it does.', de: 'Ein bis zwei Sätze dazu, was es tut.' },
  categories: ['test-automation'],
  status: 'planned',
  period: { en: '', de: '' },
  context: { en: 'Personal project', de: 'Eigenes Projekt' },
  stack: [],
  contribution: { en: '', de: '' },
  layout: 'case-study',
  links: { github: '', demo: '' },
  featured: false,
  visual: 'test-run',
  sections: [
    { id: 'introduction', body: { en: [], de: [] } },
    { id: 'problem', body: { en: [], de: [] } },
    { id: 'objectives', points: { en: [], de: [] } },
    { id: 'role', points: { en: [], de: [] } },
    { id: 'architecture', body: { en: [], de: [] } },
    { id: 'methodology', body: { en: [], de: [] } },
    { id: 'challenges', points: { en: [], de: [] } },
    { id: 'decisions', points: { en: [], de: [] } },
    { id: 'testing', body: { en: [], de: [] } },
    { id: 'results', body: { en: [], de: [] } },
    { id: 'limitations', points: { en: [], de: [] } },
    { id: 'future', points: { en: [], de: [] } },
  ],
};
