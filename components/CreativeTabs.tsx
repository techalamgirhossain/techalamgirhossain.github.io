'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import type { Locale, Recitation, Video } from '@/content/site';
import type { StoryMeta } from '@/lib/stories';
import type { NarratedStoryWithText } from '@/lib/storytelling';
import { ui } from '@/lib/i18n';
import LiteEmbed from './LiteEmbed';
import StoryCard from './StoryCard';
import VideoFeature from './VideoFeature';
import StorytellingFeature from './StorytellingFeature';

const TAB_IDS = ['storytelling', 'stories', 'recitations', 'videos'] as const;
type TabId = (typeof TAB_IDS)[number];

interface Props {
  narrated: NarratedStoryWithText[];
  stories: StoryMeta[];
  recitations: Recitation[];
  videos: Video[];
  locale: Locale;
}

function Empty({ children }: { children: ReactNode }) {
  return <p className="border border-dashed border-line p-6 text-muted">{children}</p>;
}

export default function CreativeTabs({ narrated, stories, recitations, videos, locale }: Props) {
  const t = ui[locale];
  const [tab, setTab] = useState<TabId>('storytelling');
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Allow links such as /creative/#recitations to open a specific tab, and
  // links such as /creative/#the-lonely-guitar to open a specific video.
  useEffect(() => {
    const fromHash = decodeURIComponent(window.location.hash.replace('#', ''));
    if ((TAB_IDS as readonly string[]).includes(fromHash)) setTab(fromHash as TabId);
    else if (videos.some((v) => v.slug === fromHash) || narrated.some((n) => n.slug === fromHash)) {
      setTab(videos.some((v) => v.slug === fromHash) ? 'videos' : 'storytelling');
      requestAnimationFrame(() => document.getElementById(fromHash)?.scrollIntoView());
    }
  }, [videos, narrated]);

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

      <div role="tabpanel" id="panel-storytelling" aria-labelledby="tab-storytelling" hidden={tab !== 'storytelling'} tabIndex={0} className="pt-8">
        {narrated.length === 0 ? (
          <Empty>{t.noStorytelling}</Empty>
        ) : (
          <ul className="space-y-20">
            {narrated.map((n) => (
              <li key={n.slug}>
                <StorytellingFeature story={n} locale={locale} />
              </li>
            ))}
          </ul>
        )}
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
          <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2">
            {videos.map((v) => (
              // A video with text underneath gets the full width.
              <li key={v.slug} className={v.description ? 'md:col-span-2' : undefined}>
                <VideoFeature video={v} locale={locale} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
