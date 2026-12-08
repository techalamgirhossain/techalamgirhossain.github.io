import type { ProjectCardData } from '@/components/projects/ProjectCard';
import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { localizedPath } from '@/lib/i18n/paths';
import { projectHref } from './projects';
import type { Project } from './types';

export function toProjectCard(project: Project, locale: Locale): ProjectCardData {
  const t = getMessages(locale);
  const external: ProjectCardData['external'] = [];
  if (project.links.github) external.push({ label: t.common.github_repo, href: project.links.github });
  if (project.links.demo) external.push({ label: t.common.demo, href: project.links.demo });
  if (project.links.publication) external.push({ label: 'IEEE Xplore', href: project.links.publication });
  return {
    slug: project.slug,
    href: localizedPath(locale, projectHref(project)),
    title: project.title[locale],
    summary: project.summary[locale],
    categories: project.categories.map((id) => ({ id, label: t.categories[id] })),
    status: project.status,
    statusLabel: t.status[project.status],
    period: project.period[locale],
    context: project.context[locale],
    stack: project.stack,
    contribution: project.contribution[locale],
    visual: project.visual,
    cta: project.layout === 'publication' ? t.common.publication : t.common.caseStudy,
    external,
    labels: { contribution: t.common.contribution, stack: t.common.stack, newTab: t.a11y.external },
  };
}
