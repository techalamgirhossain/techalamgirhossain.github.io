'use client';

import { useLocale } from './useLocale';

export default function SkipLink() {
  const { t } = useLocale();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-surface focus:px-4 focus:py-2 focus:text-royal"
    >
      {t.skip}
    </a>
  );
}
