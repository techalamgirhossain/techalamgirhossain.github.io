import Link from 'next/link';
import { contact, profile } from '@/content/profile/profile';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { LogoMark } from '@/components/ui/Logo';
import type { Locale } from '@/lib/i18n/config';
import { format, getMessages } from '@/lib/i18n/messages';
import { localizedPath } from '@/lib/i18n/paths';
import { getNavigationData, sourceRepository } from '@/lib/site';
import { ThemeRadioGroup } from '../interactive/ThemeControls';

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const nav = getNavigationData(locale);
  const year = new Date().getFullYear();
  const profiles = [
    { label: t.common.linkedin, href: contact.linkedin },
    { label: t.common.github, href: contact.github },
    { label: t.common.scholar, href: contact.scholar },
  ];

  return (
    <footer className="no-print border-t border-line bg-bg-2">
      <div className="container-page grid-12 gap-y-12 py-16">
        <div className="col-span-4 md:col-span-5">
          <Link href={localizedPath(locale, '/')} className="inline-flex items-center gap-3" aria-label={t.a11y.home}>
            <LogoMark size={28} />
          </Link>
          <p className="mt-5 font-display text-2xl font-semibold leading-tight tracking-tight" lang="en">
            {profile.statement[0]}
            <br />
            {profile.statement[1]}
          </p>
          <p className="mt-4 max-w-sm text-sm text-muted">{t.footer.colophon}</p>
          <p className="mt-2 text-sm">
            <ExternalLink href={sourceRepository} newTabLabel={t.a11y.external}>
              {t.footer.source}
            </ExternalLink>
          </p>
        </div>

        <nav aria-label={t.a11y.footerNav} className="col-span-4 sm:col-span-2 md:col-span-3">
          <ul className="space-y-1">
            {[...nav.primary, ...nav.secondary].map((item) => (
              <li key={item.key}>
                <Link href={item.href} className="inline-flex min-h-9 items-center text-[0.9375rem] text-muted hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={localizedPath(locale, '/privacy/')} className="inline-flex min-h-9 items-center text-[0.9375rem] text-muted hover:text-fg">
                {t.nav.privacy}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="col-span-4 sm:col-span-2 md:col-span-4">
          <h2 className="text-sm font-medium text-muted">{t.a11y.socialLinks}</h2>
          <ul className="mt-3 space-y-1">
            <li>
              <a href={`mailto:${contact.email}`} className="inline-flex min-h-9 items-center break-all text-[0.9375rem] hover:text-qa">
                {contact.email}
              </a>
            </li>
            {profiles.map((item) => (
              <li key={item.href}>
                <ExternalLink href={item.href} newTabLabel={t.a11y.external} className="inline-flex min-h-9 items-center text-[0.9375rem] hover:text-qa">
                  {item.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
          <ThemeRadioGroup className="mt-8" labels={{ ...t.theme }} />
        </div>
      </div>
      <div className="container-page flex flex-col gap-2 border-t border-line py-6 text-sm text-muted sm:flex-row sm:justify-between">
        <p>{format(t.footer.rights, { year })}</p>
        <p>{profile.location[locale]}</p>
      </div>
    </footer>
  );
}
