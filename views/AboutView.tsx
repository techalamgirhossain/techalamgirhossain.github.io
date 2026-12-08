import { certifications, education, languages, profile } from '@/content/profile/profile';
import { experience } from '@/content/experience/experience';
import { ContactCta } from '@/components/sections/ContactCta';
import { Portrait } from '@/components/sections/Portrait';
import { SkillLegend, SkillMatrix } from '@/components/sections/SkillMatrix';
import { Breadcrumbs, Facts, JsonLd, PageHeader } from '@/components/ui/primitives';
import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { personSchema, profilePageSchema } from '@/lib/seo/jsonld';

export function AboutView({ locale }: { locale: Locale }) {
  const t = getMessages(locale);

  /* A compact journey: education and engineering roles in date order. */
  const journey = [
    ...education.map((entry) => ({ year: entry.start.slice(0, 4), title: entry.degree[locale], place: entry.institution, accent: 'bg-research' })),
    ...experience
      .filter((entry) => entry.track === 'engineering')
      .map((entry) => ({ year: entry.start.slice(0, 4), title: entry.role[locale], place: entry.organization, accent: entry.kind === 'research' ? 'bg-ai' : 'bg-qa' })),
  ].sort((a, b) => a.year.localeCompare(b.year));

  return (
    <>
      <JsonLd nodes={[personSchema(locale), profilePageSchema(locale, '/about/')]} />
      <Breadcrumbs locale={locale} items={[{ name: t.about.title, path: '/about/' }]} />
      <PageHeader title={t.about.title} lede={t.about.lede} />

      <section className="section-tight" aria-label={t.about.title}>
        <div className="container-page grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-4 md:pt-10">
            <Portrait locale={locale} sizes="(min-width: 768px) 30vw, 80vw" className="mx-auto max-w-[20rem] md:max-w-none" />
          </div>
          <div className="col-span-4 md:col-span-7 md:col-start-6">
            <div className="prose-body text-[1.125rem] leading-[1.75]">
              {t.about.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <h2 className="heading-3 mt-14">{t.about.goalsTitle}</h2>
            <Facts className="mt-5" items={profile.lookingFor.map((item) => ({ label: item.label[locale], value: item.value[locale] }))} />
          </div>
        </div>
      </section>

      <section aria-labelledby="journey-title" className="section-tight border-t border-line bg-bg-2">
        <div className="container-page">
          <h2 id="journey-title" className="heading-2">
            {t.about.journeyTitle}
          </h2>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {journey.map((step) => (
              <li key={`${step.year}-${step.title}`} className="flex flex-col gap-3 bg-surface p-6">
                <span className="flex items-center justify-between">
                  <span className="font-mono text-sm text-muted">{step.year}</span>
                  <span aria-hidden="true" className={`h-2 w-2 ${step.accent}`} />
                </span>
                <span className="font-display text-lg font-semibold leading-snug tracking-tight">{step.title}</span>
                <span className="mt-auto text-sm text-muted">{step.place}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="languages-title" className="section-tight border-t border-line">
        <div className="container-page grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-6">
            <h2 id="languages-title" className="heading-3">
              {t.about.languagesTitle}
            </h2>
            <ul className="mt-5 divide-y divide-line border-y border-line" data-testid="languages">
              {languages.map((item) => (
                <li key={`${item.language.en}-${item.basis}`} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3.5">
                  <span>
                    {item.language[locale]} <span className="font-mono text-sm">{item.level[locale]}</span>
                  </span>
                  <span className="text-sm text-muted">
                    {item.basis === 'native' ? t.about.native : item.basis === 'certificate' ? `${t.about.certificate}: ${item.certificate}` : t.about.selfAssessed}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-4 md:col-span-5 md:col-start-8">
            <h2 className="heading-3">{t.about.certificationsTitle}</h2>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {certifications.map((cert) => (
                <li key={cert.name} className="py-3.5">
                  {cert.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="expertise" aria-labelledby="expertise-title" className="section-tight border-t border-line bg-bg-2">
        <div className="container-page">
          <h2 id="expertise-title" className="heading-2">
            {t.about.expertiseTitle}
          </h2>
          <div className="mt-8">
            <SkillLegend locale={locale} />
          </div>
          <div className="mt-6">
            <SkillMatrix locale={locale} />
          </div>
        </div>
      </section>

      <ContactCta locale={locale} />
    </>
  );
}
