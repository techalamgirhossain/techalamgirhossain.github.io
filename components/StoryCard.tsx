import Link from 'next/link';
import type { StoryMeta } from '@/lib/stories';
import { asset } from '@/lib/paths';

export default function StoryCard({ story, compact = false }: { story: StoryMeta; compact?: boolean }) {
  return (
    <article className={`group grid gap-5 border border-line bg-surface p-5 transition-colors hover:border-gold ${compact ? 'sm:grid-cols-[9rem_1fr]' : 'sm:grid-cols-[13rem_1fr]'}`}>
      {story.cover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={asset(story.cover)}
          alt={story.coverAlt}
          width={600}
          height={400}
          loading="lazy"
          decoding="async"
          className="aspect-[3/2] w-full object-cover"
        />
      ) : null}
      <div>
        <p className="label">
          {story.genre}, {story.languageName}, {story.readingMinutes} min read
          {story.sample ? ' (sample)' : ''}
        </p>
        <h3 className="mt-1 text-3xl text-ink" lang={story.language}>
          <Link href={`/creative/stories/${story.slug}/`} className="decoration-gold decoration-1 underline-offset-4 hover:underline">
            {story.title}
          </Link>
        </h3>
        <p className="mt-2 max-w-prose font-reading text-muted">{story.teaser}</p>
      </div>
    </article>
  );
}
