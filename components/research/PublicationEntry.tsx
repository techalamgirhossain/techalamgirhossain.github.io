import Link from 'next/link';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { toIeee } from '@/lib/content/citations';
import type { Publication } from '@/lib/content/types';
import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { localizedPath } from '@/lib/i18n/paths';
import { CopyButton } from '../interactive/CopyButton';

export function AuthorList({ pub }: { pub: Publication }) {
  return (
    <span>
      {pub.authors.map((author, index) => (
        <span key={author.name}>
          {index > 0 ? ', ' : ''}
          {author.self ? <strong className="font-semibold text-fg">{author.name}</strong> : author.name}
        </span>
      ))}
    </span>
  );
}

export function PublicationEntry({ pub, locale, headingLevel = 'h3' }: { pub: Publication; locale: Locale; headingLevel?: 'h2' | 'h3' }) {
  const t = getMessages(locale);
  const Heading = headingLevel;
  return (
    <article className="frame-hover card relative p-6 md:p-8" data-testid="publication-entry">
      <span aria-hidden="true" className="reticle [--reticle-color:var(--research)] [--reticle-inset:8px] [--reticle-size:14px]" />
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
        <span className="chip border-research/40 text-research">{pub.venueShort}</span>
        <span>{pub.year}</span>
        {pub.pages ? (
          <span>
            {t.publication.pages} {pub.pages}
          </span>
        ) : null}
      </p>
      <Heading className="mt-4 font-display text-xl font-semibold leading-snug tracking-tight md:text-2xl">
        <Link href={localizedPath(locale, `/research/${pub.slug}/`)} className="hover:underline">
          {pub.title}
        </Link>
      </Heading>
      <p className="mt-3 text-[0.9375rem] text-muted">
        <AuthorList pub={pub} />
      </p>
      <p className="mt-1 text-[0.9375rem] text-muted">{pub.venue}</p>
      <p className="mt-1 font-mono text-[0.8125rem] text-muted">
        DOI{' '}
        <ExternalLink href={`https://doi.org/${pub.doi}`} newTabLabel={t.a11y.external} className="text-link text-muted" icon={false}>
          {pub.doi}
        </ExternalLink>
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link href={localizedPath(locale, `/research/${pub.slug}/`)} className="btn btn-ghost btn-sm">
          {t.common.publication}
        </Link>
        <CopyButton text={toIeee(pub)} label={t.publication.copyCitation} copiedLabel={t.common.copied} failedLabel={t.common.copyFailed} />
        <ExternalLink href={pub.url} newTabLabel={t.a11y.external} className="inline-flex min-h-10 items-center text-sm text-muted hover:text-fg">
          {t.publication.viewOnIeee}
        </ExternalLink>
      </div>
    </article>
  );
}
