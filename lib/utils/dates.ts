import type { Locale } from '@/lib/i18n/config';

const intlLocale: Record<Locale, string> = { en: 'en-GB', de: 'de-DE' };

/** "2026-02" -> "Feb 2026" / "Feb. 2026" */
export function formatMonth(value: string, locale: Locale): string {
  const [year, month] = value.split('-').map(Number);
  if (!year || !month) return value;
  return new Intl.DateTimeFormat(intlLocale[locale], { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(year, month - 1, 1)),
  );
}

/** "2021-07-06" -> "6 July 2021" / "6. Juli 2021" */
export function formatDate(value: string, locale: Locale): string {
  const [year, month, day] = value.split('-').map(Number);
  if (!year || !month || !day) return value;
  return new Intl.DateTimeFormat(intlLocale[locale], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(year, month - 1, day)),
  );
}

export function formatRange(start: string, end: string | 'present', locale: Locale, presentLabel: string): string {
  return `${formatMonth(start, locale)} – ${end === 'present' ? presentLabel : formatMonth(end, locale)}`;
}

/** Whole months between two YYYY-MM values, inclusive of both months. */
export function monthsBetween(start: string, end: string): number {
  const [sy, sm] = start.split('-').map(Number);
  const [ey, em] = end.split('-').map(Number);
  if (!sy || !sm || !ey || !em) return 0;
  return (ey - sy) * 12 + (em - sm) + 1;
}
