import type { TimelineItem } from '@/content/site';

export default function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative border-l border-line">
      {items.map((item) => (
        <li key={`${item.period}-${item.title}`} className="relative pb-10 pl-7 last:pb-0">
          <span className="absolute -left-[5px] top-2.5 h-[9px] w-[9px] rotate-45 bg-gold" aria-hidden="true" />
          <p className="label">{item.period}</p>
          <h4 className="font-display text-2xl font-semibold leading-tight text-ink">{item.title}</h4>
          <p className="text-muted">
            {item.place}, {item.location}
          </p>
          <ul className="mt-3 max-w-prose list-disc space-y-1 pl-5 marker:text-gold">
            {item.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
