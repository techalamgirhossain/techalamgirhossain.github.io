import { Suspense } from 'react';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { ProjectExplorer } from '@/components/projects/ProjectExplorer';
import { Breadcrumbs, PageHeader } from '@/components/ui/primitives';
import { toProjectCard } from '@/lib/content/cards';
import { getCategoryCounts, getPublishedProjects } from '@/lib/content/projects';
import type { Locale } from '@/lib/i18n/config';
import { format, getMessages } from '@/lib/i18n/messages';

export function ProjectsView({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const projects = getPublishedProjects();
  const cards = projects.map((project) => toProjectCard(project, locale));
  const filters = getCategoryCounts(projects).map(({ category, count }) => ({ id: category, label: t.categories[category], count }));

  /* Static version: what visitors without JavaScript (and search engines) get. */
  const fallback = (
    <>
      <p className="text-sm text-muted">{format(t.projects.showing, { count: cards.length, total: cards.length })}</p>
      <ul className="mt-8 grid gap-6 md:grid-cols-2">
        {cards.map((card, index) => (
          <li key={card.slug} className={index === 0 ? 'md:col-span-2' : ''}>
            <ProjectCard project={card} size={index === 0 ? 'large' : 'regular'} headingLevel="h2" />
          </li>
        ))}
      </ul>
    </>
  );

  return (
    <>
      <Breadcrumbs locale={locale} items={[{ name: t.projects.title, path: '/projects/' }]} />
      <PageHeader title={t.projects.title} lede={t.projects.lede} />
      <section className="section-tight" aria-label={t.projects.title}>
        <div className="container-page">
          <Suspense fallback={fallback}>
            <ProjectExplorer
              projects={cards}
              filters={filters}
              labels={{ filterLabel: t.projects.filterLabel, showing: t.projects.showing, noResults: t.projects.noResults, all: t.categories.all }}
            />
          </Suspense>
        </div>
      </section>
    </>
  );
}
