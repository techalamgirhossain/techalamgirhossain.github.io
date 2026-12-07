import type { ReactNode } from 'react';
import { getProjectPageSlugs, getProject } from '@/lib/content/projects';
import { getCreativeWorks } from '@/lib/content/creative';
import { publications } from '@/content/publications/publications';
import { fontVariables } from '@/lib/fonts';
import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { localizedPath } from '@/lib/i18n/paths';
import { getNavigationData } from '@/lib/site';
import { themeInitScript } from '@/lib/theme';
import { BackToTop } from '../interactive/BackToTop';
import { type CommandLink, CommandPalette } from '../interactive/CommandPalette';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

function commandLinks(locale: Locale): CommandLink[] {
  const t = getMessages(locale);
  const nav = getNavigationData(locale);
  const pages: CommandLink[] = [...nav.primary, ...nav.secondary].map((item) => ({ id: `page-${item.key}`, label: item.label, href: item.href }));
  const projects: CommandLink[] = getProjectPageSlugs().map((slug) => {
    const project = getProject(slug)!;
    return { id: `project-${slug}`, label: project.title[locale], hint: t.nav.projects, href: localizedPath(locale, `/projects/${slug}/`), keywords: project.stack.join(' ') };
  });
  const papers: CommandLink[] = publications.map((pub) => ({
    id: `pub-${pub.slug}`,
    label: pub.title,
    hint: t.nav.research,
    href: localizedPath(locale, `/research/${pub.slug}/`),
    keywords: pub.keywords.join(' '),
  }));
  const creative: CommandLink[] = getCreativeWorks().map((work) => ({
    id: `creative-${work.slug}`,
    label: work.title[locale],
    hint: t.nav.creative,
    href: localizedPath(locale, `/creative/${work.slug}/`),
  }));
  const privacy: CommandLink = { id: 'page-privacy', label: t.nav.privacy, href: localizedPath(locale, '/privacy/') };
  return [...pages, ...projects, ...papers, ...creative, privacy];
}

export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = getMessages(locale);
  const nav = getNavigationData(locale);

  return (
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <meta name="color-scheme" content="light dark" />
      </head>
      <body>
        <a href="#main" className="skip-link">
          {t.a11y.skip}
        </a>
        <SiteHeader
          locale={locale}
          nav={nav}
          labels={{
            home: t.a11y.home,
            mainNav: t.a11y.mainNav,
            menuOpen: t.a11y.menuOpen,
            menuClose: t.a11y.menuClose,
            more: t.nav.more,
            moreOpen: t.a11y.moreOpen,
            downloadCv: t.nav.downloadCv,
            cv: t.nav.cv,
            commandOpen: t.command.open,
            languageSwitch: t.a11y.languageSwitch,
            theme: t.theme,
          }}
        />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter locale={locale} />
        <BackToTop label={t.a11y.backToTop} />
        <CommandPalette
          links={commandLinks(locale)}
          email={nav.email}
          cvHref={nav.cvHref}
          locale={locale}
          labels={t.command}
        />
      </body>
    </html>
  );
}
