import type { Localized } from '@/lib/i18n/config';

export type { Localized };

/* ----------------------------------------------------------------- profile */

export interface LabeledValue {
  label: Localized;
  value: Localized;
}

export interface LanguageSkill {
  language: Localized;
  level: Localized;
  /** 'native', a certificate that was issued, or the person's own assessment. */
  basis: 'native' | 'certificate' | 'self-assessed';
  certificate?: string;
}

export interface Certification {
  name: string;
  issuer?: string;
  /** YYYY or YYYY-MM, only when confirmed. */
  date?: string;
  url?: string;
  kind: 'professional' | 'language';
}

export interface Education {
  id: string;
  degree: Localized;
  institution: string;
  location: Localized;
  start: string; // YYYY-MM
  end: string; // YYYY-MM
  status: 'completed' | 'in-progress';
  focus: Localized;
  /** Official title where confirmed; otherwise only the topic is shown. */
  thesis?: { title?: string; topic?: Localized; href?: string; note?: Localized };
}

/* -------------------------------------------------------------- experience */

export interface ExperienceEntry {
  id: string;
  role: Localized;
  organization: string;
  location: Localized;
  start: string; // YYYY-MM
  end: string | 'present';
  kind: 'research' | 'internship' | 'working-student' | 'employment';
  /** Engineering experience is shown first; the rest under "Other experience". */
  track: 'engineering' | 'other';
  summary: Localized;
  responsibilities: Localized<string[]>;
  technologies: string[];
  /** Only outcomes that can be confirmed. Empty hides the list. */
  achievements: Localized<string[]>;
  relatedProject?: string;
}

/* ---------------------------------------------------------------- projects */

export type ProjectCategory =
  | 'quality-assurance'
  | 'test-automation'
  | 'artificial-intelligence'
  | 'computer-vision'
  | 'research'
  | 'creative-technology';

export type ProjectStatus = 'planned' | 'in-progress' | 'completed' | 'published';

export interface CaseStudySection {
  id:
    | 'introduction'
    | 'problem'
    | 'objectives'
    | 'role'
    | 'architecture'
    | 'stack'
    | 'methodology'
    | 'challenges'
    | 'decisions'
    | 'screenshots'
    | 'source'
    | 'testing'
    | 'results'
    | 'limitations'
    | 'future';
  /** Paragraphs. */
  body?: Localized<string[]>;
  /** Bullet points shown after the paragraphs. */
  points?: Localized<string[]>;
}

export interface Project {
  slug: string;
  /** Only published projects appear anywhere on the site. */
  published: boolean;
  title: Localized;
  summary: Localized;
  categories: ProjectCategory[];
  status: ProjectStatus;
  period: Localized;
  context: Localized;
  stack: string[];
  contribution: Localized;
  /** A dedicated layout ('thesis') or the generic case-study template. */
  layout: 'case-study' | 'thesis' | 'publication';
  /** For layout 'publication': the publication slug the card links to. */
  publication?: string;
  links: {
    github?: string;
    demo?: string;
    publication?: string;
  };
  featured: boolean;
  /** Thumbnail art: an original SVG diagram keyed by name. */
  visual: 'pipeline' | 'test-run' | 'test-plan' | 'signal';
  sections: CaseStudySection[];
}

/* ------------------------------------------------------------- publications */

export interface Author {
  name: string;
  /** Marks the site owner in author lists. */
  self?: boolean;
}

export interface Publication {
  slug: string;
  title: string;
  authors: Author[];
  year: number;
  month?: number;
  type: 'conference-paper';
  venue: string;
  venueShort: string;
  conferenceDates?: string;
  conferenceLocation?: string;
  publisher: string;
  pages?: string;
  doi: string;
  url: string;
  keywords: string[];
  /** Original summary written for this site (not the publisher's abstract). */
  summary: Localized<string[]>;
  contribution: Localized<string[]>;
  basedOn?: Localized;
  pdf?: string;
}

/* ---------------------------------------------------------------- creative */

export interface VideoSource {
  src: string;
  poster: string;
  posterWidth: number;
  posterHeight: number;
  duration: string;
}

export interface CreativeWork {
  slug: string;
  kind: 'narrated-story' | 'short-film';
  title: Localized;
  originalTitle?: { text: string; lang: string };
  year?: number;
  /** How the work was made. Shown as a disclosure on cards and pages. */
  aiDisclosure: Localized;
  summary: Localized;
  video: VideoSource;
  narration?: Localized;
  credit?: Localized;
  written?: string; // YYYY-MM-DD
  /** Paragraphs shown under the video. */
  description?: Localized<string[]>;
  /** Markdown translation files in content/creative/, named <slug>.<locale>.md */
  hasTranslation?: boolean;
  cover?: { front: string; back: string; width: number; height: number; alt: Localized };
}

export interface CreativeCredit {
  text: Localized;
}

/* ------------------------------------------------------------------ skills */

/** Where a skill was applied. Shown as a label next to each skill. */
export type SkillContext = 'professional' | 'academic' | 'developing';

export interface Skill {
  name: Localized;
  /** Omitted where the source material does not say where it was applied. */
  context?: SkillContext;
  projects?: string[];
}

export interface SkillGroup {
  id: 'qa' | 'automation' | 'ai' | 'vision' | 'devops' | 'research';
  title: Localized;
  accent: 'qa' | 'ai' | 'research' | 'creative';
  skills: Skill[];
}

/* ---------------------------------------------------------------- insights */

export interface InsightFrontMatter {
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  locale: 'en' | 'de';
  draft?: boolean;
  tags?: string[];
}

export interface Insight extends InsightFrontMatter {
  slug: string;
  readingMinutes: number;
  body: string;
  headings: { id: string; text: string; depth: number }[];
}
