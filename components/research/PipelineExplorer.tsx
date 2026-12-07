'use client';

import { LazyMotion, MotionConfig, domMax, m } from 'motion/react';
import { useId, useRef, useState } from 'react';

export interface PipelineStageView {
  id: string;
  name: string;
  tool: string;
  detail: string;
  status: 'designed' | 'in-development' | 'implemented' | 'validated';
  statusLabel: string;
}

const statusDot: Record<PipelineStageView['status'], string> = {
  designed: 'border border-muted bg-transparent',
  'in-development': 'bg-ai',
  implemented: 'bg-qa',
  validated: 'bg-research',
};

/**
 * The thesis pipeline as a tab list: each stage is a tab, its details the
 * panel. Arrow keys move between stages (WAI-ARIA tabs pattern). The page
 * also renders every stage in a <noscript> list for visitors without JS.
 */
export function PipelineExplorer({ stages, stageLabel, label }: { stages: PipelineStageView[]; stageLabel: string; label: string }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = stages[active]!;

  const focusTab = (index: number) => {
    const next = (index + stages.length) % stages.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax} strict>
        <div className="grid gap-6 lg:grid-cols-12" data-testid="pipeline-explorer">
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label={label}
            className="relative flex flex-col gap-1 lg:col-span-5"
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
                event.preventDefault();
                focusTab(active + 1);
              } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
                event.preventDefault();
                focusTab(active - 1);
              } else if (event.key === 'Home') {
                event.preventDefault();
                focusTab(0);
              } else if (event.key === 'End') {
                event.preventDefault();
                focusTab(stages.length - 1);
              }
            }}
          >
            <span aria-hidden="true" className="absolute bottom-6 left-[1.4rem] top-6 w-px bg-line" />
            {stages.map((stage, index) => {
              const selected = index === active;
              return (
                <button
                  key={stage.id}
                  ref={(el) => {
                    tabs.current[index] = el;
                  }}
                  role="tab"
                  id={`${base}-tab-${stage.id}`}
                  aria-selected={selected}
                  aria-controls={`${base}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  className={`relative flex min-h-12 items-center gap-4 rounded-xl px-3 py-2 text-left transition-colors ${selected ? 'text-fg' : 'text-muted hover:text-fg'}`}
                >
                  {selected ? (
                    <m.span layoutId={`${base}-highlight`} className="absolute inset-0 rounded-xl border border-line bg-surface" transition={{ type: 'spring', bounce: 0.12, duration: 0.45 }} />
                  ) : null}
                  <span className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border font-mono text-xs ${selected ? 'border-ai bg-bg text-ai' : 'border-line bg-bg'}`}>
                    {index + 1}
                  </span>
                  <span className="relative z-10 min-w-0 flex-1">
                    <span className="block font-medium">{stage.name}</span>
                    <span className="block font-mono text-xs text-muted">{stage.tool}</span>
                  </span>
                  <span aria-hidden="true" className={`relative z-10 h-2.5 w-2.5 shrink-0 rounded-full ${statusDot[stage.status]}`} />
                </button>
              );
            })}
          </div>
          <div
            id={`${base}-panel`}
            role="tabpanel"
            aria-labelledby={`${base}-tab-${current.id}`}
            tabIndex={0}
            className="relative lg:col-span-7"
          >
            <div className="card relative h-full overflow-hidden p-7 md:p-10">
              <span aria-hidden="true" className="reticle [--reticle-color:var(--ai)] [--reticle-inset:10px]" />
              <m.div key={current.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
                <p className="mono-label text-muted">
                  {stageLabel.replace('{n}', String(active + 1)).replace('{total}', String(stages.length))}
                </p>
                <h3 className="heading-3 mt-3 text-3xl">{current.name}</h3>
                <p className="mt-2 font-mono text-sm text-ai">{current.tool}</p>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{current.detail}</p>
                <p className="mt-8 inline-flex items-center gap-2 text-sm">
                  <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${statusDot[current.status]}`} />
                  {current.statusLabel}
                </p>
              </m.div>
            </div>
          </div>
        </div>
      </LazyMotion>
    </MotionConfig>
  );
}
