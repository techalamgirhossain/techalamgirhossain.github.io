'use client';

import { useState } from 'react';
import type { Embed, Locale } from '@/content/site';
import { ui } from '@/lib/i18n';
import { asset } from '@/lib/paths';

/**
 * Lazy video/audio player. Nothing from YouTube or Vimeo is loaded until the
 * visitor presses play, which keeps the page fast and private. Videos stored
 * on this site ('file') also load only when the visitor presses play.
 */
export default function LiteEmbed({
  embed,
  title,
  locale,
  priority = false,
  compact = false,
  onStart,
}: {
  embed: Embed;
  title: string;
  locale: Locale;
  /** Load the preview image right away, for a player visible on arrival. */
  priority?: boolean;
  /** Smaller play button, for a small player. */
  compact?: boolean;
  /** Called when the visitor presses play. */
  onStart?: () => void;
}) {
  const t = ui[locale];
  const [playing, setPlaying] = useState(false);

  if (!embed.id) {
    return (
      <div className="flex aspect-video items-center justify-center border border-dashed border-line bg-bg px-4 text-center text-muted">
        {t.recordingToAdd}
      </div>
    );
  }

  const isFile = embed.provider === 'file';
  const src =
    embed.provider === 'youtube'
      ? `https://www.youtube-nocookie.com/embed/${embed.id}?autoplay=1&rel=0&hl=${locale}&cc_lang_pref=${locale}`
      : embed.provider === 'vimeo'
        ? `https://player.vimeo.com/video/${embed.id}?autoplay=1`
        : asset(embed.id);
  const poster =
    embed.provider === 'youtube' ? `https://i.ytimg.com/vi/${embed.id}/hqdefault.jpg` : isFile && embed.poster ? asset(embed.poster) : '';

  if (playing && isFile) {
    return (
      <div className="aspect-video bg-black">
        <video
          className="h-full w-full"
          src={src}
          poster={poster || undefined}
          title={title}
          aria-label={title}
          controls
          autoPlay
          playsInline
          preload="auto"
        />
      </div>
    );
  }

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
      onClick={() => {
        setPlaying(true);
        onStart?.();
      }}
      className="group relative block aspect-video w-full overflow-hidden bg-ink"
      aria-label={`${t.play}: ${title}`}
    >
      {poster ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={poster}
          alt=""
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          width={isFile ? 1280 : 480}
          height={isFile ? 720 : 360}
          className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
        />
      ) : null}
      <span className="absolute inset-0 flex items-center justify-center">
        <span
          className={`flex items-center justify-center rounded-full border border-gold bg-btn text-white transition-transform group-hover:scale-105 ${compact ? 'h-11 w-11' : 'h-16 w-16'}`}
        >
          <svg width={compact ? 16 : 22} height={compact ? 16 : 22} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </span>
    </button>
  );
}
