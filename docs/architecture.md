# Architecture decisions

Short records of the decisions that shape the code, with the reason for each.

## 1. Static export on GitHub Pages

`output: 'export'`, `trailingSlash: true`, `images.unoptimized`. Every route
is pre-rendered at build time. GitHub Pages serves `/about/` from
`about/index.html` without redirects, and `404.html` for unknown paths.
Anything that needs a server (form handling, image optimisation on request,
redirects) is either done at build time or left out.

## 2. Two root layouts for two languages

`app/(en)/layout.tsx` renders `<html lang="en">`, `app/(de)/layout.tsx`
renders `<html lang="de">`. The previous site set `lang` with JavaScript after
load, so screen readers and search engines saw English on German pages. With
two root layouts the static HTML is correct. Switching languages is a full
page load, which is acceptable for a rare action.

Because there is no single root layout, the 404 page uses Next.js
`global-not-found.tsx` (enabled with `experimental.globalNotFound`). It shows
English and German side by side, since GitHub Pages has one `404.html`.

## 3. One view per page, shared by both languages

Each file under `app/` is a wrapper that passes a locale to a view in
`views/`. Dynamic routes share their `generateStaticParams`,
`generateMetadata` and page component through `views/routes.tsx`. Adding a
page to one language without the other is therefore hard to do by accident.

## 4. Typed content files instead of a CMS

Content is TypeScript (`content/`) with `{ en, de }` pairs, plus Markdown for
long texts and MDX for articles. Type checking catches a missing translation
or a misspelt field; `tests/unit/content-integrity.test.ts` enforces the
brief's rules (no placeholders, no skill percentages, references resolve,
images exist). No database or external service is involved.

Interface strings are JSON (`messages/`), typed from the English file, with a
parity test for German.

## 5. Engineering Notes appear only with content

The brief asks for an articles platform but forbids empty or fake sections.
Article routes are named `page.insights.tsx`. `next.config.ts` adds the
`insights.tsx` page extension only when `content/insights/` holds a published
note, so with no notes there is no route, no navigation entry and no sitemap
entry. The pipeline (front matter, reading time, table of contents, Shiki
highlighting, related notes, JSON-LD) is covered by unit tests using a
fixture and was verified with a fixture build.

## 6. Minimal client JavaScript

Server Components by default. Client components only where interaction needs
them: header menus, theme, command palette, copy buttons, project filter,
thesis pipeline tabs, video player, reading progress, back to top. Motion for
React is loaded only by the project filter and the pipeline (with
`LazyMotion`). Everything else animates with CSS, and all motion stops under
`prefers-reduced-motion`.

The projects page renders the full list on the server as the Suspense
fallback, so search engines and visitors without JavaScript see every
project; the filter enhances it.

## 7. Theme without a flash

An inline script in `<head>` reads the saved preference (guarded, because
storage can be unavailable) and sets `data-theme` before the first paint.
Without JavaScript the CSS follows `prefers-color-scheme`. Preference values:
system, light, dark.

## 8. Images prepared at build time

`next/image` cannot optimise on GitHub Pages, so `scripts/optimize-images.mjs`
produces AVIF, WebP and JPEG in the sizes the layout needs, from originals in
`assets/source/`. Images are served with explicit width and height (no layout
shift), lazy below the fold, and with `fetchpriority="high"` for the hero
portrait and the video poster.

## 9. Videos load on demand

The two story videos are 93 MB and 70 MB. The page shows a poster and a play
button; the `<video>` element is created only after a click. An end-to-end
test asserts that no MP4 is requested before that.

## 10. CV PDFs generated from the web CV

The CV download must match the site. `scripts/generate-cv.mjs` prints
`/resume/` and `/de/resume/` with the print stylesheet (A4, 11 pt body) to
PDF. The generated files are committed, so the deployed site does not depend
on a browser at build time.

## 11. Previous URLs keep working

The old thesis URL `/projects/shoplifting-detection/` is kept. The old story
URL `/creative/storytelling/a-journey-by-rickshaw/` (and its German version)
redirects with a meta refresh and a visible link, and is marked noindex.

## 12. Preview builds are not indexed

A build with a base path (a project site such as `/portfolio-v2/`) or with
`NEXT_PUBLIC_NOINDEX=true` sets `noindex` on every page and disallows
crawling in `robots.txt`, so a staging copy never competes with the live site.

## 13. Deployment only after CI

`deploy.yml` calls `ci.yml` as a reusable workflow and depends on it: lint,
type check, unit tests, dependency audit, build, static output validation,
internal link check, Playwright and axe. Any failure stops the deployment.
External links are checked too but only warn, because LinkedIn and IEEE block
automated requests.

## 14. Signature design element

A computer-vision bounding box (four corner brackets) is the one recurring
mark: it locks onto the portrait once on load, frames cards on hover and
outlines the contact email. It ties the visual identity to the thesis subject
without a stock AI motif. See `docs/design-system.md`.
