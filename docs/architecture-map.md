# Architecture Map

Next.js 16 App Router static-export storefront for **Oren** — 2 SKUs only:
`Night Recovery Capsule` and `Active Recovery` chewable tablets (30-count glass
bottles, `Coming soon`, no prices). Visual system: `docs/brand-tokens.md`.
Task ownership/status: `TASK_SHEET.md`.

## Global shell

| Module | Implementation |
| --- | --- |
| Header | `src/components/layout/site-header.tsx` — fixed floating wordmark + frosted nav pill, search dialog, mobile menu (aria-labelled, skip-link in `layout.tsx`) |
| Footer | `src/components/layout/site-footer.tsx` + `newsletter-form.tsx` — multi-column footer, Netlify Forms newsletter |
| Cart | `cart-provider.tsx` (localStorage state), `cart-drawer.tsx` (focus-labelled drawer), `cart-view.tsx` (full cart page body) |
| JSON-LD | `src/components/ui/json-ld.tsx` renderer; Organization/WebSite in `layout.tsx`, FAQPage on home, Product/Breadcrumb on PDP, CollectionPage on collections, AboutPage on about (no prices/ratings anywhere) |

## Route map (21 static routes)

| Route | File | Purpose |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Homepage (block order below); single `<h1>` in hero |
| `/collections/[handle]` | `src/app/collections/[handle]/page.tsx` | `night-recovery`, `active-recovery`, `all-products` |
| `/products/[handle]` | `src/app/products/[handle]/page.tsx` | PDP: gallery, formula table, comparison, related; `MagnesiumTabs` + `TrustStrip` reused |
| `/pages/about-us` | `src/app/pages/about-us/page.tsx` | Brand story, pillars, dose stats |
| `/pages/contact` | `src/app/pages/contact/page.tsx` | Contact form (Netlify) + FAQ subset |
| `/pages/[slug]` | `src/app/pages/[slug]/page.tsx` | Legal/policy pages from `policyContent` in `src/data/site.ts` |
| `/cart` | `src/app/cart/page.tsx` | Cart page shell (`noindex`) |
| `/search` | `src/app/search/page.tsx` | Search shell + `SearchResultsClient` (`noindex`) |
| `/agents.md` | `src/app/agents.md/route.ts` | Agent-discovery markdown |
| `/robots.txt` / `/sitemap.xml` | `src/app/robots.ts` / `sitemap.ts` | Crawler directives (disallow `/cart`, `/search`) |
| `/_not-found`, `/icon.svg` | `src/app/not-found.tsx`, `src/app/icon.svg` | 404, favicon |

## Homepage block order (`src/app/page.tsx`)

1. `HeroShowcase` (`hero-showcase.tsx`) — full-screen hero, sole `<h1>`
2. `LifestyleStrip` (`lifestyle-strip.tsx`) — 9:16 ritual cards
3. Range grid — inline section + `ProductCard ×2`
4. `TrustStrip` (`trust-strip.tsx`) — consumes `trustPoints` (`src/data/site.ts`)
5. `NightSpotlight` (`night-spotlight.tsx`) — dark Evening Formula banner (AGY-06)
6. `ExploreSystemSection` (`explore-system.tsx`) — `+` accordion rows consuming `exploreSystemRows` (`src/data/products.ts`) (AGY-07)
7. `SupportingFormula` (`supporting-formula.tsx`) — Active Recovery feature (AGY-08)
8. “Why we built Oren” — inline dark section in `page.tsx` (pre-restyle; AGY-11 pending)
9. `ScienceSection` (`science-section.tsx`) — consumes `scienceCards` (AGY-13 pending)
10. `MagnesiumTabs` (`magnesium-tabs.tsx`) — consumes `scienceCards`/`magnesiumForms` (AGY-12 pending)
11. About teaser — inline link card in `page.tsx` (AGY-10 pending)
12. `FaqSection` (`faq-section.tsx`) — native `<details>` accordion, `faqs` data (AGY-14 pending)
13. Closing CTA — inline `#start-here` section in `page.tsx` (AGY-15 pending)

Pending Antigravity blocks not yet in tree: AGY-09 `intervention-section.tsx`
(consumes `interventionBenefits`), AGY-10 `story-feature.tsx`, AGY-11
`industry-problem.tsx` (consumes `industryProblems`), AGY-12/13/14 restyles,
AGY-15 closing/footer polish. Re-run OC-09 after they land.

## Component organization (`src/components/`)

- `layout/` — `site-header.tsx`, `site-footer.tsx`, `newsletter-form.tsx`
- `home/` — `hero-showcase.tsx`, `lifestyle-strip.tsx`, `trust-strip.tsx`, `night-spotlight.tsx`, `explore-system.tsx`, `supporting-formula.tsx`, `science-section.tsx`, `magnesium-tabs.tsx`, `faq-section.tsx`
- `product/` — `product-card.tsx`, `product-art.tsx`, `product-gallery.tsx`, `add-to-cart.tsx`, `sticky-product-bar.tsx`, `search-results.tsx`
- `cart/` — `cart-provider.tsx`, `cart-drawer.tsx`, `cart-view.tsx`
- `ui/` — `primitives.tsx` (Container/ButtonLink/Eyebrow/SectionHeading/Badge), `icons.tsx` (1.5px monochrome set), `reveal.tsx`, `json-ld.tsx`, `contact-form.tsx`

## Data (`src/data/`)

- `site.ts` — `siteConfig`, `navigation`, `trustPoints` (5), `interventionBenefits` (6), `faqs` (10), `scienceCards`, `industryProblems` (01–04), `anatomyIngredients` (4), `policyContent`
- `products.ts` — `products` (2 SKUs, exact mg `formulaBreakdown`), `collections`, `exploreSystemRows`/`exploreSystemData`, `formatPrice()` → `"Coming soon"`

Exact dosages are sourced from `../product_description.jpeg` (see `TASK_SHEET.md` §1).
