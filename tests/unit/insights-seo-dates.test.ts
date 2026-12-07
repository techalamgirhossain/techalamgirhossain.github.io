import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { extractHeadings, getInsight, getInsights, getRelatedInsights, parseInsight } from '@/lib/content/insights';
import { getTranslation, parseTranslation } from '@/lib/content/creative';
import { publications } from '@/content/publications/publications';
import { breadcrumbSchema, personSchema, scholarlyArticleSchema, serializeJsonLd } from '@/lib/seo/jsonld';
import { alternateLanguages, buildMetadata } from '@/lib/seo/metadata';
import { getAllPaths } from '@/lib/seo/routes';
import { formatDate, formatMonth, formatRange, monthsBetween } from '@/lib/utils/dates';

const fixtures = path.join(process.cwd(), 'tests', 'fixtures', 'insights');

describe('engineering notes', () => {
  it('lists published fixtures only, newest first', () => {
    const notes = getInsights(fixtures);
    expect(notes.map((n) => n.slug)).toEqual(['testing-playwright-locators']);
  });

  it('ignores drafts and underscore files', () => {
    expect(getInsight('draft-note', fixtures)).toBeUndefined();
    expect(getInsight('_ignored', fixtures)).toBeUndefined();
  });

  it('parses front matter, dates and reading time', () => {
    const note = getInsight('testing-playwright-locators', fixtures)!;
    expect(note.date).toBe('2026-11-30');
    expect(note.readingMinutes).toBeGreaterThanOrEqual(1);
    expect(note.tags).toEqual(['playwright', 'fixtures']);
  });

  it('extracts headings with unique ids and skips code blocks', () => {
    const headings = extractHeadings('## A\n```\n## not\n```\n### B\n## A');
    expect(headings).toEqual([
      { id: 'a', text: 'A', depth: 2 },
      { id: 'b', text: 'B', depth: 3 },
      { id: 'a-1', text: 'A', depth: 2 },
    ]);
  });

  it('rejects notes with missing front matter', () => {
    expect(() => parseInsight('broken', '---\ntitle: Only a title\n---\nBody')).toThrow(/description/);
  });

  it('suggests related notes without the current one', () => {
    const notes = getInsights(fixtures);
    expect(getRelatedInsights(notes[0]!, notes)).toEqual([]);
  });

  it('publishes no notes yet, so the section stays hidden', () => {
    expect(getInsights()).toEqual([]);
    expect(getAllPaths().some((p) => p.startsWith('/insights'))).toBe(false);
  });
});

describe('story translations', () => {
  it('keeps line breaks inside a paragraph', () => {
    const parsed = parseTranslation('One\nTwo\n\nThree');
    expect(parsed.paragraphs).toEqual([['One', 'Two'], ['Three']]);
  });

  it('loads both languages for the narrated story', () => {
    expect(getTranslation('a-journey-by-rickshaw', 'en')!.paragraphs.length).toBeGreaterThan(10);
    expect(getTranslation('a-journey-by-rickshaw', 'de')!.paragraphs[0]![0]).toMatch(/^Vater/);
    expect(getTranslation('missing', 'en')).toBeNull();
  });
});

describe('metadata', () => {
  it('sets canonical and hreflang alternates', () => {
    const meta = buildMetadata({ locale: 'de', path: '/projects/', title: 'Projekte', description: 'Beschreibung' });
    expect(meta.alternates?.canonical).toBe('https://techalamgirhossain.github.io/de/projects/');
    expect(alternateLanguages('/projects/')).toEqual({
      en: 'https://techalamgirhossain.github.io/projects/',
      de: 'https://techalamgirhossain.github.io/de/projects/',
      'x-default': 'https://techalamgirhossain.github.io/projects/',
    });
    expect(meta.title).toEqual({ absolute: 'Projekte | Md Alamgir Hossain' });
    expect(meta.openGraph?.locale).toBe('de_DE');
  });

  it('uses the brief’s home title', () => {
    const meta = buildMetadata({ locale: 'en', path: '/', description: 'x' });
    expect(meta.title).toEqual({ absolute: 'Md Alamgir Hossain | Software QA Engineer & Applied AI Researcher' });
  });

  it('can mark pages noindex', () => {
    expect(buildMetadata({ locale: 'en', path: '/x/', description: 'x', noindex: true }).robots).toEqual({ index: false, follow: true });
  });
});

describe('structured data', () => {
  it('describes the person with verified profiles', () => {
    const person = personSchema('en');
    expect(person.sameAs).toEqual([
      'https://www.linkedin.com/in/techalamgirhossain',
      'https://github.com/techalamgirhossain',
      'https://scholar.google.com/citations?user=tFyXS4MAAAAJ',
    ]);
  });

  it('links the paper to its DOI', () => {
    const article = scholarlyArticleSchema(publications[0]!, 'en');
    expect(article.sameAs).toContain('https://doi.org/10.1109/ICAIBD51990.2021.9459042');
  });

  it('numbers breadcrumbs from 1', () => {
    const crumbs = breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about/' }], 'de') as { itemListElement: { position: number; item: string }[] };
    expect(crumbs.itemListElement.map((i) => i.position)).toEqual([1, 2]);
    expect(crumbs.itemListElement[1]!.item).toBe('https://techalamgirhossain.github.io/de/about/');
  });

  it('escapes < so JSON-LD cannot close its script tag', () => {
    expect(serializeJsonLd([{ name: '</script><b>' }])).not.toContain('</script>');
  });
});

describe('dates', () => {
  it('formats months and ranges per language', () => {
    expect(formatMonth('2026-02', 'en')).toBe('Feb 2026');
    expect(formatMonth('2026-03', 'de')).toMatch(/^März 2026$/);
    expect(formatRange('2026-08', 'present', 'en', 'present')).toBe('Aug 2026 – present');
    expect(formatDate('2021-07-06', 'de')).toBe('6. Juli 2021');
  });

  it('counts months inclusively', () => {
    expect(monthsBetween('2019-01', '2020-03')).toBe(15);
  });
});
