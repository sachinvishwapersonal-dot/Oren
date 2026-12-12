# Oren Storefront — Venturi Labs Design Parity Task Sheet & Implementation Plan

> **Single Source of Truth** for multi-agent execution between **Antigravity** (Design Lead & Complex UI Architect) and **OpenCode** (Focused Implementation & Quality Worker).
>
> **Reference Design**: `https://venturi-labs.com/` (**visual design only** — layout, typography, spacing, monochrome palette, section cadence).  
> **Live Local Preview**: `http://localhost:3100` (static export served from `oren-storefront/out`).

---

## 1. Non-Negotiable Guardrails (Both Agents Must Follow)

1. **Design Parity Only — Zero E-Commerce Functionality**:
   - Replicate Venturi Labs' visual system, block rhythm, and editorial polish.
   - **DO NOT** implement live checkout, Shopify cart flows, wholesale pages, Black Friday promos, discount codes, or fake customer reviews/star ratings.
   - **Pricing**: Always display **`Coming soon`** everywhere. Never show INR/AED prices.
2. **Strict 2-SKU Catalog Only** (source: `../product_description.jpeg`):
   - **Night Recovery Capsule** (`Chewable tablets`, Glass bottle, `/products/night-recovery`):
     - Tart Cherry Extract (Generic): `100 mg/Tab`
     - Magnesium Bisglycinate 22%: `150 mg/Tab`
     - KSM-66 Ashwagandha Extract (5% Withanolides): `100 mg/Tab`
     - L-Theanine: `50 mg/Tab`
     - Zero melatonin.
   - **Active Recovery** (`Chewable tablets`, Glass bottle, `/products/active-recovery`):
     - Tart Cherry Extract (Generic): `200 mg/Tablet`
     - L-Glutamine: `200 mg/Tablet`
     - Vitamin C (Ascorbic Acid): `40 mg/Tablet`
     - Zinc (as Zinc Citrate): `10 mg/Tablet`
     - Vitamin B6 (Pyridoxal-5-Phosphate): `2 mg/Tablet`
   - Never mention old demo products (`Oren Air`, `Oren Hydrate`, `Oren Creatine`, electrolytes, sachets, or Venturi brand names).
3. **Block-by-Block Release Gate**:
   - Build **one block at a time** on the homepage, rebuild `out/`, and get user approval at `http://localhost:3100` before advancing to the next block.
4. **No Unsolicited Git Commits or Pushes**:
   - Leave changes uncommitted locally until the user explicitly requests a commit/push.
5. **Windows PowerShell 5.1 Shell Discipline**:
   - Run **one command per invocation** — never chain commands with `&&` or `||`.
   - Always run checks from `oren-storefront`:
     - `npm run lint`
     - `npm run typecheck`
     - `npm run build`
   - Do **not** re-introduce `next/font/google` (offline build fails fetching Google Fonts). Keep the local sans stack in `src/app/globals.css`.

---

## 2. Venturi Labs Design System Contract

| Token | Value | Usage |
|---|---|---|
| Canvas (Primary) | `#FFFFFF` | Pure white alternating editorial sections (Blocks 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 14, Footer) |
| Studio Surface | `#F2F2F2` / `#F3F3F3` | Product card tiles, stat boxes, secondary light surfaces |
| Dark Surface | `#111111` / `#000000` | Hero, Block 5 Spotlight, Block 13 Dark FAQ, primary black buttons & status badges |
| Primary Ink | `#111111` | Headings, primary copy, icons |
| Muted Ink | `#666666` / `#5A5A5A` | Secondary descriptions, captions, spec labels |
| Hairline Border | `#DEDEDE` / `rgba(17,17,17,0.16)` | Section dividers, table rows, accordion borders, 2×2 card borders |
| Micro-Accent | `#B3263E` (Tart Cherry badge only) | Reserved strictly for subtle formula micro-pills (matches Venturi's flavour pill pop) |
| Container | `max-w-[1425px] px-5 md:px-10` | Exact grid alignment from Header logo down to Footer (`src/components/ui/primitives.tsx`) |
| Section Marker | `▪ LABEL` (`Eyebrow` component) | `9px × 9px` rounded (`2px`) solid square + `12px–13px` uppercase tracked label |
| Display Headings | `font-light` (`300`), `tracking-[-0.03em]`, `leading-[1.08]` | Venturi signature light display weight (`font-medium` only on emphasized phrase) |
| Buttons | `rounded-[3px]`, `h-[42px–46px]`, `11px` uppercase `tracking-[0.12em–0.14em]` | White on dark (`bg-white text-[#111111]`), Black on white (`bg-[#111111] text-white`) |

---

## 3. Agent Division of Labor (Who Owns What)

### Antigravity — Design Lead & Complex UI Architect
Owns high-ambiguity, visual-fidelity, and layout-critical tasks:
- Visual architecture & pixel-faithful translation of Venturi Labs CSS/screenshots into React + Tailwind components.
- Complex interactive UI blocks (scroll-aware header, draggable 9:16 strip, `+` expandable system accordion, interactive anatomy visual tabs, dark spotlight banners, responsive grid choreography).
- Homepage section wiring (`src/app/page.tsx`) and cross-section visual cadence/spacing.
- Visual QA against Venturi reference screenshots and final sign-off before asking the user to inspect each block.

### OpenCode — Focused Implementation & Quality Worker ("Small-Thinking" Tasks)
Owns deterministic, tightly scoped, low-ambiguity tasks:
- Authoring and cleaning structured TypeScript data objects in `src/data/site.ts` and `src/data/products.ts` (copy arrays, FAQ entries, trust strip copy, anatomy breakdown data, problem cards, intervention benefits).
- Mechanical styling/token cleanup on inner routes (`/collections/[handle]`, `/products/[handle]`, `/pages/about-us`, `/pages/contact`, `/pages/[slug]`, `/search`, `/cart`) to eliminate legacy colors/borders and match Venturi tokens.
- Adding clean monochrome SVG icons to `src/components/ui/icons.tsx` following exact stroke/size conventions.
- Accessibility passes (`alt` attributes, `aria-label`, semantic headings, keyboard focus rings) and SEO/JSON-LD verification.
- Running static audits (`lint`, `typecheck`, `build`, grep checks for forbidden pricing/brand leakage) and updating status checkboxes in this file.

### Anti-Collision Protocol (File Locking)
- **Never edit the same file simultaneously.**
- **OpenCode primary files**: `src/data/site.ts`, `src/data/products.ts`, `src/components/ui/icons.tsx`, `src/app/pages/*`, `src/app/collections/*`, `src/app/products/*`, `src/app/search/*`, `src/app/cart/*`, `docs/brand-tokens.md`.
- **Antigravity primary files**: `src/app/page.tsx`, `src/app/globals.css`, `src/components/ui/primitives.tsx`, `src/components/layout/*`, `src/components/home/*`, `src/components/product/product-card.tsx`.
- When Antigravity needs new data fields in `src/data/*`, OpenCode lands the data task (`OC-XX`) **first**, then Antigravity builds the visual block (`AGY-XX`) consuming it.

---

## 4. Master Block-by-Block Roadmap & Task Sheet

Status legend: `[x]` Done & verified · `[~]` Needs user verification / polish · `[ ]` Pending

### Completed Foundation (Header + Blocks 1–3)

| ID | Block / Scope | Owner | Target Files | Status | Notes |
|---|---|---|---|---|---|
| `AGY-00` | Global tokens, offline font fix, `Container` (`1425px`), `Eyebrow` (`▪ LABEL`) | Antigravity | `src/app/globals.css`, `src/app/layout.tsx`, `src/components/ui/primitives.tsx` | `[x]` | Monochrome Venturi tokens live; offline `next build` passes (`21/21` routes). |
| `AGY-01` | Floating Header (scroll-aware white/ink `OREN` mark + frosted charcoal nav pill) | Antigravity | `src/components/layout/site-header.tsx` | `[x]` | Approved by user. |
| `AGY-02` | **Block 1 — Hero (`hero--gal`)**: `hero-custom.jpg`, Venturi radial bottom-left fade, 2-line light/medium H1, white rectangular CTA | Antigravity | `src/components/home/hero-showcase.tsx` | `[x]` | Pre-launch dot line removed per user feedback; approved. |
| `AGY-03` | **Block 2 — Daily Ritual Strip (`vu-proof`)**: white bg, top hairline divider, `▪ DAILY RITUAL`, draggable + auto-drifting 9:16 `rounded-[10px]` cards | Antigravity | `src/components/home/lifestyle-strip.tsx`, `src/app/page.tsx` | `[x]` | Approved by user. |
| `AGY-04` | **Block 3 — Introducing the Oren System (`visys`)**: `▪ OUR SOLUTION`, light H2, `#F2F2F2` 4px cards, micro-badges, white spec chips, black `COMING SOON` + `30 CHEWABLE TABLETS`, compact black CTA | Antigravity | `src/components/product/product-card.tsx`, `src/app/page.tsx` | `[x]` | Approved & live on `localhost:3100`. |

---

### Upcoming Waves (Blocks 4–14 + Inner Pages + Final QA)

#### Wave A — Block 4 (Trust Strip) & Block 5 (Dark Spotlight Banner)

| ID | Task | Owner | Target Files | Acceptance Criteria | Status |
|---|---|---|---|---|---|
| `OC-01` | Verify & tighten 5 trust strip items and ensure crisp monochrome 1.5px stroke icons | **OpenCode** | `src/data/site.ts`, `src/components/ui/icons.tsx` | Exactly 5 Oren trust items in `trustPoints` (Imported Tart Cherry, Zero Melatonin, Full Milligram Labels, Glass Bottles, Chewable Tablets); short 3–5 word subtitles; icons uniform `strokeWidth={1.5}`. | `[x]` |
| `AGY-05` | **Block 4 — 5-Column Trust Strip (`vu-trust-section`)**: refine exact Venturi spacing, vertical hairline dividers (`#DEDEDE`), typography (`11px` uppercase title + `11.5px` `#757575` subtitle, no outer boxiness) | **Antigravity** | `src/components/home/trust-strip.tsx` | Matches Venturi's bottom strip in `venturi_block3_crop.png` cleanly on desktop (5 cols with vertical dividers) and mobile (2-col clean grid). | `[x]` |
| `AGY-06` | **Block 5 — Dark Spotlight Banner (`activation`)**: centered full-bleed dark `#0E0E0E` showcase for **Night Recovery Capsule** (*"Overnight recovery, without melatonin."*) with bottle rising cleanly at bottom center, `▪ EVENING FORMULA`, white uppercase CTA | **Antigravity** | `src/components/home/night-spotlight.tsx` (new), `src/app/page.tsx` | Replaces current left-aligned dark banner in `page.tsx`; pure dark neutral palette (`#0D0D0D`/`#111111`), centered Venturi typography (`font-light`), zero teal tint. | `[x]` |

#### Wave B — Block 6 (Explore System `+` Accordion) & Block 7 (Supporting System Feature)

| ID | Task | Owner | Target Files | Acceptance Criteria | Status |
|---|---|---|---|---|---|
| `OC-02` | Add structured `exploreSystemData` (per-tablet dosage metrics, "When to use" chips, and plain-English recovery summary) for both SKUs | **OpenCode** | `src/data/products.ts` (or `src/data/site.ts`) | Typed export covering only `night-recovery` and `active-recovery` with exact mg dosages from `product_description.jpeg`, zero filler, zero prices. | `[x]` |
| `AGY-07` | **Block 6 — Explore the System (`exsys`)**: rebuild `explore-system.tsx` from old tabs into Venturi's white full-width horizontal **`+` circular-toggle expandable accordion rows** with `#F4F4F4` dosage stat tiles, dark proof summary card, bordered uppercase "When to use" pills, and bottle panel | **Antigravity** | `src/components/home/explore-system.tsx`, `src/app/page.tsx` | Exact Venturi `.exsys` CSS fidelity (`border-top/bottom` hairline rows, `38px` circular `+` button rotating smoothly to `×`/`−` on open, hover `#F4F4F4` highlight + `"EXPLORE"` cue). | `[x]` |
| `AGY-08` | **Block 7 — Supporting System (`supsys`)**: pure white 2-column horizontal feature block highlighting **Active Recovery** (left `#F2F2F2` studio bottle frame `38%`, right typography + black `COMING SOON` / `30 CHEWABLE TABLETS` badges + `#F4F4F4` chips + black CTA) | **Antigravity** | `src/components/home/supporting-formula.tsx` (new), `src/app/page.tsx` | Exact Venturi `.supsys` CSS fidelity (`flex-row` at `lg:`, `aspect-[11/10]` media, `36px` left body padding, light `44px` heading). | `[x]` |

#### Wave C — Block 8 (The Oren Intervention) & Block 9 (16:9 Story Frame)

| ID | Task | Owner | Target Files | Acceptance Criteria | Status |
|---|---|---|---|---|---|
| `OC-03` | Author 6 concise recovery benefit items (`interventionBenefits`) for the 3×2 grid + 6 matching monochrome minimal icons | **OpenCode** | `src/data/site.ts`, `src/components/ui/icons.tsx` | 6 short, concrete Oren benefits (e.g., Non-groggy wind-down, Post-session muscle repair, Chelated magnesium absorption, Standardized KSM-66 support, Chewable convenience, Reusable glass packaging); max 12 words each; zero hype/AI filler. | `[x]` |
| `AGY-09` | **Block 8 — The Oren Intervention (`restore-balance`)**: pure white centered section with `▪ COMPLETE SYSTEM`, centered 2-bottle visual centerpiece (`/images/hero/hero-dual-bottles.jpg`), centered `3×2` benefit grid, and black uppercase CTA | **Antigravity** | `src/components/home/intervention-section.tsx` (new), `src/app/page.tsx` | Matches Venturi's centered visual diagram + 3×2 icon grid + centered CTA spacing. | `[x]` |
| `AGY-10` | **Block 9 — Lifestyle Feature Frame (`vu-video-feature`)**: pure white centered `16:9` rounded (`8px`) editorial story frame showcasing Oren's daily training/bedside recovery ritual (`/images/lifestyle/active-lifestyle.jpg`) with clean Venturi header + link to `/pages/about-us` | **Antigravity** | `src/components/home/story-feature.tsx` (new), `src/app/page.tsx` | Replaces old bordered two-column "Built to sit beside your fitness watch" box in `page.tsx`; pure Venturi `.vu-vf` aesthetic. | `[x]` |

#### Wave D — Block 10 (Industry Problem 2×2) & Block 11 (Ingredient Anatomy Split)

| ID | Task | Owner | Target Files | Acceptance Criteria | Status |
|---|---|---|---|---|---|
| `OC-04` | Author/verify 4 numbered industry-problem cards (`01`–`04`) and 4 ingredient-anatomy entries (`Tart Cherry`, `Magnesium Bisglycinate`, `KSM-66 Ashwagandha`, `L-Glutamine & Micronutrients`) mapping to the 4 local pen-and-ink science illustrations | **OpenCode** | `src/data/site.ts` | Uses exact local images: `/images/science/science-tart-cherry.jpg`, `science-magnesium.jpg`, `science-calm-brain.jpg`, `science-cell-repair.jpg`; every claim matches `product_description.jpeg`; no fake clinical stats. | `[x]` |
| `AGY-11` | **Block 10 — Industry Problem (`industry-problem`)**: convert dark "Why we built Oren" band into Venturi's **pure white `2×2` bordered card grid** with large light `01`–`04` numbers top-left, hairline `#DEDEDE` borders, clean titles & concise body | **Antigravity** | `src/components/home/industry-problem.tsx` (new), `src/app/page.tsx` | Pure white `#FFFFFF` section (NOT dark `#111111`), exact `2×2` grid on desktop with light `01`–`04` typography. | `[x]` |
| `AGY-12` | **Block 11 — Ingredient Anatomy (`magnesium-anatomy`)**: restyle `magnesium-tabs.tsx` into Venturi's pure white centered header + 2-column split (Left: monochrome pen-and-ink illustration + *"Where it acts"* caption; Right: `#111111` dark pill switcher tabs + mechanism copy + `WHAT YOU FEEL` + black CTA) | **Antigravity** | `src/components/home/magnesium-tabs.tsx`, `src/app/page.tsx` | Exact Venturi `.mga` layout, crisp black active pill vs `#F2F2F2` inactive pills, clean `border` anatomy stage. | `[x]` |

#### Wave E — Block 12 (Science Cards), Block 13 (Dark FAQ), Block 14 (Closing CTA + Footer)

| ID | Task | Owner | Target Files | Acceptance Criteria | Status |
|---|---|---|---|---|---|
| `OC-05` | Audit & polish homepage FAQ list in `src/data/site.ts` (8–10 crisp pre-launch Oren questions: dosing, zero melatonin, chewable format, glass bottles, timing, launch availability) | **OpenCode** | `src/data/site.ts` | Zero mention of wholesale, pricing, electrolytes, or fake shipping promises; clear, factual answers. | `[x]` |
| `AGY-13` | **Block 12 — Science Cards (`science-cards`)**: restyle `science-section.tsx` into Venturi's pure white 4-column card row featuring the 4 monochrome pen-and-ink illustrations + concise clinical-style captions + centered black CTA | **Antigravity** | `src/components/home/science-section.tsx`, `src/app/page.tsx` | Pure white canvas, 4 equal columns on `lg:`, uniform illustration aspect ratio, Venturi `▪ THE SCIENCE` eyebrow + light H2. | `[x]` |
| `AGY-14` | **Block 13 — Dark Full-Bleed FAQ (`faq`)**: restyle `faq-section.tsx` into Venturi's **dark `#111111` full-bleed** 2-column `+` accordion block with `▪ FAQ` white marker, light white H2, hairline `border-white/15` rows, and bottom support prompt | **Antigravity** | `src/components/home/faq-section.tsx`, `src/app/page.tsx` | Pure `#111111` background, crisp `+` toggle rotating on open, balanced 2-column split on desktop. | `[x]` |
| `AGY-15` | **Block 14 — Closing Statement (`closing_cta`) + Footer Polish**: replace dark `#start-here` box with Venturi's **pure white centered closing block** (`Recovery, done right.`, bottle centerpiece, black CTA) flowing cleanly into white minimal footer | **Antigravity** | `src/app/page.tsx`, `src/components/layout/site-footer.tsx`, `src/components/layout/newsletter-form.tsx` | Exact Venturi `.lp-stmt` (`max-w-[760px] mx-auto text-center`, `52px` light H2 on desktop, clean `#666666` subcopy, black CTA). | `[x]` |

#### Wave F — Inner Pages Alignment, Accessibility & Pre-Push QA (Primarily OpenCode)

| ID | Task | Owner | Target Files | Acceptance Criteria | Status |
|---|---|---|---|---|---|
| `OC-06` | Align `/collections/[handle]` and `/products/[handle]` pages with Venturi monochrome tokens (`#FFFFFF`, `#F2F2F2`, `#111111`, light headings, `Coming soon` badges, no legacy teal/beige) | **OpenCode** | `src/app/collections/[handle]/page.tsx`, `src/app/products/[handle]/page.tsx`, `src/components/product/add-to-cart.tsx`, `src/components/product/product-gallery.tsx`, `src/components/product/sticky-product-bar.tsx` | Zero `#0F1E20`, `#F6F4EF`, or price figures; consistent header clearance (`pt-28`) since header is fixed; `Coming soon` disabled/notify state clean. | `[x]` |
| `OC-07` | Align `/pages/about-us`, `/pages/contact`, `/pages/[slug]`, `/search`, and `/cart` with Venturi monochrome tokens and header top-padding (`pt-28`) | **OpenCode** | `src/app/pages/about-us/page.tsx`, `src/app/pages/contact/page.tsx`, `src/app/pages/[slug]/page.tsx`, `src/app/search/page.tsx`, `src/app/cart/page.tsx`, `src/components/ui/contact-form.tsx` | All inner pages share Venturi's light H1, `▪ LABEL` eyebrows, `#DEDEDE` hairlines, and crisp `rounded-[3px]` black buttons; zero legacy color hexes. | `[x]` |
| `OC-08` | Accessibility, alt-text, SEO metadata & JSON-LD audit across all 21 routes | **OpenCode** | `src/app/layout.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/data/site.ts`, `src/components/**` | Every `<img>` has meaningful `alt`, single `<h1>` per page, valid FAQ/Product JSON-LD with no fake `price` or `AggregateRating`, zero console errors. | `[x]` |
| `OC-09` | Update `docs/brand-tokens.md` and `docs/architecture-map.md` to match the final Venturi-parity component tree and monochrome palette | **OpenCode** | `docs/brand-tokens.md`, `docs/architecture-map.md` | Documentation accurately reflects every component and token currently in `src/`. | `[x]` |
| `OC-10` | Run full static leakage & quality audit (grep for `Venturi`, `AED`, `INR`, `₹`, `wholesale`, `Black Friday`, `Hydrate`, `Creatine`, `#0F1E20`) + `lint` + `typecheck` + `build` | **OpenCode** | Workspace-wide read-only verification | 0 forbidden strings in `src/` and `out/`, `npm run lint` = 0 errors, `npm run typecheck` = 0 errors, `npm run build` = `21/21` routes exported cleanly. | `[x]` |
| `AGY-16` | Final full-page visual review (desktop `1440px` + mobile `390px`) side-by-side against `venturi_fullpage.png` and sign-off | **Antigravity** | All homepage sections & key inner routes | Full visual parity verified; ready for user's Netlify deploy / GitHub push. | `[ ]` |

---

## 5. Ready-to-Paste Task Briefs for OpenCode

Hand these directly to **OpenCode** one at a time (or in order of the active wave). OpenCode should **not** touch `src/app/page.tsx` or `src/components/home/*` while Antigravity is building homepage blocks.

### Prompt 1 — Run Now (Prepares Waves A–E Data in One Clean Pass: `OC-01` + `OC-02` + `OC-03` + `OC-04` + `OC-05`)
```text
Read TASK_SHEET.md in oren-storefront/ first and follow every guardrail strictly.
Execute tasks OC-01, OC-02, OC-03, OC-04, and OC-05:
- Edit ONLY: src/data/site.ts, src/data/products.ts, and src/components/ui/icons.tsx.
- Do NOT edit src/app/page.tsx or any file in src/components/home/.
- Ensure only the 2 approved Oren SKUs (Night Recovery Capsule & Active Recovery) and exact mg dosages from TASK_SHEET.md are referenced. Zero pricing (always "Coming soon"), zero melatonin claims for Night Recovery, zero fake reviews/clubs, zero Venturi/electrolyte/wholesale mentions.
- Export clean, strongly typed data arrays for:
  1) trustPoints (5 crisp items with short subtitles)
  2) exploreSystemRows (for both SKUs: exact dosage stat pills, short recovery summary, 3–4 "When to use" chips)
  3) interventionBenefits (6 concise items for the 3x2 grid)
  4) industryProblems (4 numbered items 01–04)
  5) anatomyIngredients (4 items mapped to /images/science/science-tart-cherry.jpg, science-magnesium.jpg, science-calm-brain.jpg, science-cell-repair.jpg)
  6) faqs (8–10 crisp pre-launch Oren Q&As)
- Add any missing clean monochrome 1.5px stroke SVG icons needed in src/components/ui/icons.tsx.
- Verify with separate commands (no &&): `npm run lint`, then `npm run typecheck`.
- Mark OC-01 through OC-05 as [x] in TASK_SHEET.md when done. Do NOT git commit.
```

### Prompt 2 — Inner Pages Token & Header-Clearance Alignment (`OC-06` + `OC-07`)
```text
Read TASK_SHEET.md in oren-storefront/ first and follow every guardrail strictly.
Execute tasks OC-06 and OC-07:
- Edit ONLY inner route pages and their non-homepage components:
  src/app/collections/[handle]/page.tsx
  src/app/products/[handle]/page.tsx
  src/components/product/add-to-cart.tsx
  src/components/product/product-gallery.tsx
  src/components/product/sticky-product-bar.tsx
  src/app/pages/about-us/page.tsx
  src/app/pages/contact/page.tsx
  src/app/pages/[slug]/page.tsx
  src/app/search/page.tsx
  src/app/cart/page.tsx
  src/components/ui/contact-form.tsx
- Do NOT edit src/app/page.tsx, src/components/home/*, src/components/layout/*, or src/components/product/product-card.tsx.
- Align every inner page with Section 2 (Venturi Labs Design System Contract):
  - Pure #FFFFFF backgrounds, #F2F2F2 secondary surfaces, #111111 ink, #DEDEDE borders.
  - Remove any leftover #0F1E20, #F6F4EF, #1B4332, or legacy teal/beige colors.
  - Ensure top padding clears the fixed floating header cleanly (e.g., pt-28 md:pt-32).
  - Use font-light display headings, Eyebrow (▪ LABEL) markers, rounded-[3px] black buttons, and "Coming soon" everywhere instead of prices.
- Verify with separate commands (no &&): `npm run lint`, `npm run typecheck`, `npm run build`.
- Mark OC-06 and OC-07 as [x] in TASK_SHEET.md when done. Do NOT git commit.
```

### Prompt 3 — Final Pre-Deploy Audit & Docs Sync (`OC-08` + `OC-09` + `OC-10`)
```text
Read TASK_SHEET.md in oren-storefront/ first and follow every guardrail strictly.
Execute tasks OC-08, OC-09, and OC-10 after all homepage blocks (AGY-05 through AGY-15) are marked [x]:
- Audit all 21 routes for accessibility (alt text, single h1, focus states), valid SEO metadata/JSON-LD (no fake prices or fake ratings), and zero forbidden legacy strings (Venturi, AED, ₹, wholesale, Black Friday, Hydrate, Creatine, #0F1E20).
- Update docs/brand-tokens.md and docs/architecture-map.md to reflect the final component tree and monochrome Venturi token system.
- Run separate verification commands (no &&): `npm run lint`, `npm run typecheck`, `npm run build`.
- Mark OC-08, OC-09, and OC-10 as [x] in TASK_SHEET.md and report exact command outputs. Do NOT git commit.
```

---

## 6. Execution Sequence Summary

1. **Right Now**: User reviews **Block 3** on `http://localhost:3100`; in parallel, hand **Prompt 1 (`OC-01`–`OC-05`)** to **OpenCode** so all structured Oren data & monochrome icons are ready with zero file conflicts!
2. **Next**: Antigravity builds **Blocks 4 → 14** strictly **one block at a time** (`AGY-05` through `AGY-15`), rebuilding `out/` after each block for user verification on `http://localhost:3100`.
3. **In Parallel with Late Homepage Blocks**: Hand **Prompt 2 (`OC-06`–`OC-07`)** to **OpenCode** to polish all inner pages without touching `page.tsx` or `components/home/*`.
4. **Final Gate**: Hand **Prompt 3 (`OC-08`–`OC-10`)** to **OpenCode**, followed by Antigravity's final desktop/mobile visual parity review (`AGY-16`).

---

## 7. Phase 2 — Claude-Led Polish (opened 2026-12-12)

> **Lead change:** Claude Code is now **Lead / Architect / Reviewer** (replaces Antigravity's role in Section 3). OpenCode (Muse Ember 1.1) stays the **Implementation Worker**. Claude writes every OpenCode brief, reviews every diff, and visually verifies at `1440px` and `375px` before a task is marked `[x]`. Section 1 guardrails and the file-lock protocol still apply: Claude takes the Antigravity file set, OpenCode keeps its own.

### 7.1 Lead decisions (binding)

| # | Decision | Why |
|---|---|---|
| D1 | **Venturi for structure, Oren for identity.** Keep Venturi's section cadence, spacing, monochrome restraint and label system. Do **not** copy its wording or sentence shapes. | A clone of a competitor's page reads as derivative and can raise trade-dress risk. The hero line "India's New Standard of Recovery / Recovery for those who train daily" mirrors Venturi's "The UAE's New Standard of Electrolytes / Hydration for those who want more" almost word for word, so it gets rewritten. |
| D2 | **Real typefaces, self-hosted.** Inter (body + light display headings) and JetBrains Mono (eyebrows, spec chips, labels, per Oren Brand Guidelines v0.1 §4) are self-hosted with `next/font/local` from committed `.woff2` files. Archivo Expanded is used for the `OREN` wordmark only. | Today `--font-inter` is never defined, so the whole site renders in the visitor's OS font (Segoe UI on Windows). This is the biggest single quality gap against Venturi's Elza + mono pairing. Self-hosting keeps the offline build working (Section 1, rule 5). |
| D3 | **Mono `▪ LABEL` eyebrow on every homepage section.** | It's Venturi's signature rhythm and matches Oren's own "labels in mono" brand rule. It was stripped in commit `1be72f2`, which flattened the page. |
| D4 | **The hero uses only Oren product imagery.** Delete `hero-custom.jpg` (it shows a third-party "MOTION POWER UP" bottle with capsules). Default to `hero-desktop.jpg`. | It advertises someone else's product and contradicts our own chewable-tablet claim. Must be fixed before launch. |
| D5 | **The header gets a scrolled state.** After the hero, the floating `OREN` mark sits on a white/blur strip (or fades out) so it stops colliding with section headings. | On white sections the logo currently overlaps H2 text (seen at about 3600px scroll, desktop). |
| D6 | **No fabricated content.** No founder video, testimonials, ratings or bundle pricing until the client supplies real material. Venturi's `system-bundle` and founder `lp-stmt` blocks stay out for now. | Section 1 guardrail, plus consumer-protection risk. |
| D7 | **Images get shipped at real sizes.** Re-encode `public/images/**` to WebP at responsive widths (about 5 MB of JPGs today, served unoptimized because of the static export). | LCP / Core Web Vitals. |

### 7.2 Open questions for the client (blocking only the items noted)

- **Q1:** The product is named "Night Recovery **Capsule**" but it's a **chewable tablet**. Should we rename it (for example "Night Recovery") or keep it? Blocks copy in OC-12.
- **Q2:** Approve a checkpoint commit of the current 30 uncommitted files before Phase 2 edits begin? (Guardrail 4: no commit without explicit approval.)

### 7.3 Task sheet

| ID | Task | Owner | Files | Acceptance | Status |
|---|---|---|---|---|---|
| `CL-01` | Self-host Inter + JetBrains Mono + Archivo Expanded (wordmark); wire `--font-sans` / `--font-mono` / `--font-display` tokens | Claude | `src/app/fonts/*`, `src/app/layout.tsx`, `src/app/globals.css` | Computed `font-family` on h1/p is Inter, eyebrows are JetBrains Mono; offline `npm run build` passes | `[ ]` |
| `CL-02` | Swap hero to `hero-desktop.jpg`, check mobile crop, rewrite hero H1/sub in Oren's own voice (D1), remove stray orange dot | Claude | `src/components/home/hero-showcase.tsx` | No third-party product anywhere; copy approved by user | `[ ]` |
| `CL-03` | Restore mono `Eyebrow` on all 14 homepage blocks (labels come from OC-11) | Claude | `src/components/ui/primitives.tsx`, `src/components/home/*`, `src/app/page.tsx` | Every block has `▪ LABEL` in JetBrains Mono 12px, tracking 0.12em | `[ ]` |
| `CL-04` | Header scrolled state (D5) | Claude | `src/components/layout/site-header.tsx` | No logo/text collision at any scroll position, desktop and mobile | `[ ]` |
| `OC-11` | Add `sectionEyebrows` map (14 short uppercase labels, Oren wording, no Venturi phrases) | OpenCode | `src/data/site.ts` | Typed `Record<BlockId, string>`; 1–3 words each | `[ ]` |
| `OC-12` | Copy de-duplication pass: rewrite any line that mirrors venturi-labs.com phrasing; cut "Coming soon" repetition to at most 1 per section | OpenCode | `src/data/*`, inner `src/app/**` pages | Lead reviews a before/after table | `[ ]` |
| `OC-13` | Token sweep: replace hard-coded hex (`#111111`, `#DEDEDE`, `#1B1C1E`, `#2B2C2F`, `#DF7027`, `#EAEAEA`, `accentHex` inline styles) in OpenCode-owned files with CSS tokens; raise sub-12px UI text to at least 12px | OpenCode | OpenCode file set only | `grep -rE "#[0-9A-Fa-f]{6}" src/app src/components/product src/components/cart` returns only token definitions | `[ ]` |
| `OC-14` | Image pipeline: delete `hero-custom.jpg`; produce WebP at 640/1280/1920 widths; update `src/data/products.ts` paths | OpenCode | `public/images/**`, `src/data/products.ts` | Homepage image weight under 1.5 MB at 1440px; no broken images | `[ ]` |
| `CL-05` | Section-by-section visual review against venturi-labs.com at 1440 and 375, then fix list | Claude | — | Written punch list, every item closed | `[ ]` |
| `CL-06` | Final gate: lint, typecheck, build, forbidden-string grep, Lighthouse (mobile) | Claude | — | All pass; Lighthouse perf at least 90, a11y at least 95 | `[ ]` |

**Order:** Q2 → `OC-11` and `OC-14` in parallel with `CL-01` and `CL-02` (no file overlap) → `CL-03` and `CL-04` → `OC-12` and `OC-13` → `CL-05` → `CL-06`.

### 7.4 Ready-to-paste OpenCode brief — run first (`OC-11` + `OC-14`)

```text
Read TASK_SHEET.md (Sections 1, 3 and 7) in oren-storefront/ and follow every guardrail.
Execute OC-11 and OC-14 only.
Edit ONLY: src/data/site.ts, src/data/products.ts, public/images/**.
Do NOT touch src/app/layout.tsx, src/app/globals.css, src/components/** or src/app/page.tsx (the lead is editing these).

OC-11: export `sectionEyebrows` from src/data/site.ts, typed as a Record over these keys:
hero, ritual, range, trust, spotlight, explore, supporting, intervention, story, problem, anatomy, science, faq, closing.
Values: 1-3 word UPPERCASE labels in Oren's voice (e.g. "THE RANGE", "EVENING FORMULA").
Do not reuse Venturi wording ("SYSTEM USERS", "OUR SOLUTION", "SUPPORTING SYSTEM", "WHY WE LEAD WITH MAGNESIUM").

OC-14: delete public/images/hero/hero-custom.jpg. For every other JPG in public/images, write WebP siblings
at widths 640, 1280 and 1920 (skip widths larger than the source), quality 78, named <name>-<width>.webp.
Keep the original JPGs. Update image paths in src/data/products.ts to the 1280 WebP.
Report total bytes before and after.

Verify with separate commands (no &&): npm run lint, then npm run typecheck.
Do not mark anything [x]; the lead verifies and marks. Do NOT git commit.
```
