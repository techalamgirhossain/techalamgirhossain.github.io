'use client';

import { useState } from 'react';

interface Stage {
  name: string;
  tool: string;
  detail: string;
}

/**
 * The thesis pipeline as a numbered sequence. Selecting a stage shows what it
 * does. Without JavaScript every stage description is still in the page.
 */
export default function Pipeline({ stages }: { stages: Stage[] }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
        {stages.map((s, i) => (
          <li key={s.name}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              aria-controls="pipeline-detail"
              className="group flex h-full w-full flex-col border border-line bg-surface p-4 text-left transition-colors hover:border-gold aria-pressed:border-royal aria-pressed:shadow-[inset_0_3px_0_rgb(var(--gold))]"
            >
              <span className="font-display text-3xl text-goldtext">{i + 1}</span>
              <span className="mt-1 font-semibold text-ink">{s.name}</span>
              <span className="text-sm text-muted">{s.tool}</span>
            </button>
          </li>
        ))}
      </ol>
      <div id="pipeline-detail" aria-live="polite" className="mt-4 border-l-2 border-gold pl-5">
        <p className="font-display text-2xl text-ink">
          {active + 1}. {stages[active].name}
        </p>
        <p className="mt-1 max-w-prose text-muted">{stages[active].detail}</p>
      </div>
      <noscript>
        <ol className="mt-6 list-decimal space-y-2 pl-6 text-muted">
          {stages.map((s) => (
            <li key={s.name}>
              <strong>{s.name}:</strong> {s.detail}
            </li>
          ))}
        </ol>
      </noscript>
    </div>
  );
}
