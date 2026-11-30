'use client';

import { useState } from 'react';
import type { Locale } from '@/content/site';
import type { NarratedStoryWithText } from '@/lib/storytelling';
import { ui } from '@/lib/i18n';
import LiteEmbed from './LiteEmbed';

const LANGUAGE_NAMES: Record<Locale, string> = { en: 'English', de: 'Deutsch' };

/**
 * A story told on video, with its translation underneath. The translation is
 * shown in the language of the page, and the visitor can switch to the other
 * one. Used in the Storytelling tab of the creative page.
 */
export default function StorytellingFeature({ story, locale }: { story: NarratedStoryWithText; locale: Locale }) {
  const t = ui[locale];
  const s = t.storytelling;
  const available = (['en', 'de'] as const).filter((l) => story.text[l]);
  const [lang, setLang] = useState<Locale>(story.text[locale] ? locale : (available[0] ?? locale));
  const text = story.text[lang];
  const written = story.written
    ? new Date(`${story.written}T00:00:00Z`).toLocaleDateString(locale === 'de' ? 'de-DE' : 'en-GB', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC',
      })
    : '';

  return (
    <article id={story.slug} className="scroll-mt-28">
      <LiteEmbed embed={story.embed} title={story.title[locale]} locale={locale} />

      <h3 className="mt-5 text-4xl text-ink">{story.title[locale]}</h3>
      <p className="mt-1 text-muted">
        {s.originalTitle}:{' '}
        <span lang={story.originalLanguage} className="font-reading text-ink">
          {story.originalTitle}
        </span>
      </p>

      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-muted">
        <dt>{s.video}</dt>
        <dd className="text-ink">{story.duration}</dd>
        <dt>{s.narration}</dt>
        <dd className="text-ink">{story.narration[locale]}</dd>
        {written ? (
          <>
            <dt>{s.written}</dt>
            <dd className="text-ink">
              <time dateTime={story.written}>{written}</time>
            </dd>
          </>
        ) : null}
      </dl>
      <p className="mt-3 font-semibold text-ink">{story.credit[locale]}</p>

      {text ? (
        <section aria-labelledby={`${story.slug}-story`} className="mt-12 border-t border-line pt-10">
          <div className="mx-auto max-w-[38rem]">
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
              <h4 id={`${story.slug}-story`} className="font-display text-3xl text-ink">
                {s.theStory}
              </h4>
              {available.length > 1 ? (
                <div role="group" aria-label={s.readIn} className="flex border border-line">
                  {available.map((l) => (
                    <button
                      key={l}
                      type="button"
                      lang={l}
                      aria-pressed={lang === l}
                      onClick={() => setLang(l)}
                      className="min-h-[2.75rem] px-4 text-base text-muted transition-colors hover:text-ink aria-pressed:bg-btn aria-pressed:text-white"
                    >
                      {LANGUAGE_NAMES[l]}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <p className="mt-4 border-l-2 border-gold pl-4 text-muted">
              <span lang={lang}>{ui[lang].storytelling.translatedFrom}</span>
              <br />
              <span lang={lang} className="font-semibold text-ink">
                {ui[lang].storytelling.totalReadingTime(text.readingMinutes)}
              </span>
            </p>

            <div lang={lang} className="prose-translation mt-8" dangerouslySetInnerHTML={{ __html: text.html }} />
          </div>
        </section>
      ) : null}
    </article>
  );
}
