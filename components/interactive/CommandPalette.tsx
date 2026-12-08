'use client';

import { CornerDownLeft, FileDown, Languages, Mail, Monitor, Moon, Search, Sun } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import type { Locale } from '@/lib/i18n/config';
import { switchLocalePath } from '@/lib/i18n/paths';
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { setThemePreference } from './theme-store';

export const COMMAND_OPEN_EVENT = 'ah:command-open';

export interface CommandLink {
  id: string;
  label: string;
  hint?: string;
  href: string;
  keywords?: string;
}

export interface CommandLabels {
  title: string;
  placeholder: string;
  empty: string;
  pages: string;
  actions: string;
  copyEmail: string;
  emailCopied: string;
  otherLanguage: string;
  themeLight: string;
  themeDark: string;
  themeSystem: string;
  downloadCv: string;
  hint: string;
  results: string;
  close: string;
}

type Item =
  | (CommandLink & { group: 'pages'; kind: 'link' })
  | { id: string; group: 'actions'; kind: 'action'; label: string; keywords?: string; run: () => void | Promise<void>; icon: typeof Mail };

/** Lower-cased, accent-free text for matching ("Über" matches "uber"). */
function normalise(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

export function matches(query: string, ...fields: (string | undefined)[]) {
  const q = normalise(query.trim());
  if (!q) return true;
  const haystack = normalise(fields.filter(Boolean).join(' '));
  return q.split(/\s+/).every((word) => haystack.includes(word));
}

export function CommandPalette({
  links,
  labels,
  email,
  cvHref,
  locale,
}: {
  links: CommandLink[];
  labels: CommandLabels;
  email: string;
  cvHref: string;
  locale: Locale;
}) {
  const router = useRouter();
  const pathname = usePathname() ?? '/';
  const otherLanguageHref = switchLocalePath(pathname, locale === 'en' ? 'de' : 'en');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [status, setStatus] = useState('');
  const listId = useId();

  const close = useCallback(() => dialogRef.current?.close(), []);

  const open = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setQuery('');
    setActive(0);
    setStatus('');
    dialog.showModal();
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (dialogRef.current?.open) close();
        else open();
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener(COMMAND_OPEN_EVENT, open);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(COMMAND_OPEN_EVENT, open);
    };
  }, [open, close]);

  const items = useMemo<Item[]>(() => {
    const pageItems: Item[] = links.map((link) => ({ ...link, group: 'pages', kind: 'link' }));
    const actionItems: Item[] = [
      {
        id: 'copy-email',
        group: 'actions',
        kind: 'action',
        label: labels.copyEmail,
        keywords: `email mail ${email}`,
        icon: Mail,
        run: async () => {
          try {
            await navigator.clipboard.writeText(email);
            setStatus(labels.emailCopied);
          } catch {
            setStatus(email);
          }
        },
      },
      { id: 'language', group: 'actions', kind: 'action', label: labels.otherLanguage, keywords: 'language sprache deutsch english', icon: Languages, run: () => router.push(otherLanguageHref) },
      { id: 'cv', group: 'actions', kind: 'action', label: labels.downloadCv, keywords: 'cv resume lebenslauf pdf', icon: FileDown, run: () => window.location.assign(cvHref) },
      { id: 'theme-light', group: 'actions', kind: 'action', label: labels.themeLight, keywords: 'theme light hell', icon: Sun, run: () => setThemePreference('light') },
      { id: 'theme-dark', group: 'actions', kind: 'action', label: labels.themeDark, keywords: 'theme dark dunkel', icon: Moon, run: () => setThemePreference('dark') },
      { id: 'theme-system', group: 'actions', kind: 'action', label: labels.themeSystem, keywords: 'theme system', icon: Monitor, run: () => setThemePreference('system') },
    ];
    return [...pageItems, ...actionItems];
  }, [links, labels, email, cvHref, otherLanguageHref, router]);

  const filtered = useMemo(
    () => items.filter((item) => matches(query, item.label, item.keywords, item.kind === 'link' ? item.hint : undefined)),
    [items, query],
  );

  const select = async (item: Item) => {
    if (item.kind === 'link') {
      close();
      router.push(item.href);
      return;
    }
    await item.run();
    if (item.id !== 'copy-email') close();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((index) => (filtered.length ? (index + 1) % filtered.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((index) => (filtered.length ? (index - 1 + filtered.length) % filtered.length : 0));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActive(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActive(Math.max(0, filtered.length - 1));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const item = filtered[active];
      if (item) void select(item);
    }
  };

  useEffect(() => {
    const el = document.getElementById(`${listId}-${active}`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [active, listId]);

  let lastGroup: Item['group'] | null = null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={`${listId}-title`}
      data-testid="command-palette"
      className="m-auto mt-[12vh] w-[min(40rem,calc(100vw-2rem))] max-w-none overflow-hidden rounded-2xl border border-line bg-surface p-0 text-fg shadow-[var(--shadow-lift)] backdrop:bg-black/50 backdrop:backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <h2 id={`${listId}-title`} className="sr-only">
        {labels.title}
      </h2>
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Search aria-hidden="true" size={18} className="shrink-0 text-muted" />
        <label htmlFor={`${listId}-input`} className="sr-only">
          {labels.placeholder}
        </label>
        <input
          ref={inputRef}
          id={`${listId}-input`}
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls={`${listId}-list`}
          aria-activedescendant={filtered[active] ? `${listId}-${active}` : undefined}
          aria-autocomplete="list"
          aria-describedby={`${listId}-hint`}
          placeholder={labels.placeholder}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          className="h-14 w-full bg-transparent text-base outline-none placeholder:text-muted"
          autoComplete="off"
          spellCheck={false}
        />
        <button type="button" onClick={close} className="chip shrink-0 hover:text-fg" aria-label={`${labels.close}, Esc`}>
          Esc
        </button>
      </div>
      <ul id={`${listId}-list`} role="listbox" aria-label={labels.title} className="max-h-[min(60vh,26rem)] overflow-y-auto p-2">
        {filtered.map((item, index) => {
          const header = item.group !== lastGroup ? (item.group === 'pages' ? labels.pages : labels.actions) : null;
          lastGroup = item.group;
          const Icon = item.kind === 'action' ? item.icon : null;
          return (
            <li key={item.id} role="presentation">
              {header ? (
                <div aria-hidden="true" className="px-3 pb-1 pt-3 text-xs font-medium text-muted">
                  {header}
                </div>
              ) : null}
              <div
                id={`${listId}-${index}`}
                role="option"
                aria-selected={index === active}
                onMouseMove={() => setActive(index)}
                onClick={() => void select(item)}
                className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-[0.9375rem] ${index === active ? 'bg-card text-fg' : 'text-fg'}`}
              >
                {Icon ? <Icon aria-hidden="true" size={16} className="text-muted" /> : <span aria-hidden="true" className="h-1.5 w-1.5 rounded-[1px] bg-qa" />}
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
                {item.kind === 'link' && item.hint ? <span className="truncate text-sm text-muted">{item.hint}</span> : null}
                {index === active ? <CornerDownLeft aria-hidden="true" size={14} className="text-muted" /> : null}
              </div>
            </li>
          );
        })}
      </ul>
      {filtered.length === 0 ? <p className="px-4 pb-6 pt-2 text-center text-sm text-muted">{labels.empty}</p> : null}
      <p id={`${listId}-hint`} className="border-t border-line px-4 py-2.5 text-xs text-muted">
        {labels.hint}
      </p>
      <p className="sr-only" role="status" aria-live="polite">
        {status || labels.results.replace('{count}', String(filtered.length))}
      </p>
    </dialog>
  );
}
