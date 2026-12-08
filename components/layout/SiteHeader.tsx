'use client';

import { ChevronDown, FileDown, Menu, Search, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { LogoMark } from '@/components/ui/Logo';
import type { Locale } from '@/lib/i18n/config';
import { stripLocale } from '@/lib/i18n/paths';
import type { NavigationData } from '@/lib/site';
import { LanguageLink } from '../navigation/LanguageLink';
import { COMMAND_OPEN_EVENT } from '../interactive/CommandPalette';
import { ThemeCycleButton, type ThemeLabels, ThemeRadioGroup } from '../interactive/ThemeControls';

export interface HeaderLabels {
  home: string;
  mainNav: string;
  menuOpen: string;
  menuClose: string;
  more: string;
  moreOpen: string;
  downloadCv: string;
  cv: string;
  commandOpen: string;
  languageSwitch: string;
  theme: ThemeLabels;
}

function isActive(pathname: string, href: string) {
  const current = stripLocale(pathname);
  const target = stripLocale(href);
  return target === '/' ? current === '/' : current.startsWith(target);
}

export function SiteHeader({ locale, nav, labels }: { locale: Locale; nav: NavigationData; labels: HeaderLabels }) {
  const pathname = usePathname() ?? '/';
  const menuRef = useRef<HTMLDialogElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const menuId = useId();
  const moreId = useId();
  const home = nav.primary[0]!;
  const moreActive = nav.secondary.some((item) => isActive(pathname, item.href));

  // Close the dropdown on outside click and Escape.
  useEffect(() => {
    if (!moreOpen) return;
    const onPointer = (event: PointerEvent) => {
      if (!moreRef.current?.contains(event.target as Node)) setMoreOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMoreOpen(false);
        moreButtonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [moreOpen]);

  // Close menus after navigation.
  useEffect(() => {
    menuRef.current?.close();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset UI state on route change
    setMoreOpen(false);
  }, [pathname]);

  const linkClass = (href: string) =>
    `relative inline-flex min-h-11 items-center rounded-full px-3 text-[0.9375rem] transition-colors hover:text-fg ${
      isActive(pathname, href) ? 'text-fg' : 'text-muted'
    }`;

  return (
    <header className="no-print sticky top-0 z-40 border-b border-line/70 bg-bg/85 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70">
      <div className="container-page flex h-16 items-center gap-3">
        <Link href={home.href} className="-ml-1 flex min-h-11 min-w-11 items-center justify-center gap-2.5 rounded-lg px-1 sm:justify-start" aria-label={`Alamgir Hossain, ${labels.home}`}>
          <LogoMark size={22} className="text-fg" />
          <span className="hidden font-display text-[0.9375rem] font-semibold tracking-tight sm:inline">Alamgir Hossain</span>
        </Link>

        <nav aria-label={labels.mainNav} className="ml-6 hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {nav.primary.map((item) => (
              <li key={item.key}>
                <Link href={item.href} className={linkClass(item.href)} aria-current={isActive(pathname, item.href) ? 'page' : undefined}>
                  {item.label}
                  {isActive(pathname, item.href) ? (
                    <span aria-hidden="true" className="absolute inset-x-3 -bottom-[13px] h-[2px] bg-qa" />
                  ) : null}
                </Link>
              </li>
            ))}
            <li>
              <div ref={moreRef} className="relative">
                <button
                  ref={moreButtonRef}
                  type="button"
                  aria-expanded={moreOpen}
                  aria-controls={moreId}
                  onClick={() => setMoreOpen((value) => !value)}
                  className={`inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-[0.9375rem] transition-colors hover:text-fg ${moreActive ? 'text-fg' : 'text-muted'}`}
                >
                  {labels.more}
                  <ChevronDown aria-hidden="true" size={15} className={`transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
                </button>
                <ul
                  id={moreId}
                  hidden={!moreOpen}
                  aria-label={labels.moreOpen}
                  className="absolute left-0 top-full mt-2 min-w-56 rounded-xl border border-line bg-surface p-1.5 shadow-[var(--shadow-lift)]"
                >
                  {nav.secondary.map((item) => (
                    <li key={item.key}>
                      <Link
                        href={item.href}
                        aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                        className="flex min-h-11 items-center rounded-lg px-3 text-[0.9375rem] hover:bg-card aria-[current=page]:text-qa"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(COMMAND_OPEN_EVENT))}
            className="icon-btn md:w-auto md:gap-2 md:px-3"
            aria-label={`${labels.commandOpen}, Ctrl K`}
            aria-keyshortcuts="Control+K Meta+K"
            data-testid="command-trigger"
          >
            <Search aria-hidden="true" size={17} strokeWidth={1.75} />
            <kbd aria-hidden="true" className="hidden rounded-md border border-line px-1.5 py-0.5 font-mono text-[0.6875rem] text-muted md:inline">
              Ctrl K
            </kbd>
          </button>
          <LanguageLink
            locale={locale}
            label={labels.languageSwitch}
            className="inline-flex h-11 min-w-11 items-center justify-center rounded-full px-2 font-display text-sm font-semibold text-muted hover:bg-card hover:text-fg"
          />
          <ThemeCycleButton labels={labels.theme} />
          <a href={nav.cvHref} download className="btn btn-primary btn-sm ml-2 hidden xl:inline-flex" data-testid="cv-download-header">
            <FileDown aria-hidden="true" size={16} />
            {labels.downloadCv}
          </a>
          <button
            type="button"
            className="icon-btn lg:hidden"
            aria-label={labels.menuOpen}
            aria-controls={menuId}
            aria-haspopup="dialog"
            onClick={() => menuRef.current?.showModal()}
            data-testid="mobile-menu-open"
          >
            <Menu aria-hidden="true" size={20} />
          </button>
        </div>
      </div>

      <dialog
        ref={menuRef}
        id={menuId}
        aria-label={labels.mainNav}
        data-testid="mobile-menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-bg p-0 text-fg backdrop:bg-transparent"
      >
        <div className="container-page flex h-16 items-center justify-between">
          <Link href={home.href} className="flex min-h-11 items-center gap-2.5" aria-label={`Alamgir Hossain, ${labels.home}`}>
            <LogoMark size={22} />
            <span className="font-display text-[0.9375rem] font-semibold">Alamgir Hossain</span>
          </Link>
          <button type="button" className="icon-btn" aria-label={labels.menuClose} onClick={() => menuRef.current?.close()} data-testid="mobile-menu-close">
            <X aria-hidden="true" size={22} />
          </button>
        </div>
        <nav aria-label={labels.mainNav} className="container-page pb-10 pt-4">
          <ul className="border-t border-line">
            {[...nav.primary, ...nav.secondary].map((item) => (
              <li key={item.key} className="border-b border-line">
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                  onClick={() => menuRef.current?.close()}
                  className="flex min-h-14 items-center justify-between font-display text-2xl font-medium tracking-tight aria-[current=page]:text-qa"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-6">
            <ThemeRadioGroup labels={labels.theme} />
            <div className="flex flex-wrap items-center gap-3">
              <a href={nav.cvHref} download className="btn btn-primary">
                <FileDown aria-hidden="true" size={16} />
                {labels.downloadCv}
              </a>
              <LanguageLink locale={locale} label={labels.languageSwitch} variant="long" className="btn btn-ghost" />
            </div>
          </div>
        </nav>
      </dialog>
    </header>
  );
}
