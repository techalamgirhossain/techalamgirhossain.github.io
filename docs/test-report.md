# Test report

Run on 7 December 2026 (Europe/Berlin), on the build in this package.
Environment: Linux, Node.js 22.23, Next.js 16.5.0 (Turbopack), Google Chrome
for Testing 158 (Playwright `chrome` channel), Lighthouse 12.8.2.

Raw output is in `reports/` (`unit-tests.txt`, `unit-junit.xml`,
`e2e-tests.txt`, `playwright-results.json`, `link-check.txt`,
`build-log.txt`, `lighthouse/*.html` and `*.json`, `screenshots/`).

## Summary

| Check | Result |
|---|---|
| ESLint | 0 errors, 0 warnings |
| TypeScript (`tsc --noEmit`, strict) | 0 errors |
| Unit tests (Vitest) | 67 passed, 0 failed, 6 files |
| Production build | 35 HTML files: 16 pages per language (15 pages and one legacy redirect) plus the 404 page (written by Next.js as `404.html`, `404/` and `_not-found/`), sitemap.xml, robots.txt |
| Broken-link check | 2,224 internal references in 35 files, 0 broken |
| Playwright end-to-end | 38 passed (35 desktop, 3 on a Pixel 7 profile) |
| Responsive | 11 passed (9 widths × 9 pages without horizontal overflow, touch targets, hero at 320 px) |
| axe-core accessibility | 64 passed, 0 violations (60 page scans: 15 pages × 2 languages × 2 themes; plus palette dialog, mobile menu dialog, 404, home at 390 px) |
| Playwright total | 113 passed, 0 failed, 0 flaky, 3 min 17 s |
| External links | 7 unique links; not checked from this environment (outbound requests are blocked here). CI checks them on GitHub and reports blocked sites as warnings. |

## Lighthouse

Measured against the static export served locally with gzip (as GitHub Pages
serves it), one run per page. Mobile uses Lighthouse's default simulated
slow-4G phone with a 4× slower CPU; desktop uses the desktop preset.

| Device | Page | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|---|
| desktop | `/` | 100 | 100 | 100 | 100 | 0.3 s | 0.7 s | 10 ms | 0 |
| desktop | `/creative/a-journey-by-rickshaw/` | 100 | 100 | 100 | 100 | 0.4 s | 0.8 s | 0 ms | 0 |
| desktop | `/de/projects/` | 100 | 100 | 100 | 100 | 0.3 s | 0.7 s | 30 ms | 0 |
| desktop | `/de/research/` | 100 | 100 | 100 | 100 | 0.3 s | 0.6 s | 10 ms | 0 |
| desktop | `/projects/shoplifting-detection/` | 100 | 100 | 100 | 100 | 0.3 s | 0.7 s | 0 ms | 0 |
| mobile | `/` | 94 | 100 | 100 | 100 | 1.2 s | 3.1 s | 80 ms | 0 |
| mobile | `/creative/a-journey-by-rickshaw/` | 87 | 100 | 100 | 100 | 1.5 s | 3.9 s | 80 ms | 0 |
| mobile | `/de/projects/` | 95 | 100 | 100 | 100 | 1.2 s | 2.6 s | 170 ms | 0 |
| mobile | `/de/research/` | 98 | 100 | 100 | 100 | 1.2 s | 2.3 s | 80 ms | 0 |
| mobile | `/projects/shoplifting-detection/` | 93 | 100 | 100 | 100 | 1.2 s | 3.1 s | 80 ms | 0 |

Against the targets in the brief:

- Accessibility, best practices and SEO: 100 everywhere (target 95+). Met.
- Performance: 100 on desktop. On simulated mobile 87 to 98; three of five
  pages are below 95. Not met on mobile.
- LCP ≤ 2.5 s: met on desktop (0.6 to 0.8 s). On simulated mobile only
  `/de/research/` is under 2.5 s; the others are 2.6 to 3.9 s.
- CLS ≤ 0.1: 0 on every page. Met.
- INP: not measurable in a lab run. Total blocking time, the lab proxy, is
  0 to 170 ms.

Why mobile LCP is higher: in the browser trace the largest paint happens at
the same moment as the first paint (about 0.18 s locally). Lighthouse's
simulation then adds the JavaScript that finished before that moment (the
React and Next.js runtime, about 120 KB compressed) to the critical path.
Measured with real (DevTools) throttling instead of simulation, LCP was
1.7 to 1.8 s on the home, thesis and research pages and 3.2 s on the story
page, whose largest element is the video poster. Field data from real
visitors (Search Console) will be the reliable number after launch.

Next steps if mobile scores matter: trim the server-component payload on the
home page, serve a smaller poster to phones on the story page, or move the
command palette into a lazily loaded chunk.

## Manual and visual checks

Done during development, by inspecting screenshots and page output:

- Home, projects, thesis, publication, creative, résumé, contact, 404 in dark
  and light at 1440 px and 390 px (`reports/screenshots/`)
- CV PDFs in both languages: two A4 pages each, text selectable, tagged PDF
- Open Graph images in both languages
- An Engineering Note built from the test fixture: listing, article page,
  table of contents and code highlighting render correctly (fixture removed
  afterwards)
- `<html lang>` is `en` on English pages and `de` on German pages in the
  static HTML
- Canonical and hreflang tags on every page

Not done, and worth doing before launch:

- A pass with a real screen reader (VoiceOver or NVDA)
- Testing on physical iOS and Android devices and in Safari and Firefox
  (the automated runs use Chromium)
- External link check (runs in CI on GitHub)
