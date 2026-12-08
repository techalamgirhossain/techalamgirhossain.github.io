import { privacySections, privacyUpdated } from '@/content/legal/privacy';
import { Breadcrumbs, PageHeader } from '@/components/ui/primitives';
import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { formatDate } from '@/lib/utils/dates';

/** Turns bare https:// URLs in legal text into links. */
function Linkify({ text }: { text: string }) {
  const parts = text.split(/(https:\/\/\S+)/g);
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith('https://') ? (
          <a key={index} href={part} className="break-all" rel="noopener noreferrer">
            {part}
          </a>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

export function PrivacyView({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  return (
    <>
      <Breadcrumbs locale={locale} items={[{ name: t.privacy.title, path: '/privacy/' }]} />
      <PageHeader title={t.privacy.title} lede={`${t.common.lastUpdated}: ${formatDate(privacyUpdated, locale)}`} />
      <div className="container-page py-14 md:py-20">
        <div className="article max-w-3xl">
          {privacySections.map((section, index) => (
            <section key={section.id} aria-labelledby={`privacy-${section.id}`}>
              <h2 id={`privacy-${section.id}`} className={index === 0 ? '!mt-0' : ''}>
                {section.title[locale]}
              </h2>
              {section.body[locale].map((paragraph) => (
                <p key={paragraph.slice(0, 30)}>
                  <Linkify text={paragraph} />
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
