'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { site, locales } from '@/content/site';
import { lp, switchPath, ui } from '@/lib/i18n';
import ThemeToggle from './ThemeToggle';
import { useLocale } from './useLocale';

/** "English / Deutsch": links to the same page in each language. */
function LanguageSwitch({ className = '' }: { className?: string }) {
  const { locale, t, pathname } = useLocale();
  return (
    <nav aria-label={t.languageLabel} className={className}>
      <ul className="flex items-center">
        {locales.map((l, i) => (
          <li key={l} className="flex items-center">
            {i > 0 ? (
              <span className="px-1.5 text-gold" aria-hidden="true">
                /
              </span>
            ) : null}
            <Link
              href={switchPath(pathname, l)}
              hrefLang={l}
              lang={l}
              aria-current={l === locale ? 'true' : undefined}
              className="rounded-sm py-2 text-base text-muted transition-colors hover:text-royal aria-[current=true]:font-semibold aria-[current=true]:text-ink"
            >
              {ui[l].langName}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Header() {
  const { locale, t, pathname } = useLocale();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  // Keep <html lang> in step with the page language after client navigation.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const NAV = [
    { label: t.nav.about, href: lp(locale, '/#about') },
    { label: t.nav.skills, href: lp(locale, '/#skills') },
    { label: t.nav.projects, href: lp(locale, '/projects/') },
    { label: t.nav.research, href: lp(locale, '/research/') },
    { label: t.nav.experience, href: lp(locale, '/#experience') },
    { label: t.nav.creative, href: lp(locale, '/creative/') },
    { label: t.nav.contact, href: lp(locale, '/#contact') },
  ];

  const isCurrent = (href: string) => !href.includes('#') && pathname.startsWith(href.replace(/\/$/, ''));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href={lp(locale, '/')} className="shrink-0 font-display text-2xl font-semibold tracking-tight text-ink">
          {site.shortName}
        </Link>

        <div className="flex items-center gap-2 xl:gap-3">
          <nav aria-label={locale === 'de' ? 'Hauptnavigation' : 'Main'} className="hidden xl:block">
            <ul className="flex items-center">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent(item.href) ? 'page' : undefined}
                    className="rounded-sm px-2.5 py-2 text-base text-muted transition-colors hover:text-royal aria-[current=page]:text-royal aria-[current=page]:underline aria-[current=page]:decoration-gold aria-[current=page]:underline-offset-8"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <span className="hidden h-6 w-px bg-line xl:block" aria-hidden="true" />
          <LanguageSwitch className="hidden sm:block" />
          <ThemeToggle />

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-line text-ink xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.menuClose : t.menuOpen}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
            </svg>
          </button>
        </div>
      </div>

      <div id="mobile-nav" hidden={!open} className="border-t border-line bg-bg xl:hidden">
        <nav aria-label={locale === 'de' ? 'Hauptnavigation' : 'Main'}>
          <ul className="container-page py-2">
            {NAV.map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link href={item.href} onClick={() => setOpen(false)} className="block py-3 text-lg text-ink hover:text-royal">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <LanguageSwitch className="container-page pb-3 sm:hidden" />
      </div>
    </header>
  );
}
