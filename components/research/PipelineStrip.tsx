import type { Locale } from '@/lib/i18n/config';
import { thesis } from '@/content/projects/thesis';

/** Static seven-stage diagram for the home page: a row on wide screens, a column on phones. */
export function PipelineStrip({ locale, label }: { locale: Locale; label: string }) {
  const stages = thesis.pipeline;
  return (
    <figure className="mt-12">
      <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-7" aria-label={label}>
        {stages.map((stage, index) => {
          const last = index === stages.length - 1;
          return (
            <li key={stage.id} className={`relative flex flex-col gap-3 bg-surface p-5 ${last ? 'sm:col-span-2 lg:col-span-1' : ''}`}>
              <span className="flex items-center justify-between">
                <span className="font-mono text-xs text-muted">{String(index + 1).padStart(2, '0')}</span>
                <span className={`h-2 w-2 ${last ? 'bg-research' : index >= 2 && index <= 4 ? 'bg-ai' : 'bg-qa'}`} aria-hidden="true" />
              </span>
              <span className="font-display text-[1.0625rem] font-semibold leading-snug tracking-tight">{stage.name[locale]}</span>
              <span className="mt-auto font-mono text-xs text-muted">{stage.tool}</span>
            </li>
          );
        })}
      </ol>
      <figcaption className="sr-only">{label}</figcaption>
    </figure>
  );
}
