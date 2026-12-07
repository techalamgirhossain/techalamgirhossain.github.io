/**
 * Route definitions shared by the English (app/(en)) and German
 * (app/(de)/de) page files, so both languages always have the same pages.
 */
import { notFound } from 'next/navigation';
import { publications } from '@/content/publications/publications';
import { thesis } from '@/content/projects/thesis';
import { getCreativeWork, getCreativeWorks } from '@/lib/content/creative';
import { getInsight, getInsights } from '@/lib/content/insights';
import { getProject, getProjectPageSlugs } from '@/lib/content/projects';
import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { buildMetadata } from '@/lib/seo/metadata';
import { CaseStudyView } from './CaseStudyView';
import { CreativeWorkView } from './CreativeView';
import { InsightView } from './InsightsView';
import { LegacyRedirectView } from './LegacyRedirectView';
import { PublicationView } from './PublicationView';
import { ThesisView } from './ThesisView';

type SlugProps = { params: Promise<{ slug: string }> };

export function projectRoute(locale: Locale) {
  return {
    generateStaticParams: () => getProjectPageSlugs().map((slug) => ({ slug })),
    generateMetadata: async ({ params }: SlugProps) => {
      const { slug } = await params;
      const t = getMessages(locale);
      if (slug === thesis.slug) {
        return buildMetadata({ locale, path: `/projects/${slug}/`, title: t.thesis.metaTitle, description: t.thesis.metaDescription, type: 'article' });
      }
      const project = getProject(slug);
      if (!project) return {};
      return buildMetadata({ locale, path: `/projects/${slug}/`, title: project.title[locale], description: project.summary[locale], type: 'article' });
    },
    Page: async ({ params }: SlugProps) => {
      const { slug } = await params;
      const project = getProject(slug);
      if (!project) notFound();
      if (project.layout === 'thesis') return <ThesisView locale={locale} />;
      return <CaseStudyView project={project} locale={locale} />;
    },
  };
}

export function publicationRoute(locale: Locale) {
  return {
    generateStaticParams: () => publications.map((pub) => ({ slug: pub.slug })),
    generateMetadata: async ({ params }: SlugProps) => {
      const { slug } = await params;
      const pub = publications.find((p) => p.slug === slug);
      if (!pub) return {};
      return buildMetadata({ locale, path: `/research/${slug}/`, title: `${pub.title} (${pub.venueShort})`, description: pub.summary[locale][0]!, type: 'article' });
    },
    Page: async ({ params }: SlugProps) => {
      const { slug } = await params;
      const pub = publications.find((p) => p.slug === slug);
      if (!pub) notFound();
      return <PublicationView pub={pub} locale={locale} />;
    },
  };
}

export function creativeRoute(locale: Locale) {
  return {
    generateStaticParams: () => getCreativeWorks().map((work) => ({ slug: work.slug })),
    generateMetadata: async ({ params }: SlugProps) => {
      const { slug } = await params;
      const work = getCreativeWork(slug);
      if (!work) return {};
      return buildMetadata({ locale, path: `/creative/${slug}/`, title: work.title[locale], description: `${work.summary[locale]} ${work.aiDisclosure[locale]}`, type: 'article' });
    },
    Page: async ({ params }: SlugProps) => {
      const { slug } = await params;
      const work = getCreativeWork(slug);
      if (!work) notFound();
      return <CreativeWorkView work={work} locale={locale} />;
    },
  };
}

/** Old /creative/storytelling/<slug>/ URLs from the previous site. */
export function legacyStoryRoute(locale: Locale) {
  return {
    generateStaticParams: () => getCreativeWorks().filter((work) => work.kind === 'narrated-story').map((work) => ({ slug: work.slug })),
    generateMetadata: async ({ params }: SlugProps) => {
      const { slug } = await params;
      return { ...buildMetadata({ locale, path: `/creative/${slug}/`, title: getCreativeWork(slug)?.title[locale] ?? slug, description: getMessages(locale).legacy.moved, noindex: true }) };
    },
    Page: async ({ params }: SlugProps) => {
      const { slug } = await params;
      const prefix = locale === 'en' ? '' : `/${locale}`;
      return <LegacyRedirectView locale={locale} to={`${prefix}/creative/${slug}/`} />;
    },
  };
}

export function insightRoute(locale: Locale) {
  return {
    generateStaticParams: () => getInsights().map((note) => ({ slug: note.slug })),
    generateMetadata: async ({ params }: SlugProps) => {
      const { slug } = await params;
      const note = getInsight(slug);
      if (!note) return {};
      return buildMetadata({ locale, path: `/insights/${slug}/`, title: note.title, description: note.description, type: 'article', publishedTime: note.date, modifiedTime: note.updated });
    },
    Page: async ({ params }: SlugProps) => {
      const { slug } = await params;
      const note = getInsight(slug);
      if (!note) notFound();
      return <InsightView note={note} locale={locale} />;
    },
  };
}
