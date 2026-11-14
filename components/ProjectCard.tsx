import Link from 'next/link';
import type { Project } from '@/content/site';

const CATEGORY_LABEL = { testing: 'Testing', aiml: 'AI/ML' } as const;

export default function ProjectCard({ project }: { project: Project }) {
  const links = [
    project.caseStudy ? { label: 'Case study', href: project.caseStudy, internal: true } : null,
    project.github ? { label: 'GitHub', href: project.github, internal: false } : null,
    project.demo ? { label: project.demo.includes('doi.org') ? 'Paper' : 'Demo', href: project.demo, internal: false } : null,
  ].filter(Boolean) as { label: string; href: string; internal: boolean }[];

  return (
    <article className="flex h-full flex-col border border-line bg-surface p-6 transition-colors hover:border-gold">
      <p className="label">{CATEGORY_LABEL[project.category]}</p>
      <h3 className="mt-1 text-[1.7rem] text-ink">{project.title}</h3>
      <p className="mt-3 text-muted">{project.outcome}</p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
        {project.tags.map((t) => (
          <li key={t} className="tag">
            {t}
          </li>
        ))}
      </ul>
      {links.length > 0 ? (
        <ul className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-6">
          {links.map((l) => (
            <li key={l.label}>
              {l.internal ? (
                <Link className="link font-semibold" href={l.href}>
                  {l.label}
                  <span className="sr-only">: {project.title}</span>
                </Link>
              ) : (
                <a className="link font-semibold" href={l.href} rel="noopener">
                  {l.label}
                  <span className="sr-only">: {project.title}</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
