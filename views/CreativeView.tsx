import { creative, recitations, videos, type Locale } from '@/content/site';
import { getStoryMetas } from '@/lib/stories';
import { getNarratedStories } from '@/lib/storytelling';
import { ui } from '@/lib/i18n';
import PageHeader from '@/components/PageHeader';
import CreativeTabs from '@/components/CreativeTabs';
import { Rule } from '@/components/Section';

export default function CreativeView({ locale }: { locale: Locale }) {
  const t = ui[locale];
  return (
    <>
      <PageHeader kicker={t.creativeKicker} title={t.beyondCode}>
        <div className="space-y-3 font-reading leading-[1.75]">
          {creative.intro[locale].map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <ul className="list-disc space-y-1 pl-5 text-base text-muted marker:text-gold">
          {creative.credits[locale].map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </PageHeader>
      <div className="container-page pt-12">
        <Rule />
        <div className="pt-12">
          <CreativeTabs narrated={getNarratedStories()} stories={getStoryMetas()} recitations={recitations} videos={videos} locale={locale} />
        </div>
      </div>
    </>
  );
}
