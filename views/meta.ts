import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { buildMetadata } from '@/lib/seo/metadata';

/** Metadata for pages whose title and description come from messages/<locale>.json */
type MetaKey = 'about' | 'experience' | 'projects' | 'research' | 'creative' | 'resume' | 'contact' | 'privacy' | 'insights';

const paths: Record<MetaKey, string> = {
  about: '/about/',
  experience: '/experience/',
  projects: '/projects/',
  research: '/research/',
  creative: '/creative/',
  resume: '/resume/',
  contact: '/contact/',
  privacy: '/privacy/',
  insights: '/insights/',
};

export function homeMetadata(locale: Locale) {
  const t = getMessages(locale);
  return buildMetadata({ locale, path: '/', description: t.meta.homeDescription, type: 'profile' });
}

export function pageMetadata(locale: Locale, key: MetaKey) {
  const section = getMessages(locale)[key];
  return buildMetadata({ locale, path: paths[key], title: section.metaTitle, description: section.metaDescription });
}
