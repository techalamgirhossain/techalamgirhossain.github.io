'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import type { Locale, Recitation, Video } from '@/content/site';
import type { StoryMeta } from '@/lib/stories';
import { ui } from '@/lib/i18n';
import LiteEmbed from './LiteEmbed';
import StoryCard from './StoryCard';

const TAB_IDS = ['stories', 'recitations', 'videos'] as const;
type TabId = (typeof TAB_IDS)[number];

interface Props {
  stories: StoryMeta[];
  recitations: Recitation[];
  videos: Video[];
  locale: Locale;
}

function Empty({ children }: { children: ReactNode }) {
  return <p className="border border-dashed border-line p-6 text-muted">{children}</p>;
}

export default function CreativeTabs({ stories, recitations, videos, locale }: Props) {
  const t = ui[locale];
  const [tab, setTab] = useState<TabId>('stories');
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Allow links such as /creative/#recitations to open a specific tab.
  useEffect(() => {
    const fromHash = window.location.hash.replace('#', '');
    if ((TAB_IDS as readonly string[]).includes(fromHash)) setTab(fromHash as TabId);
  }, []);

  function select(id: TabId) {
    setTab(id);
    history.replaceState(null, '', `#${id}`);
  }

  function onKeyDown(e: KeyboardEvent) {
    const i = TAB_IDS.indexOf(tab);
    let next = i;
    if (e.key === 'ArrowRight') next = (i + 1) % TAB_IDS.length;
    else if (e.key === 'ArrowLeft') next = (i - 1 + TAB_IDS.length) % TAB_IDS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = TAB_IDS.length - 1;
    else return;
    e.preventDefault();
    select(TAB_IDS[next]);
    refs.current[TAB_IDS[next]]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label={t.creativeTabsLabel} onKeyDown={onKeyDown} className="flex flex-wrap gap-x-8 gap-y-1 border-b border-line">
        {TAB_IDS.map((id) => (
          <button
            key={id}
            ref={(el) => {
              refs.current[id] = el;
            }}
            role="tab"
            type="button"
            id={`tab-${id}`}
            aria-selected={tab === id}
            aria-controls={`panel-${id}`}
            tabIndex={tab === id ? 0 : -1}
            onClick={() => select(id)}
            className="-mb-px min-h-[2.75rem] border-b-2 border-transparent pb-2 font-display text-2xl text-muted transition-colors hover:text-ink aria-selected:border-gold aria-selected:text-royal"
          >
            {t.tabs[id]}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="panel-stories" aria-labelledby="tab-stories" hidden={tab !== 'stories'} tabIndex={0} className="pt-8">
        {stories.length === 0 ? (
          <Empty>{t.noStories}</Empty>
        ) : (
          <ul className="space-y-6">
            {stories.map((s) => (
              <li key={s.slug}>
                <StoryCard story={s} locale={locale} />
              </li>
            ))}
          </ul>
        )}
      </div>

      <div role="tabpanel" id="panel-recitations" aria-labelledby="tab-recitations" hidden={tab !== 'recitations'} tabIndex={0} className="pt-8">
        {recitations.length === 0 ? (
          <Empty>{t.noRecitations}</Empty>
        ) : (
          <ul className="grid gap-8 md:grid-cols-2">
            {recitations.map((r) => (
              <li key={r.title.en}>
                <LiteEmbed embed={r.embed} title={`${r.title[locale]}, ${r.author[locale]}`} locale={locale} />
                <h3 className="mt-4 text-3xl text-ink">
                  {r.title[locale]}
                  {r.sample ? <span className="label ml-2">{t.sample}</span> : null}
                </h3>
                <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 text-muted">
                  <dt>{t.author}</dt>
                  <dd className="text-ink">{r.author[locale]}</dd>
                  <dt>{t.language}</dt>
                  <dd className="text-ink">{r.language[locale]}</dd>
                  <dt>{t.duration}</dt>
                  <dd className="text-ink">{r.duration}</dd>
                </dl>
                {r.transcriptUrl ? (
                  <p className="mt-2">
                    <a className="link" href={r.transcriptUrl}>
                      {t.readText}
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
          <Empty>{t.noVideos}</Empty>
        ) : (
          <ul className="grid gap-8 md:grid-cols-2">
            {videos.map((v) => (
              <li key={v.title.en}>
                <LiteEmbed embed={v.embed} title={v.title[locale]} locale={locale} />
                <h3 className="mt-4 text-3xl text-ink">
                  {v.title[locale]}
                  {v.sample ? <span className="label ml-2">{t.sample}</span> : null}
                </h3>
                <p className="text-muted">
                  {v.duration}
                  {v.captions ? t.captions : ''}
                </p>
                <p className="mt-2">
                  <span className="font-semibold">{t.madeWith}</span> {v.tools[locale]}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
