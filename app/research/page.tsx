import type { Metadata } from 'next';
import Link from 'next/link';
import { research, thesis } from '@/content/site';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';

export const metadata: Metadata = {
  title: 'Research',
  description: 'Research by Md Alamgir Hossain: master’s thesis on real-time shoplifting detection with deep learning, literature review topics and an IEEE publication.',
  alternates: { canonical: '/research/' },
  openGraph: { url: '/research/', title: 'Research' },
};

export default function ResearchPage() {
  return (
    <>
      <PageHeader title="Research">
        <p>My thesis work in computer vision, the literature behind it, and what I have published so far.</p>
      </PageHeader>

      <Section id="abstract" title="Thesis abstract" note="Draft">
        <h3 className="text-3xl text-ink">{thesis.title}</h3>
        <div className="mt-4 max-w-[68ch] space-y-4 font-reading text-lg leading-[1.8]">
          {research.abstract.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <p className="mt-6">
          <Link href={`/projects/${thesis.slug}/`} className="link font-semibold">
            See the full case study
          </Link>
        </p>
      </Section>

      <Section id="literature" title="Literature review">
        <ul className="max-w-[68ch] divide-y divide-line border-y border-line text-lg">
          {research.topics.map((t) => (
            <li key={t} className="py-3">
              {t}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="publications" title="Publications">
        <ul className="space-y-8">
          {research.publications.map((p) => (
            <li key={p.title} className="max-w-[68ch]">
              <h3 className="text-[1.7rem] leading-snug text-ink">{p.title}</h3>
              <p className="label mt-1">{p.venue}</p>
              <p className="mt-2 text-muted">{p.note}</p>
              {p.url ? (
                <p className="mt-2">
                  <a href={p.url} className="link font-semibold" rel="noopener">
                    View on IEEE Xplore
                  </a>
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
