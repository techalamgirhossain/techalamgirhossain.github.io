import { FileDown } from 'lucide-react';
import { certifications, contact, education, languages, profile } from '@/content/profile/profile';
import { experience } from '@/content/experience/experience';
import { publications } from '@/content/publications/publications';
import { skillGroups } from '@/content/profile/skills';
import { PrintButton } from '@/components/interactive/PrintButton';
import { Breadcrumbs } from '@/components/ui/primitives';
import { toIeee } from '@/lib/content/citations';
import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { asset } from '@/lib/site';
import { formatRange } from '@/lib/utils/dates';

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-line pt-6 md:grid-cols-[11rem_1fr] md:gap-8 print:break-inside-auto print:grid-cols-1 print:gap-[1.5mm] print:pt-[3.5mm]">
      <h2 className="font-display text-base font-semibold tracking-tight break-words hyphens-auto print:break-after-avoid">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export function ResumeView({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const tr = t.resume;
  const lang = (item: (typeof languages)[number]) => {
    if (item.basis === 'native') return `${item.language[locale]} (${t.about.native})`;
    if (item.basis === 'certificate') return `${item.language[locale]} ${item.level[locale]}: ${item.certificate}`;
    return `${item.language[locale]} ${item.level[locale]} (${t.about.selfAssessed})`;
  };

  return (
    <>
      <div className="no-print">
        <Breadcrumbs locale={locale} items={[{ name: tr.title, path: '/resume/' }]} />
      </div>
      <div className="container-page py-10 md:py-14 print:max-w-none print:p-0">
        <div className="no-print mb-10 flex flex-col gap-6 border-b border-line pb-10">
          <h1 className="display-lg">{tr.title}</h1>
          <p className="lede">{tr.lede}</p>
          <div className="flex flex-wrap gap-3">
            <a href={asset(profile.cv.en)} download className="btn btn-primary" data-testid="cv-download-en">
              <FileDown aria-hidden="true" size={16} />
              {tr.downloadEn}
            </a>
            <a href={asset(profile.cv.de)} download className="btn btn-ghost" data-testid="cv-download-de">
              <FileDown aria-hidden="true" size={16} />
              {tr.downloadDe}
            </a>
            <PrintButton label={tr.print} />
          </div>
        </div>

        <article className="mx-auto max-w-4xl print:max-w-none" data-testid="resume">
          <header className="flex items-start justify-between gap-8 pb-8 print:pb-[3mm]">
            <div>
              <p className="font-display text-4xl font-semibold tracking-tight print:text-[22pt]">{profile.name}</p>
              <p className="mt-2 text-lg print:text-[12pt]">{profile.headline[locale]}</p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem] text-muted print:text-[9.5pt]">
                <li>{profile.location[locale]}</li>
                <li>
                  <a href={`mailto:${contact.email}`} className="hover:text-fg">
                    {contact.email}
                  </a>
                </li>
                <li>
                  <a href={contact.linkedin} className="hover:text-fg">
                    linkedin.com/in/techalamgirhossain
                  </a>
                </li>
                <li>
                  <a href={contact.github} className="hover:text-fg">
                    github.com/techalamgirhossain
                  </a>
                </li>
                <li>
                  <a href={profile.url} className="hover:text-fg">
                    techalamgirhossain.github.io
                  </a>
                </li>
              </ul>
            </div>
            <img
              src={asset(profile.photo.srcSet.webp.split(', ')[0]!.split(' ')[0]!)}
              alt={profile.photo.alt[locale]}
              width={360}
              height={480}
              className="hidden w-24 shrink-0 rounded-lg border border-line sm:block print:block print:w-[26mm]"
            />
          </header>

          <div className="space-y-7 print:space-y-[3mm]">
            <Block title={tr.summaryTitle}>
              <p>{profile.intro[locale]}</p>
              <p className="mt-2 font-medium">{profile.availability.long[locale]}</p>
            </Block>

            <Block title={tr.experienceTitle}>
              <ol className="space-y-5 print:space-y-[2.5mm]">
                {experience.map((entry) => (
                  <li key={entry.id} className="print-break-avoid">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <h3 className="font-semibold">
                        {entry.role[locale]}, {entry.organization}
                      </h3>
                      <p className="font-mono text-[0.8125rem] text-muted print:text-[8.5pt]">{formatRange(entry.start, entry.end, locale, t.common.present)}</p>
                    </div>
                    <p className="text-[0.9375rem] text-muted">{entry.location[locale]}</p>
                    {entry.track === 'engineering' ? (
                      <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-[0.9375rem]">
                        {entry.responsibilities[locale].map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1 text-[0.9375rem] print:hidden">{entry.responsibilities[locale][0]}</p>
                    )}
                  </li>
                ))}
              </ol>
            </Block>

            <Block title={tr.skillsTitle}>
              <dl className="space-y-1.5 text-[0.9375rem]">
                {skillGroups.map((group) => (
                  <div key={group.id}>
                    <dt className="inline font-semibold">{group.title[locale]}: </dt>
                    <dd className="inline">{group.skills.map((s) => s.name[locale]).join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </Block>

            <Block title={tr.educationTitle}>
              <ol className="space-y-4">
                {education.map((entry) => (
                  <li key={entry.id} className="print-break-avoid">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <h3 className="font-semibold">{entry.degree[locale]}</h3>
                      <p className="font-mono text-[0.8125rem] text-muted print:text-[8.5pt]">{formatRange(entry.start, entry.end, locale, t.common.present)}</p>
                    </div>
                    <p className="text-[0.9375rem] text-muted">
                      {entry.institution}, {entry.location[locale]}
                      {entry.status === 'in-progress' ? ` (${t.experience.inProgress})` : ''}
                    </p>
                    {entry.thesis ? (
                      <p className="mt-1 text-[0.9375rem]">
                        {entry.thesis.title ? t.experience.thesis : t.experience.thesisTopic}: {entry.thesis.title ?? entry.thesis.topic?.[locale]}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ol>
            </Block>

            <Block title={tr.publicationsTitle}>
              <ul className="space-y-2 text-[0.9375rem]">
                {publications.map((pub) => (
                  <li key={pub.slug}>{toIeee(pub)}</li>
                ))}
              </ul>
            </Block>

            <div className="print-break-avoid grid gap-7 sm:grid-cols-2 print:grid-cols-2 print:gap-[6mm]">
              <Block title={tr.certificationsTitle}>
                <ul className="space-y-1 text-[0.9375rem]">
                  {certifications.map((cert) => (
                    <li key={cert.name}>{cert.name}</li>
                  ))}
                </ul>
              </Block>
              <Block title={tr.languagesTitle}>
                <ul className="space-y-1 text-[0.9375rem]">
                  {languages.map((item) => (
                    <li key={`${item.language.en}-${item.basis}`}>{lang(item)}</li>
                  ))}
                </ul>
              </Block>
            </div>
          </div>
        </article>
      </div>
    </>
  );
}
