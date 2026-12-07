# Deployment

The current site keeps running until you decide to switch.

**Where the code is now:** branch `portfolio-v2` of
`techalamgirhossain/techalamgirhossain.github.io`. The live site deploys only
from `main`, so this branch changes nothing that visitors see. Pushes to the
branch run the CI workflow (lint, types, unit tests, build, link check,
Playwright, axe, Lighthouse).

To go live, open a pull request from `portfolio-v2` into `main` and merge it
once CI is green (step 3). To see a live preview first, do step 1.

## 1. Optional: preview in a separate repository

1. Create an empty repository on GitHub, for example `portfolio-v2`.
2. Push the `portfolio-v2` branch there as its `main`:
   ```bash
   git remote add preview https://github.com/techalamgirhossain/portfolio-v2.git
   git push preview portfolio-v2:main
   ```
4. In the repository: Settings › Pages › Source: **GitHub Actions**.
5. The Deploy workflow runs CI first, then publishes to
   `https://techalamgirhossain.github.io/portfolio-v2/`. Because the build has
   a base path, every page is `noindex` and `robots.txt` disallows crawling.

## 2. Review

Check the preview on your phone and computer, in both languages. Work
through `docs/content-inventory.md` and `docs/testing.md` (manual checklist).

## 3. Go live

On GitHub, open a pull request from `portfolio-v2` into `main` in
`techalamgirhossain.github.io`. Merge it once CI is green. The Deploy workflow then builds for the root
address (no base path, indexable) and publishes. The old site stays in the
repository history.

Keep these URLs working (already handled):
`/projects/shoplifting-detection/`, `/research/`, `/creative/`,
`/creative/storytelling/a-journey-by-rickshaw/` (redirects).

## 4. After launch

- Add the site to Google Search Console (URL-prefix property for
  `https://techalamgirhossain.github.io/`, verified with an HTML file in
  `public/` or a meta tag added through `metadata.verification` in
  `lib/seo/metadata.ts`), then submit `sitemap.xml`.
- Delete or archive the `portfolio-v2` preview repository.

## Large files

The videos are 93 MB and 70 MB, under GitHub's 100 MB file limit. Do not move
them to Git LFS: GitHub Pages does not serve LFS files when publishing from a
branch (the Actions workflow here would, but plain files are simpler).
