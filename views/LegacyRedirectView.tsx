import Link from 'next/link';
import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { asset } from '@/lib/site';

/**
 * Keeps old URLs from the previous site working. GitHub Pages cannot send
 * server redirects, so the page redirects with a meta refresh and links to the
 * new address for anyone whose browser does not follow it.
 */
export function LegacyRedirectView({ locale, to }: { locale: Locale; to: string }) {
  const t = getMessages(locale);
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${asset(to)}`} />
      <div className="container-page py-24">
        <p className="lede">{t.legacy.moved}</p>
        <p className="mt-6">
          <Link href={to} className="btn btn-primary">
            {t.legacy.continue}
          </Link>
        </p>
      </div>
    </>
  );
}
