import type { Metadata } from 'next';
import { profile } from '@/content/profile/profile';
import { type Locale, locales, ogLocales } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { localizedPath } from '@/lib/i18n/paths';
import { IS_PREVIEW, absoluteUrl, asset } from '@/lib/site';

export interface PageMetaInput {
  locale: Locale;
  /** Locale-neutral path, e.g. /projects/ */
  path: string;
  /** Page title without the site name. Omit on the home page. */
  title?: string;
  description: string;
  type?: 'website' | 'article' | 'profile';
  /** Set to false for pages that exist in one language only. */
  translated?: boolean;
  noindex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
}

export function alternateLanguages(path: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of locales) languages[locale] = absoluteUrl(localizedPath(locale, path));
  languages['x-default'] = absoluteUrl(localizedPath('en', path));
  return languages;
}

export function buildMetadata(input: PageMetaInput): Metadata {
  const t = getMessages(input.locale);
  const url = absoluteUrl(localizedPath(input.locale, input.path));
  const fullTitle = input.title ? `${input.title} | ${profile.name}` : t.meta.homeTitle;
  const image = {
    url: absoluteUrl(`/og/og-${input.locale}.png`),
    width: 1200,
    height: 630,
    alt: t.meta.ogAlt,
  };

  return {
    metadataBase: new URL(absoluteUrl('/')),
    title: { absolute: fullTitle },
    description: input.description,
    applicationName: profile.name,
    authors: [{ name: profile.name, url: absoluteUrl('/') }],
    creator: profile.name,
    alternates: {
      canonical: url,
      languages: input.translated === false ? undefined : alternateLanguages(input.path),
    },
    openGraph: {
      type: input.type ?? 'website',
      url,
      title: fullTitle,
      description: input.description,
      siteName: profile.name,
      locale: ogLocales[input.locale],
      alternateLocale: locales.filter((l) => l !== input.locale).map((l) => ogLocales[l]),
      images: [image],
      ...(input.publishedTime ? { publishedTime: input.publishedTime } : {}),
      ...(input.modifiedTime ? { modifiedTime: input.modifiedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: input.description,
      images: [image.url],
    },
    robots: input.noindex || IS_PREVIEW ? { index: false, follow: true } : { index: true, follow: true },
    icons: {
      icon: [
        { url: asset('/icons/favicon.svg'), type: 'image/svg+xml' },
        { url: asset('/icons/favicon-32.png'), sizes: '32x32', type: 'image/png' },
      ],
      apple: [{ url: asset('/icons/apple-touch-icon.png'), sizes: '180x180' }],
    },
    manifest: asset('/site.webmanifest'),
    formatDetection: { telephone: false, email: false, address: false },
  };
}
