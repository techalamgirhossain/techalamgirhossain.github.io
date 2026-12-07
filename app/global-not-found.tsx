import type { Metadata } from 'next';
import './globals.css';
import { LogoMark } from '@/components/ui/Logo';
import { fontVariables } from '@/lib/fonts';
import { themeInitScript } from '@/lib/theme';
import { BASE_PATH } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Page not found | Md Alamgir Hossain',
  description: 'This page does not exist. Diese Seite gibt es nicht.',
  robots: { index: false, follow: true },
};

/**
 * One 404 page for both languages (GitHub Pages serves a single 404.html).
 * It shows both languages; the reader's own comes first via a small script.
 */
export default function GlobalNotFound() {
  const home = `${BASE_PATH}/`;
  const homeDe = `${BASE_PATH}/de/`;
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <main id="main" className="relative flex min-h-svh items-center overflow-hidden">
          <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
          <div className="container-page relative py-20">
            <a href={home} className="inline-flex min-h-11 items-center" aria-label="Md Alamgir Hossain, home page">
              <LogoMark size={28} />
            </a>
            <div className="relative mt-14 w-fit">
              <span aria-hidden="true" className="reticle [--reticle-color:var(--creative)] [--reticle-inset:-14px]" />
              <p className="font-mono text-sm text-creative">404, no detection</p>
            </div>
            <div className="mt-8 grid gap-12 md:grid-cols-2">
              <section lang="en" aria-labelledby="nf-en">
                <h1 id="nf-en" className="display-lg">This page does not exist.</h1>
                <p className="lede mt-5">The link may be old or mistyped. Everything on this site starts from the home page.</p>
                <a href={home} className="btn btn-primary mt-8">
                  Go to the home page
                </a>
              </section>
              <section lang="de" aria-labelledby="nf-de">
                <h2 id="nf-de" className="display-lg">Diese Seite gibt es nicht.</h2>
                <p className="lede mt-5">Der Link ist vielleicht veraltet oder vertippt. Alles auf dieser Website erreichen Sie über die Startseite.</p>
                <a href={homeDe} className="btn btn-ghost mt-8">
                  Zur Startseite
                </a>
              </section>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
