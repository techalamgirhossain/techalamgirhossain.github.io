'use client';

import { useRef, useState, type MouseEvent } from 'react';
import type { Locale } from '@/content/site';
import type { NarratedStoryWithText } from '@/lib/storytelling';
import { ui } from '@/lib/i18n';
import { asset } from '@/lib/paths';

const LANGUAGE_NAMES: Record<Locale, string> = { en: 'English', de: 'Deutsch' };

/**
 * One entry in the Storytelling list: a numbered title that opens the video,
 * and the translation underneath (in the language of the page, with a switch
 * to the other one). The title links to the video file itself, so it also
 * works without JavaScript; with JavaScript the video opens in a player on
 * the page.
 */
export default function StorytellingFeature({
  story,
  number,
  locale,
}: {
  story: NarratedStoryWithText;
  number: number;
  locale: Locale;
}) {
  const t = ui[locale];
  const s = t.storytelling;
  const available = (['en', 'de'] as const).filter((l) => story.text[l]);
  const [lang, setLang] = useState<Locale>(story.text[locale] ? locale : (available[0] ?? locale));
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const text = story.text[lang];
  const src = story.embed.provider === 'file' ? asset(story.embed.id) : '';
  const written = story.written
    ? new Date(`${story.written}T00:00:00Z`).toLocaleDateString(locale === 'de' ? 'de-DE' : 'en-GB', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC',
      })
    : '';

  function open(e: MouseEvent<HTMLAnchorElement>) {
    const dialog = dialogRef.current;
    if (!dialog || typeof dialog.showModal !== 'function') return; // fall back to opening the file
    e.preventDefault();
    dialog.showModal();
    videoRef.current?.play().catch(() => {
      // Autoplay can be refused; the controls are there to start it.
    });
  }

  function close() {
    dialogRef.current?.close();
  }

  return (
    <article id={story.slug} className="scroll-mt-28">
      <h3 className="flex flex-wrap items-baseline gap-x-3 text-3xl leading-tight text-ink md:text-4xl">
        <span className="text-goldtext">{number}.</span>
        <a
          href={src}
          onClick={open}
          aria-haspopup="dialog"
          title={s.watch}
          className="underline decoration-gold decoration-2 underline-offset-[6px] transition-colors hover:text-royal"
        >
          {story.title[locale]}
        </a>
        <span className="text-2xl text-muted">({story.duration})</span>
      </h3>

      <div className="mt-3 space-y-1 text-muted">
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

      {text ? (
        <section aria-labelledby={`${story.slug}-story`} className="mt-10 border-t border-line pt-8">
          <div className="max-w-[38rem]">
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

      {src ? (
        <dialog
          ref={dialogRef}
          aria-label={story.title[locale]}
          onClose={() => videoRef.current?.pause()}
          onClick={(e) => {
            if (e.target === e.currentTarget) close(); // click on the dark area around the player
          }}
          className="w-[calc(100vw-2rem)] max-w-5xl bg-transparent p-0 backdrop:bg-black/85"
        >
          <div className="relative border border-gold bg-black">
            <video
              ref={videoRef}
              src={src}
              poster={story.embed.poster ? asset(story.embed.poster) : undefined}
              controls
              playsInline
              preload="none"
              className="block aspect-video w-full bg-black"
            />
            <button
              type="button"
              onClick={close}
              aria-label={t.closeVideo}
              className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-black"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M2 2l10 10M12 2L2 12" />
              </svg>
            </button>
          </div>
        </dialog>
      ) : null}
    </article>
  );
}
