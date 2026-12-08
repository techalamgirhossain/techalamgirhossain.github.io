import de from '@/messages/de.json';
import en from '@/messages/en.json';
import type { Locale } from './config';

export type Messages = typeof en;

/* The German file must have exactly the shape of the English one. A missing
   or renamed key fails the type check here and the parity unit test. */
const german: Messages = de;

const dictionaries: Record<Locale, Messages> = { en, de: german };

export function getMessages(locale: Locale): Messages {
  return dictionaries[locale];
}

/** Replaces {name} placeholders: format('Hello {name}', { name: 'Ada' }). */
export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
