import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

/**
 * Stories are Markdown files in content/stories/. The file name (without .md)
 * becomes the URL: content/stories/my-story.md -> /creative/stories/my-story/
 */
const STORIES_DIR = path.join(process.cwd(), 'content', 'stories');

export interface StoryMeta {
  slug: string;
  title: string;
  date: string;
  genre: string;
  /** BCP-47 language code, e.g. 'en' or 'bn'. */
  language: string;
  languageName: string;
  teaser: string;
  cover: string;
  coverAlt: string;
  featured: boolean;
  sample: boolean;
  readingMinutes: number;
}

export interface Story extends StoryMeta {
  html: string;
}

const LANGUAGE_NAMES: Record<string, string> = {
  en: 'English',
  bn: 'Bengali',
  de: 'German',
};

function readStory(file: string): Story {
  const slug = file.replace(/\.md$/, '');
  const raw = fs.readFileSync(path.join(STORIES_DIR, file), 'utf8');
  const { data, content } = matter(raw);
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const language = String(data.language ?? 'en');

  return {
    slug,
    title: String(data.title ?? slug),
    date: data.date ? new Date(data.date).toISOString().slice(0, 10) : '',
    genre: String(data.genre ?? 'Fiction'),
    language,
    languageName: LANGUAGE_NAMES[language] ?? language,
    teaser: String(data.teaser ?? ''),
    cover: String(data.cover ?? ''),
    coverAlt: String(data.coverAlt ?? ''),
    featured: Boolean(data.featured),
    sample: Boolean(data.sample),
    readingMinutes: Math.max(1, Math.round(words / 200)),
    html: marked.parse(content, { async: false }) as string,
  };
}

export function getStories(): Story[] {
  if (!fs.existsSync(STORIES_DIR)) return [];
  return fs
    .readdirSync(STORIES_DIR)
    .filter((f) => f.endsWith('.md'))
    .map(readStory)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getStory(slug: string): Story | undefined {
  return getStories().find((s) => s.slug === slug);
}

export function getStoryMetas(): StoryMeta[] {
  return getStories().map(({ html: _html, ...meta }) => meta);
}
