# Oren Storefront — UI Review

**Audited:** 2026-12-12
**Baseline:** Abstract 6-pillar standards + `docs/brand-tokens.md` (Silver Garnet) as brand reference
**Screenshots:** Captured — homepage desktop (viewport + full page), homepage mobile (viewport + full page), PDP, collection, cart, contact
**Interaction captures:** Off — interaction findings are code-derived; console errors: 0

---

## Pillar Scores

| Pillar | Score | Key Finding |
|--------|-------|-------------|
| 1. Copywriting | 3/4 | Distinct, specific brand voice; "Coming soon" repeated ~10× dilutes it |
| 2. Visuals | 2/4 | **BLOCKER:** hero shows another brand's bottle ("MOTION POWER UP") in orange |
| 3. Color | 2/4 | Brand tokens documented but not implemented; scattered hardcoded hex + stray orange/green |
| 4. Typography | 3/4 | Coherent Inter system, but 10–11px metadata text is too small and weight variants are excessive |
| 5. Spacing | 3/4 | Consistent section rhythm and container, but many one-off arbitrary values |
| 6. Experience Design | 3/4 | Strong empty/error/success/a11y coverage; purchase flow intentionally inert pre-launch |

**Overall: 16/24**

---

## Top 3 Priority Fixes

1. **Replace the hero photograph** (`src/components/home/hero-showcase.tsx:5`) — the default `/images/hero/hero-custom.jpg` shows a *MOTION POWER UP* supplement bottle with orange branding, which visually advertises a different product and breaks the Silver Garnet palette. On-brand alternatives already exist: `hero-desktop.jpg` (Oren bottle + watch, negative space for the headline) or `hero-dual-bottles.jpg`. Swap the default and re-check the mobile crop.
2. **Reconcile the design tokens** — `docs/brand-tokens.md` specifies Ink `#0F1E20`, Garnet `#B3263E`, Fog `#F2F2F2`, but `src/app/globals.css` defines a monochrome `#111111` system with no Garnet token. Accent colour is injected as inline `style={{ backgroundColor: product.accentHex }}` in 13 places. Add the documented tokens to `@theme`/`:root`, replace inline hex, remove the stray orange dot (`hero-showcase.tsx:44`, `#DF7027`), and document the forest-green `#1B4332` used for Active Recovery.
3. **Fix the smallest type and weight sprawl** — 10–11px uppercase labels (`font-mono text-[10px]` in cart drawer/view, 11px in trust strip, footer, hero CTA) are hard to read on mobile. Raise to ≥12px for primary labels, reserve 10–11px for decorative metadata only, and consolidate weights (light/normal/medium/semibold/bold/extrabold all appear) into a 2–3 weight system.

---

## Detailed Findings

### Pillar 1: Copywriting (3/4)

Good:
- Distinct voice: "Recovery you can check.", "India's New Standard of Recovery", "Talk to a human.", "Built to sit beside your fitness watch." (`src/app/layout.tsx`, `src/components/home/hero-showcase.tsx`, `src/app/pages/contact/page.tsx`, `src/app/page.tsx`).
- Honest pre-launch framing in `site.ts` policies and `products.ts` (`formatPrice()` returns "Coming soon").
- Strong empty cart copy ("Start with your day.") and no-results state ("No matches yet.") in `cart-view.tsx` and `search-results.tsx`.
- Form error copy is actionable ("Complete the required fields and try again.").

Issues:
- "Coming soon" appears in ~10 places across eight components (`product-card.tsx:52`, `add-to-cart.tsx:15`, `sticky-product-bar.tsx:43`, `cart-view.tsx:185,196`, `cart-drawer.tsx:237`, `explore-system.tsx:61`, `page.tsx:168`, PDP lines 138/402). Repetition makes the premium positioning feel unfinished.
- "Night Recovery **Capsule**" is consistently labelled "Chewable tablets" — the dual naming is confusing even if it comes from the source brief (`product_description.jpeg`).
- No generic placeholders found; no "Submit/Click here" strings.

### Pillar 2: Visuals (2/4)

Good:
- Clear focal hierarchy on every audited page: hero headline → product → proof → FAQ → CTA.
- Product photography is consistent, neutral, and on-brand across PDP, collection, and lifestyle sections.
- Icon-only buttons use `aria-label` (header search/menu, cart close, quantity steppers, product cards) — 15+ instances.
- Responsive layouts verified at 1440px and 375px; no obvious overflow; reduced-motion fallback in `globals.css:139-161`.

Issues:
- **BLOCKER:** hero image is a stock photo of a competitor/unrelated product — the bottle reads "MOTION POWER UP" in bright orange (`hero-custom.jpg`, used by default at `hero-showcase.tsx:5`). It also contradicts the alt text "Oren chewable recovery tablets poured from a frosted glass bottle". This is more than a style miss: it misrepresents the product being sold.
- Stray orange dot (`#DF7027`) at `hero-showcase.tsx:44` has no token or meaning in the Silver Garnet system.
- Reels/lifestyle strip uses one near-black card where the product is barely legible at thumbnail size (`lifestyle-strip.tsx`).
- Type hierarchy relies heavily on letter-spacing and uppercase rather than scale contrast in dense areas (e.g. PDP "What is inside" table).

### Pillar 3: Color (2/4)

Good:
- Dominant ink/white/mist palette with restrained Garnet accents reads premium and consistent in screenshots (red rules on product cards, red stat tile on PDP).
- Dark sections invert to white text correctly; Garnet is not used as text on dark surfaces, per brand rule.

Issues:
- `docs/brand-tokens.md` describes Silver Garnet (`#0F1E20`, `#FFFFFF`, `#F2F2F2`, `#CECECE`, `#5F6466`, `#B3263E`), but `globals.css` implements `#111111`, `#5a5a5a`, `#f3f3f3`, `#dedede`, `#e5e5e5` — tokens are documented but not actually applied.
- 13 inline `accentHex` style usages bypass the token system (`product-card.tsx:37,50,68`, `product-gallery.tsx:21`, `product-art.tsx:34`, `explore-system.tsx:51,59,83`, `add-to-cart.tsx:13`, `sticky-product-bar.tsx:41`, PDP lines 136/223/400).
- Undocumented forest green `#1B4332` for Active Recovery (`products.ts:177`) conflicts with the "six-token" brand document; imagery uses a green stripe where docs say Garnet is the primary accent.
- Hardcoded hex in TSX: `#111111`, `#DEDEDE`, `#1B1C1E`, `#2B2C2F`, `#DF7027`, `#EAEAEA`, plus multiple `rgba()` gradients (`site-header.tsx`, `site-footer.tsx`, `trust-strip.tsx`, `hero-showcase.tsx`, `page.tsx`). Gradient-heavy scrims are fine, but base colours should be tokens.
- No measurable 60/30/10 issue on audited pages; the problem is token governance, not distribution.

### Pillar 4: Typography (3/4)

Good:
- Inter loaded via `next/font/google` (`layout.tsx`), used for body, labels, and display as documented.
- Consistent negative tracking on display headings (`tracking-[-0.045em]`) and clear section-heading primitive (`primitives.tsx:85`).

Issues:
- More than the recommended 4 sizes / 2 weights: `text-[10px]`, `11px`, `xs`, `sm`, `base`, `lg`, `xl`, `2xl`, `3xl`, `4xl`, `5xl`, `6xl`, plus `clamp()` sizes; weights light, normal, medium, semibold, bold, extrabold.
- 10–11px uppercase metadata is used for active interface information (cart totals, quantity labels, CTA buttons, trust strip, footer). At 375px this is below comfortable reading size.
- Secondary grey text (`var(--color-graphite)` = `#5a5a5a` on white) is ~4.6:1 — acceptable for large text but marginal for 12px body copy.
- Product card and PDP descriptions at `text-sm leading-6` are fine; the smallest labels are the problem.

### Pillar 5: Spacing (3/4)

Good:
- Section rhythm is consistent (`py-20 md:py-28`, `py-12 md:py-16`, `py-14 md:py-16`) and the `Container` primitive (`max-w-[1425px] px-5 md:px-10`) is reused everywhere.
- Grid gaps follow a small set (`gap-3`, `gap-5`, `gap-6`, `gap-8`, `gap-10`, `gap-12`).
- Sticky header offset (`scroll-padding-top: 130px`, `pt-[88px] md:pt-[96px]` on pages) prevents content hiding.

Issues:
- Numerous arbitrary one-off values instead of scale steps: `max-w-[620px]`, `h-[46px]`, `mt-[26px]`, `pb-[clamp(44px,6.5vh,64px)]`, `text-[13px]`, `tracking-[0.14em]`, `max-w-[1425px]`, `aspect-[9/14]`.
- Product art top stripe uses `backgroundColor: accentHex` with a hardcoded 4–5px class — fine visually but not tokenised.

### Pillar 6: Experience Design (3/4)

Good:
- Empty cart state with CTA (`cart-view.tsx:29-42`), search no-match state with popular searches (`search-results.tsx:87`), form idle/submitting/error/success states with `disabled` and `aria-invalid`/`aria-describedby` (`contact-form.tsx`, `newsletter-form.tsx`).
- Skip link (`layout.tsx:88-93`), focus-visible rings, `prefers-reduced-motion` fallback, labelled dialogs, focus trap in cart drawer.
- Static export + JSON-LD + sitemap + robots + agents.md show strong non-visual experience thinking.
- No console errors on any audited route.

Issues:
- Every purchase CTA resolves to "Coming soon"; that is an intentional pre-launch state but means the primary task (buying) cannot be completed — acceptable only if launch is imminent.
- Search page shows skeleton blocks (`search/page.tsx:13-21`) for a synchronous static page; decorative placeholder may mislead.
- Next.js dev indicator ("N" badge) appears bottom-left in dev screenshots; dev-only, not a production concern.

---

## Files Audited

`src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `src/app/search/page.tsx`, `src/app/products/[handle]/page.tsx`, `src/app/collections/[handle]/page.tsx`, `src/app/agents.md/route.ts`, `src/components/home/*`, `src/components/product/*`, `src/components/cart/*`, `src/components/layout/*`, `src/components/ui/*`, `src/data/site.ts`, `src/data/products.ts`, `docs/brand-tokens.md`, `docs/architecture-map.md`, `README.md`, `next.config.ts`, `netlify.toml`, all `public/images/**`.

Screenshot captures: `C:/Users/Dell/Documents/Oren_tech/.planning/ui-reviews/` (gitignored by extension).
