# Alamgir Portfolio V2.0

**Engineering Reliability. Exploring Intelligence.**

The personal website of Md Alamgir Hossain, Software QA & Test Automation
Engineer and Applied AI Researcher. A new codebase, built from scratch; the
previous site (techalamgirhossain.github.io) was used only as the source of
verified facts and media.

- English at `/`, German at `/de/`, every page in both languages
- Dark, light and system themes
- Static export for GitHub Pages: no server, no database, no tracking
- Tested on every change: 67 unit tests, 113 Playwright tests including
  axe-core scans of every page in both languages and both themes

## Contents

1. [Technology](#technology)
2. [Getting started](#getting-started)
3. [Commands](#commands)
4. [Project structure](#project-structure)
5. [Editing content](#editing-content)
6. [Testing](#testing)
7. [Deployment](#deployment)
8. [Known limitations](#known-limitations)
9. [Further documentation](#further-documentation)

## Technology

| Area | Choice |
|---|---|
| Framework | Next.js 16.5 (App Router, `output: 'export'`), React 19.3 |
| Language | TypeScript 6, strict mode plus `noUncheckedIndexedAccess` |
| Styling | Tailwind CSS 4.3 with design tokens as CSS variables (`app/globals.css`) |
| Motion | Motion for React 15 (project filter and thesis pipeline only), CSS for the rest |
| Icons | Lucide |
| Articles | MDX compiled at build time, Shiki highlighting (no highlighter shipped to the browser) |
| Fonts | Space Grotesk, Inter, JetBrains Mono, Literata, self-hosted through `next/font/local` |
| Unit tests | Vitest 5, Testing Library, jsdom |
| End-to-end | Playwright 1.65 |
| Accessibility | axe-core via `@axe-core/playwright` |
| CI/CD | GitHub Actions: CI on every branch and pull request, deploy to Pages from `main` only after CI passes |

All dependency versions are pinned exactly (`.npmrc` sets `save-exact`).

## Getting started

Requires Node.js 22 (see `.nvmrc`).

```bash
npm ci
npm run dev            # http://localhost:3000
```

The two story videos (93 MB and 70 MB) are in `public/videos/` in the
repository. The zip package leaves them out; if they are missing, copy them
from the `main` branch of techalamgirhossain.github.io.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Static export to `out/` |
| `npm run preview` | Serves `out/` like GitHub Pages does (gzip, 404.html, trailing slashes) on port 4173 |
| `npm run lint` | ESLint (Next.js core web vitals and TypeScript rules) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Vitest unit tests |
| `npm run test:e2e` | Playwright end-to-end, responsive and axe tests against `out/` (build first) |
| `npm run check:links` | Broken-link check of `out/` (add `--external` via `node scripts/check-links.mjs out --external`) |
| `npm run verify` | Everything above in order |
| `npm run generate:images` | Rebuilds AVIF/WebP/JPEG sizes from `assets/source/` |
| `npm run generate:og` | Renders the Open Graph images in `public/og/` |
| `npm run generate:cv` | Prints `/resume/` and `/de/resume/` to the CV PDFs (needs `npm run preview` running) |

Without Playwright's own browser installed you can use an existing Chrome:
`PW_CHANNEL=chrome npm run test:e2e`. The generator scripts use the `chrome`
channel by default; set `CHROME_PATH` to point them at another binary.

## Project structure

```
app/
  (en)/                 English pages; their layout is a root layout with lang="en"
  (de)/de/              German pages; root layout with lang="de"
  global-not-found.tsx  The bilingual 404 page (out/404.html)
  globals.css           Design tokens, components, print styles
  sitemap.ts, robots.ts
components/
  layout/               Root document, header, footer
  navigation/           Language link
  interactive/          Client components: theme, command palette, copy, video, citation, progress
  projects/             Project card, filter, thumbnail diagrams
  research/             Publication entry, thesis pipeline
  sections/             Portrait, hero background, skill matrix, contact call to action
  ui/                   Logo, primitives (headings, breadcrumbs, badges), table of contents
content/
  profile/              Profile, contact, languages, certifications, education, skills
  experience/           Career entries
  projects/             Projects and case studies, the thesis page, a template for new projects
  publications/         Publications with verified metadata
  creative/             Creative Studio works and story translations (Markdown)
  insights/             Engineering Notes (MDX); empty, so the section is not built
  legal/                Privacy policy text
lib/
  i18n/                 Locales, typed messages, path helpers
  content/              Content queries, citations, cards, insights loader
  seo/                  Metadata, JSON-LD, route list
  utils/                Dates
messages/en.json, de.json   Interface text
views/                  Page layouts shared by both languages, and route definitions
public/                 Images, icons, Open Graph images, CV PDFs, videos
assets/source/          Original images that the optimised versions are made from
scripts/                Static server, image, OG and CV generators, link checker, screenshots
tests/
  unit/                 Vitest
  e2e/                  Playwright
  accessibility/        axe-core
  fixtures/             Test-only content (an example Engineering Note)
docs/                   Architecture, content inventory, testing, deployment, legal notice template
.github/workflows/      ci.yml, deploy.yml
```

Each page file in `app/` is a two-line wrapper. The page itself lives in
`views/`, so English and German cannot drift apart.

## Editing content

All facts live in typed files under `content/`; every visible text has an
English and a German version:

```ts
title: { en: 'Test automation for web applications', de: 'Testautomatisierung für Webanwendungen' },
```

The type checker and `tests/unit/content-integrity.test.ts` refuse missing
translations, placeholder text, skill percentages, dangling project
references and missing image files.

- **A project:** copy `content/projects/_template.ts` into
  `content/projects/projects.ts`. Keep `published: false` until the work and
  its links exist. Case-study sections without text are not shown.
- **Thesis results:** fill `metrics[].value` in `content/projects/thesis.ts`
  and update each pipeline stage's `status`. Until then the page says
  "Evaluation pending".
- **An Engineering Note:** add an `.mdx` file to `content/insights/` (format in
  `content/insights/README.md`). The section, its navigation entry and its
  sitemap entries appear with the first published note.
- **A video:** put the MP4 in `public/videos/`, its poster in
  `assets/source/`, add it to `scripts/optimize-images.mjs` and to
  `content/creative/creative.ts`, then `npm run generate:images`.
- **Interface text:** `messages/en.json` and `messages/de.json` (a unit test
  checks that both have the same keys).
- **CV PDFs:** generated from the web CV so they always match the site. After
  changing experience or skills: `npm run build`, `npm run preview`, then
  `npm run generate:cv` and build again. To use your own PDFs instead, replace
  the files in `public/documents/` with the same names.

## Testing

| Suite | Count | What it covers |
|---|---|---|
| Unit (Vitest) | 67 | i18n parity and paths, project selection and filtering, citations (IEEE, APA, BibTeX), content integrity rules, Engineering Notes parsing, metadata and JSON-LD, dates, theme controls, copy button, command palette search, project card |
| End-to-end (Playwright) | 38 | Home, navigation, More menu, mobile menu, breadcrumbs, language switching, hreflang, theme persistence and no-JS fallback, project filters (click and URL), every case study, thesis tabs with keyboard, pending metrics, citation copy, video click-to-play, legacy redirect, CV PDFs, email copy, skip link, Ctrl+K palette, Tab order, 404, console errors |
| Responsive | 11 | No horizontal overflow on 9 pages at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 px; 44 px touch targets; hero fits at 320 px |
| Accessibility (axe-core) | 64 | 15 pages × 2 languages × 2 themes, plus the open command palette, the open mobile menu, the 404 page and the home page at 390 px, against WCAG 2.0/2.1/2.2 A and AA plus best practices |

Results of the last run are in `docs/test-report.md`. Details and the manual
checklist are in `docs/testing.md`.

## Deployment

See `docs/deployment.md`. In short:

1. Create a new repository (for example `portfolio-v2`) and push this code.
   In Settings › Pages, choose "GitHub Actions". The site is published at
   `https://techalamgirhossain.github.io/portfolio-v2/` as a no-index preview,
   while the current site stays untouched.
2. When you are happy, move this code into
   `techalamgirhossain.github.io` (a new branch, then merge into `main`).
   The deploy workflow builds for the root address and publishes only if CI
   passes.

## Known limitations

- **Mobile Lighthouse performance** is 87 to 98 under Lighthouse's simulated
  slow-4G phone (desktop: 100 on every page measured). The largest remaining
  cost is the React and Next.js runtime plus the server-component payload in
  each page. See `docs/test-report.md`.
- **No contact form.** GitHub Pages has no server. The contact page offers the
  email address, a copy button and a mail link instead of a form that would
  have to fake sending.
- **Legal notice (Impressum)** is not published: it needs a postal address. A
  template is in `docs/legal-notice-template.md`.
- **Engineering Notes** has no articles yet, so it is not built. The pipeline
  is tested with a fixture.
- **Thesis evaluation** values are pending until December 2026.
- Items that need your confirmation are listed in `docs/content-inventory.md`.

## Further documentation

- `docs/architecture.md`: decisions and the reasons for them
- `docs/content-inventory.md`: where every fact came from, what changed, what needs confirmation
- `docs/design-system.md`: colours, type, layout, the logo
- `docs/testing.md`: strategy, how to run, manual checks
- `docs/test-report.md`: results of the last run
- `docs/deployment.md`: preview and go-live steps
- `docs/legal-notice-template.md`: Impressum template
