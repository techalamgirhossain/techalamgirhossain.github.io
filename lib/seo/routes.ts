import { publications } from '@/content/publications/publications';
import { getCreativeWorks } from '@/lib/content/creative';
import { getInsights } from '@/lib/content/insights';
import { getProjectPageSlugs } from '@/lib/content/projects';

/** Every public, locale-neutral path on the site (used by the sitemap and the link checker tests). */
export function getAllPaths(): string[] {
  const insights = getInsights();
  return [
    '/',
    '/about/',
    '/experience/',
    '/projects/',
    ...getProjectPageSlugs().map((slug) => `/projects/${slug}/`),
    '/research/',
    ...publications.map((pub) => `/research/${pub.slug}/`),
    '/creative/',
    ...getCreativeWorks().map((work) => `/creative/${work.slug}/`),
    ...(insights.length ? ['/insights/', ...insights.map((note) => `/insights/${note.slug}/`)] : []),
    '/resume/',
    '/contact/',
    '/privacy/',
  ];
}
