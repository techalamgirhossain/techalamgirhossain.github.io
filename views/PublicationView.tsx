import { CitationBlock } from '@/components/interactive/CitationBlock';
import { AuthorList } from '@/components/research/PublicationEntry';
import { ContactCta } from '@/components/sections/ContactCta';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { ArrowLink, Breadcrumbs, Facts, JsonLd } from '@/components/ui/primitives';
import { toApa, toBibtex, toIeee } from '@/lib/content/citations';
import type { Publication } from '@/lib/content/types';
import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { localizedPath } from '@/lib/i18n/paths';
import { scholarlyArticleSchema } from '@/lib/seo/jsonld';

export function PublicationView({ pub, locale }: { pub: Publication; locale: Locale }) {
  const t = getMessages(locale);
  const tp = t.publication;
  return (
    <>
      <JsonLd nodes={[scholarlyArticleSchema(pub, locale)]} />
      <Breadcrumbs
        locale={locale}
        items={[
          { name: t.research.title, path: '/research/' },
          { name: pub.venueShort, path: `/research/${pub.slug}/` },
        ]}
      />
      <article>
        <header className="relative overflow-hidden border-b border-line">
          <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <div className="container-page relative pb-14 pt-12 md:pb-20 md:pt-16">
            <p className="flex flex-wrap items-center gap-3 text-sm text-muted">
              <span className="chip border-research/40 text-research">{pub.venueShort}</span>
              <span>{pub.publisher}</span>
            </p>
            <h1 className="display-lg mt-6 max-w-5xl" lang="en">
              {pub.title}
            </h1>
            <p className="mt-6 text-lg text-muted">
              <AuthorList pub={pub} />
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ExternalLink href={pub.url} newTabLabel={t.a11y.external} className="btn btn-primary">
                {tp.viewOnIeee}
              </ExternalLink>
              <ExternalLink href={`https://doi.org/${pub.doi}`} newTabLabel={t.a11y.external} className="btn btn-ghost">
                DOI {pub.doi}
              </ExternalLink>
            </div>
          </div>
        </header>

        <div className="container-page grid-12 gap-y-12 py-14 md:py-20">
          <div className="article col-span-4 md:col-span-12 lg:col-span-7">
            <section aria-labelledby="summary-title">
              <h2 id="summary-title" className="!mt-0">
                {tp.summary}
              </h2>
              {pub.summary[locale].map((p) => (
                <p key={p.slice(0, 30)}>{p}</p>
              ))}
              <p className="text-sm text-muted">{tp.summaryNote}</p>
            </section>
            <section aria-labelledby="contribution-title">
              <h2 id="contribution-title">{tp.contribution}</h2>
              <ul>
                {pub.contribution[locale].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="cite-title">
              <h2 id="cite-title">{tp.cite}</h2>
              <div className="!mt-5">
                <CitationBlock
                  formats={[
                    { id: 'ieee', label: 'IEEE', text: toIeee(pub) },
                    { id: 'apa', label: 'APA', text: toApa(pub) },
                    { id: 'bibtex', label: 'BibTeX', text: toBibtex(pub) },
                  ]}
                  labels={{ format: tp.citationFormat, copy: tp.copyCitation, copied: t.common.copied, failed: t.common.copyFailed }}
                />
              </div>
            </section>
            <p className="!mt-14">
              <ArrowLink href={localizedPath(locale, '/research/')}>{t.research.title}</ArrowLink>
            </p>
          </div>
          <aside className="col-span-4 md:col-span-12 lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-24">
              <Facts
                className="!grid-cols-1"
                items={[
                  { label: tp.venue, value: pub.venue },
                  { label: tp.conference, value: [pub.conferenceDates, pub.conferenceLocation].filter(Boolean).join(', ') },
                  { label: tp.pages, value: pub.pages },
                  { label: tp.doi, value: <span className="break-all font-mono text-sm">{pub.doi}</span> },
                  ...(pub.basedOn ? [{ label: tp.basedOn, value: pub.basedOn[locale] }] : []),
                  {
                    label: tp.keywords,
                    value: (
                      <ul className="mt-1 flex flex-wrap gap-1.5">
                        {pub.keywords.map((k) => (
                          <li key={k} className="chip">
                            {k}
                          </li>
                        ))}
                      </ul>
                    ),
                  },
                ]}
              />
            </div>
          </aside>
        </div>
      </article>
      <ContactCta locale={locale} />
    </>
  );
}
