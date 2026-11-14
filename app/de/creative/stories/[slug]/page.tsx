import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { site } from '@/content/site';
import { getStories, getStory } from '@/lib/stories';
import { pageMeta } from '@/lib/meta';
import StoryView from '@/views/StoryView';

const L = 'de' as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return getStories().map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) return {};
  return pageMeta(L, `/creative/stories/${story.slug}/`, {
    title: story.title,
    description: story.teaser,
    type: 'article',
    authors: [site.name],
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) notFound();
  return <StoryView story={story} locale={L} />;
}
