import { contact } from '@/content/site';

/** Social links that have a URL. Empty ones in content/site.ts are skipped. */
export function socialLinks(): { label: string; href: string }[] {
  return [
    { label: 'LinkedIn', href: contact.linkedin },
    { label: 'Google Scholar', href: contact.scholar },
    { label: 'GitHub', href: contact.github },
    { label: 'YouTube', href: contact.youtube },
    { label: 'Blog', href: contact.blog },
  ].filter((l) => l.href);
}
