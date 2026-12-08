import Link from 'next/link';
import { contact, education } from '@/content/profile/profile';
import { publications } from '@/content/publications/publications';
import { thesis } from '@/content/projects/thesis';
import { PublicationEntry } from '@/components/research/PublicationEntry';
import { ContactCta } from '@/components/sections/ContactCta';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { ArrowLink, Breadcrumbs, PageHeader } from '@/components/ui/primitives';
import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { localizedPath } from '@/lib/i18n/paths';

export function ResearchView({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const to = (path: string) => localizedPath(locale, path);
  const bachelor = education.find((e) => e.id === 'bsc-diu')!;

  return (
    <>
      <Breadcrumbs locale={locale} items={[{ name: t.research.title, path: '/research/' }]} />
      <PageHeader title={t.research.title} lede={t.research.lede} accent="research" />

      <section aria-labelledby="interests-title" className="section-tight">
        <div className="container-page grid-12 gap-y-8">
          <h2 id="interests-title" className="heading-3 col-span-4 md:col-span-4">
            {t.research.interestsTitle}
          </h2>
          <ul className="col-span-4 flex flex-wrap gap-2 md:col-span-8">
            {t.research.interests.map((interest) => (
              <li key={interest} className="chip min-h-10 px-4 text-[0.9375rem] text-fg">
                {interest}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="publications-title" className="section-tight border-t border-line">
        <div className="container-page grid-12 gap-y-8">
          <h2 id="publications-title" className="heading-2 col-span-4 md:col-span-4">
            {t.research.publicationsTitle}
          </h2>
          <div className="col-span-4 space-y-6 md:col-span-8">
            {publications.map((pub) => (
              <PublicationEntry key={pub.slug} pub={pub} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="theses-title" className="section-tight border-t border-line bg-bg-2">
        <div className="container-page grid-12 gap-y-8">
          <h2 id="theses-title" className="heading-2 col-span-4 md:col-span-4">
            {t.research.thesesTitle}
          </h2>
          <div className="col-span-4 grid gap-6 md:col-span-8">
            <article className="frame-hover card relative p-7 md:p-8">
              <span aria-hidden="true" className="reticle [--reticle-color:var(--ai)] [--reticle-inset:8px] [--reticle-size:14px]" />
              <p className="flex flex-wrap items-center gap-3 text-sm">
                <span className="chip border-ai/40 text-ai">{t.research.mastersThesis}</span>
                <span className="text-muted">{thesis.details[1]!.value[locale]}, 2026</span>
              </p>
              <h3 className="mt-4 font-display text-xl font-semibold leading-snug tracking-tight md:text-2xl" lang="en">
                <Link href={to(`/projects/${thesis.slug}/`)} className="after:absolute after:inset-0 after:content-[''] hover:underline">
                  {thesis.officialTitle}
                </Link>
              </h3>
              <p className="mt-3 text-muted">{thesis.summary[locale]}</p>
              <p className="mt-5 text-sm font-medium text-ai">{t.research.readThesis}</p>
            </article>
            <article className="card p-7 md:p-8">
              <p className="flex flex-wrap items-center gap-3 text-sm">
                <span className="chip border-research/40 text-research">{t.research.bachelorsThesis}</span>
                <span className="text-muted">{bachelor.institution}, 2019</span>
              </p>
              <h3 className="mt-4 font-display text-xl font-semibold leading-snug tracking-tight">{bachelor.thesis?.topic?.[locale]}</h3>
              <p className="mt-3 text-muted">{bachelor.thesis?.note?.[locale]}.</p>
              <p className="mt-4">
                <ArrowLink href={to(`/research/${publications[0]!.slug}/`)}>{t.common.publication}</ArrowLink>
              </p>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="ongoing-title" className="section-tight border-t border-line">
        <div className="container-page grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-6">
            <h2 id="ongoing-title" className="heading-3">
              {t.research.ongoingTitle}
            </h2>
            <p className="mt-4 text-muted">{thesis.statusNote[locale]}</p>
            <ul className="mt-5 space-y-2">
              {thesis.researchQuestions[locale].map((question, index) => (
                <li key={question} className="flex gap-3">
                  <span className="font-mono text-sm text-ai">RQ{index + 1}</span>
                  <span>{question}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-4 md:col-span-5 md:col-start-8">
            <h2 className="heading-3">{t.research.methodTitle}</h2>
            <ol className="mt-5 space-y-4">
              {t.research.method.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-line font-mono text-xs text-muted">{index + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <h2 className="heading-3 mt-12">{t.research.profilesTitle}</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              <li>
                <ExternalLink href={contact.scholar} newTabLabel={t.a11y.external} className="btn btn-ghost btn-sm">
                  Google Scholar
                </ExternalLink>
              </li>
              <li>
                <ExternalLink href={publications[0]!.url} newTabLabel={t.a11y.external} className="btn btn-ghost btn-sm">
                  IEEE Xplore
                </ExternalLink>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <ContactCta locale={locale} />
    </>
  );
}
