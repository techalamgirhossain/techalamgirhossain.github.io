# Design system

Tokens live in `app/globals.css` as CSS variables and are exposed to Tailwind
through `@theme inline` (`bg-bg`, `text-muted`, `border-line`, `text-qa` …).

## Colour

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | #080D16 | #FFFFFF | Page background |
| `--bg-2` | #0F172A | #F8FAFC | Alternate bands, footer |
| `--surface` | #131E30 | #FFFFFF | Cards (elevated surface) |
| `--card` | #162235 | #F1F5F9 | Chips, hover fills |
| `--fg` | #F8FAFC | #0F172A | Primary text |
| `--muted` | #94A3B8 | #475569 | Secondary text |
| `--line` | #253247 | #E2E8F0 | Borders |
| `--qa` | #60A5FA | #2563EB | Quality engineering, primary actions, focus |
| `--ai` | #A78BFA | #7C3AED | Artificial intelligence, the thesis |
| `--research` | #2DD4BF | #0F766E | Research, publications |
| `--creative` | #F59E0B | #B45309 | Creative Studio |

The light creative accent (#B45309) is not in the brief; it was chosen so
amber text passes 4.5:1 on white. Each accent belongs to one pillar and is
used only there. All text and control colours pass WCAG AA in both themes
(checked by axe on every page).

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
