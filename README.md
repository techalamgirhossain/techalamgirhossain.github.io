# Md Alamgir Hossain: portfolio

A static portfolio site built with Next.js (App Router, static export) and Tailwind CSS. It builds to plain HTML, CSS and JavaScript in `out/` and deploys free on Vercel, Netlify or GitHub Pages.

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
app/                         Pages (one folder per URL)
  page.tsx                   Home: hero, about, skills, projects, experience, contact
  projects/                  Project grid with Testing and AI/ML filter
  projects/shoplifting-detection/   Thesis case study
  research/                  Abstract, literature review, publications
  creative/                  "Beyond the code": stories, recitations, videos
  creative/stories/[slug]/   Reading page, one per Markdown file
  globals.css                Colours (light and dark), typography, shared styles
  sitemap.ts, robots.ts      Generated sitemap.xml and robots.txt
components/                  Reusable pieces. You should not need to edit these.
content/
  site.ts                    ALL structured content: edit this file
  stories/*.md               One Markdown file per story
lib/                         Markdown loading and path helpers
public/                      Images, CV and other files served as they are
```

## Fill in your details

Search the project for `TODO` to find every placeholder. The main ones, all in `content/site.ts`:

| What | Where |
|---|---|
| Your domain (for sitemap and social previews) | `site.url` |
| CV download | Put the PDF at `public/cv.pdf`, set `site.cvUrl` to `'/cv.pdf'` |
| GitHub, YouTube, blog links | `contact.github`, `contact.youtube`, `contact.blog` |
| Contact form delivery | `contact.formEndpoint` (see below) |
| Thesis metrics | `thesis.results` |
| Final thesis abstract and literature topics | `research` |

Empty values are safe. A link, button or player with an empty value is hidden or shown as "to be added" until you fill it in.

## Add or change content

### A project

Add a block to the `projects` list in `content/site.ts`:

```ts
{
  slug: 'api-test-suite',
  title: 'API regression suite',
  outcome: 'One line on what came out of it.',
  category: 'testing',            // 'testing' or 'aiml' (drives the filter)
  tags: ['Postman', 'Newman', 'CI/CD'],
  github: 'https://github.com/you/repo',   // '' hides the link
  demo: '',
  featured: true,                 // true also shows it on the home page
},
```

### A story

Add a Markdown file to `content/stories/`. The file name becomes the URL, so `content/stories/my-story.md` is published at `/creative/stories/my-story/`. Start the file with this header:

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
  title: 'Title of the piece',
  author: 'Name of the poet',
  language: 'Bengali',
  duration: '3:42',
  embed: { provider: 'youtube', id: 'VIDEO_ID' },   // the part after v= in the URL
  transcriptUrl: '',   // optional link to the text
},
```

For videos use `tools: 'What you made it with'` and `captions: true` if the video has captions. Players load only when a visitor presses play.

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
- The theme follows the visitor's system setting until they use the toggle. Fade-in is disabled when the visitor prefers reduced motion.
- Fonts are self-hosted, the portrait is served as WebP with a JPEG fallback, and images below the first screen load lazily.
- Add captions on YouTube for each video and a `transcriptUrl` for each recitation where you can.
