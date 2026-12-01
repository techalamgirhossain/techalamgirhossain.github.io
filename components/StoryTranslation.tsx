'use client';

import { useState } from 'react';
import type { Locale } from '@/content/site';
import type { NarratedStoryWithText } from '@/lib/storytelling';
import { ui } from '@/lib/i18n';

const LANGUAGE_NAMES: Record<Locale, string> = { en: 'English', de: 'Deutsch' };

/**
 * The translation of a story told on video, in the language of the page, with
 * a switch to the other language when both exist.
 */
export default function StoryTranslation({ story, locale }: { story: NarratedStoryWithText; locale: Locale }) {
  const s = ui[locale].storytelling;
  const available = (['en', 'de'] as const).filter((l) => story.text[l]);
  const [lang, setLang] = useState<Locale>(story.text[locale] ? locale : (available[0] ?? locale));
  const text = story.text[lang];
  if (!text) return null;

  return (
    <section aria-labelledby={`${story.slug}-story`}>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <h2 id={`${story.slug}-story`} className="font-display text-4xl text-ink">
          {s.theStory}
        </h2>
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
    </section>
  );
}
