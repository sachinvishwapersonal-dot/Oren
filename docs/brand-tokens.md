# Oren Brand Tokens

Monochrome editorial system (Venturi-parity) implemented in `src/app/globals.css`
under `@theme` / `:root`. The earlier Silver Garnet teal/beige layers are
retired — do not reintroduce them.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| Canvas (`--color-paper`) | `#FFFFFF` | Primary page background, alternating editorial sections |
| Studio surface (`--color-mist`) | `#F3F3F3` | Secondary light surfaces, product tiles, stat boxes |
| Dark surface (`--color-signal-dark`) | `#000000` | Deepest dark sections |
| Dark surface (`--color-ink` sections) | `#111111` | Dark banners, primary black buttons |
| Primary ink (`--color-ink`) | `#111111` | Headings, primary copy, icons |
| Muted ink (`--color-graphite`, `--color-ink-soft`) | `#5A5A5A` | Secondary descriptions, captions, spec labels |
| Hairline (`--color-line`) | `#DEDEDE` | Section dividers, table rows, accordion borders |
| Silver (`--color-silver`) | `#E5E5E5` | Light hover fills |
| Primary action (`--color-signal`) | `#111111` | Primary buttons, focus ring, text selection |
| Tart-cherry micro-accent | `#B3263E` | Reserved strictly for the formula micro-pill, favicon dot, and OG pack stripe — never buttons or page accents |

## Typography

Local sans stack only — `--font-sans`/`--font-mono` resolve to
`var(--font-inter)` with system fallbacks. **Do not reintroduce
`next/font/google`**: the offline static build cannot fetch Google Fonts.

| Role | Setting |
| --- | --- |
| Display headings | Light (`font-light`, 300), `tracking-[-0.03em]`, `leading-[1.08]`; `font-medium` only on an emphasized phrase |
| Body | Regular 400, `leading-6/7` for copy blocks |
| Labels / eyebrows | 11–13px uppercase, `tracking-[0.08em]`–`[0.14em]` |

## Layout & shape

| Rule | Value |
| --- | --- |
| Container | `max-w-[1425px] px-5 md:px-10` (`Container` in `src/components/ui/primitives.tsx`) |
| Section marker | `Eyebrow`: 9×9px square (`rounded-[2px]`) + uppercase tracked label |
| Buttons (manual CTAs) | `rounded-[3px]`, `h-[42px]`–`h-[46px]`, 11px uppercase `tracking-[0.12em]`–`[0.14em]`; white-on-dark `bg-white text-[#111111]`, black-on-white `bg-[#111111] text-white` |
| `ButtonLink` primitive | `button-shape` (square, `src/app/globals.css`) + variant fills; prefer manual rounded CTAs for new blocks |
| Inner-page header clearance | `pt-28 md:pt-32` on `<main>` (fixed floating header) |

## Icons

All icons in `src/components/ui/icons.tsx` share `IconBase`: 24×24 viewBox,
`stroke="currentColor"`, **`strokeWidth={1.5}`**, round caps/joins,
`aria-hidden="true"`. Size is passed per call (`size` prop).

## Implementation notes

- Tokens live in `src/app/globals.css`; `layout.tsx` sets metadata, viewport
  theme colour `#111111`, skip-link, Organization/WebSite JSON-LD.
- Pricing is never displayed: `formatPrice()` returns `"Coming soon"` and every
  product surface shows a monochrome `Coming soon` badge.
- Favicon (`src/app/icon.svg`) and OG image (`public/og-image.svg`) use `#111111`
  ink; `#B3263E` appears only as the tart-cherry dot/stripe.
