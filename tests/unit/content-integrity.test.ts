/**
 * Content rules from the brief, enforced as tests: no placeholder text, no
 * invented numbers, every reference resolves, both languages complete.
 */
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { creativeCredits, creativeIntro, creativeWorks } from '@/content/creative/creative';
import { experience } from '@/content/experience/experience';
import { privacySections } from '@/content/legal/privacy';
import { certifications, contact, education, languages, profile } from '@/content/profile/profile';
import { skillGroups } from '@/content/profile/skills';
import { projects } from '@/content/projects/projects';
import { thesis } from '@/content/projects/thesis';
import { publications } from '@/content/publications/publications';
import { getProject } from '@/lib/content/projects';

const content = { profile, contact, languages, certifications, education, experience, projects, thesis, publications, creativeWorks, creativeIntro, creativeCredits, skillGroups, privacySections };

/** Walks every { en, de } pair in the content and yields it with its path. */
function* localizedPairs(value: unknown, trail = 'content'): Generator<[string, unknown, unknown]> {
  if (!value || typeof value !== 'object') return;
  const record = value as Record<string, unknown>;
  if ('en' in record && 'de' in record && Object.keys(record).length === 2) {
    yield [trail, record.en, record.de];
    return;
  }
  for (const [key, child] of Object.entries(record)) yield* localizedPairs(child, `${trail}.${key}`);
}

function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === 'object') return Object.values(value).flatMap(strings);
  return [];
}

describe('content integrity', () => {
  it('has both languages for every localized value', () => {
    for (const [trail, en, de] of localizedPairs(content)) {
      if (trail.startsWith('content.thesis.titleTranslation')) continue; // English title has no translation by design
      if (typeof en === 'string') {
        expect(en.trim(), `${trail}.en`).not.toBe('');
        expect(typeof de === 'string' && de.trim() !== '', `${trail}.de`).toBe(true);
      } else if (Array.isArray(en)) {
        expect(Array.isArray(de) && de.length === en.length, `${trail} lists differ in length`).toBe(true);
      }
    }
  });

  it('contains no placeholder text', () => {
    for (const text of strings(content)) expect(text).not.toMatch(/lorem ipsum|\bTODO\b|\bTBD\b|xxx|example\.com/i);
  });

  it('shows no percentages or self-ratings for skills', () => {
    for (const text of strings(skillGroups)) expect(text).not.toMatch(/\d+\s*%|\d\/10|★/);
  });

  it('publishes thesis metrics only as measured values, never as guesses', () => {
    for (const metric of thesis.metrics) {
      if (metric.value !== null) expect(metric.value).toMatch(/\d/);
    }
  });

  it('resolves every project reference', () => {
    for (const group of skillGroups) for (const skill of group.skills) for (const slug of skill.projects ?? []) expect(getProject(slug), slug).toBeDefined();
    for (const entry of experience) if (entry.relatedProject) expect(getProject(entry.relatedProject), entry.relatedProject).toBeDefined();
    for (const project of projects) if (project.publication) expect(publications.find((p) => p.slug === project.publication)).toBeDefined();
  });

  it('uses https for every external link', () => {
    const links = [...Object.values(contact).filter((v) => v.includes('://')), ...publications.map((p) => p.url), ...projects.flatMap((p) => Object.values(p.links).filter(Boolean) as string[])];
    for (const link of links) expect(link).toMatch(/^https:\/\//);
  });

  it('has a well-formed DOI and marks the owner in each author list', () => {
    for (const pub of publications) {
      expect(pub.doi).toMatch(/^10\.\d{4,9}\/\S+$/);
      expect(pub.authors.filter((a) => a.self)).toHaveLength(1);
    }
  });

  it('dates every experience entry in order, newest first within each track', () => {
    for (const track of ['engineering', 'other'] as const) {
      const starts = experience.filter((e) => e.track === track).map((e) => e.start);
      expect([...starts].sort().reverse()).toEqual(starts);
    }
  });

  it('marks AI-generated creative work', () => {
    for (const work of creativeWorks) expect(work.aiDisclosure.en).toMatch(/AI/);
  });

  it('distinguishes certified from self-assessed language levels', () => {
    expect(languages.some((l) => l.basis === 'certificate' && l.certificate)).toBe(true);
    for (const l of languages) if (l.basis === 'certificate') expect(l.certificate).toBeTruthy();
  });

  it('references only files that exist in public/', () => {
    const files = [
      profile.photo.jpg,
      profile.photo.webp,
      profile.photo.avif,
      profile.cv.en,
      profile.cv.de,
      ...creativeWorks.flatMap((w) => [w.video.poster, ...(w.cover ? [w.cover.front, w.cover.back] : [])]),
    ];
    for (const file of files) expect(fs.existsSync(path.join(process.cwd(), 'public', file)), file).toBe(true);
  });

  it('has a translation file for each narrated story in both languages', () => {
    for (const work of creativeWorks.filter((w) => w.hasTranslation)) {
      for (const locale of ['en', 'de']) {
        expect(fs.existsSync(path.join(process.cwd(), 'content', 'creative', `${work.slug}.${locale}.md`))).toBe(true);
      }
    }
  });

  it('keeps secondary-school records out of the professional presentation', () => {
    for (const text of strings(education)) expect(text).not.toMatch(/SSC|HSC|Secondary/);
  });
});
