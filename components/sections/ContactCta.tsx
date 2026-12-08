import { Mail } from 'lucide-react';
import { contact } from '@/content/profile/profile';
import { CopyButton } from '@/components/interactive/CopyButton';
import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';

export function ContactCta({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  return (
    <section aria-labelledby="contact-cta-title" className="section relative overflow-hidden border-t border-line">
      <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="container-page relative">
        <h2 id="contact-cta-title" className="display-lg max-w-4xl">
          {t.contactCta.title}
        </h2>
        <p className="lede mt-6">{t.contactCta.text}</p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a href={`mailto:${contact.email}`} className="btn btn-primary">
            <Mail aria-hidden="true" size={16} />
            {t.contactCta.write}
          </a>
          <CopyButton
            text={contact.email}
            label={t.contactCta.copyEmail}
            copiedLabel={t.common.copied}
            failedLabel={t.common.copyFailed}
            className="btn btn-ghost"
            testId="copy-email-cta"
          />
        </div>
        <p className="mt-6 font-mono text-sm text-muted">{contact.email}</p>
      </div>
    </section>
  );
}
