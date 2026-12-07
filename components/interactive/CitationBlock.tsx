'use client';

import { useId, useState } from 'react';
import { CopyButton } from './CopyButton';

export interface CitationFormat {
  id: 'ieee' | 'apa' | 'bibtex';
  label: string;
  text: string;
}

export function CitationBlock({
  formats,
  labels,
}: {
  formats: CitationFormat[];
  labels: { format: string; copy: string; copied: string; failed: string };
}) {
  const [active, setActive] = useState<CitationFormat['id']>(formats[0]!.id);
  const base = useId();
  const current = formats.find((f) => f.id === active)!;

  return (
    <div className="card overflow-hidden" data-testid="citation-block">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
        <fieldset className="flex flex-wrap items-center gap-1">
          <legend className="sr-only">{labels.format}</legend>
          {formats.map((format) => (
            <span key={format.id}>
              <input
                type="radio"
                className="peer sr-only"
                name={`${base}-format`}
                id={`${base}-${format.id}`}
                checked={active === format.id}
                onChange={() => setActive(format.id)}
              />
              <label
                htmlFor={`${base}-${format.id}`}
                className="inline-flex min-h-10 cursor-pointer items-center rounded-full px-3.5 text-sm text-muted peer-checked:bg-card peer-checked:text-fg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-qa"
              >
                {format.label}
              </label>
            </span>
          ))}
        </fieldset>
        <div className="flex items-center gap-2">
          <CopyButton text={current.text} label={labels.copy} copiedLabel={labels.copied} failedLabel={labels.failed} testId="copy-citation" />
        </div>
      </div>
      <pre className="overflow-x-auto whitespace-pre-wrap break-words p-5 font-mono text-[0.8125rem] leading-relaxed text-fg" data-testid="citation-text">
        {current.text}
      </pre>
    </div>
  );
}
