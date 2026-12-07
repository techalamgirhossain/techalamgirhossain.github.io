import Link from 'next/link';
import { creativeCredits, creativeIntro } from '@/content/creative/creative';
import { VideoPlayer } from '@/components/interactive/VideoPlayer';
import { ReadingProgress } from '@/components/interactive/ReadingProgress';
import { ArrowLink, Breadcrumbs, Facts } from '@/components/ui/primitives';
import { getCreativeWorks, getTranslation } from '@/lib/content/creative';
import type { CreativeWork } from '@/lib/content/types';
import type { Locale } from '@/lib/i18n/config';
import { format, getMessages } from '@/lib/i18n/messages';
import { localizedPath } from '@/lib/i18n/paths';
import { asset } from '@/lib/site';
import { formatDate } from '@/lib/utils/dates';

/** The Creative Studio is warmer than the rest of the site: amber accent, serif reading type. */
function StudioHeader({ title, lede, children }: { title: string; lede: string; children?: React.ReactNode }) {
  return (
    <header className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,color-mix(in_oklab,var(--creative)_14%,transparent),transparent_60%)]"
      />
      <div className="container-page relative pb-14 pt-12 md:pb-20 md:pt-16">
        <p className="kicker flex items-center gap-2.5">
          <span aria-hidden="true" className="h-2 w-2 bg-creative" />
          Creative Studio by Alamgir
        </p>
        <h1 className="display-lg mt-6 max-w-5xl">{title}</h1>
        <p className="lede mt-6">{lede}</p>
        {children}
      </div>
    </header>
  );
}

export function CreativeView({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const works = getCreativeWorks();
  return (
    <>
      <Breadcrumbs locale={locale} items={[{ name: t.nav.creative, path: '/creative/' }]} />
      <StudioHeader title={t.creative.title} lede={t.creative.lede}>
        <div className="mt-8 max-w-[62ch] space-y-4 font-reading text-[1.125rem] leading-[1.8]">
          {creativeIntro[locale].map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
      </StudioHeader>

      <section aria-labelledby="works-title" className="section-tight">
        <div className="container-page">
          <h2 id="works-title" className="heading-2">
            {t.creative.worksTitle}
          </h2>
          <ul className="mt-10 space-y-16">
            {works.map((work, index) => (
              <li key={work.slug} id={work.slug} className="grid-12 gap-y-6" data-testid="creative-work">
                <Link href={localizedPath(locale, `/creative/${work.slug}/`)} className={`group col-span-4 block md:col-span-12 lg:col-span-7 ${index % 2 ? 'lg:order-2 lg:col-start-6' : ''}`}>
                  <div className="relative overflow-hidden rounded-2xl border border-line">
                    <img
                      src={asset(work.video.poster)}
                      srcSet={`${asset(work.video.poster.replace('.webp', '-640.webp'))} 640w, ${asset(work.video.poster)} 1280w`}
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      alt=""
                      width={work.video.posterWidth}
                      height={work.video.posterHeight}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-3 right-3 rounded-md bg-black/70 px-2 py-0.5 font-mono text-xs text-white">{work.video.duration}</span>
                  </div>
                </Link>
                <div className={`col-span-4 flex flex-col justify-center md:col-span-12 lg:col-span-5 ${index % 2 ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-8 lg:col-span-5'}`}>
                  <h3 className="font-display text-3xl font-semibold tracking-tight">
                    <Link href={localizedPath(locale, `/creative/${work.slug}/`)} className="hover:underline">
                      {work.title[locale]}
                    </Link>
                  </h3>
                  {work.originalTitle ? (
                    <p className="mt-2 text-lg text-muted" lang={work.originalTitle.lang}>
                      {work.originalTitle.text}
                    </p>
                  ) : null}
                  <p className="mt-4 font-reading text-[1.0625rem] leading-relaxed">{work.summary[locale]}</p>
                  <p className="mt-5 flex items-center gap-2 text-sm text-creative">
                    <span aria-hidden="true" className="h-2 w-2 bg-creative" />
                    {work.aiDisclosure[locale]}
                  </p>
                  <p className="mt-6">
                    <ArrowLink href={localizedPath(locale, `/creative/${work.slug}/`)}>{t.creative.watch}</ArrowLink>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="writing-title" className="section-tight border-t border-line bg-bg-2">
        <div className="container-page grid-12 gap-y-6">
          <h2 id="writing-title" className="heading-2 col-span-4 md:col-span-4">
            {t.creative.creditsTitle}
          </h2>
          <ul className="col-span-4 divide-y divide-line border-y border-line font-reading text-[1.0625rem] md:col-span-8">
            {creativeCredits.map((credit) => (
              <li key={credit.text.en} className="py-4">
                {credit.text[locale]}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export function CreativeWorkView({ work, locale }: { work: CreativeWork; locale: Locale }) {
  const t = getMessages(locale);
  const translation = work.hasTranslation ? getTranslation(work.slug, locale) : null;
  const facts = [
    { label: t.common.duration, value: work.video.duration },
    ...(work.narration ? [{ label: t.creative.narration, value: work.narration[locale] }] : []),
    ...(work.written ? [{ label: t.creative.written, value: formatDate(work.written, locale) }] : []),
    ...(work.originalTitle ? [{ label: t.creative.originalTitle, value: <span lang={work.originalTitle.lang}>{work.originalTitle.text}</span> }] : []),
    ...(work.credit ? [{ label: t.creative.credit, value: work.credit[locale] }] : []),
    { label: t.common.aiDisclosure, value: work.aiDisclosure[locale] },
  ];

  return (
    <>
      {translation ? <ReadingProgress /> : null}
      <Breadcrumbs
        locale={locale}
        items={[
          { name: t.nav.creative, path: '/creative/' },
          { name: work.title[locale], path: `/creative/${work.slug}/` },
        ]}
      />
      <article id="article">
        <StudioHeader title={work.title[locale]} lede={work.summary[locale]} />
        <div className="container-page py-12 md:py-16">
          <div className="mx-auto max-w-6xl">
          <VideoPlayer
            src={asset(work.video.src)}
            poster={asset(work.video.poster)}
            posterWidth={work.video.posterWidth}
            posterHeight={work.video.posterHeight}
            title={work.title[locale]}
            playLabel={format(t.common.playVideo, { title: work.title[locale] })}
            duration={work.video.duration}
            unsupported={t.creative.videoUnsupported}
            priority
          />
          <p className="mt-3 text-sm text-muted">{t.creative.videoNote}</p>
          </div>
        </div>

        <div className="container-page grid-12 gap-y-12 pb-20">
          <aside className="col-span-4 md:col-span-12 lg:col-span-4">
            <Facts className="!grid-cols-1" items={facts} />
            {work.cover ? (
              <div className="mt-10 grid max-w-sm grid-cols-2 gap-3">
                <img src={asset(work.cover.front)} alt={work.cover.alt[locale]} width={work.cover.width} height={work.cover.height} loading="lazy" decoding="async" className="rounded-lg border border-line" />
                <img src={asset(work.cover.back)} alt="" width={work.cover.width} height={work.cover.height} loading="lazy" decoding="async" className="rounded-lg border border-line" />
              </div>
            ) : null}
          </aside>
          <div className="col-span-4 md:col-span-12 lg:col-span-7 lg:col-start-6">
            {translation ? (
              <section aria-labelledby="translation-title">
                <h2 id="translation-title" className="heading-3">
                  {t.creative.translationTitle}
                </h2>
                <p className="mt-2 text-sm text-muted">{format(t.creative.readingTime, { minutes: translation.readingMinutes })}</p>
                <div className="mt-8 max-w-[64ch] font-reading text-[1.1875rem] leading-[1.85]" data-testid="story-translation">
                  {translation.paragraphs.map((lines, index) => (
                    <p key={index} className="mt-[1.1em] first:mt-0">
                      {lines.map((line, i) => (
                        <span key={i}>
                          {i > 0 ? <br /> : null}
                          {line}
                        </span>
                      ))}
                    </p>
                  ))}
                </div>
              </section>
            ) : null}
            {work.description ? (
              <div className="max-w-[64ch] space-y-5 font-reading text-[1.1875rem] leading-[1.85]">
                {work.description[locale].map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
            ) : null}
            <p className="mt-14">
              <ArrowLink href={localizedPath(locale, '/creative/')}>{t.creative.allWorks}</ArrowLink>
            </p>
          </div>
        </div>
      </article>
    </>
  );
}
