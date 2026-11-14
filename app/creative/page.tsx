import type { Metadata } from 'next';
import { creative, recitations, videos } from '@/content/site';
import { getStoryMetas } from '@/lib/stories';
import PageHeader from '@/components/PageHeader';
import CreativeTabs from '@/components/CreativeTabs';
import { Rule } from '@/components/Section';

export const metadata: Metadata = {
  title: 'Beyond the code',
  description: 'Fictional stories, poetry recitations and AI-animated storytelling videos by Md Alamgir Hossain.',
  alternates: { canonical: '/creative/' },
  openGraph: { url: '/creative/', title: 'Beyond the code' },
};

export default function CreativePage() {
  return (
    <>
      <PageHeader kicker="Stories, recitations and animated videos" title="Beyond the code">
        <div className="space-y-3 font-reading leading-[1.75]">
          {creative.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <ul className="list-disc space-y-1 pl-5 text-base text-muted marker:text-gold">
          {creative.credits.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </PageHeader>
      <div className="container-page pt-12">
        <Rule />
        <div className="pt-12">
          <CreativeTabs stories={getStoryMetas()} recitations={recitations} videos={videos} />
        </div>
      </div>
    </>
  );
}
