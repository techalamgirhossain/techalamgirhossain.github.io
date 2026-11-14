import type { MetadataRoute } from 'next';
import { site, thesis } from '@/content/site';
import { getStories } from '@/lib/stories';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, '') + (process.env.NEXT_PUBLIC_BASE_PATH ?? '');
  const pages = ['/', '/projects/', `/projects/${thesis.slug}/`, '/research/', '/creative/'];
  const stories = getStories().map((s) => `/creative/stories/${s.slug}/`);
  return [...pages, ...stories].map((path) => ({ url: `${base}${path}`, lastModified: new Date() }));
}
