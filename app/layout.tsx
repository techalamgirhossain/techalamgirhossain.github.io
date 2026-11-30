import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/cormorant/index.css';
import '@fontsource-variable/cormorant/wght-italic.css';
import '@fontsource-variable/source-sans-3/index.css';
import '@fontsource-variable/source-serif-4/index.css';
import '@fontsource-variable/literata/index.css';
import '@fontsource-variable/noto-serif-bengali/index.css';
import './globals.css';
import { site } from '@/content/site';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RevealObserver from '@/components/RevealObserver';
import SkipLink from '@/components/SkipLink';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.role.en}`,
    template: `%s | ${site.name}`,
  },
  description: site.description.en,
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f7f6' },
    { media: '(prefers-color-scheme: dark)', color: '#11131a' },
  ],
};

/**
 * Runs before first paint: sets the page language from the URL (/de/ is
 * German) and marks the page as JS-enabled. Light and dark follow the system
 * setting in CSS; the old saved theme from the removed toggle is cleared.
 */
const headScript = `(function(){var r=document.documentElement;r.classList.add('js');if(/(^|\\/)de(\\/|$)/.test(location.pathname))r.lang='de';try{localStorage.removeItem('theme');}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body>
        <SkipLink />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
