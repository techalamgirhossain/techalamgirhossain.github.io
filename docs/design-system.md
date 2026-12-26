# Design system

Tokens live in `app/globals.css` as CSS variables and are exposed to Tailwind
through `@theme inline` (`bg-bg`, `text-muted`, `border-line`, `text-qa` …).

## Colour

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | #130003 | #FFFFFF | Page background |
| `--bg-2` | #1C0005 | #FFF6F6 | Alternate bands, footer |
| `--surface` | #250008 | #FFFFFF | Cards (elevated surface) |
| `--card` | #32000B | #FFECEE | Chips, hover fills |
| `--fg` | #FFF5F5 | #240006 | Primary text |
| `--muted` | #E2ABB0 | #6E4449 | Secondary text |
| `--line` | #4D0A14 | #F6D6D9 | Borders |
| `--neon` | #FF1928 | #FF1928 | The brand red: large display type and light only |
| `--qa` | #FF3D4B | #DC0A1E | Quality engineering, primary actions, focus |
| `--ai` | #FF858D | #960014 | Artificial intelligence, the thesis |
| `--research` | #FFB3B8 | #7D1F2B | Research, publications |
| `--creative` | #FF7FB0 | #C0195A | Creative Studio |
| `--sea` | #8C000E | #DC0A1E | The water: credentials band, contact section |

Neon red (#FF1928) reaches only 3.8:1 on white, so it is used for large type.
Small text and buttons use `--qa`, which passes 4.5:1. The four accents belong
to one red family and each stays with its own pillar; they are never the only
way to tell two things apart. All text and control colours pass WCAG AA in
both themes (checked by axe on every page).

## Water

`Waterline` (three drifting wave sheets) and `LightRays` live in
`components/sections/Sea.tsx`. `.sea` re-maps the colour tokens for a section in
the red water (white type), `.deep` does the same for the dark red thesis
section in both themes. The hero spark falls once every nine seconds on large
screens. All of it is CSS and rests with reduced motion.

## Type

| Role | Typeface | Notes |
|---|---|---|
| Display | Space Grotesk (variable) | Headings, the brand statement, the name |
| Body | Inter (variable) | 17 px base, line height 1.65 |
| Technical | JetBrains Mono (variable) | Code, pipeline tools, dates, track labels |
| Reading | Literata (variable) | Creative Studio stories, for long reading |

Sizes use `clamp()`: `.display-xl` 41.6 to 78 px, `.display-lg` 36 to 64 px,
`.heading-2` 30 to 48 px. Body lines are kept under about 70 characters.

## Layout

- Content width up to 1440 px, side padding `clamp(1.25rem, 4vw, 3rem)`
- `.grid-12`: 4 columns on phones, 12 from 768 px
- Section spacing `clamp(4rem, 9vw, 8rem)`
- Radii by hierarchy: 999 px for buttons and chips, 12 to 16 px for small
  panels, 20 px for cards
- Borders rather than shadows; one soft shadow for floating elements (menus,
  dialog, back-to-top)

## The detection frame

`.reticle` draws four corner brackets with CSS gradients. Variables:
`--reticle-color`, `--reticle-size`, `--reticle-inset`. Used on the portrait
(with the `person 01` label and a one-time lock-on animation), on cards with
`.frame-hover`, around the contact email, on the 404 page.

## Logo

`AH.`: an A and an H that share one crossbar, with a square full stop in the
quality accent. Drawn with strokes on a 40 × 32 grid, so it holds up from 16 px
upward.

- `components/ui/Logo.tsx`: inline SVG, follows the text colour
- `public/icons/logo.svg` (for light backgrounds), `logo-light.svg` (for dark)
- `public/icons/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`,
  `icon-192.png`, `icon-512.png`
- `public/og/og-en.png`, `og-de.png`: 1200 × 630 social preview images
  (`npm run generate:og`)

## Motion

One orchestrated moment: the portrait frame locks on after load. Everything
else is a response to an action (menus, filter pill, pipeline tab, card
frames on hover). The hero trails drift very slowly. All of it is disabled
with `prefers-reduced-motion: reduce`.
