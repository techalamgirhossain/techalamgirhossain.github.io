import type { Author, Publication } from './types';

/** "Md. Alamgir Hossain" -> { given: "Md. Alamgir", family: "Hossain" } */
export function splitName(name: string): { given: string; family: string } {
  const parts = name.trim().split(/\s+/);
  const family = parts.pop() ?? '';
  return { given: parts.join(' '), family };
}

function initials(given: string): string {
  return given
    .split(/[\s.]+/)
    .filter(Boolean)
    .map((part) => `${part[0]?.toUpperCase()}.`)
    .join(' ');
}

/** IEEE style: "A. Begum, M. A. Hossain, ..., and M. F. A. Bhuiyan" */
export function formatIeeeAuthors(authors: Author[]): string {
  const names = authors.map((author) => {
    const { given, family } = splitName(author.name);
    return `${initials(given)} ${family}`.trim();
  });
  if (names.length <= 1) return names.join('');
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`;
}

/** APA 7 style: "Begum, A., Hossain, M. A., ..., & Bhuiyan, M. F. A." */
export function formatApaAuthors(authors: Author[]): string {
  const names = authors.map((author) => {
    const { given, family } = splitName(author.name);
    return `${family}, ${initials(given)}`;
  });
  if (names.length <= 1) return names.join('');
  return `${names.slice(0, -1).join(', ')}, & ${names[names.length - 1]}`;
}

const ascii = (value: string) => value.replace(/[–—]/g, '--');

export function toIeee(pub: Publication): string {
  const pages = pub.pages ? `, pp. ${pub.pages.replace('–', '-')}` : '';
  return `${formatIeeeAuthors(pub.authors)}, “${pub.title},” in ${pub.venue}, ${pub.year}${pages}, doi: ${pub.doi}.`;
}

export function toApa(pub: Publication): string {
  const pages = pub.pages ? ` (pp. ${pub.pages})` : '';
  return `${formatApaAuthors(pub.authors)} (${pub.year}). ${pub.title}. In ${pub.venue}${pages}. ${pub.publisher}. https://doi.org/${pub.doi}`;
}

export function bibtexKey(pub: Publication): string {
  const first = splitName(pub.authors[0]?.name ?? 'anon').family.toLowerCase().replace(/[^a-z]/g, '');
  const word = pub.title.split(/\s+/)[0]?.toLowerCase().replace(/[^a-z]/g, '') ?? 'paper';
  return `${first}${pub.year}${word}`;
}

export function toBibtex(pub: Publication): string {
  const fields: [string, string | undefined][] = [
    ['author', pub.authors.map((a) => {
      const { given, family } = splitName(a.name);
      return `${family}, ${given}`;
    }).join(' and ')],
    ['title', `{${pub.title}}`],
    ['booktitle', pub.venue],
    ['year', String(pub.year)],
    ['pages', pub.pages ? ascii(pub.pages) : undefined],
    ['publisher', pub.publisher],
    ['doi', pub.doi],
    ['url', pub.url],
  ];
  const body = fields
    .filter((field): field is [string, string] => Boolean(field[1]))
    .map(([key, value]) => `  ${key} = {${value}}`)
    .join(',\n');
  return `@inproceedings{${bibtexKey(pub)},\n${body}\n}`;
}
