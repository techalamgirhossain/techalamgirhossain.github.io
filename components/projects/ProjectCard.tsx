import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import type { Project, ProjectStatus } from '@/lib/content/types';
import { ProjectVisual } from './ProjectVisual';

/**
 * Card data is resolved on the server (one language, plain strings), so the
 * same card renders in server components and in the client-side filter.
 */
export interface ProjectCardData {
  slug: string;
  href: string;
  title: string;
  summary: string;
  categories: { id: string; label: string }[];
  status: ProjectStatus;
  statusLabel: string;
  period: string;
  context: string;
  stack: string[];
  contribution: string;
  visual: Project['visual'];
  cta: string;
  external: { label: string; href: string }[];
  labels: { contribution: string; stack: string; newTab: string };
}

const statusTone: Record<ProjectStatus, string> = {
  planned: 'text-muted border-line',
  'in-progress': 'text-ai border-ai/40',
  completed: 'text-research border-research/40',
  published: 'text-qa border-qa/40',
};

export function ProjectCard({ project, size = 'regular', headingLevel = 'h3' }: { project: ProjectCardData; size?: 'large' | 'regular'; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  const large = size === 'large';
  return (
    <article
      className={`frame-hover card group relative flex h-full flex-col overflow-hidden ${large ? 'lg:grid lg:grid-cols-12 lg:items-stretch' : ''}`}
      data-testid="project-card"
      data-slug={project.slug}
    >
      <span aria-hidden="true" className="reticle [--reticle-inset:8px] [--reticle-size:16px]" />
      <div className={`overflow-hidden border-b border-line ${large ? 'lg:col-span-6 lg:border-b-0 lg:border-r' : ''}`}>
        <ProjectVisual visual={project.visual} className="block aspect-[16/10] h-full w-full transition-transform duration-500 group-hover:scale-[1.015]" />
      </div>
      <div className={`flex flex-1 flex-col p-6 md:p-8 ${large ? 'lg:col-span-6 lg:p-10' : ''}`}>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className={`chip ${statusTone[project.status]}`} data-status={project.status}>
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
            {project.statusLabel}
          </span>
          {project.categories.map((category) => (
            <span key={category.id} className="chip">
              {category.label}
            </span>
          ))}
        </div>
        <Heading className={`mt-5 font-display font-semibold tracking-tight ${large ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>
          <Link href={project.href} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {project.title}
          </Link>
        </Heading>
        <p className="mt-1 text-sm text-muted">
          {project.context}, {project.period}
        </p>
        <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted">{project.summary}</p>
        <dl className="mt-6 space-y-3 text-sm">
          <div>
            <dt className="inline font-medium text-fg">{project.labels.contribution}: </dt>
            <dd className="inline text-muted">{project.contribution}</dd>
          </div>
          <div>
            <dt className="sr-only">{project.labels.stack}</dt>
            <dd className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.8125rem] text-muted">
              {project.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </dd>
          </div>
        </dl>
        <div className="relative z-10 mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-7">
          <span className="inline-flex items-center gap-1.5 font-medium text-fg">
            {project.cta}
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="transition-transform group-hover:translate-x-0.5">
              <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </span>
          {project.external.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="relative inline-flex min-h-11 items-center gap-1 text-sm text-muted hover:text-fg">
              {link.label}
              <span className="sr-only"> {project.labels.newTab}</span>
              <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
