import Link from 'next/link';
import { site, type Locale } from '@/content/site';
import type { Story } from '@/lib/stories';
import { lp, ui } from '@/lib/i18n';

export default function StoryView({ story, locale }: { story: Story; locale: Locale }) {
  const t = ui[locale];
  return (
    <article className="container-page pt-10 md:pt-16">
      <div className="mx-auto max-w-[40rem]">
        <p>
          <Link href={lp(locale, '/creative/')} className="link">
            {t.backToStories}
          </Link>
        </p>
        <header className="mt-10 text-center">
          <p className="label">
            {story.genre}, {t.languages[story.language] ?? story.language}, {t.minRead(story.readingMinutes)}
          </p>
          <h1 lang={story.language} className="mt-3 text-[clamp(2.6rem,7vw,4.25rem)] leading-[1.05] text-ink">
            {story.title}
          </h1>
          <p className="mt-4 text-muted">
            {t.by} {site.name}
            {story.date ? (
              <>
                ,{' '}
                <time dateTime={story.date}>
                  {new Date(story.date).toLocaleDateString(locale === 'de' ? 'de-DE' : 'en-GB', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
              </>
            ) : null}
          </p>
          <div className="mx-auto mt-8 flex w-40 items-center gap-3" aria-hidden="true">
            <span className="h-px flex-1 bg-gold" />
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
            <span className="h-px flex-1 bg-gold" />
          </div>
        </header>

        <div lang={story.language} className="prose-story mt-10" dangerouslySetInnerHTML={{ __html: story.html }} />

        <footer className="mt-16 border-t border-line pt-8 text-center">
          <Link href={lp(locale, '/creative/')} className="link font-semibold">
            {t.moreCreative}
          </Link>
        </footer>
      </div>
    </article>
  );
}
