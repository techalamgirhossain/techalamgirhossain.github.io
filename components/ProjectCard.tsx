import Link from 'next/link';
import type { Locale, Project } from '@/content/site';
import { lp, ui } from '@/lib/i18n';

export default function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  const t = ui[locale];
  const title = project.title[locale];
  const links = [
    project.caseStudy ? { label: t.caseStudy, href: lp(locale, project.caseStudy), internal: true } : null,
    project.github ? { label: 'GitHub', href: project.github, internal: false } : null,
    project.demo ? { label: project.demo.includes('doi.org') ? t.paper : t.demo, href: project.demo, internal: false } : null,
  ].filter(Boolean) as { label: string; href: string; internal: boolean }[];

  return (
    <article className="flex h-full flex-col border border-line bg-surface p-6 transition-colors hover:border-gold">
      <p className="label">{t.filters[project.category]}</p>
      <h3 className="mt-1 text-[1.7rem] text-ink">{title}</h3>
      <p className="mt-3 text-muted">{project.outcome[locale]}</p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label={t.technologies}>
        {project.tags[locale].map((tag) => (
          <li key={tag} className="tag">
            {tag}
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
                  <span className="sr-only">: {title}</span>
                </Link>
              ) : (
                <a className="link font-semibold" href={l.href} rel="noopener">
                  {l.label}
                  <span className="sr-only">: {title}</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
