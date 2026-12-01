import Link from 'next/link';
import { contact, research, thesis, type Locale } from '@/content/site';
import { lp, ui } from '@/lib/i18n';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';

export default function ResearchView({ locale }: { locale: Locale }) {
  const t = ui[locale];
  return (
    <>
      <PageHeader title={t.research}>
        <p>{t.researchIntro}</p>
      </PageHeader>

      <Section id="abstract" title={t.abstract} note={t.draft}>
        <h3 className="text-3xl text-ink">{thesis.title[locale]}</h3>
        <div className="mt-4 max-w-[68ch] space-y-4 font-reading text-lg leading-[1.8]">
          {research.abstract[locale].map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <p className="mt-6">
          <Link href={lp(locale, `/projects/${thesis.slug}/`)} className="link font-semibold">
            {t.seeCaseStudy}
          </Link>
        </p>
      </Section>

      <Section id="literature" title={t.literature}>
        <ul className="max-w-[68ch] divide-y divide-line border-y border-line text-lg">
          {research.topics[locale].map((topic) => (
            <li key={topic} className="py-3">
              {topic}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="publications" title={t.publications}>
        <ul className="space-y-8">
          {research.publications.map((p) => (
            <li key={p.title} className="max-w-[68ch]">
              <h3 lang="en" className="text-[1.7rem] leading-snug text-ink">
                {p.title}
              </h3>
              <p className="label mt-1">{p.venue[locale]}</p>
              <p className="mt-2 text-muted">{p.note[locale]}</p>
              {p.url ? (
                <p className="mt-2">
                  <a href={p.url} className="link font-semibold" rel="noopener">
                    {t.viewIeee}
                  </a>
                </p>
              ) : null}
            </li>
          ))}
        </ul>
        {contact.scholar ? (
          <p className="mt-10">
            <a href={contact.scholar} className="link font-semibold" rel="me noopener">
              {t.allOnScholar}
            </a>
          </p>
        ) : null}
      </Section>
    </>
  );
}
