import type { MetadataRoute } from 'next';
import { locales, site, thesis } from '@/content/site';
import { lp } from '@/lib/i18n';
import { getNarratedStories } from '@/lib/storytelling';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, '') + (process.env.NEXT_PUBLIC_BASE_PATH ?? '');
  const pages = [
    '/',
    '/projects/',
    `/projects/${thesis.slug}/`,
    '/research/',
    '/creative/',
    ...getNarratedStories().map((s) => `/creative/storytelling/${s.slug}/`),
  ];
  return pages.flatMap((path) =>
    locales.map((l) => ({
      url: `${base}${lp(l, path)}`,
      lastModified: new Date(),
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${base}${lp(x, path)}`])) },
    })),
  );
}
