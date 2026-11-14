'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import type { Recitation, Video } from '@/content/site';
import type { StoryMeta } from '@/lib/stories';
import LiteEmbed from './LiteEmbed';
import StoryCard from './StoryCard';

const TABS = [
  { id: 'stories', label: 'Fictional stories' },
  { id: 'recitations', label: 'Recitations' },
  { id: 'videos', label: 'AI-animated videos' },
] as const;

type TabId = (typeof TABS)[number]['id'];

interface Props {
  stories: StoryMeta[];
  recitations: Recitation[];
  videos: Video[];
}

function Empty({ children }: { children: ReactNode }) {
  return <p className="border border-dashed border-line p-6 text-muted">{children}</p>;
}

export default function CreativeTabs({ stories, recitations, videos }: Props) {
  const [tab, setTab] = useState<TabId>('stories');
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Allow links such as /creative/#recitations to open a specific tab.
  useEffect(() => {
    const fromHash = window.location.hash.replace('#', '');
    if (TABS.some((t) => t.id === fromHash)) setTab(fromHash as TabId);
  }, []);

  function select(id: TabId) {
    setTab(id);
    history.replaceState(null, '', `#${id}`);
  }

  function onKeyDown(e: KeyboardEvent) {
    const i = TABS.findIndex((t) => t.id === tab);
    let next = i;
    if (e.key === 'ArrowRight') next = (i + 1) % TABS.length;
    else if (e.key === 'ArrowLeft') next = (i - 1 + TABS.length) % TABS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = TABS.length - 1;
    else return;
    e.preventDefault();
    select(TABS[next].id);
    refs.current[TABS[next].id]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="Creative work" onKeyDown={onKeyDown} className="flex flex-wrap gap-x-8 gap-y-1 border-b border-line">
        {TABS.map((t) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[t.id] = el;
            }}
            role="tab"
            type="button"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            tabIndex={tab === t.id ? 0 : -1}
            onClick={() => select(t.id)}
            className="-mb-px min-h-[2.75rem] border-b-2 border-transparent pb-2 font-display text-2xl text-muted transition-colors hover:text-ink aria-selected:border-gold aria-selected:text-royal"
          >
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="panel-stories" aria-labelledby="tab-stories" hidden={tab !== 'stories'} tabIndex={0} className="pt-8">
        {stories.length === 0 ? (
          <Empty>No stories published yet.</Empty>
        ) : (
          <ul className="space-y-6">
            {stories.map((s) => (
              <li key={s.slug}>
                <StoryCard story={s} />
              </li>
            ))}
          </ul>
        )}
      </div>

      <div role="tabpanel" id="panel-recitations" aria-labelledby="tab-recitations" hidden={tab !== 'recitations'} tabIndex={0} className="pt-8">
        {recitations.length === 0 ? (
          <Empty>No recitations published yet.</Empty>
        ) : (
          <ul className="grid gap-8 md:grid-cols-2">
            {recitations.map((r) => (
              <li key={r.title}>
                <LiteEmbed embed={r.embed} title={`${r.title}, by ${r.author}`} />
                <h3 className="mt-4 text-3xl text-ink">
                  {r.title}
                  {r.sample ? <span className="label ml-2">(sample)</span> : null}
                </h3>
                <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 text-muted">
                  <dt>Author</dt>
                  <dd className="text-ink">{r.author}</dd>
                  <dt>Language</dt>
                  <dd className="text-ink">{r.language}</dd>
                  <dt>Duration</dt>
                  <dd className="text-ink">{r.duration}</dd>
                </dl>
                {r.transcriptUrl ? (
                  <p className="mt-2">
                    <a className="link" href={r.transcriptUrl}>
                      Read the text
                    </a>
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div role="tabpanel" id="panel-videos" aria-labelledby="tab-videos" hidden={tab !== 'videos'} tabIndex={0} className="pt-8">
        {videos.length === 0 ? (
          <Empty>No videos published yet.</Empty>
        ) : (
          <ul className="grid gap-8 md:grid-cols-2">
            {videos.map((v) => (
              <li key={v.title}>
                <LiteEmbed embed={v.embed} title={v.title} />
                <h3 className="mt-4 text-3xl text-ink">
                  {v.title}
                  {v.sample ? <span className="label ml-2">(sample)</span> : null}
                </h3>
                <p className="text-muted">
                  {v.duration}
                  {v.captions ? ', captions available' : ''}
                </p>
                <p className="mt-2">
                  <span className="font-semibold">Made with:</span> {v.tools}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
