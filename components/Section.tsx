import type { ReactNode } from 'react';

/** Thin rule with an accent lozenge, used between sections. */
export function Rule() {
  return (
    <div className="flex items-center gap-3" aria-hidden="true">
      <span className="h-px flex-1 bg-line" />
      <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}

interface SectionProps {
  id: string;
  title: string;
  /** Short line under the title, in the margin column. */
  note?: ReactNode;
  children: ReactNode;
}

/**
 * A page section laid out like a book spread: the title sits in a margin
 * column on wide screens and above the content on small ones.
 */
export default function Section({ id, title, note, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="container-page pt-16 md:pt-24">
      <Rule />
      <div className="grid gap-x-12 gap-y-8 pt-12 md:pt-16 lg:grid-cols-[15rem_minmax(0,1fr)]" data-reveal>
        <div>
          <h2 id={`${id}-title`} className="text-4xl text-ink md:text-[2.75rem] lg:sticky lg:top-24">
            {title}
            {note ? <span className="label mt-3 block font-normal">{note}</span> : null}
          </h2>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
