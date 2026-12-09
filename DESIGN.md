# Design

## Visual theme
Charcoal and champagne gold, taken from the logo. A charcoal canvas with warm off-white text; silver-grey for secondary type; champagne gold for accents (buttons, the hero's "Software", key words, rules, the globe's markers). Bold sections (home outcomes, the About "Our Approach" pinned scroll, the featured industry, the CTA, the preloader) sit on a deeper near-black. Alternate sections use a slightly lifted charcoal surface.

## Color
Tokens live in `app/globals.css` (`@theme`). Use the token classes, never raw hex values, in components. Note the role names predate the dark palette: `ink` is now the light text colour, and solid dark sections use `deep`.

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `canvas` | `#0f1114` | Page base | — |
| `surface` | `#171a1f` | `theme="light"` sections, menus | — |
| `deep` | `#08090b` | `theme="ink"` sections, CTA, preloader | — |
| `line` | `#272b32` | Hairlines | — |
| `ink` | `#ecebe7` | Text, and `ink/10`-style tints and borders | 16:1 on canvas |
| `ink-soft` | `#0b0c0e` | Footer | — |
| `ink-muted` | `#a0a4ab` | Secondary text | 7.6:1 on canvas |
| `paper` | `#ecebe7` | Text on deep sections | — |
| `accent` | `#d2b175` | Gold fills: buttons, badges, active chips | — |
| `accent-ink` | `#d8ba80` | Gold text, lines, dots | 9.9:1 on canvas |
| `on-accent` | `#0f1114` | Text on gold fills | — |
| `brand` | `#e8d3a6` | Light champagne: primary-button hover fill | — |
| `brand-bright` | `#d8ba80` | Gold on deep sections | — |

Rule of thumb: `bg-accent` for fills, `text-accent-ink` / `border-accent-ink` for text, lines and dots. `bg-metal` is a brushed-metal gradient for thin accent bars; it follows accent-ink, so it reads as polished gold. Errors use `red-400`.

## Typography
- Body: JetBrains Mono (`font-mono`).
- Display: Geist Mono (`font-display`), tracking ≥ -0.04em.
- `text-wrap: balance` on h1–h3; `text-wrap: pretty` on prose.

## Logo
Source: the client's "NHS Logo.png" (silver and champagne-gold lettering on a dark panel). The panel is keyed out to transparency against the charcoal, so the logo only works on dark backgrounds.
- `public/brand/nhs-logo-gold-v2.webp`: lockup without the tagline, used in the nav.
- `public/brand/nhs-lockup-gold-v2.webp|png`: lockup with "Built around you. Driven by results.", used in the footer, the OG image and the JSON-LD.
- `app/icon.png` and `app/apple-icon.png`: the NH mark on a charcoal square.
- When a logo file changes, give it a new filename, because the image optimiser caches by URL.

## Motion
- Hero: a brushed-gold underline sweeps under "Software" (GSAP scaleX, expo.out, at 0.75s into the entrance timeline).
- Everything else is unchanged from the original build: preloader counter, Lenis plus GSAP ScrollTrigger, the pinned horizontal method section, the curved clip-path section wipes, SplitText reveals and the magnetic links. All of it respects reduced motion.
