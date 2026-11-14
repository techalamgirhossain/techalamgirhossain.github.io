import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { site } from '@/content/site';
import { getStories, getStory } from '@/lib/stories';

export const dynamicParams = false;

export function generateStaticParams() {
  return getStories().map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) return {};
  return {
    title: story.title,
    description: story.teaser,
    alternates: { canonical: `/creative/stories/${story.slug}/` },
    openGraph: {
      type: 'article',
      url: `/creative/stories/${story.slug}/`,
      title: story.title,
      description: story.teaser,
      authors: [site.name],
    },
  };
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) notFound();

  return (
    <article className="container-page pt-10 md:pt-16">
      <div className="mx-auto max-w-[40rem]">
        <p>
          <Link href="/creative/" className="link">
            Back to all stories
          </Link>
        </p>
        <header className="mt-10 text-center">
          <p className="label">
            {story.genre}, {story.languageName}, {story.readingMinutes} min read
          </p>
          <h1 lang={story.language} className="mt-3 text-[clamp(2.6rem,7vw,4.25rem)] leading-[1.05] text-ink">
            {story.title}
          </h1>
          <p className="mt-4 text-muted">
            By {site.name}
            {story.date ? (
              <>
                , <time dateTime={story.date}>{new Date(story.date).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
              </>
            ) : null}
          </p>
          <div className="mx-auto mt-8 flex w-40 items-center gap-3" aria-hidden="true">
            <span className="h-px flex-1 bg-gold" />
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
            <span className="h-px flex-1 bg-gold" />
          </div>
        </header>

        <div lang={story.language} className="prose-story mt-10" dangerouslySetInnerHTML={{ __html: story.html }} />

        <footer className="mt-16 border-t border-line pt-8 text-center">
          <Link href="/creative/" className="link font-semibold">
            More stories, recitations and videos
          </Link>
        </footer>
      </div>
    </article>
  );
}
