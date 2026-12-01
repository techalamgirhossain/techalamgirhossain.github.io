import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import { storytelling, type Locale, type NarratedStory } from '@/content/site';

/**
 * Translations of the stories in the Storytelling tab. Each story has one
 * Markdown file per site language in content/storytelling/:
 *   a-journey-by-rickshaw.en.md, a-journey-by-rickshaw.de.md
 * A single line break inside a paragraph is kept as a line break.
 */
const DIR = path.join(process.cwd(), 'content', 'storytelling');

export interface StoryText {
  html: string;
  /** Rounded to whole minutes at about 200 words a minute, at least 1. */
  readingMinutes: number;
}

export interface NarratedStoryWithText extends NarratedStory {
  /** Translations by site language. A language without a file is left out. */
  text: Partial<Record<Locale, StoryText>>;
}

function readText(slug: string, locale: Locale): StoryText | undefined {
  const file = path.join(DIR, `${slug}.${locale}.md`);
  if (!fs.existsSync(file)) return undefined;
  const raw = fs.readFileSync(file, 'utf8').trim();
  const words = raw.split(/\s+/).filter(Boolean).length;
  return {
    html: marked.parse(raw, { async: false, breaks: true }) as string,
    readingMinutes: Math.max(1, Math.round(words / 200)),
  };
}

export function getNarratedStories(): NarratedStoryWithText[] {
  return storytelling.map((s) => {
    const text: Partial<Record<Locale, StoryText>> = {};
    for (const locale of ['en', 'de'] as const) {
      const t = readText(s.slug, locale);
      if (t) text[locale] = t;
    }
    return { ...s, text };
  });
}

export function getNarratedStory(slug: string): NarratedStoryWithText | undefined {
  return getNarratedStories().find((s) => s.slug === slug);
}
