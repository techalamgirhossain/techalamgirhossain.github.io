import { ProjectVisual } from '@/components/projects/ProjectVisual';
import { ReadingProgress } from '@/components/interactive/ReadingProgress';
import { ContactCta } from '@/components/sections/ContactCta';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { TableOfContents } from '@/components/ui/TableOfContents';
import { ArrowLink, Breadcrumbs, Facts, StatusBadge, TagList } from '@/components/ui/primitives';
import { visibleSections } from '@/lib/content/projects';
import type { Project } from '@/lib/content/types';
import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { localizedPath } from '@/lib/i18n/paths';

export function CaseStudyView({ project, locale }: { project: Project; locale: Locale }) {
  const t = getMessages(locale);
  const sections = visibleSections(project, locale);
  const toc = [{ id: 'overview', label: t.caseStudy.overview }, ...sections.map((s) => ({ id: s.id, label: t.caseStudy.sections[s.id] }))];

  return (
    <>
      <ReadingProgress />
      <Breadcrumbs
        locale={locale}
        items={[
          { name: t.projects.title, path: '/projects/' },
          { name: project.title[locale], path: `/projects/${project.slug}/` },
        ]}
      />
      <article id="article">
        <header className="border-b border-line">
          <div className="container-page grid-12 gap-y-10 pb-14 pt-12 md:pb-20 md:pt-16">
            <div className="col-span-4 md:col-span-12 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={project.status} locale={locale} />
                {project.categories.map((category) => (
                  <span key={category} className="chip">
                    {t.categories[category]}
                  </span>
                ))}
              </div>
              <h1 className="display-lg mt-6">{project.title[locale]}</h1>
              <p className="lede mt-6">{project.summary[locale]}</p>
            </div>
            <div className="col-span-4 md:col-span-12 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-line">
                <ProjectVisual visual={project.visual} className="block aspect-[16/10] w-full" />
              </div>
            </div>
          </div>
        </header>

        <div className="container-page grid-12 gap-y-10 py-14 md:py-20">
          <aside className="col-span-4 md:col-span-12 lg:col-span-3">
            <TableOfContents title={t.a11y.onThisPage} items={toc} />
          </aside>
          <div className="article col-span-4 md:col-span-12 lg:col-span-8 lg:col-start-5">
            <section id="overview" aria-labelledby="overview-title">
              <h2 id="overview-title" className="!mt-0">
                {t.caseStudy.overview}
              </h2>
              <Facts
                className="mt-6"
                items={[
                  { label: t.common.context, value: project.context[locale] },
                  { label: t.common.period, value: project.period[locale] },
                  { label: t.common.contribution, value: project.contribution[locale] },
                  { label: t.common.stack, value: <TagList items={project.stack} /> },
                ]}
              />
              {project.links.github || project.links.demo ? (
                <p className="flex flex-wrap gap-4">
                  {project.links.github ? (
                    <ExternalLink href={project.links.github} newTabLabel={t.a11y.external}>
                      {t.common.github_repo}
                    </ExternalLink>
                  ) : null}
                  {project.links.demo ? (
                    <ExternalLink href={project.links.demo} newTabLabel={t.a11y.external}>
                      {t.common.demo}
                    </ExternalLink>
                  ) : null}
                </p>
              ) : null}
            </section>
            {sections.map((section) => (
              <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
                <h2 id={`${section.id}-title`}>{t.caseStudy.sections[section.id]}</h2>
                {section.body?.[locale].map((paragraph) => <p key={paragraph.slice(0, 32)}>{paragraph}</p>)}
                {section.points?.[locale].length ? (
                  <ul>
                    {section.points[locale].map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
            <p className="!mt-14">
              <ArrowLink href={localizedPath(locale, '/projects/')}>{t.caseStudy.allProjects}</ArrowLink>
            </p>
          </div>
        </div>
      </article>
      <ContactCta locale={locale} />
    </>
  );
}

