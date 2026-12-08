import { Mail } from 'lucide-react';
import { contact, profile } from '@/content/profile/profile';
import { CopyButton } from '@/components/interactive/CopyButton';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { Breadcrumbs, Facts } from '@/components/ui/primitives';
import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';

export function ContactView({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const profiles = [
    { label: 'LinkedIn', href: contact.linkedin, handle: 'linkedin.com/in/techalamgirhossain' },
    { label: 'GitHub', href: contact.github, handle: 'github.com/techalamgirhossain' },
    { label: 'Google Scholar', href: contact.scholar, handle: 'scholar.google.com' },
  ];
  return (
    <>
      <Breadcrumbs locale={locale} items={[{ name: t.nav.contact, path: '/contact/' }]} />
      <header className="relative overflow-hidden border-b border-line">
        <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="container-page relative pb-16 pt-12 md:pb-24 md:pt-16">
          <h1 className="display-xl max-w-5xl">{t.contact.title}</h1>
          <p className="lede mt-7">{t.contact.lede}</p>
        </div>
      </header>

      <section className="section-tight" aria-labelledby="email-title">
        <div className="container-page grid-12 gap-y-14">
          <div className="col-span-4 md:col-span-12 lg:col-span-7">
            <h2 id="email-title" className="text-sm font-medium text-muted">
              {t.contact.emailTitle}
            </h2>
            <div className="relative mt-4 inline-block max-w-full">
              <span aria-hidden="true" className="reticle [--reticle-inset:-12px]" />
              <p className="break-all font-display text-[clamp(1.5rem,1rem+2.6vw,3rem)] font-semibold tracking-tight" data-testid="contact-email">
                {contact.email}
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <CopyButton
                text={contact.email}
                label={t.contactCta.copyEmail}
                copiedLabel={t.common.copied}
                failedLabel={t.common.copyFailed}
                className="btn btn-primary"
                testId="copy-email"
              />
              <a href={`mailto:${contact.email}`} className="btn btn-ghost">
                <Mail aria-hidden="true" size={16} />
                {t.contact.openMail}
              </a>
            </div>

            <h2 className="mt-16 text-sm font-medium text-muted">{t.contact.profilesTitle}</h2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {profiles.map((item) => (
                <li key={item.href}>
                  <ExternalLink href={item.href} newTabLabel={t.a11y.external} className="group flex min-h-16 items-center justify-between gap-4 py-3" icon>
                    <span className="font-display text-xl font-semibold tracking-tight group-hover:underline">{item.label}</span>
                    <span className="ml-auto hidden text-sm text-muted sm:inline">{item.handle}</span>
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-4 md:col-span-12 lg:col-span-4 lg:col-start-9">
            <h2 className="text-sm font-medium text-muted">{t.contact.detailsTitle}</h2>
            <Facts
              className="mt-4 !grid-cols-1"
              items={[
                { label: t.common.location, value: profile.location[locale] },
                { label: t.common.availability, value: profile.availability.long[locale] },
                ...profile.lookingFor.filter((item) => item.label.en !== 'Start').map((item) => ({ label: item.label[locale], value: item.value[locale] })),
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
