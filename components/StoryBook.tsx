'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { PageFlip } from 'page-flip';
import type { Locale } from '@/content/site';
import type { NarratedStoryWithText } from '@/lib/storytelling';
import { ui } from '@/lib/i18n';
import { bookLayout, paginate, textBox, type BookLayout } from '@/lib/paginate';
import { playPageTurn } from '@/lib/pageTurnSound';
import { asset } from '@/lib/paths';

const LANGUAGE_NAMES: Record<Locale, string> = { en: 'English', de: 'Deutsch' };

type FsElement = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };
type FsDocument = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => void };

function fullscreenElement(): Element | null {
  return document.fullscreenElement ?? (document as FsDocument).webkitFullscreenElement ?? null;
}
const SOUND_KEY = 'story-book-sound';

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

interface Sheet {
  html: string;
  className: string;
  hard?: boolean;
}

/** A cover picture, with a shaded hinge on the spine side. */
function coverArt(src: string, alt: string) {
  return `<img class="book-cover-art" src="${esc(asset(src))}" alt="${esc(alt)}" draggable="false" decoding="async"><span class="book-cover-hinge" aria-hidden="true"></span>`;
}

/** Cover, title page, text pages, an even page count, back cover. */
function sheets(story: NarratedStoryWithText, lang: Locale, layout: BookLayout, textPages: string[]): Sheet[] {
  const s = ui[lang].storytelling;
  const text = story.text[lang]!;
  const title = esc(story.title[lang]);
  const original = `<p class="book-original" lang="${esc(story.originalLanguage)}">${esc(story.originalTitle)}</p>`;
  const box = textBox(layout);
  const out: Sheet[] = [];

  out.push({
    className: story.cover ? 'book-cover book-cover-image' : 'book-cover',
    hard: true,
    html: story.cover
      ? coverArt(story.cover.front, s.coverAlt(story.title[lang], story.author))
      : `<div class="book-cover-frame">
      <p class="book-cover-author">${esc(story.author)}</p>
      <div><h3 class="book-cover-title">${title}</h3><div class="book-orn" aria-hidden="true"></div>${original}</div>
      <p class="book-cover-foot" aria-hidden="true">&#10022;</p>
    </div>`,
  });

  out.push({
    className: 'book-titlepage',
    html: `<div class="book-titlepage-inner">
      <p class="book-tp-title">${title}</p>
      <p class="book-tp-writer">${esc(story.author)}</p>
      <p class="book-tp-note">${esc(s.totalReadingTime(text.readingMinutes))}</p>
    </div>`,
  });

  textPages.forEach((html) => {
    const index = out.length; // with the cover alone on the right, odd pages sit on the left
    out.push({
      className: 'book-textpage',
      html: `<p class="book-running" style="top:${Math.round(layout.padTop * 0.38)}px">${
        index % 2 === 1 ? esc(story.author) : title
      }</p>
      <div class="book-text" lang="${lang}" style="left:${layout.padX}px;top:${layout.padTop}px;width:${box.width}px;height:${box.height}px">${html}</div>
      <p class="book-folio" style="bottom:${Math.round(layout.padBottom * 0.36)}px">${index + 1}</p>`,
    });
  });

  // The pages between the covers come in pairs, so the back cover closes the book on its own.
  if ((out.length - 1) % 2 === 1) out.push({ className: 'book-blank', html: '' });

  out.push({
    className: story.cover ? 'book-cover book-back book-cover-image' : 'book-cover book-back',
    hard: true,
    html: story.cover
      ? coverArt(story.cover.back, s.backCoverAlt(story.title[lang], story.author))
      : `<div class="book-cover-frame"><p class="book-cover-foot" aria-hidden="true">&#10022;</p><p class="book-cover-author">${esc(
      story.author,
    )}</p></div>`,
  });
  return out;
}

/** "Pages 4 and 5 of 12": the page or the pair of pages that is open. */
function openPages(index: number, count: number, portrait: boolean): [number, number] {
  if (portrait || index === 0 || index >= count - 1) return [index + 1, index + 1];
  const left = index % 2 === 1 ? index : index - 1;
  return [left + 1, Math.min(left + 2, count)];
}

/**
 * The translated story as a book: covers, pages that turn with the mouse,
 * touch or arrow keys, and a paper sound on every turn. Without JavaScript,
 * and on request, the story is shown as plain text.
 */
export default function StoryBook({ story, locale }: { story: NarratedStoryWithText; locale: Locale }) {
  const s = ui[locale].storytelling;
  const available = (['en', 'de'] as const).filter((l) => story.text[l]);
  const [lang, setLang] = useState<Locale>(story.text[locale] ? locale : (available[0] ?? locale));
  const [view, setView] = useState<'book' | 'text'>('book');
  const [ready, setReady] = useState(false);
  const [sound, setSound] = useState(true);
  const [pos, setPos] = useState({ index: 0, count: 0, portrait: false });
  const hostRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<PageFlip | null>(null);
  const soundRef = useRef(true);
  const progressRef = useRef(0);
  const [full, setFull] = useState(false);
  /** true when the browser's own full screen is on; false when the book only fills the window (iPhone). */
  const nativeRef = useRef(false);
  const shellRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const regionRef = useRef<HTMLDivElement>(null);
  const text = story.text[lang];

  function enterFull() {
    const el = shellRef.current as FsElement | null;
    if (!el) return;
    setFull(true);
    const request = el.requestFullscreen?.bind(el) ?? el.webkitRequestFullscreen?.bind(el);
    if (!request) return; // iPhone: the book fills the window instead
    try {
      Promise.resolve(request())
        .then(() => {
          nativeRef.current = true;
        })
        .catch(() => {
          nativeRef.current = false;
        });
    } catch {
      nativeRef.current = false;
    }
  }

  function exitFull() {
    if (fullscreenElement()) {
      if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
      else (document as FsDocument).webkitExitFullscreen?.();
    }
    nativeRef.current = false;
    setFull(false);
  }

  // Leaving the browser's full screen with Esc or a gesture also leaves the full-screen book.
  useEffect(() => {
    const onChange = () => {
      if (!fullscreenElement() && nativeRef.current) {
        nativeRef.current = false;
        setFull(false);
      }
    };
    document.addEventListener('fullscreenchange', onChange);
    document.addEventListener('webkitfullscreenchange', onChange);
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      document.removeEventListener('webkitfullscreenchange', onChange);
    };
  }, []);

  // While the book is full screen: Esc closes the window-filling version, the
  // page behind does not scroll, and the arrow keys turn pages straight away.
  useEffect(() => {
    if (!full) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') exitFull();
    };
    window.addEventListener('keydown', onKey);
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = 'hidden';
    regionRef.current?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      root.style.overflow = overflow;
    };
  }, [full]);

  useEffect(() => {
    try {
      if (localStorage.getItem(SOUND_KEY) === 'off') setSound(false);
    } catch {
      // Storage can be unavailable; the sound stays on.
    }
  }, []);

  useEffect(() => {
    soundRef.current = sound;
  }, [sound]);

  function toggleSound() {
    const next = !sound;
    setSound(next);
    try {
      localStorage.setItem(SOUND_KEY, next ? 'on' : 'off');
    } catch {
      // Not remembered, which is fine.
    }
  }

  useEffect(() => {
    const host = hostRef.current;
    if (view !== 'book' || !text || !host) return;
    const frame = host.parentElement!;
    let cancelled = false;
    let book: PageFlip | null = null;
    let root: HTMLDivElement | null = null;
    let key = '';
    let timer: number | undefined;

    const layoutNow = () => {
      if (!full) return bookLayout(frame.clientWidth, Math.max(440, window.innerHeight - 150));
      const controls = controlsRef.current?.offsetHeight ?? 60;
      return bookLayout(window.innerWidth - 32, Math.max(300, window.innerHeight - controls - 64), true);
    };

    const teardown = () => {
      if (book) {
        // page-flip keeps its animation loop and resize handler after destroy(); make them do nothing.
        const render = book.getRender() as { render?: () => void; update?: () => void };
        const uiPart = book.getUI() as { update?: () => void };
        book.destroy();
        render.render = () => {};
        render.update = () => {};
        uiPart.update = () => {};
      } else root?.remove();
      book = null;
      root = null;
      bookRef.current = null;
    };

    const build = async () => {
      const { PageFlip: Flip } = await import('page-flip');
      try {
        await document.fonts?.ready;
      } catch {
        // Measure with whatever fonts are there.
      }
      if (cancelled) return;

      const layout = layoutNow();
      key = `${layout.pageW}x${layout.pageH}`;
      const textPages = paginate(
        `${text.html}<div class="book-end" aria-hidden="true"></div>`,
        layout,
        lang,
        'book-text',
      );
      const pages = sheets(story, lang, layout, textPages);

      teardown();
      host.style.width = `${layout.portrait ? layout.pageW : layout.pageW * 2}px`;
      host.style.setProperty('--book-fs', `${layout.fontSize}px`);
      host.style.setProperty('--book-pw', `${layout.pageW}px`);
      root = document.createElement('div');
      for (const p of pages) {
        const el = document.createElement('div');
        el.className = `book-page ${p.className}`;
        if (p.hard) el.dataset.density = 'hard';
        el.innerHTML = p.html;
        root.appendChild(el);
      }
      host.appendChild(root);

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const flippingTime = reduce ? 350 : 850;
      const startPage = Math.min(pages.length - 1, Math.round(progressRef.current * (pages.length - 1)));
      book = new Flip(root, {
        width: layout.pageW,
        height: layout.pageH,
        size: 'fixed',
        showCover: true,
        usePortrait: true,
        autoSize: true,
        maxShadowOpacity: 0.45,
        flippingTime,
        startPage,
        mobileScrollSupport: true,
      });
      book.loadFromHTML(Array.from(root.querySelectorAll<HTMLElement>('.book-page')));
      bookRef.current = book;

      const current = book;
      const sync = () =>
        setPos({
          index: current.getCurrentPageIndex(),
          count: current.getPageCount(),
          portrait: current.getOrientation() === 'portrait',
        });
      let lastSound = 0;
      book.on('changeState', (e) => {
        if (e.data === 'flipping' && soundRef.current && Date.now() - lastSound > 300) {
          lastSound = Date.now();
          playPageTurn(flippingTime / 1000);
        }
      });
      book.on('flip', (e) => {
        progressRef.current = current.getPageCount() > 1 ? e.data / (current.getPageCount() - 1) : 0;
        sync();
      });
      book.on('changeOrientation', sync);
      sync();
      setReady(true);
    };

    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const l = layoutNow();
        if (`${l.pageW}x${l.pageH}` !== key) build();
      }, 250);
    };

    build();
    const observer = new ResizeObserver(onResize);
    observer.observe(frame);
    window.addEventListener('resize', onResize);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      teardown();
    };
  }, [view, lang, text, story, full]);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      bookRef.current?.flipNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      bookRef.current?.flipPrev();
    }
  }

  if (!text) return null;
  const showBook = view === 'book';
  const [from, to] = openPages(pos.index, pos.count, pos.portrait);
  const atStart = pos.index === 0;
  const atEnd = pos.count > 0 && to >= pos.count;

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

      {showBook ? (
        // Until the pages are laid out, the book keeps its width (it is measured) but takes no room.
        <div
          ref={shellRef}
          className={
            full
              ? 'book-full fixed inset-0 z-[1000] flex flex-col items-center justify-center gap-6 overflow-hidden px-4 py-4'
              : ready
                ? 'mt-8'
                : 'invisible h-0 overflow-hidden'
          }
          aria-hidden={!ready}
          role={full ? 'dialog' : undefined}
          aria-modal={full ? true : undefined}
          aria-label={full ? s.bookLabel(story.title[lang]) : undefined}
        >
          {full ? null : <p className="text-base text-muted">{s.bookHint}</p>}
          <div
            ref={regionRef}
            role="region"
            aria-label={s.bookLabel(story.title[lang])}
            tabIndex={0}
            onKeyDown={onKeyDown}
            className={full ? 'book-frame rounded-sm' : 'book-frame mt-6 rounded-sm'}
          >
            <div ref={hostRef} className="book-stage" />
          </div>
          <div
            ref={controlsRef}
            className={full ? 'flex flex-wrap items-center justify-center gap-x-8 gap-y-2' : ''}
          >
            <div
              className={
                full
                  ? 'flex flex-wrap items-center justify-center gap-x-4 gap-y-2'
                  : 'mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3'
              }
            >
              <button
                type="button"
                onClick={() => bookRef.current?.flipPrev()}
                disabled={atStart}
                className="min-h-[2.75rem] border border-line px-4 text-base text-ink transition-colors hover:border-royal disabled:opacity-40"
              >
                <span aria-hidden="true">← </span>
                {s.prevPage}
              </button>
              <p className="min-w-[11rem] text-center text-base text-muted" aria-live="polite">
                {pos.count ? s.pageOf(from, to, pos.count) : ''}
              </p>
              <button
                type="button"
                onClick={() => bookRef.current?.flipNext()}
                disabled={atEnd}
                className="min-h-[2.75rem] border border-line px-4 text-base text-ink transition-colors hover:border-royal disabled:opacity-40"
              >
                {s.nextPage}
                <span aria-hidden="true"> →</span>
              </button>
            </div>
            <div
              className={
                full
                  ? 'flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-base'
                  : 'mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-base'
              }
            >
              <button
                type="button"
                aria-pressed={sound}
                onClick={toggleSound}
                className="inline-flex min-h-[2.75rem] items-center gap-2 text-muted transition-colors hover:text-ink"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" stroke="none" />
                  {sound ? (
                    <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" strokeLinecap="round" />
                  ) : (
                    <path d="M16 9l6 6M22 9l-6 6" strokeLinecap="round" />
                  )}
                </svg>
                {s.sound}
              </button>
              <button
                type="button"
                onClick={full ? exitFull : enterFull}
                className="inline-flex min-h-[2.75rem] items-center gap-2 text-muted transition-colors hover:text-ink"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  {full ? (
                    <path d="M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" />
                  ) : (
                    <path d="M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6" />
                  )}
                </svg>
                {full ? s.exitFullScreen : s.fullScreen}
              </button>
              {full ? null : (
                <button type="button" onClick={() => setView('text')} className="link min-h-[2.75rem]">
                  {s.readAsText}
                </button>
              )}
            </div>
          </div>
          {full ? (
            <button
              type="button"
              onClick={exitFull}
              aria-label={s.exitFullScreen}
              title={s.exitFullScreen}
              className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/10 hover:text-ink"
            >
              <svg width="18" height="18" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M2 2l10 10M12 2L2 12" />
              </svg>
            </button>
          ) : null}
        </div>
      ) : null}

      {!showBook || !ready ? (
        <div className="max-w-[38rem]">
          <p className="mt-4 border-l-2 border-gold pl-4 text-muted">
            <span lang={lang}>{ui[lang].storytelling.translatedFrom}</span>
            <br />
            <span lang={lang} className="font-semibold text-ink">
              {ui[lang].storytelling.totalReadingTime(text.readingMinutes)}
            </span>
          </p>
          {!showBook ? (
            <p className="mt-4">
              <button type="button" onClick={() => setView('book')} className="link min-h-[2.75rem] font-semibold">
                {s.readAsBook}
              </button>
            </p>
          ) : null}
          <div lang={lang} className="prose-translation mt-8" dangerouslySetInnerHTML={{ __html: text.html }} />
        </div>
      ) : null}
    </section>
  );
}
