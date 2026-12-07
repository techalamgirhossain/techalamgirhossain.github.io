import type { MetadataRoute } from 'next';
import { locales } from '@/lib/i18n/config';
import { localizedPath } from '@/lib/i18n/paths';
import { alternateLanguages } from '@/lib/seo/metadata';
import { getAllPaths } from '@/lib/seo/routes';
import { absoluteUrl } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return getAllPaths().flatMap((path) =>
    locales.map((locale) => ({
      url: absoluteUrl(localizedPath(locale, path)),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : path.split('/').length > 3 ? 0.6 : 0.8,
      alternates: { languages: alternateLanguages(path) },
    })),
  );
}
