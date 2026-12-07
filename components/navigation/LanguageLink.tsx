'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type Locale, localeNames } from '@/lib/i18n/config';
import { switchLocalePath } from '@/lib/i18n/paths';

/** Links to the same page in the other language. Works without JavaScript. */
export function LanguageLink({
  locale,
  label,
  className = '',
  variant = 'short',
}: {
  locale: Locale;
  label: string;
  className?: string;
  variant?: 'short' | 'long';
}) {
  const pathname = usePathname() ?? '/';
  const target: Locale = locale === 'en' ? 'de' : 'en';
  const href = switchLocalePath(pathname, target);
  return (
    <Link
      href={href}
      hrefLang={target}
      lang={variant === 'long' ? target : undefined}
      aria-label={variant === 'short' ? `${label}, ${target.toUpperCase()}` : undefined}
      title={label}
      prefetch={false}
      className={className}
      data-testid="language-switch"
    >
      {variant === 'short' ? target.toUpperCase() : localeNames[target]}
    </Link>
  );
}
