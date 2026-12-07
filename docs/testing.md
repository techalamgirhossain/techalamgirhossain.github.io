# Testing strategy

The site is a QA engineer's portfolio, so its own quality process is part of
the work on show.

## Layers

1. **Static checks**: ESLint with the Next.js core web vitals and TypeScript
   rules; `tsc` in strict mode with `noUncheckedIndexedAccess`.
2. **Unit tests** (`tests/unit`, Vitest): pure logic and content rules.
   - `i18n.test.ts`: identical key structure in both message files, no empty
     or placeholder strings, matching `{placeholders}`, path helpers
   - `projects.test.ts`: unpublished and planned projects never appear,
     filters and counts, card data, empty case-study sections hidden
   - `citations.test.ts`: IEEE, APA and BibTeX output, balanced braces
   - `content-integrity.test.ts`: both languages for every value, no
     placeholder text, no skill percentages, references resolve, https links,
     DOI format, date order, AI disclosure on creative work, referenced files
     exist, no secondary-school entries
   - `insights-seo-dates.test.ts`: note parsing, drafts, headings, metadata,
     hreflang, JSON-LD, date formatting
   - `components.test.tsx`: theme controls, copy button, command palette
     search, project card links
3. **End-to-end** (`tests/e2e`, Playwright against the static export served
   like GitHub Pages): navigation, language switching, theme persistence,
   filters, case studies, thesis tabs, citation copy, video loading, legacy
   redirect, CV downloads, email copy, keyboard paths, 404, console errors,
   responsive overflow at nine widths, touch target size.
4. **Accessibility** (`tests/accessibility`, axe-core): every page, both
   languages, both themes, plus open dialogs and a phone viewport, against
   WCAG 2.0, 2.1 and 2.2 A/AA and best practices.
5. **Links**: `scripts/check-links.mjs` checks every internal `href`, `src`,
   `srcset` and `#fragment` in the build, and with `--external` every
   outside link.
6. **Performance**: Lighthouse CI in GitHub Actions on four pages (targets
   reported as warnings; accessibility below 95 fails the job).

## Running

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run check:links
npm run test:e2e              # or PW_CHANNEL=chrome npm run test:e2e
npx playwright show-report    # HTML report of the last run
```

`npm run verify` runs all of them in order.

## Rules for changing tests

- Fix the site, not the expectation. A failing axe rule means a real barrier.
- Add a test when you add an interaction.
- Never mark a test as skipped to get a green build.

## Manual checklist before a release

- [ ] Keyboard only: reach and use every control on Home, Projects, the thesis
      page and Contact; focus is always visible
- [ ] Screen reader (VoiceOver on iOS/macOS or NVDA on Windows): headings,
      landmarks, the pipeline tabs, the command palette
- [ ] 200 % browser zoom and 320 px width: no clipped text
- [ ] Safari and Firefox on desktop, Safari on iPhone, Chrome on Android
- [ ] CV PDFs open and read correctly
- [ ] Share a page link in a messenger: the preview image and title look right
