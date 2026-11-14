import type { Metadata } from 'next';
import { site, type Locale } from '@/content/site';
import { lp } from './i18n';

/**
 * Page metadata for one language: title, description, canonical URL, the
 * alternate-language link (hreflang) and Open Graph tags.
 */
export function pageMeta(
  locale: Locale,
  path: string,
  opts: { title?: string; description?: string; type?: 'website' | 'article'; authors?: string[] } = {},
): Metadata {
  const url = lp(locale, path);
  const description = opts.description ?? site.description[locale];
  const fullTitle = opts.title ? `${opts.title} | ${site.name}` : `${site.name} | ${site.role[locale]}`;
  return {
    title: opts.title ? opts.title : { absolute: fullTitle },
    description,
    alternates: {
      canonical: url,
      languages: { en: lp('en', path), de: lp('de', path), 'x-default': lp('en', path) },
    },
    openGraph: {
      ...(opts.type === 'article' ? { type: 'article' as const, authors: opts.authors } : { type: 'website' as const }),
      siteName: site.name,
      locale: locale === 'de' ? 'de_DE' : 'en_GB',
      alternateLocale: locale === 'de' ? 'en_GB' : 'de_DE',
      title: fullTitle,
      description,
      url,
      images: [{ url: '/og.png', width: 1200, height: 630, alt: `${site.name}, ${site.role[locale]}` }],
    },
  };
}
