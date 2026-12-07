import { describe, expect, it } from 'vitest';
import { publications } from '@/content/publications/publications';
import { bibtexKey, formatApaAuthors, formatIeeeAuthors, splitName, toApa, toBibtex, toIeee } from '@/lib/content/citations';

const paper = publications[0]!;

describe('citations', () => {
  it('splits names into given and family parts', () => {
    expect(splitName('Md. Alamgir Hossain')).toEqual({ given: 'Md. Alamgir', family: 'Hossain' });
  });

  it('formats IEEE author lists', () => {
    expect(formatIeeeAuthors(paper.authors)).toBe('A. Begum, M. A. Hossain, A. U. M. Tuhin, and M. F. A. Bhuiyan');
    expect(formatIeeeAuthors([{ name: 'Ada Lovelace' }, { name: 'Alan Turing' }])).toBe('A. Lovelace and A. Turing');
  });

  it('formats APA author lists', () => {
    expect(formatApaAuthors(paper.authors)).toBe('Begum, A., Hossain, M. A., Tuhin, A. U. M., & Bhuiyan, M. F. A.');
  });

  it('produces a complete IEEE reference', () => {
    const text = toIeee(paper);
    expect(text).toContain('“Movement Stimulation through Social Media');
    expect(text).toContain('pp. 584-588');
    expect(text).toContain('doi: 10.1109/ICAIBD51990.2021.9459042');
  });

  it('produces an APA reference with a DOI link', () => {
    expect(toApa(paper)).toMatch(/\(2021\)\..*https:\/\/doi\.org\/10\.1109\/ICAIBD51990\.2021\.9459042$/);
  });

  it('produces valid BibTeX', () => {
    const bib = toBibtex(paper);
    expect(bib.startsWith(`@inproceedings{${bibtexKey(paper)},`)).toBe(true);
    expect(bib).toContain('pages = {584--588}');
    expect(bib).toContain('author = {Begum, Afsana and Hossain, Md. Alamgir and Tuhin, A. U. M. and Bhuiyan, Md. Fakrul Abedin}');
    expect(bib.trim().endsWith('}')).toBe(true);
    const opens = (bib.match(/\{/g) ?? []).length;
    const closes = (bib.match(/\}/g) ?? []).length;
    expect(opens).toBe(closes);
  });

  it('builds a stable BibTeX key', () => {
    expect(bibtexKey(paper)).toBe('begum2021movement');
  });
});
