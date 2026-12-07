import { contact, profile } from '@/content/profile/profile';
import { getInsights } from '@/lib/content/insights';
import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { localizedPath } from '@/lib/i18n/paths';

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

/**
 * A build served from a sub-path (for example a staging copy at
 * /portfolio-v2/) or built with NEXT_PUBLIC_NOINDEX=true is a preview: it
 * asks search engines not to index it, so it never competes with the live site.
 */
export const IS_PREVIEW = BASE_PATH !== '' || process.env.NEXT_PUBLIC_NOINDEX === 'true';

/** Prefixes a public asset path with the base path (for project-site hosting). */
export function asset(path: string): string {
  return `${BASE_PATH}${path}`;
}

export function absoluteUrl(path: string): string {
  return `${profile.url}${BASE_PATH}${path}`;
}

export const sourceRepository = 'https://github.com/techalamgirhossain/techalamgirhossain.github.io';

export interface NavItem {
  key: 'home' | 'about' | 'experience' | 'projects' | 'research' | 'contact' | 'creative' | 'insights' | 'resume';
  path: string;
}

export const primaryNav: NavItem[] = [
  { key: 'home', path: '/' },
  { key: 'about', path: '/about/' },
  { key: 'experience', path: '/experience/' },
  { key: 'projects', path: '/projects/' },
  { key: 'research', path: '/research/' },
  { key: 'contact', path: '/contact/' },
];

/** Secondary pages. Engineering Notes appear only once a note is published. */
export function getSecondaryNav(): NavItem[] {
  const items: NavItem[] = [{ key: 'creative', path: '/creative/' }];
  if (getInsights().length > 0) items.push({ key: 'insights', path: '/insights/' });
  items.push({ key: 'resume', path: '/resume/' });
  return items;
}

/** Everything the client-side navigation needs, prepared on the server. */
export function getNavigationData(locale: Locale) {
  const t = getMessages(locale);
  const toLink = (item: NavItem) => ({ key: item.key, label: t.nav[item.key], href: localizedPath(locale, item.path) });
  return {
    primary: primaryNav.map(toLink),
    secondary: getSecondaryNav().map(toLink),
    cvHref: asset(profile.cv[locale]),
    email: contact.email,
  };
}

export type NavigationData = ReturnType<typeof getNavigationData>;
