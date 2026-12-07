import { profile } from '@/content/profile/profile';
import type { Locale } from '@/lib/i18n/config';
import { asset } from '@/lib/site';

/**
 * The portrait inside a detection frame. On first load the frame "locks on"
 * once (the page's single orchestrated motion); with reduced motion it is
 * simply there.
 */
export function Portrait({
  locale,
  priority = false,
  sizes = '(min-width: 1024px) 34vw, 80vw',
  animate = false,
  className = '',
}: {
  locale: Locale;
  priority?: boolean;
  sizes?: string;
  animate?: boolean;
  className?: string;
}) {
  const { photo } = profile;
  const srcSet = (value: string) =>
    value
      .split(', ')
      .map((entry) => {
        const [path, width] = entry.split(' ');
        return `${asset(path!)} ${width}`;
      })
      .join(', ');

  return (
    <figure className={`relative ${className}`}>
      <div className="relative overflow-hidden rounded-[18px] bg-card">
        <picture>
          <source type="image/avif" srcSet={srcSet(photo.srcSet.avif)} sizes={sizes} />
          <source type="image/webp" srcSet={srcSet(photo.srcSet.webp)} sizes={sizes} />
          <img
            src={asset(photo.jpg)}
            alt={photo.alt[locale]}
            width={photo.width}
            height={photo.height}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
            className="block h-auto w-full"
          />
        </picture>
      </div>
      <span aria-hidden="true" className={`reticle [--reticle-inset:-10px] [--reticle-size:26px] ${animate ? 'animate-lock-on' : ''}`} />
      <span
        aria-hidden="true"
        className={`mono-label absolute -top-[2.1rem] left-[-10px] rounded-[4px] bg-qa px-2 py-0.5 text-[0.75rem] font-medium text-on-accent ${animate ? 'animate-label-in' : ''}`}
      >
        person 01
      </span>
    </figure>
  );
}
