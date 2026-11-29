import type { Locale, Video } from '@/content/site';
import { ui } from '@/lib/i18n';
import LiteEmbed from './LiteEmbed';

/**
 * One video with its title, details and optional text underneath. Used in the
 * Videos tab of the creative page and for the featured video on the home page.
 */
export default function VideoFeature({ video, locale }: { video: Video; locale: Locale }) {
  const t = ui[locale];
  const tools = video.tools[locale];
  const description = video.description?.[locale] ?? [];

  return (
    <article id={video.slug} className="scroll-mt-28">
      <LiteEmbed embed={video.embed} title={video.title[locale]} locale={locale} />
      <h3 className="mt-4 text-3xl text-ink">
        {video.title[locale]}
        {video.sample ? <span className="label ml-2">{t.sample}</span> : null}
      </h3>
      <p className="text-muted">
        {video.duration}
        {video.captions ? t.captions : ''}
      </p>
      {tools ? (
        <p className="mt-2">
          <span className="font-semibold">{t.madeWith}</span> {tools}
        </p>
      ) : null}
      {description.length > 0 ? (
        <div className="mt-5 max-w-[66ch] space-y-4 border-l-2 border-gold pl-5 font-reading text-lg leading-[1.8]">
          {description.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      ) : null}
    </article>
  );
}
