'use client';

import { Play } from 'lucide-react';
import { useRef, useState } from 'react';

/**
 * Click-to-play video. Until the visitor presses play, only the poster image
 * is loaded, so a 90 MB file never downloads on page load. Nothing autoplays
 * with sound before a click.
 */
export function VideoPlayer({
  src,
  poster,
  posterWidth,
  posterHeight,
  title,
  playLabel,
  duration,
  unsupported,
  priority = false,
}: {
  src: string;
  poster: string;
  posterWidth: number;
  posterHeight: number;
  title: string;
  playLabel: string;
  duration: string;
  unsupported: string;
  priority?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-black" style={{ aspectRatio: `${posterWidth} / ${posterHeight}` }}>
      {playing ? (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          controls
          autoPlay
          playsInline
          preload="metadata"
          className="h-full w-full"
          aria-label={title}
          data-testid="video-element"
        >
          <a href={src}>{unsupported}</a>
        </video>
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 h-full w-full text-left"
          data-testid="video-play"
        >
          <img
            src={poster}
            srcSet={`${poster.replace(/\.webp$/, `-${Math.round(posterWidth / 2)}.webp`)} ${Math.round(posterWidth / 2)}w, ${poster} ${posterWidth}w`}
            sizes="(min-width: 1200px) 1152px, 100vw"
            alt=""
            width={posterWidth}
            height={posterHeight}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <span className="absolute bottom-5 left-5 flex items-center gap-4 text-white">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-black transition-transform group-hover:scale-105">
              <Play aria-hidden="true" size={22} fill="currentColor" className="ml-0.5" />
            </span>
            <span>
              <span className="block font-display text-lg font-semibold">{playLabel}</span>
              <span className="block font-mono text-sm text-white/80">{duration}</span>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
