import { type Locale, defaultLocale, locales } from './config';

/**
 * URL helpers. English lives at the root, German under /de/. Every internal
 * path ends with a slash, matching `trailingSlash: true` in next.config.ts so
 * static hosting serves each page without a redirect.
 */

export function normalizePath(path: string): string {
  const [pathname = '/', hash] = path.split('#');
  let clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  clean = clean.replace(/\/{2,}/g, '/');
  if (!clean.endsWith('/') && !/\.[a-z0-9]+$/i.test(clean)) clean = `${clean}/`;
  return hash ? `${clean}#${hash}` : clean;
}

/** Removes the /de prefix (and a base path, if given) from a pathname. */
export function stripLocale(pathname: string, basePath = ''): string {
  let path = pathname;
  if (basePath && path.startsWith(basePath)) path = path.slice(basePath.length) || '/';
  path = normalizePath(path);
  for (const locale of locales) {
    if (locale === defaultLocale) continue;
    if (path === `/${locale}/`) return '/';
    if (path.startsWith(`/${locale}/`)) return path.slice(locale.length + 1);
  }
  return path;
}

export function getLocaleFromPath(pathname: string, basePath = ''): Locale {
  let path = pathname;
  if (basePath && path.startsWith(basePath)) path = path.slice(basePath.length) || '/';
  for (const locale of locales) {
    if (locale === defaultLocale) continue;
    if (path === `/${locale}` || path.startsWith(`/${locale}/`)) return locale;
  }
  return defaultLocale;
}

/** Builds the localized version of a locale-neutral path such as /projects/. */
export function localizedPath(locale: Locale, path = '/'): string {
  const clean = normalizePath(path);
  if (locale === defaultLocale) return clean;
  return clean === '/' ? `/${locale}/` : `/${locale}${clean}`;
}

/** The same page in another language. */
export function switchLocalePath(pathname: string, target: Locale, basePath = ''): string {
  return localizedPath(target, stripLocale(pathname, basePath));
}
