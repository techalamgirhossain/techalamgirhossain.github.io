# Md Alamgir Hossain: portfolio

A bilingual (English and German) static portfolio site built with Next.js (App Router, static export) and Tailwind CSS. English pages are at `/`, German pages at `/de/`, and the "English / Deutsch" switch in the header links to the same page in the other language. It builds to plain HTML, CSS and JavaScript in `out/` and deploys free on Vercel, Netlify or GitHub Pages.

## Setup

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000, reloads as you edit
npm run build      # writes the static site to out/
npm run preview    # serves out/ locally to check the production build
```

## Folder structure

```
app/                         Pages (one folder per URL). Each page.tsx is a thin
                             wrapper that picks the language and renders a view.
  de/                        The same pages in German
  page.tsx                   Home: hero, about, skills, projects, experience, contact
  projects/                  Project grid with Testing and AI/ML filter
  projects/shoplifting-detection/   Thesis case study
  research/                  Abstract, literature review, publications
  creative/                  "Beyond the code": storytelling, recitations, videos
  creative/stories/[slug]/   Reading page, one per Markdown file
  globals.css                Colours (light and dark), typography, shared styles
  sitemap.ts, robots.ts      Generated sitemap.xml and robots.txt
views/                       Page layouts shared by both languages
components/                  Reusable pieces. You should not need to edit these.
content/
  site.ts                    ALL structured content, in English and German: edit this file
  stories/*.md               One Markdown file per story
  storytelling/*.{en,de}.md  Translations shown under the Storytelling videos
lib/
  i18n.ts                    Fixed interface labels (buttons, headings) in both languages
  meta.ts, stories.ts        Page metadata and Markdown loading
public/                      Images, CV and other files served as they are
```

## Fill in your details

Search the project for `TODO` to find every placeholder. The main ones, all in `content/site.ts`:

| What | Where |
|---|---|
| Your domain (for sitemap and social previews) | `site.url` |
| CV download | Put the PDF at `public/cv.pdf`, set `site.cvUrl` to `'/cv.pdf'`. Optional German CV: `public/cv-de.pdf` and `site.cvUrlDe` |
| GitHub, YouTube, blog links | `contact.github`, `contact.youtube`, `contact.blog` |
| Google Scholar profile (footer, contact section and Research page) | `contact.scholar` |
| Contact form delivery | `contact.formEndpoint` (see below) |
| Thesis metrics | `thesis.results` |
| Final thesis abstract and literature topics | `research` |

Empty values are safe. A link, button or player with an empty value is hidden or shown as "to be added" until you fill it in.

## Add or change content

Every visible text in `content/site.ts` has an English and a German version:

```ts
title: { en: 'Test automation for web applications', de: 'Testautomatisierung für Webanwendungen' },
```

Change both when you edit a text. The fixed labels of the site (navigation, buttons, section headings) are in `lib/i18n.ts`.

### A project

Add a block to the `projects` list in `content/site.ts`:

```ts
{
  slug: 'api-test-suite',
  title: { en: 'API regression suite', de: 'API-Regressionstests' },
  outcome: { en: 'One line on what came out of it.', de: 'Ein Satz zum Ergebnis.' },
  category: 'testing',            // 'testing' or 'aiml' (drives the filter)
  tags: { en: ['Postman', 'CI/CD'], de: ['Postman', 'CI/CD'] },
  github: 'https://github.com/you/repo',   // '' hides the link
  demo: '',
  featured: true,                 // true also shows it on the home page
},
```

### A story

The creative page no longer has a tab for written stories, and the home page no longer shows a story teaser. Story pages are still built from `content/stories/` and can be linked directly; they are left out of the sitemap.

Add a Markdown file to `content/stories/`. The file name becomes the URL, so `content/stories/my-story.md` is published at `/creative/stories/my-story/` and `/de/creative/stories/my-story/`. A story is shown in the language it is written in on both versions of the site; only the page around it changes language. Start the file with this header:

```md
---
title: My story
date: 2026-12-01
genre: Short fiction
language: en            # en, bn or de. Bengali text gets the Bengali reading font.
teaser: One or two sentences shown on the card.
cover: /images/stories/my-cover.jpg     # file in public/images/stories/
coverAlt: Describe the cover image
featured: true          # shows this story as the teaser on the home page
---

The story text starts here, in ordinary Markdown.
```

Reading time is calculated from the text. Delete `sample: true` (or the sample file) once you publish your own.

### A recitation or video

Upload it to YouTube or Vimeo, then add an entry to `recitations` or `videos` in `content/site.ts`:

```ts
{
  title: { en: 'Title of the piece', de: 'Titel des Stücks' },
  author: { en: 'Name of the poet', de: 'Name des Dichters' },
  language: { en: 'Bengali', de: 'Bengalisch' },
  duration: '3:42',
  embed: { provider: 'youtube', id: 'VIDEO_ID' },   // the part after v= in the URL
  transcriptUrl: '',   // optional link to the text
},
```

For videos use `tools: { en: 'What you made it with', de: 'Womit es erstellt wurde' }` and `captions: true` if the video has captions. Players load only when a visitor presses play.

A video can also be stored on the site itself instead of YouTube or Vimeo. Put the MP4 (under 100 MB, GitHub's file limit) and a still image in `public/videos/`, then use:

```ts
{
  slug: 'my-video',               // link: /creative/#my-video
  title: { en: 'Title', de: 'Titel' },
  duration: '3:00',
  tools: { en: '', de: '' },      // empty hides the "Made with" line
  embed: { provider: 'file', id: '/videos/my-video.mp4', poster: '/videos/my-video-poster.jpg' },
  captions: false,
  description: { en: ['Paragraph one', 'Paragraph two'], de: ['Absatz eins', 'Absatz zwei'] },
  featured: true,                 // also shows the video on the home page
},
```

### A story told on video (Storytelling tab)

The first tab of the creative page lists stories told on video, numbered, as "1. Title (duration)". The title opens the story's own page at `/creative/storytelling/<slug>/`, with the video first and the translation below it as a book: covers, pages that turn with a page sound (made in the browser, no audio file), and a "Read as plain text" switch. The pages are laid out to fit the screen, one page at a time on phones. Add an entry to `storytelling` in `content/site.ts` (title, original title, duration, video file, narration language, date written, credit), put the MP4 (under 100 MB) and a still in `public/videos/`, and add the translations as Markdown files named after the slug:

```
content/storytelling/a-journey-by-rickshaw.en.md
content/storytelling/a-journey-by-rickshaw.de.md
```

Each page shows the translation in its own language, with a button to switch to the other one. The reading time is calculated from the text. A line break inside a paragraph is kept. Translations are set in Literata, a typeface made for long reading on screens.

### Skills, experience, education

Edit the `skills`, `experience`, `education` and `certifications` lists in `content/site.ts`.

### Colours and fonts

Colours are CSS variables at the top of `app/globals.css`, with one set for light mode and one for dark. Fonts are set in `tailwind.config.js`.

## Contact form

A static site has no server, so the form needs a form service:

1. Create a free form at https://formspree.io.
2. Paste its endpoint into `contact.formEndpoint` in `content/site.ts`.

Until then, the form opens the visitor's email app with their message filled in.

## Deploy

**Vercel:** push the project to GitHub, import the repository at vercel.com, and accept the defaults.

**Netlify:** import the repository, set the build command to `npm run build` and the publish directory to `out`.

**GitHub Pages:** the workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`. In the repository, open Settings, then Pages, and set Source to "GitHub Actions". A repository named `username.github.io` is served at `https://username.github.io`; any other repository name is served at `https://username.github.io/repository-name`. The workflow detects which one applies.

After deploying, set `site.url` in `content/site.ts` to the live address and deploy again so the sitemap and social previews point to the right place.

## Accessibility and performance

- Semantic landmarks, a skip link, visible keyboard focus, and labelled controls throughout.
- Colour pairs meet WCAG AA contrast in both themes. Gold is used for text only in its darker (light mode) or lighter (dark mode) variant.
- Light and dark follow the visitor's system setting automatically and switch when it changes. There is no manual toggle. Fade-in is disabled when the visitor prefers reduced motion.
- Fonts are self-hosted, the portrait is served as WebP with a JPEG fallback, and images below the first screen load lazily.
- Add captions on YouTube for each video and a `transcriptUrl` for each recitation where you can.
