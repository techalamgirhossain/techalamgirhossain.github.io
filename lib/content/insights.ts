import fs from 'node:fs';
import path from 'node:path';
import GithubSlugger from 'github-slugger';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import type { Insight, InsightFrontMatter } from './types';

export const INSIGHTS_DIR = path.join(process.cwd(), 'content', 'insights');

const REQUIRED: (keyof InsightFrontMatter)[] = ['title', 'description', 'date', 'category', 'locale'];

export function parseInsight(slug: string, source: string): Insight {
  const { data, content } = matter(source);
  for (const key of REQUIRED) {
    if (!data[key]) throw new Error(`Engineering note "${slug}" is missing "${key}" in its front matter.`);
  }
  const frontMatter = data as InsightFrontMatter;
  // YAML parses bare dates (2026-12-01) into Date objects.
  const rawDate: unknown = data.date;
  const date = rawDate instanceof Date ? rawDate.toISOString().slice(0, 10) : String(rawDate);
  return {
    ...frontMatter,
    date,
    slug,
    body: content,
    readingMinutes: Math.max(1, Math.round(readingTime(content).minutes)),
    headings: extractHeadings(content),
  };
}

/** Level-2 and level-3 headings with the ids rehype-slug will give them. */
export function extractHeadings(markdown: string): Insight['headings'] {
  const slugger = new GithubSlugger();
  const headings: Insight['headings'] = [];
  let inFence = false;
  for (const line of markdown.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const match = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;
    const text = match[2]!.replace(/[`*_]/g, '');
    headings.push({ id: slugger.slug(text), text, depth: match[1]!.length });
  }
  return headings;
}

/** Published notes, newest first. Drafts and files starting with "_" are skipped. */
export function getInsights(dir: string = INSIGHTS_DIR): Insight[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.mdx') && !file.startsWith('_'))
    .map((file) => parseInsight(file.replace(/\.mdx$/, ''), fs.readFileSync(path.join(dir, file), 'utf8')))
    .filter((insight) => !insight.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getInsight(slug: string, dir: string = INSIGHTS_DIR): Insight | undefined {
  return getInsights(dir).find((insight) => insight.slug === slug);
}

/** Up to `limit` other notes, preferring the same category. */
export function getRelatedInsights(current: Insight, all: Insight[], limit = 3): Insight[] {
  return all
    .filter((insight) => insight.slug !== current.slug)
    .sort((a, b) => Number(b.category === current.category) - Number(a.category === current.category))
    .slice(0, limit);
}
