import { describe, expect, it } from 'vitest';
import de from '@/messages/de.json';
import en from '@/messages/en.json';
import { getLocaleFromPath, localizedPath, normalizePath, stripLocale, switchLocalePath } from '@/lib/i18n/paths';
import { format, getMessages } from '@/lib/i18n/messages';

type Tree = { [key: string]: Tree | string | string[] };

function shape(tree: Tree, prefix = ''): string[] {
  return Object.entries(tree).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'string') return [path];
    if (Array.isArray(value)) return [`${path}[${value.length}]`];
    return shape(value, path);
  });
}

function leaves(tree: Tree): string[] {
  return Object.values(tree).flatMap((value) => (typeof value === 'string' ? [value] : Array.isArray(value) ? value : leaves(value)));
}

describe('translation files', () => {
  it('German has exactly the keys of English, with the same list lengths', () => {
    expect(shape(de as Tree)).toEqual(shape(en as Tree));
  });

  it('has no empty strings in either language', () => {
    for (const dict of [en, de]) {
      for (const text of leaves(dict as Tree)) expect(text.trim()).not.toBe('');
    }
  });

  it('keeps the same {placeholders} in both languages', () => {
    const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort().join(',');
    const enLeaves = leaves(en as Tree);
    const deLeaves = leaves(de as Tree);
    enLeaves.forEach((text, i) => expect(placeholders(deLeaves[i]!)).toBe(placeholders(text)));
  });

  it('has no placeholder copy', () => {
    for (const text of [...leaves(en as Tree), ...leaves(de as Tree)]) {
      expect(text).not.toMatch(/lorem ipsum|TODO|TBD|coming soon/i);
    }
  });

  it('returns the dictionary for each locale', () => {
    expect(getMessages('en').nav.projects).toBe('Projects');
    expect(getMessages('de').nav.projects).toBe('Projekte');
  });
});

describe('format', () => {
  it('fills placeholders and leaves unknown ones', () => {
    expect(format('Showing {count} of {total}', { count: 2, total: 4 })).toBe('Showing 2 of 4');
    expect(format('Hello {name}', {})).toBe('Hello {name}');
  });
});

describe('paths', () => {
  it('normalises to a trailing slash and keeps file paths and hashes', () => {
    expect(normalizePath('about')).toBe('/about/');
    expect(normalizePath('/about/#x')).toBe('/about/#x');
    expect(normalizePath('/documents/cv.pdf')).toBe('/documents/cv.pdf');
    expect(normalizePath('//projects//')).toBe('/projects/');
  });

  it('builds localized paths', () => {
    expect(localizedPath('en', '/')).toBe('/');
    expect(localizedPath('de', '/')).toBe('/de/');
    expect(localizedPath('de', '/projects/x/')).toBe('/de/projects/x/');
  });

  it('strips the locale and base path', () => {
    expect(stripLocale('/de/')).toBe('/');
    expect(stripLocale('/de/research/')).toBe('/research/');
    expect(stripLocale('/design/')).toBe('/design/');
    expect(stripLocale('/portfolio/de/about/', '/portfolio')).toBe('/about/');
  });

  it('detects the locale from a path', () => {
    expect(getLocaleFromPath('/de')).toBe('de');
    expect(getLocaleFromPath('/de/about/')).toBe('de');
    expect(getLocaleFromPath('/demo/')).toBe('en');
  });

  it('switches language and keeps the page', () => {
    expect(switchLocalePath('/projects/web-app-test-automation/', 'de')).toBe('/de/projects/web-app-test-automation/');
    expect(switchLocalePath('/de/projects/', 'en')).toBe('/projects/');
    expect(switchLocalePath('/de', 'en')).toBe('/');
  });
});
