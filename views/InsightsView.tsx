import { evaluate } from '@mdx-js/mdx';
import Link from 'next/link';
import * as runtime from 'react/jsx-runtime';
import rehypePrettyCode from 'rehype-pretty-code';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import { ReadingProgress } from '@/components/interactive/ReadingProgress';
import { TableOfContents } from '@/components/ui/TableOfContents';
import { ArrowLink, Breadcrumbs, JsonLd, PageHeader } from '@/components/ui/primitives';
import { getInsights, getRelatedInsights } from '@/lib/content/insights';
import type { Insight } from '@/lib/content/types';
import type { Locale } from '@/lib/i18n/config';
import { format, getMessages } from '@/lib/i18n/messages';
import { localizedPath } from '@/lib/i18n/paths';
import { blogPostingSchema } from '@/lib/seo/jsonld';
import { formatDate } from '@/lib/utils/dates';

/** Compiles an MDX note at build time. Code is highlighted by Shiki; no highlighter ships to the browser. */
export async function renderMdx(source: string) {
  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug, [rehypePrettyCode, { theme: { light: 'github-light', dark: 'github-dark' }, keepBackground: false }]],
  });
  return Content;
}

export function InsightsIndexView({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const notes = getInsights();
  return (
    <>
      <Breadcrumbs locale={locale} items={[{ name: t.insights.title, path: '/insights/' }]} />
      <PageHeader title={t.insights.title} lede={t.insights.lede} />
      <section className="section-tight" aria-label={t.insights.title}>
        <ul className="container-page divide-y divide-line border-y border-line">
          {notes.map((note) => (
            <li key={note.slug} className="grid gap-2 py-8 md:grid-cols-[12rem_1fr] md:gap-8">
              <p className="text-sm text-muted">
                <time dateTime={note.date}>{formatDate(note.date, locale)}</time>
                <span className="block">{note.category}</span>
              </p>
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight" lang={note.locale}>
                  <Link href={localizedPath(locale, `/insights/${note.slug}/`)} className="hover:underline">
                    {note.title}
                  </Link>
                </h2>
                <p className="mt-2 text-muted" lang={note.locale}>
                  {note.description}
                </p>
                <p className="mt-2 text-sm text-muted">{format(t.common.minutesRead, { minutes: note.readingMinutes })}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export async function InsightView({ note, locale }: { note: Insight; locale: Locale }) {
  const t = getMessages(locale);
  const Content = await renderMdx(note.body);
  const related = getRelatedInsights(note, getInsights());
  return (
    <>
      <JsonLd nodes={[blogPostingSchema(note, locale)]} />
      <ReadingProgress />
      <Breadcrumbs
        locale={locale}
        items={[
          { name: t.insights.title, path: '/insights/' },
          { name: note.title, path: `/insights/${note.slug}/` },
        ]}
      />
      <article id="article" lang={note.locale}>
        <PageHeader title={note.title} lede={note.description} kicker={note.category}>
          <p className="mt-6 flex flex-wrap gap-x-5 text-sm text-muted">
            <span>
              {t.insights.published} <time dateTime={note.date}>{formatDate(note.date, locale)}</time>
            </span>
            {note.updated ? (
              <span>
                {t.insights.updated} <time dateTime={note.updated}>{formatDate(note.updated, locale)}</time>
              </span>
            ) : null}
            <span>{format(t.common.minutesRead, { minutes: note.readingMinutes })}</span>
          </p>
        </PageHeader>
        <div className="container-page grid-12 gap-y-10 py-14 md:py-20">
          <aside className="col-span-4 md:col-span-12 lg:col-span-3">
            <TableOfContents title={t.a11y.onThisPage} items={note.headings.map((h) => ({ id: h.id, label: h.text, depth: h.depth }))} />
          </aside>
          <div className="article col-span-4 md:col-span-12 lg:col-span-8 lg:col-start-5">
            <Content />
          </div>
        </div>
      </article>
      {related.length > 0 ? (
        <section className="section-tight border-t border-line" aria-labelledby="related-title">
          <div className="container-page">
            <h2 id="related-title" className="heading-3">
              {t.insights.related}
            </h2>
            <ul className="mt-6 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug} className="card p-6">
                  <Link href={localizedPath(locale, `/insights/${item.slug}/`)} className="font-display text-lg font-semibold hover:underline" lang={item.locale}>
                    {item.title}
                  </Link>
                  <p className="mt-2 text-sm text-muted">{item.description}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8">
              <ArrowLink href={localizedPath(locale, '/insights/')}>{t.insights.allNotes}</ArrowLink>
            </p>
          </div>
        </section>
      ) : null}
    </>
  );
}
