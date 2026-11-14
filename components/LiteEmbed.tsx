'use client';

import { useState } from 'react';
import type { Embed, Locale } from '@/content/site';
import { ui } from '@/lib/i18n';

/**
 * Lazy video/audio player. Nothing from YouTube or Vimeo is loaded until the
 * visitor presses play, which keeps the page fast and private.
 */
export default function LiteEmbed({ embed, title, locale }: { embed: Embed; title: string; locale: Locale }) {
  const t = ui[locale];
  const [playing, setPlaying] = useState(false);

  if (!embed.id) {
    return (
      <div className="flex aspect-video items-center justify-center border border-dashed border-line bg-bg px-4 text-center text-muted">
        {t.recordingToAdd}
      </div>
    );
  }

  const src =
    embed.provider === 'youtube'
      ? `https://www.youtube-nocookie.com/embed/${embed.id}?autoplay=1&rel=0&hl=${locale}&cc_lang_pref=${locale}`
      : `https://player.vimeo.com/video/${embed.id}?autoplay=1`;

  if (playing) {
    return (
      <div className="aspect-video bg-black">
        <iframe
          className="h-full w-full"
          src={src}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group relative block aspect-video w-full overflow-hidden bg-ink"
      aria-label={`${t.play}: ${title}`}
    >
      {embed.provider === 'youtube' ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://i.ytimg.com/vi/${embed.id}/hqdefault.jpg`}
          alt=""
          loading="lazy"
          decoding="async"
          width={480}
          height={360}
          className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
        />
      ) : null}
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold bg-btn text-white transition-transform group-hover:scale-105">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </span>
    </button>
  );
}
