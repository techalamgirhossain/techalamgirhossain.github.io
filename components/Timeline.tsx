import type { Locale, TimelineItem } from '@/content/site';

export default function Timeline({ items, locale }: { items: TimelineItem[]; locale: Locale }) {
  return (
    <ol className="relative border-l border-line">
      {items.map((item) => (
        <li key={`${item.period.en}-${item.title.en}`} className="relative pb-10 pl-7 last:pb-0">
          <span className="absolute -left-[5px] top-2.5 h-[9px] w-[9px] rotate-45 bg-gold" aria-hidden="true" />
          {item.period[locale] ? <p className="label">{item.period[locale]}</p> : null}
          <h4 className="font-display text-2xl font-semibold leading-tight text-ink">{item.title[locale]}</h4>
          <p className="text-muted">
            {item.place}, {item.location[locale]}
          </p>
          {item.points[locale].length > 0 ? (
            <ul className="mt-3 max-w-prose list-disc space-y-1 pl-5 marker:text-gold">
              {item.points[locale].map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
