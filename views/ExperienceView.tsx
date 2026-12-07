import Link from 'next/link';
import { certifications, education } from '@/content/profile/profile';
import { experience } from '@/content/experience/experience';
import { ContactCta } from '@/components/sections/ContactCta';
import { Breadcrumbs, PageHeader } from '@/components/ui/primitives';
import { getProject, projectHref } from '@/lib/content/projects';
import type { ExperienceEntry } from '@/lib/content/types';
import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { localizedPath } from '@/lib/i18n/paths';
import { formatRange } from '@/lib/utils/dates';

function Entry({ entry, locale, detailed }: { entry: ExperienceEntry; locale: Locale; detailed: boolean }) {
  const t = getMessages(locale);
  const related = entry.relatedProject ? getProject(entry.relatedProject) : undefined;
  const accent = entry.kind === 'research' ? 'bg-ai' : entry.track === 'engineering' ? 'bg-qa' : 'bg-muted';
  return (
    <li className="relative grid gap-3 border-t border-line py-10 md:grid-cols-12 md:gap-8" data-testid="experience-entry">
      <div className="md:col-span-3">
        <p className="font-mono text-sm text-fg">{formatRange(entry.start, entry.end, locale, t.common.present)}</p>
        <p className="mt-2 flex items-center gap-2 text-sm text-muted">
          <span aria-hidden="true" className={`h-2 w-2 ${accent}`} />
          {t.experience.kind[entry.kind]}
        </p>
      </div>
      <div className="md:col-span-9">
        <h3 className="font-display text-2xl font-semibold tracking-tight">{entry.role[locale]}</h3>
        <p className="mt-1 text-muted">
          {entry.organization}, {entry.location[locale]}
        </p>
        {detailed ? <p className="mt-4 text-lg">{entry.summary[locale]}</p> : null}
        <h4 className="sr-only">{t.experience.responsibilities}</h4>
        <ul className="mt-4 max-w-3xl space-y-2 text-muted">
          {entry.responsibilities[locale].map((point) => (
            <li key={point} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-line-strong" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        {entry.achievements[locale].length > 0 ? (
          <>
            <h4 className="mt-6 text-sm font-medium">{t.experience.achievements}</h4>
            <ul className="mt-2 space-y-2">
              {entry.achievements[locale].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </>
        ) : null}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <p className="sr-only">{t.experience.tools}</p>
          <ul className="flex flex-wrap gap-1.5">
            {entry.technologies.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
          {related ? (
            <Link href={localizedPath(locale, projectHref(related))} className="text-link text-sm">
              {t.experience.related}: {related.title[locale]}
            </Link>
          ) : null}
        </div>
      </div>
    </li>
  );
}

export function ExperienceView({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const engineering = experience.filter((entry) => entry.track === 'engineering');
  const other = experience.filter((entry) => entry.track === 'other');

  return (
    <>
      <Breadcrumbs locale={locale} items={[{ name: t.experience.title, path: '/experience/' }]} />
      <PageHeader title={t.experience.title} lede={t.experience.lede} />

      <section aria-labelledby="engineering-title" className="section-tight">
        <div className="container-page">
          <h2 id="engineering-title" className="heading-2">
            {t.experience.engineering}
          </h2>
          <ol className="mt-8">
            {engineering.map((entry) => (
              <Entry key={entry.id} entry={entry} locale={locale} detailed />
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="other-title" className="section-tight border-t border-line bg-bg-2">
        <div className="container-page">
          <h2 id="other-title" className="heading-2">
            {t.experience.other}
          </h2>
          <p className="lede mt-4">{t.experience.otherLede}</p>
          <ol className="mt-8">
            {other.map((entry) => (
              <Entry key={entry.id} entry={entry} locale={locale} detailed={false} />
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="education-title" className="section-tight border-t border-line">
        <div className="container-page">
          <h2 id="education-title" className="heading-2">
            {t.experience.educationTitle}
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {education.map((entry) => (
              <li key={entry.id} className="card p-7 md:p-8" data-testid="education-card">
                <p className="flex flex-wrap items-center gap-3 text-sm">
                  <span className={`chip ${entry.status === 'completed' ? 'border-research/40 text-research' : 'border-ai/40 text-ai'}`}>
                    {entry.status === 'completed' ? t.experience.completed : t.experience.inProgress}
                  </span>
                  <span className="font-mono text-muted">{formatRange(entry.start, entry.end, locale, t.common.present)}</span>
                </p>
                <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight">{entry.degree[locale]}</h3>
                <p className="mt-1 text-muted">
                  {entry.institution}, {entry.location[locale]}
                </p>
                <p className="mt-5 text-[0.9375rem]">
                  <span className="text-muted">{t.experience.focus}: </span>
                  {entry.focus[locale]}
                </p>
                {entry.thesis ? (
                  <p className="mt-3 text-[0.9375rem]">
                    <span className="text-muted">{entry.thesis.title ? t.experience.thesis : t.experience.thesisTopic}: </span>
                    {entry.thesis.href ? (
                      <Link href={localizedPath(locale, entry.thesis.href)} className="text-link">
                        {entry.thesis.title ?? entry.thesis.topic?.[locale]}
                      </Link>
                    ) : (
                      (entry.thesis.title ?? entry.thesis.topic?.[locale])
                    )}
                    {entry.thesis.note ? <span className="block text-sm text-muted">{entry.thesis.note[locale]}</span> : null}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>

          <h2 className="heading-2 mt-20">{t.experience.certificationsTitle}</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {certifications.map((cert) => (
              <li key={cert.name} className="card flex flex-col gap-3 p-6" data-testid="certification-card">
                <span aria-hidden="true" className={`h-2 w-2 ${cert.kind === 'language' ? 'bg-research' : 'bg-qa'}`} />
                <span className="font-display text-lg font-semibold leading-snug tracking-tight">{cert.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCta locale={locale} />
    </>
  );
}
