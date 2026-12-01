import Link from 'next/link';
import type { Locale } from '@/content/site';
import type { NarratedStoryWithText } from '@/lib/storytelling';
import { lp, ui } from '@/lib/i18n';
import { asset } from '@/lib/paths';
import { StoryFacts } from '@/components/StorytellingFeature';
import StoryTranslation from '@/components/StoryTranslation';

/** The page of a story told on video: the video first, then the story. */
export default function NarratedStoryView({ story, locale }: { story: NarratedStoryWithText; locale: Locale }) {
  const s = ui[locale].storytelling;
  const src = story.embed.provider === 'file' ? asset(story.embed.id) : '';
  return (
    <article className="container-page pt-10 md:pt-16">
      <div className="mx-auto max-w-5xl">
        <p>
          <Link href={lp(locale, '/creative/#storytelling')} className="link">
            {s.back}
          </Link>
        </p>

        <header className="mt-10">
          <h1 className="text-[clamp(2.6rem,7vw,4.25rem)] leading-[1.05] text-ink">
            {story.title[locale]} <span className="text-[0.55em] text-muted">({story.duration})</span>
          </h1>
          <div className="mt-4">
            <StoryFacts story={story} locale={locale} />
          </div>
        </header>

        {src ? (
          <div className="mt-10 border border-gold bg-black">
            <video
              src={src}
              poster={story.embed.poster ? asset(story.embed.poster) : undefined}
              controls
              playsInline
              preload="none"
              aria-label={story.title[locale]}
              className="block aspect-video w-full bg-black"
            />
          </div>
        ) : null}

        <div className="mt-16 max-w-[38rem] border-t border-line pt-10">
          <StoryTranslation story={story} locale={locale} />
        </div>

        <footer className="mt-16 border-t border-line pt-8">
          <Link href={lp(locale, '/creative/')} className="link font-semibold">
            {ui[locale].moreCreative}
          </Link>
        </footer>
      </div>
    </article>
  );
}
