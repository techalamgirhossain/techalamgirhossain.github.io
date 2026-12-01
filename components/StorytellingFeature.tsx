import Link from 'next/link';
import type { Locale, NarratedStory } from '@/content/site';
import { lp, ui } from '@/lib/i18n';

/** "written 6 July 2021" in the language of the page, or '' without a date. */
export function writtenDate(story: NarratedStory, locale: Locale): string {
  if (!story.written) return '';
  return new Date(`${story.written}T00:00:00Z`).toLocaleDateString(locale === 'de' ? 'de-DE' : 'en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

/** Original title, narration language, date written and credit. */
export function StoryFacts({ story, locale }: { story: NarratedStory; locale: Locale }) {
  const s = ui[locale].storytelling;
  const written = writtenDate(story, locale);
  return (
    <div className="space-y-1 text-muted">
      <p>
        {s.originalTitle}:{' '}
        <span lang={story.originalLanguage} className="font-reading text-ink">
          {story.originalTitle}
        </span>
      </p>
      <p>
        {story.narration[locale]}
        {written ? (
          <>
            {' · '}
            {s.written} <time dateTime={story.written}>{written}</time>
          </>
        ) : null}
      </p>
      <p className="font-semibold text-ink">{story.credit[locale]}</p>
    </div>
  );
}

/**
 * One entry in the Storytelling list: a numbered title that opens the story's
 * own page (the video first, then the translated story), and the facts
 * underneath.
 */
export default function StorytellingFeature({
  story,
  number,
  locale,
}: {
  story: NarratedStory;
  number: number;
  locale: Locale;
}) {
  return (
    <article id={story.slug} className="scroll-mt-28">
      <h3 className="flex flex-wrap items-baseline gap-x-3 text-3xl leading-tight text-ink md:text-4xl">
        <span className="text-goldtext">{number}.</span>
        <Link
          href={lp(locale, `/creative/storytelling/${story.slug}/`)}
          className="underline decoration-gold decoration-2 underline-offset-[6px] transition-colors hover:text-royal"
        >
          {story.title[locale]}
        </Link>
        <span className="text-2xl text-muted">({story.duration})</span>
      </h3>
      <div className="mt-3">
        <StoryFacts story={story} locale={locale} />
      </div>
    </article>
  );
}
