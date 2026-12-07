export const locales = ['en', 'de'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

/** A value with one version per language. */
export type Localized<T = string> = Record<Locale, T>;

export const localeNames: Record<Locale, string> = {
  en: 'English',
  de: 'Deutsch',
};

/** BCP 47 tags for hreflang, Open Graph and JSON-LD. */
export const localeTags: Record<Locale, string> = {
  en: 'en',
  de: 'de',
};

export const ogLocales: Record<Locale, string> = {
  en: 'en_US',
  de: 'de_DE',
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}
