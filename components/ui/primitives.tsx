import Link from 'next/link';
import type { ReactNode } from 'react';
import type { ProjectStatus } from '@/lib/content/types';
import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { localizedPath } from '@/lib/i18n/paths';
import { breadcrumbSchema, serializeJsonLd } from '@/lib/seo/jsonld';

export type Accent = 'qa' | 'ai' | 'research' | 'creative';

export const accentText: Record<Accent, string> = {
  qa: 'text-qa',
  ai: 'text-ai',
  research: 'text-research',
  creative: 'text-creative',
};

export const accentBg: Record<Accent, string> = {
  qa: 'bg-qa',
  ai: 'bg-ai',
  research: 'bg-research',
  creative: 'bg-creative',
};

export const accentVar: Record<Accent, string> = {
  qa: 'var(--qa)',
  ai: 'var(--ai)',
  research: 'var(--research)',
  creative: 'var(--creative)',
};

export function JsonLd({ nodes }: { nodes: Record<string, unknown>[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(nodes) }} />;
}

export function SectionHeading({
  id,
  title,
  lede,
  action,
  as: Tag = 'h2',
  className = '',
}: {
  id?: string;
  title: ReactNode;
  lede?: ReactNode;
  action?: ReactNode;
  as?: 'h1' | 'h2';
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-5 md:flex-row md:items-end md:justify-between ${className}`}>
      <div className="max-w-3xl">
        <Tag id={id} className="heading-2">
          {title}
        </Tag>
        {lede ? <p className="lede mt-4">{lede}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function ArrowLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group inline-flex min-h-11 items-center gap-2 font-medium text-fg ${className}`}>
      <span className="underline decoration-line-strong decoration-1 underline-offset-[0.3em] transition-colors group-hover:decoration-fg">
        {children}
      </span>
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="transition-transform group-hover:translate-x-0.5">
        <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </Link>
  );
}

export function PageHeader({
  title,
  lede,
  kicker,
  children,
  accent = 'qa',
}: {
  title: ReactNode;
  lede?: ReactNode;
  kicker?: ReactNode;
  children?: ReactNode;
  accent?: Accent;
}) {
  return (
    <header className="relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="container-page relative pb-14 pt-14 md:pb-20 md:pt-20">
        {kicker ? (
          <p className="kicker mb-5 flex items-center gap-2.5">
            <span aria-hidden="true" className={`inline-block h-2 w-2 ${accentBg[accent]}`} />
            {kicker}
          </p>
        ) : null}
        <h1 className="display-lg max-w-5xl">{title}</h1>
        {lede ? <p className="lede mt-6">{lede}</p> : null}
        {children}
      </div>
    </header>
  );
}

export function Breadcrumbs({ locale, items }: { locale: Locale; items: { name: string; path: string }[] }) {
  const t = getMessages(locale);
  const trail = [{ name: t.nav.home, path: '/' }, ...items];
  return (
    <>
      <nav aria-label={t.a11y.breadcrumb} className="container-page pt-6 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {trail.map((item, index) => {
            const last = index === trail.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className="text-fg">
                    {item.name}
                  </span>
                ) : (
                  <>
                    <Link href={localizedPath(locale, item.path)} className="inline-flex min-h-8 items-center hover:text-fg">
                      {item.name}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd nodes={[breadcrumbSchema(trail, locale)]} />
    </>
  );
}

const statusStyle: Record<ProjectStatus, string> = {
  planned: 'border-line text-muted',
  'in-progress': 'border-ai/40 text-ai',
  completed: 'border-research/40 text-research',
  published: 'border-qa/40 text-qa',
};

export function StatusBadge({ status, locale }: { status: ProjectStatus; locale: Locale }) {
  const t = getMessages(locale);
  return (
    <span className={`chip ${statusStyle[status]}`} data-status={status}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {t.status[status]}
    </span>
  );
}

export function TagList({ items, label }: { items: string[]; label?: string }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label}>
      {items.map((item) => (
        <li key={item} className="chip">
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Definition list of label/value pairs. */
export function Facts({ items, className = '' }: { items: { label: ReactNode; value: ReactNode }[]; className?: string }) {
  return (
    <dl className={`grid gap-x-8 gap-y-4 sm:grid-cols-2 ${className}`}>
      {items.map((item, index) => (
        <div key={index} className="min-w-0 border-t border-line pt-3">
          <dt className="text-sm text-muted">{item.label}</dt>
          <dd className="mt-1">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
