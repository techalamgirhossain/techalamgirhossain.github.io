import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { site } from '@/content/site';
import { getNarratedStories, getNarratedStory } from '@/lib/storytelling';
import { pageMeta } from '@/lib/meta';
import { ui } from '@/lib/i18n';
import NarratedStoryView from '@/views/NarratedStoryView';

const L = 'en' as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return getNarratedStories().map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = getNarratedStory(slug);
  if (!story) return {};
  return pageMeta(L, `/creative/storytelling/${story.slug}/`, {
    title: story.title[L],
    description: ui[L].storytelling.pageDesc(story.title[L], story.author),
    type: 'article',
    authors: [site.name],
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const story = getNarratedStory(slug);
  if (!story) notFound();
  return <NarratedStoryView story={story} locale={L} />;
}
