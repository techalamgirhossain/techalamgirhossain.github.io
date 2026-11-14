import Link from 'next/link';
import { thesis, type Locale } from '@/content/site';
import { lp, ui } from '@/lib/i18n';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';
import Pipeline from '@/components/Pipeline';
import ArchitectureDiagram from '@/components/ArchitectureDiagram';

export default function ThesisView({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const stages = thesis.pipeline.map((s) => ({ name: s.name[locale], tool: s.tool[locale], detail: s.detail[locale] }));

  return (
    <article>
      <PageHeader kicker={thesis.kicker[locale]} title={thesis.title[locale]}>
        <p>{thesis.summary[locale]}</p>
        <p className="text-muted">{thesis.period[locale]}</p>
      </PageHeader>

      <Section id="problem" title={t.problem}>
        <div className="max-w-[68ch] space-y-4 text-lg">
          {thesis.problem[locale].map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      <Section id="pipeline" title={t.pipeline} note={t.pipelineNote}>
        <Pipeline stages={stages} />
      </Section>

      <Section id="architecture" title={t.architecture}>
        <ArchitectureDiagram locale={locale} />
      </Section>

      <Section id="role" title={t.role}>
        <ul className="max-w-[68ch] list-disc space-y-2 pl-5 text-lg marker:text-gold">
          {thesis.role[locale].map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </Section>

      <Section id="stack" title={t.stack}>
        <ul className="flex flex-wrap gap-2">
          {thesis.stack.map((s) => (
            <li key={s} className="tag text-base text-ink">
              {s}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="results" title={t.results}>
        {thesis.results.length > 0 ? (
          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {thesis.results.map((r) => (
              <div key={r.label.en} className="border-t border-gold pt-3">
                <dt className="label">{r.label[locale]}</dt>
                <dd className="font-display text-5xl text-ink">{r.value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="max-w-[68ch] border-l-2 border-gold pl-5 text-lg">{thesis.resultsNote[locale]}</p>
        )}
        <p className="mt-10 flex flex-wrap gap-x-8 gap-y-2">
          <Link href={lp(locale, '/research/')} className="link font-semibold">
            {t.readAbstract}
          </Link>
          <Link href={lp(locale, '/projects/')} className="link font-semibold">
            {t.allProjects}
          </Link>
        </p>
      </Section>
    </article>
  );
}
