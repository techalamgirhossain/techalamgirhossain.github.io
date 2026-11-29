'use client';

import { useEffect, useState } from 'react';
import type { Locale, Video } from '@/content/site';
import { ui } from '@/lib/i18n';
import LiteEmbed from './LiteEmbed';

const storageKey = (slug: string) => `floating-video-closed:${slug}`;

/** Centred on the screen on phones; top right, below the header, on larger screens. */
const POSITION =
  'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 md:left-auto md:right-4 md:top-20 md:translate-x-0 md:translate-y-0';

/**
 * A small video player that floats over the home page (top right on larger
 * screens, centred on phones), so visitors see the featured video as soon as
 * they arrive. It shows only the
 * video, grows a little when played, and can be closed (it then stays closed
 * for the rest of the visit). While the full version of the same video is on
 * screen further down the page, the floating copy steps aside.
 */
export default function FloatingVideo({ video, locale }: { video: Video; locale: Locale }) {
  const t = ui[locale];
  const [mounted, setMounted] = useState(false);
  const [closed, setClosed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [originalInView, setOriginalInView] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(storageKey(video.slug)) === '1') setClosed(true);
    } catch {
      // Storage can be unavailable (private mode, blocked cookies). Ignore.
    }
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, [video.slug]);

  useEffect(() => {
    const original = document.getElementById(video.slug);
    if (!original || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([entry]) => setOriginalInView(entry.isIntersecting), { threshold: 0.2 });
    io.observe(original);
    return () => io.disconnect();
  }, [video.slug]);

  function close() {
    setClosed(true);
    try {
      sessionStorage.setItem(storageKey(video.slug), '1');
    } catch {
      // Ignore: it just will not be remembered.
    }
  }

  if (closed) return null;
  const hidden = !mounted || (originalInView && !playing);

  return (
    <aside
      aria-label={`${t.videoLabel}: ${video.title[locale]}`}
      className={`fixed z-30 border border-gold bg-black shadow-2xl transition-all duration-500 ${POSITION} ${
        playing ? 'w-[calc(100vw-2rem)] md:w-[28rem]' : 'w-72'
      } ${hidden ? 'pointer-events-none invisible scale-95 opacity-0' : 'scale-100 opacity-100'}`}
    >
      <LiteEmbed
        embed={video.embed}
        title={video.title[locale]}
        locale={locale}
        priority
        compact
        onStart={() => setPlaying(true)}
      />
      <button
        type="button"
        onClick={close}
        aria-label={t.closeVideo}
        className="absolute right-1.5 top-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-black"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M2 2l10 10M12 2L2 12" />
        </svg>
      </button>
    </aside>
  );
}
