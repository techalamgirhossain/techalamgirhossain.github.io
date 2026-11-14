'use client';

import { usePathname } from 'next/navigation';
import { localeFromPath, ui } from '@/lib/i18n';

/** Language of the current page, for client components in the shared layout. */
export function useLocale() {
  const pathname = usePathname() ?? '/';
  const locale = localeFromPath(pathname);
  return { locale, t: ui[locale], pathname };
}
