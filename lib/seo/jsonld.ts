import { contact, education, profile } from '@/content/profile/profile';
import type { Insight, Publication } from '@/lib/content/types';
import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { localizedPath } from '@/lib/i18n/paths';
import { absoluteUrl } from '@/lib/site';

type JsonLd = Record<string, unknown>;

const personId = () => `${absoluteUrl('/')}#person`;
const websiteId = () => `${absoluteUrl('/')}#website`;

export function personSchema(locale: Locale): JsonLd {
  return {
    '@type': 'Person',
    '@id': personId(),
    name: profile.name,
    alternateName: 'Alamgir Jony',
    url: absoluteUrl(localizedPath(locale, '/')),
    image: absoluteUrl(profile.photo.jpg),
    jobTitle: profile.headline[locale],
    description: profile.intro[locale],
    email: `mailto:${contact.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Essen', addressCountry: 'DE' },
    sameAs: [contact.linkedin, contact.github, contact.scholar],
    alumniOf: education
      .filter((entry) => entry.status === 'completed')
      .map((entry) => ({ '@type': 'CollegeOrUniversity', name: entry.institution })),
    knowsAbout: [
      'Software testing',
      'Test automation',
      'Playwright',
      'Selenium',
      'API testing',
      'Computer vision',
      'Deep learning',
      'Multi-object tracking',
    ],
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'ISTQB Certified Tester, Foundation Level (CTFL 4.0)',
        credentialCategory: 'certification',
      },
    ],
  };
}

export function websiteSchema(locale: Locale): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': websiteId(),
    url: absoluteUrl('/'),
    name: profile.name,
    description: getMessages(locale).meta.homeDescription,
    inLanguage: ['en', 'de'],
    publisher: { '@id': personId() },
  };
}

export function profilePageSchema(locale: Locale, path: string): JsonLd {
  return {
    '@type': 'ProfilePage',
    url: absoluteUrl(localizedPath(locale, path)),
    inLanguage: locale,
    isPartOf: { '@id': websiteId() },
    mainEntity: { '@id': personId() },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[], locale: Locale): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(localizedPath(locale, item.path)),
    })),
  };
}

export function scholarlyArticleSchema(pub: Publication, locale: Locale): JsonLd {
  return {
    '@type': 'ScholarlyArticle',
    headline: pub.title,
    name: pub.title,
    author: pub.authors.map((author) =>
      author.self ? { '@id': personId() } : { '@type': 'Person', name: author.name },
    ),
    datePublished: `${pub.year}${pub.month ? `-${String(pub.month).padStart(2, '0')}` : ''}`,
    isPartOf: { '@type': 'PublicationEvent', name: pub.venue, location: pub.conferenceLocation },
    publisher: { '@type': 'Organization', name: pub.publisher },
    pagination: pub.pages,
    keywords: pub.keywords.join(', '),
    sameAs: [pub.url, `https://doi.org/${pub.doi}`],
    identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: pub.doi },
    url: absoluteUrl(localizedPath(locale, `/research/${pub.slug}/`)),
    inLanguage: 'en',
  };
}

export function blogPostingSchema(insight: Insight, locale: Locale): JsonLd {
  return {
    '@type': 'BlogPosting',
    headline: insight.title,
    description: insight.description,
    datePublished: insight.date,
    dateModified: insight.updated ?? insight.date,
    author: { '@id': personId() },
    inLanguage: insight.locale,
    url: absoluteUrl(localizedPath(locale, `/insights/${insight.slug}/`)),
    keywords: insight.tags?.join(', '),
  };
}

/** Serialises a graph for a <script type="application/ld+json"> tag. */
export function serializeJsonLd(nodes: JsonLd[]): string {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
}
