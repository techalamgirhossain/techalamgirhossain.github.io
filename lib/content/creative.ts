import fs from 'node:fs';
import path from 'node:path';
import readingTime from 'reading-time';
import { creativeWorks } from '@/content/creative/creative';
import type { Locale } from '@/lib/i18n/config';
import type { CreativeWork } from './types';

export function getCreativeWorks(): CreativeWork[] {
  return creativeWorks;
}

export function getCreativeWork(slug: string): CreativeWork | undefined {
  return creativeWorks.find((work) => work.slug === slug);
}

export interface Translation {
  /** Paragraphs; a single line break inside a paragraph is kept as a separate line. */
  paragraphs: string[][];
  readingMinutes: number;
}

export function parseTranslation(markdown: string): Translation {
  const paragraphs = markdown
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}/)
    .map((block) => block.split('\n').map((line) => line.trim()).filter(Boolean))
    .filter((lines) => lines.length > 0);
  return { paragraphs, readingMinutes: Math.max(1, Math.round(readingTime(markdown).minutes)) };
}

export function getTranslation(slug: string, locale: Locale): Translation | null {
  const file = path.join(process.cwd(), 'content', 'creative', `${slug}.${locale}.md`);
  if (!fs.existsSync(file)) return null;
  return parseTranslation(fs.readFileSync(file, 'utf8'));
}
