import type { Metadata } from 'next';
import Link from 'next/link';
import { thesis } from '@/content/site';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';
import Pipeline from '@/components/Pipeline';
import ArchitectureDiagram from '@/components/ArchitectureDiagram';

export const metadata: Metadata = {
  title: thesis.title,
  description: thesis.summary,
  alternates: { canonical: `/projects/${thesis.slug}/` },
  openGraph: { url: `/projects/${thesis.slug}/`, title: thesis.title, description: thesis.summary, type: 'article' },
};

export default function ThesisCaseStudy() {
  return (
    <article>
      <PageHeader kicker={thesis.kicker} title={thesis.title}>
        <p>{thesis.summary}</p>
        <p className="text-muted">{thesis.period}</p>
      </PageHeader>

      <Section id="problem" title="The problem">
        <div className="max-w-[68ch] space-y-4 text-lg">
          {thesis.problem.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      <Section id="pipeline" title="The pipeline" note="Select a stage to see what it does">
        <Pipeline stages={thesis.pipeline} />
      </Section>

      <Section id="architecture" title="Architecture">
        <ArchitectureDiagram />
      </Section>

      <Section id="role" title="My role">
        <ul className="max-w-[68ch] list-disc space-y-2 pl-5 text-lg marker:text-gold">
          {thesis.role.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </Section>

      <Section id="stack" title="Tech stack">
        <ul className="flex flex-wrap gap-2">
          {thesis.stack.map((s) => (
            <li key={s} className="tag text-base text-ink">
              {s}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="results" title="Results">
        {thesis.results.length > 0 ? (
          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {thesis.results.map((r) => (
              <div key={r.label} className="border-t border-gold pt-3">
                <dt className="label">{r.label}</dt>
                <dd className="font-display text-5xl text-ink">{r.value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="max-w-[68ch] border-l-2 border-gold pl-5 text-lg">{thesis.resultsNote}</p>
        )}
        <p className="mt-10 flex flex-wrap gap-x-8 gap-y-2">
          <Link href="/research/" className="link font-semibold">
            Read the thesis abstract
          </Link>
          <Link href="/projects/" className="link font-semibold">
            All projects
          </Link>
        </p>
      </Section>
    </article>
  );
}
