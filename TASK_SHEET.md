# Oren Storefront — Venturi Labs Design Parity Task Sheet & Implementation Plan

> **Single Source of Truth** for multi-agent execution. **Phase 2 (current):** **Claude Code** = Lead / Architect / Reviewer · **OpenCode (Muse Ember 1.1)** = Implementation Worker. *(Phase 1 was Antigravity + OpenCode; Antigravity is no longer assigned work.)*
>
> **Reference Design**: `https://venturi-labs.com/` (**structure and visual rhythm only**: layout, spacing, monochrome palette, section cadence. **Never its wording.** See D1 in §7.1.)
> **Live Local Preview**: `http://localhost:3000` (`npm run dev`), or `http://localhost:3100` (static export served from `oren-storefront/out`).
> **Git branch for Phase 2:** `phase-2-polish` (checkpoint `7b9ff5b` (Phase 2 complete)). Do not work on `main`.

---

## 0. LIVE ASSIGNMENT BOARD — read this first

> Every agent reads this table before touching a file. If a task isn't on the board as **yours** and **Active**, don't do it.
> **Status flow:** `Queued` → `Active` (owner working) → `Review` (owner finished; lead checking) → `Done` (lead verified at 1440px and 375px). **Only Claude may set `Done`.**

| Task | What | Owner | Status | Files locked by this task | Waits on |
|---|---|---|---|---|---|
| `CL-01` | Self-host fonts (Inter, JetBrains Mono, Archivo wordmark) | **Claude** | **Done** | (released) | — |
| `CL-02` | Hero: swap image, rewrite copy in Oren's voice | **Claude** | **Done** | (released) | — |
| `OC-11` | `sectionEyebrows` labels data + science illustration paths → WebP | **OpenCode** | **Done** | (released) | — |
| `OC-14` | Image pipeline (WebP and delete `hero-custom.jpg`) | **OpenCode** | **Done** | (released) | — |
| `CL-03` | Mono eyebrows on all 14 homepage blocks **+ swap every homepage component image to WebP** | **Claude** | **Done** | (released) | `CL-01` ✅ |
| `CL-07` | Homepage headline originality pass: 7 headlines rewritten that copied Venturi | **Claude** | **Done** | (released) | — |
| `CL-04` | Header scrolled state (logo collision) | **Claude** | **Done** | (released) | `CL-01` ✅ |
| `OC-12` | Copy de-duplication (remove Venturi-like lines, trim "Coming soon") | **OpenCode** | **Done** | (released) | `OC-11` ✅, `OC-14` ✅, Q1 ✅ (keep "Capsule") |
| `OC-13` | Hex → token sweep, minimum 12px text, in OpenCode-owned files | **OpenCode** | **Done** | (released) | `CL-01` ✅, `OC-14` ✅, `OC-11` |
| `CL-05` | Visual review against the reference, then punch list | **Claude** | **Done** | read-only, then punch list | OC-13 ✅ |
| `OC-15` | Inner-page punch list from CL-05 (About hero, PDP thumbnail labels) | **OpenCode** | **Done** | (released) | `CL-05` ✅ |
| `CL-06` | Final gate: lint, typecheck, build, grep, Lighthouse | **Claude** | **Done (passed)** | read-only | `OC-15` |
| `CL-08` | Copy trim (unslop copy pass): homepage + shared data | **Claude** | **Done** | `src/components/home/*`, `product-card.tsx`, `src/app/page.tsx`, `src/data/site.ts`, `src/data/products.ts` (data files taken by lead for this task) | user request 2026-12-13 |
| `OC-16` | Copy trim on inner pages (same rules as CL-08) | **OpenCode** | **Done** | (released) | `CL-08` ✅ |

**Rules of the board**
1. **One owner per file at a time.** A file listed under an `Active` task is locked. Nobody else edits it, even for a one-line fix. Put the request in the Agent Log (§0.1) instead.
2. **OpenCode never sets `Done`** and never commits. When finished, set the task to `Review` and add a log entry.
3. **Claude** reviews the diff and the visuals, then either sets `Done` (commits on `phase-2-polish` only with the user's OK, per guardrail 4) or adds a fix list in the log and sets the task back to `Active`.
4. **No task gets started early.** If "Waits on" isn't `Done`, the task stays `Queued`.
5. **TASK_SHEET.md is shared, so edit it surgically.** Re-read it right before writing. Change only your own task's board row, and only append to the Agent Log. Never rewrite or reformat other rows.

### 0.1 Agent Log (append only, newest at the bottom)

| When | Agent | Task | Note |
|---|---|---|---|
| 2026-12-12 | Claude | — | Phase 2 opened. Checkpoint commit `6570cb4` on `phase-2-polish`. `CL-01` and `CL-02` started. `OC-11` and `OC-14` are ready to run in parallel (no file overlap). |
| 2026-12-12 | Claude | `CL-01` | **Done.** Inter, JetBrains Mono and Archivo self-hosted from `src/app/fonts/*.woff2` (OFL licences alongside) via `next/font/local`. Tokens: `--font-sans` = Inter, `--font-mono` = JetBrains Mono, `--font-display` = Archivo. New `.font-wordmark` utility, applied to the header and footer `OREN`. New theme tokens `--color-accent-night` (#b3263e) and `--color-accent-active` (#1b4332), so `bg-accent-night` etc. now exist for OC-13. Lint, typecheck and offline build all pass. |
| 2026-12-12 | Claude | `CL-02` | **Review.** Hero now uses `hero-desktop.jpg` (Oren bottle and fitness band; crop checked at 1440 and 375). Copy rewritten in Oren's own voice: H1 "Recovery you / **can check.**" (the brand tagline), sub "Two chewable formulas. Every milligram on the label.", mono line "Zero melatonin · Imported tart cherry". The Venturi-mirroring line is gone. Waiting on client approval of the copy. ⚠️ `hero-custom.jpg` is still in `public/` and would ship in `out/`. **OC-14 must delete it.** |
| 2026-12-12 | OpenCode | `OC-11` | **Review.** Added `BlockId` type + `sectionEyebrows: Record<BlockId, string>` to `src/data/site.ts` (14 keys in page order: hero, ritual, range, trust, spotlight, explore, supporting, intervention, story, problem, anatomy, science, faq, closing; 1–3 words each, Oren wording — no "SYSTEM USERS" / "OUR SOLUTION" / "SUPPORTING SYSTEM" / "WHY WE LEAD WITH MAGNESIUM"). `npm run lint` pass, `npm run typecheck` pass. Ready for `CL-03`. |
| 2026-12-12 | OpenCode | `OC-14` | **Review.** Deleted `public/images/hero/hero-custom.jpg` (161,524 B; no remaining `src/` references — `CL-02` already swapped the hero). Generated 22 WebP siblings (quality 78) for the 11 kept JPGs and kept the JPGs. Bytes: `public/images` before 5,557,233 B (incl. `hero-custom.jpg`); kept JPGs 5,395,709 B; new WebP total 698,672 B (87% smaller than the JPG set it mirrors). Updated all 14 image paths in `src/data/products.ts` (7 unique) to WebP; verified every referenced file exists and opens as valid WebP. ⚠️ Deviation for lead review: no source is ≥1920px (max 1376px) and the bottles/science JPGs are 1024px / lifestyle 1200px, so per the "skip widths larger than the source" rule there is no 1280px WebP for those — instead of upscaling or dropping to 640px, `products.ts` points at native-width WebP (`-1024.webp` / `-1200.webp`); `hero-dual-bottles` uses `-1280.webp` as briefed; 640px siblings exist for every image. `npm run lint` pass, `npm run typecheck` pass. No commit. |
| 2026-12-12 | Claude | `CL-02` | **Done.** Client approved the hero copy. |
| 2026-12-12 | Claude | `CL-04` | **Active.** Header scrolled state; `site-header.tsx` locked. |
| 2026-12-12 | Claude | `CL-04` | **Done.** Once the header leaves the hero (home) or scrolls past 8px (inner pages), a white/85 blurred strip with a `--color-line` hairline fades in behind it. The wordmark no longer overlaps headings and is no longer invisible on the dark spotlight or FAQ. Checked at 1440 and 375 on home and PDP. Lint, typecheck and build (21/21) pass. Next for Claude: `CL-03`, which waits on `OC-11`. |
| 2026-12-12 | Claude | `OC-14` | **Done (lead review).** All 22 WebP files are valid, with sizes as reported (1280×714, 1024², 1200×896, 640 siblings). Spot-checked hero and bottle quality at full size: no banding or blur. `hero-custom.jpg` is gone from `public/` and `out/`. Native-width deviation **accepted**; it was the right call (never upscale). Lint, typecheck and build (21/21) pass, and the homepage shows 0 broken images. ⚠️ The homepage still loads **5.3 MB** of images: the brief only covered `products.ts`, so `src/components/home/*` and the `site.ts` science illustrations still point at JPGs, and some photos download twice (JPG + WebP). That was the lead's brief gap, not an OpenCode miss. The follow-ups are split by file owner: `site.ts` paths go to OC-11 (§7.7), component paths go into CL-03. |
| 2026-12-12 | Claude | `OC-11` | **Changes requested → Active.** Structure is good (typed `BlockId`, page order, 1–3 words). Fix 1: `range: "THE RANGE"` is Venturi's exact label on their Explore section, so it breaks D1 and needs replacing. Fix 2: point the 8 `illustration:` paths in `site.ts` at the `-1024.webp` files. Everything else is approved as is. Brief: §7.7. |
| 2026-12-12 | Claude | `CL-03` | **Done.** `Eyebrow` primitive rebuilt as a 7px square + JetBrains Mono 12px uppercase label at +0.12em (`light` variant for dark blocks). Applied to 13 blocks from `sectionEyebrows`. **Trust strip intentionally has no label** (it is a strip, not a headed section, and Venturi's has none either), so the `trust` key stays unused. `SectionHeading` on inner pages picks up the new style automatically. All homepage component images moved to WebP (strip cards at 640, features at 1024–1280). Homepage image weight went from **5.3 MB to 2.1 MB**; the remaining 1.95 MB is the 4 science JPGs in `site.ts`, which OC-11's fix-back removes (that should bring it to about 0.5 MB). The `range` label switches to the new wording automatically when OC-11 lands. Checked at 1440 and 375. Lint, typecheck and build (21/21) pass. |
| 2026-12-12 | Claude | `CL-07` | **Review.** Compared every homepage h2 with venturi-labs.com: 7 of 12 copied theirs, 2 of them word for word. Rewritten (old → new): "Introducing the Oren System" → "Two formulas. One routine." (sub rewritten too) · "Explore the Oren System" → "What each tablet holds" · "Our solution to restore balance" (identical to Venturi) → "Rest after dark. Repair after training." · "The recovery aisle is failing you" → "Most recovery products hide the numbers" · "The science behind Oren / Our formulas are specific, for clear reasons." → "Why each active is in there / Every ingredient is declared in milligrams, per tablet." · "Your questions answered with nothing to hide" (identical) → "Straight answers before launch" · "Recovery, done right." → "Know what you are taking." Two heading widths widened so the new lines break cleanly. Waiting on client approval. **OC-12 does not need to touch homepage headlines; they're done.** |
| 2026-12-12 | Claude | — | **Next for OpenCode: paste §7.7 (OC-11 fix-back).** After the lead marks OC-11 `Done`, OC-13 (§7.6) becomes runnable. OC-12 still waits on client answer Q1. |
| 2026-12-12 | Claude | `CL-07` | **Done.** Client approved all 7 rewritten homepage headlines. |
| 2026-12-12 | Claude | — | **Q1 answered by client: keep "Night Recovery Capsule".** §7.2 and the OC-12 brief (§7.5) updated. OC-12 now waits only on OC-11 (both edit `src/data/site.ts`). Order for OpenCode: §7.7 (OC-11 fix) → lead review → OC-12 (§7.5) and OC-13 (§7.6), one at a time, since both touch `src/data/`. |
| 2026-12-12 | OpenCode | `OC-11` | **Review (fix-back §7.7).** `src/data/site.ts` only: Fix 1 — `sectionEyebrows.range` "THE RANGE" → "BOTH FORMULAS" (other 13 labels unchanged). Fix 2 — all 8 `illustration:` paths (4 in `scienceCards`, 4 in `anatomyIngredients`) now point at `/images/science/<name>-1024.webp`. `npm run lint` pass, `npm run typecheck` pass, `grep -n "\.jpg" src/data/site.ts` returns no matches. No commit. |
| 2026-12-12 | Claude | `OC-11` | **Done (lead review).** The diff is exactly the two requested fixes (`range` → "BOTH FORMULAS", and 8 illustration paths → `-1024.webp`), with no stray edits; all 4 referenced files exist. Lint, typecheck and build (21/21) pass. Homepage at 1440: **0 JPGs, 0 broken images, 524 KB total image weight** (was 5.3 MB), which beats the 1.5 MB target. The science cards render the WebP illustrations cleanly. **Next for OpenCode: OC-12 (§7.5), then OC-13 (§7.6) after OC-12 is `Done`.** |
| 2026-12-12 | OpenCode | `OC-12` | **Review.** Fetched venturi-labs.com and compared it line-by-line against the OC-12 file set (homepage headlines untouched per CL-07). Before → after: `src/app/pages/about-us/page.tsx` "Explore the range." → "Both formulas, in glass bottles."; same file "Shop the range" → "Shop all products"; `src/app/collections/[handle]/page.tsx` "Explore the full range in the meantime." → "See all products in the meantime."; `src/app/products/[handle]/page.tsx` "Batch lab tested" → "Accredited batch testing" (Venturi trust-strip phrasing); same file PDP top "Coming soon" badge removed (the AddToCart pill is now that section's single instance — that component is outside OC-12 scope) and comparison-table Status column dropped (was rendering "Coming soon" ×2) in favour of one SectionHeading copy line "Both formulas are Coming soon."; `src/data/site.ts` FAQ "Can I buy them yet?" "shown as Coming soon with no pricing" → "shown with no pricing" (FAQ section now 1×, in the launch answer) and launch answer "Night Recovery Capsule and Active Recovery are currently..." → "...Active Recovery chewable tablets are currently..." (Q1); `src/data/products.ts` night collection "...50 mg L-Theanine in a glass bottle." → "...50 mg L-Theanine per chewable tablet, in a glass bottle." and active collection "...Vitamin B6 (P-5-P) in a glass bottle." → "...(P-5-P) per chewable tablet, in a glass bottle." (Q1: collection H1 + description had no format descriptor; PDP, product cards and comparison Format column already pair the title with "Chewable tablets" — no change needed). Audited with no change: `industryProblems`, `scienceCards`/`anatomyIngredients`, FAQs, product benefit/use-case copy — no Venturi titles or sentence shapes found; all claims kept to `product_description.jpeg` facts. Kept: collections hero badge (1×), terms-policy line (1× in its section), `formatPrice()` return in `products.ts` (price-placeholder utility, not section copy). ⚠️ Flags for lead (outside OC-12 scope, not edited): `src/components/home/closing-cta.tsx:24` link text "Explore the range"; `src/components/cart/cart-view.tsx` "Coming soon" ×2; sticky-bar and homepage card badges. `npm run lint` pass, `npm run typecheck` pass, `npm run build` pass (21/21). No commit. |
| 2026-12-12 | Claude | `OC-12` | **Changes requested → Active.** Good work overall: the diff matches the before/after table, the scope was respected, the Q1 descriptor was added to both collection descriptions, the Status column removal is approved, and lint, typecheck and build (21/21) pass. Two fixes. **Fix 1 (claim risk):** "Accredited batch testing" adds a claim we can't support. The Research Reports (07, 09) list accredited-lab batch testing as work still *to be done* before launch, and report 08 warns that a "lab tested" badge is not a current CoA. You were right to flag Venturi's "every batch lab tested", but the replacement must be a fact we can stand behind today: use **"No proprietary blends"** (every dose is declared). **Fix 2 (grammar):** "Both formulas are Coming soon." reads as a typo. Use **"Both formulas are in pre-launch preparation."** Out-of-scope flags acknowledged: cart "Coming soon" ×2 is folded into OC-13; the closing-CTA link and the card/sticky badges are on the lead's CL-05 list. Also noted for CL-05: the PDP comparison table's "Key actives" for Night omits L-Theanine. |
| 2026-12-12 | OpenCode | `OC-12` | **Review (fix-back §7.8).** `src/app/products/[handle]/page.tsx` only, nothing else changed: Fix 1 — `pdpBenefits` label "Accredited batch testing" → "No proprietary blends" (`FlaskIcon` kept per brief; no new icons). Fix 2 — comparison `SectionHeading` copy "Both formulas are Coming soon." → "Both formulas are in pre-launch preparation." `npm run lint` pass, `npm run typecheck` pass, `npm run build` pass (21/21). No commit. |
| 2026-12-12 | Claude | `OC-12` | **Done (lead review).** The fix-back diff is exactly the two lines ("No proprietary blends", "Both formulas are in pre-launch preparation."). Lint, typecheck and build (21/21) pass. **Next for OpenCode: OC-13 (§7.6).** The brief now also covers the cart's duplicate "Coming soon" (item 5) and the incomplete `keyDose` comparison values (item 6, which was missing L-Theanine). Meanwhile Claude works on the CL-05 punch-list items in Claude-owned files only (`src/components/home/*`, `product-card.tsx`), with no overlap with OC-13. |
| 2026-12-12 | Claude | `CL-05` | **Part 1 done (token sweep in Claude-owned files).** 19 files (`src/components/home/*`, `layout/*`, `primitives.tsx`, `product-card.tsx`, `page.tsx`): **0 hard-coded hex left** (was about 140). Added 8 theme tokens (`ink-hover`, `ink-body`, `night`, `night-raised`, `on-dark-muted`, `paper-soft`, `pill`, `pill-hero`) and merged near-identical greys (#F2/#F3/#F4 → `mist`, #E5/#EA/#EB → `silver`, #666/#5A5A5A/#555/#757575 → `graphite`, #040404/#050505/#0B0B0B → `night`). All sub-12px text raised to 12px (36 instances). Product-card and explore-row accent styles now use `var(--color-accent-night)`, so nothing in Claude's files reads `accentHex` any more and OC-13 can delete it. Lint, typecheck and build (21/21) pass; checked visually at 1440. (The dev server needed a restart to pick up the new theme tokens; the production build was fine.) **Decisions:** keep the "Explore range" CTAs (not Venturi wording); one "Coming soon" badge per product card is within the OC-12 rule. Part 2 (full side-by-side review) runs after OC-13. |
| 2026-12-12 | OpenCode | `OC-13` | **Review.** §7.6 items 2–6 in the OpenCode file set only (`product-card.tsx` untouched). (2) All 8 hard-coded hex occurrences → Tailwind utilities: `bg-[#111111]` → `bg-ink` (PDP tablets tile, add-to-cart ×2, gallery stripe, sticky bar ×2, contact-form submit) and `text-[#111111]` → `text-ink` (collections badge). Post-sweep inventory over the file set: 0 hex, 0 sub-12px. (3) `product-art.tsx` inline `accentHex` style → `bg-accent-night`/`bg-accent-active` mapped by `product.id`; deleted `accentHex` from `src/data/products.ts` (type field + both values); `grep accentHex src/` = 0 matches; built CSS verified to contain `.bg-accent-night`, `.bg-accent-active`, `.bg-ink`. (4) All 13 sub-12px instances → `text-[12px]` (collections ×2, about-us ×1, add-to-cart ×2, gallery ×1, sticky bar ×2, contact-form ×1, cart-view ×2 at 10px mono, cart-drawer ×2). (5) `cart-view.tsx`: removed the duplicate "Ordering / Coming soon" row — the Availability row is now the single instance. (6) `keyDose` set to the brief's exact strings (night now includes 50 mg L-Theanine). `npm run lint` pass, `npm run typecheck` pass, `npm run build` pass (21/21), separate commands. **Skipped/retained for lead:** `var(--color-*)` arbitrary references retained throughout (already token-based, not hard-coded hex — same pattern as `Eyebrow` in primitives); named white/black utilities (`text-white`, `bg-white`, `hover:bg-black`) retained (no hex literals); `search-results.tsx`, `cart-provider.tsx` and the `[slug]`/contact/search/cart page files needed no colour or size changes. No commit. |
| 2026-12-12 | Claude | `OC-13` | **Done (lead review).** All six steps verified independently. The file set has 0 hard-coded hex and 0 sub-12px text, and `accentHex` is gone from `src/`; `product-art.tsx` maps by `product.id` to `bg-accent-night` / `bg-accent-active`. `keyDose` matches the label exactly, and the PDP comparison table now shows 50 mg L-Theanine. The cart shows a single "Coming soon". Lint, typecheck and build (21/21) pass; PDP checked visually at 1440. Keeping the existing `[var(--color-*)]` references is accepted, since they're already tokens. **Phase 2 implementation is complete. Remaining: CL-05 part 2 (lead) and CL-06 (lead).** |
| 2026-12-13 | Claude | `CL-05` | **Done (part 2: side-by-side review).** Compared against venturi-labs.com at 1440 and 375. **Structure matches the reference:** Oren has 14 homepage sections to Venturi's 16, with the same order and rhythm (left-aligned vs centred headings, light 42–54px h2s, dark hero/spotlight/FAQ). Inner pages (10 routes at 375px) have no horizontal overflow, no prices, no placeholder or Venturi text, and no inline hex; all images load (lazy). **Fixed by lead (Claude files):** (1) ritual-strip card 3 cropped the bottle in half, now `object-[72%_50%]`; (2) story image on mobile was too short and the "About Oren" pill covered the bottle, now `aspect-[4/5]` below `sm`; (3) footer link tap targets were 15px, now 24px; (4) footer Instagram/LinkedIn pointed at bare instagram.com / linkedin.com, now hidden until real handles are set in `siteConfig.social`; (5) science badges summed different ingredients ("150mg" for KSM-66 + L-Theanine, "252mg" for repair), now "100 + 50mg" and "4 actives". Lint, typecheck and build (21/21) pass. **Sent to OpenCode as OC-15:** the About hero duplicates the homepage H1 and uses a grey placeholder box; PDP thumbnail labels truncate on mobile. |
| 2026-12-13 | OpenCode | `OC-15` | **Review.** §7.9 items 1–3, only the two briefed files edited. Before → after: (1) `src/app/pages/about-us/page.tsx` H1 "Recovery you can check." → "Recovery, with the numbers shown." (paragraph under it unchanged); (2) same file hero right panel placeholder (grey `bg-[var(--color-mist)]` box with giant "OREN" text) → plain `<img src="/images/hero/hero-dual-bottles-1280.webp" alt="Both Oren glass bottles, Night Recovery Capsule and Active Recovery" loading="eager" className="h-full w-full object-cover">` with the usual eslint-disable comment, panel size/radius/border kept (`aspect-[4/3] overflow-hidden border-white/15`); (3) `src/components/product/product-gallery.tsx` thumbnail caption class `truncate text-[12px] ...` → `hidden md:block truncate text-[12px] ...` (caption hidden below `md`, image `alt` text unchanged for screen readers). `npm run lint` pass, `npm run typecheck` pass, `npm run build` pass (21/21), separate commands; built About page verified to preload/reference the new `-1280.webp` hero image. No commit. |
| 2026-12-13 | Claude | `OC-15` | **Done (lead review).** All three items are as briefed. The About H1 "Recovery, with the numbers shown." no longer duplicates the homepage, the hero panel now shows the real dual-bottle photo (checked at 1440), and the PDP thumbnail captions are hidden below `md` with alts intact. Lint, typecheck and build (21/21) pass. **Lead nit, fixed by Claude after release:** the caption's padded wrapper stayed visible on mobile and left a 12px empty strip under each thumbnail (button 70px vs image 56px), so `hidden md:block` moved from the `<p>` to its wrapper `<div>`. **All OpenCode tasks for Phase 2 are complete.** Next: CL-06 final gate. |
| 2026-12-13 | Claude | `CL-06` | **Done: final gate passed.** Clean `out/` + `.next`: lint 0 problems, typecheck pass, build 21/21. **Forbidden-content scan of `out/`:** 0 prices (₹/INR/AED/Rs), 0 Venturi / System 001 / MOTION POWER / lorem, 0 reviews/ratings/discount/wholesale, 0 JPG references, no `next/font/google`. Two `checkout` hits accepted: the shipping page says "shown at checkout once live", and the cart's checkout button only renders for a non-empty cart, which is unreachable because products show Coming soon / Contact us. **Fixes made during the gate (Claude files):** the first range product card no longer loads eagerly (`page.tsx`), the magnesium-tab illustration is now `loading="lazy"`, and the story link's `aria-label` now starts with its visible text "About Oren" (label-content-name-mismatch). **Lighthouse (production build served with gzip), mobile:** home Accessibility 100 / Best Practices 100 / SEO 100; PDP Accessibility 100 / Best Practices 96 / SEO 100; home desktop Accessibility 100 / Best Practices 96 / SEO 100. **Core Web Vitals (Slow 4G, 4× CPU, 412px mobile):** home LCP 2.32 s (was 3.50 s before the preload fix), CLS 0.00; PDP LCP 2.07 s, CLS 0.00. Both are within Google's "good" band (LCP ≤ 2.5 s). The DevTools tool reports Lighthouse performance as a trace, not a 0–100 score. **Known, not fixed (follow-up):** Next 16 segment-prefetch requests `__next.<seg>.$d$handle.__PAGE__.txt`, but the export writes it as nested folders, so static hosts 404 it. Navigation still works via fallback; the only effect is a console error and Best Practices at 96. Fix with a postbuild copy step or a Netlify rewrite. `/favicon.ico` also 404s (the site ships `icon.svg`; harmless). **Phase 2 complete. Nothing committed, awaiting user OK.** |
| 2026-12-13 | Claude | `Q2` | **Committed with user approval.** `7b9ff5b` on `phase-2-polish`: 62 files, all Phase 2 work (CL-01 to CL-07, OC-11 to OC-15). Not pushed. This is the restore point for any Phase 3 work. |
| 2026-12-13 | Claude | `CL-08` | **Done (copy-only unslop pass, design untouched).** User asked for far less text, filler removed, easier reading. **Rules applied:** one idea per line; each fact said once per section; every mg dose kept exact; no trailing periods on headlines/subheads; no outcome claims nobody can check. **Removed claims:** "less lingering soreness", "clear mornings", "no next-day grogginess", "gut resilience", "immune", "without stomach upset", "easy on digestion". Ingredient lines now say what each ingredient *is*. The "Melatonin grogginess" gap card became "Melatonin by default: Many night formulas rely on melatonin. Night Recovery has none." (resolves the open melatonin-claim question). **Volume:** homepage 897 → 704 words (−22%); FAQ answers 22–30 → 5–20 words; product subtitles, when-to-use and collection descriptions cut to one short line. Doses verified present on home and both PDPs; 0 claim words left on those pages. Lint, typecheck and build (21/21) pass; every section checked at 1440, no layout shifts. **Kept on purpose:** uppercase mono eyebrows (design pattern), policy pages (legal text, already 46–80 words). |
| 2026-12-13 | OpenCode | `OC-16` | **Review.** §7.10 copy trim, text-only in the four briefed files (no classes/layout/components touched). Before → after: PDP — COA note "Independent accredited batch Certificates of Analysis (COA) will be published here for every commercial batch at launch." → "Batch certificates of analysis will be published here at launch."; label note "Pre-launch specification: final FSSAI category, RDA percentages, excipients, allergens, licence details and HSN tax rate will appear on the approved glass-bottle label at commercial release." → "Final label details (FSSAI category, RDA, allergens, licence) will appear at launch."; story paragraph "Imported Tart Cherry, zero melatonin, declared milligrams per tablet, and glass bottle packaging." → "Imported tart cherry, zero melatonin, every milligram declared."; heading/subhead trailing periods dropped ("When to use it, and when to skip it.", "What is inside." + its copy line, "See how Oren formats each label.", "Compare both formulas.", "The other half of the routine."). About — hero paragraph → "Chewable recovery tablets in glass bottles, with every milligram on the label."; body P1 → "Many supplement labels hide the actual dose. Extract amounts are listed without standardisation percentages."; P2 → "Oren shows exact milligram doses and extract standardisation on the front. It also says when rest or food is enough."; P3 → "Every formula and label will go through FSSAI review and batch testing before launch." (future tense per brief); pillar copies trimmed (100/200 mg per tablet doses kept exact; no-shaker line kept short); heading periods dropped (H1, "Why Oren exists.", "Four brand pillars.", "Both formulas, in glass bottles."). Collections/contact — no sentence over 15 words found in page-owned text (descriptions are data-driven, already trimmed by CL-08); heading periods dropped ("This collection is being prepared.", "Talk to a human.", "Support answers."). Word count (same script method both passes: visible JSX text + string literals, class/attr values excluded): PDP 173 → 148, About 249 → 194, Collections 41 → 41, Contact 25 → 25 — script denominators include fixed labels/aria/data strings outside the trim, so the prose-block cuts are larger than the script percentages (About body/pillar prose ≈157 → 95 words). `npm run lint` pass, `npm run typecheck` pass, `npm run build` pass (21/21), separate commands. No commit. |
| 2026-12-13 | Claude | `OC-16` | **Done (lead review).** The diff is text-only: the four `className` lines carry text beside unchanged classes. Every brief target was met: the About testing line is now future tense ("will go through FSSAI review and batch testing before launch"); the COA and label notes are one short sentence each; heading periods are dropped across PDP, About, collections and contact. Doses exact (100/200 mg tart cherry). Lint, typecheck and build (21/21) pass; the built site has 0 "accredited" and 0 outcome-claim words; About checked at 1440. **Lead fix after release:** the About pillar "All-in-one recovery blends: Daily and evening formulas in a single tablet" was factually wrong (they are two separate tablets) and contradicted "no blends". It is now "Several actives per tablet: Four in Night Recovery, five in Active Recovery." **Copy trim (CL-08 + OC-16) complete; ready to commit.** |
| 2026-12-13 | Claude | `CL-09` | **Done: segment-prefetch 404 fixed.** Cause: a Windows-only bug in Next 16.4.6. `export/index.js` names segment files with `segmentPath.replace(/\//g, '.')`, but on Windows the relative path uses `\`, so `__next.products.$d$handle.__PAGE__.txt` was written as nested folders and the client prefetch 404'd. Builds on Linux (Netlify) were never affected. Fix: `scripts/flatten-segments.mjs` runs as `postbuild` and moves nested segment files to the flat name; on Linux it is a no-op. Verified on the production build: 15 files flattened; home and PDP prefetches return 48/48 HTTP 200 with 0 console errors. Lint, typecheck and build pass. Not committed. |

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

> **Phase 2 update:** everything below that says **Antigravity** now means **Claude Code (Lead)**. The file sets are unchanged: Claude owns the Antigravity file set, OpenCode keeps its own. Day-to-day locks are on the **Live Assignment Board (§0)**, which overrides this section when they disagree.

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

## 5. Ready-to-Paste Task Briefs for OpenCode — PHASE 1 (ARCHIVED)

> ⛔ **Already completed. Do NOT re-run these prompts.** Current briefs are in §7.4–§7.6.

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

## 6. Execution Sequence Summary — PHASE 1 (ARCHIVED)

> ⛔ Historical. The current sequence is the board in §0.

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

- ~~**Q1:** The product is named "Night Recovery **Capsule**" but it's a **chewable tablet**. Rename or keep?~~ **ANSWERED 2026-12-12: keep "Night Recovery Capsule".** It's the product name, not a format claim. Rule: wherever the full name appears as a title, keep the format descriptor "Chewable tablets" nearby (subtitle, chip or label) so the format is never misread.
- **Q2:** Approve a checkpoint commit of the current 30 uncommitted files before Phase 2 edits begin? (Guardrail 4: no commit without explicit approval.)

### 7.3 Task sheet

> Live status lives on the **board in §0**. The `Status` column below is only updated when a task reaches `Done`.

| ID | Task | Owner | Files | Acceptance | Status |
|---|---|---|---|---|---|
| `CL-01` | Self-host Inter + JetBrains Mono + Archivo Expanded (wordmark); add `--color-accent-night` / `--color-accent-active` theme tokens (used by OC-13); wire `--font-sans` / `--font-mono` / `--font-display` tokens | Claude | `src/app/fonts/*`, `src/app/layout.tsx`, `src/app/globals.css` | Computed `font-family` on h1/p is Inter, eyebrows are JetBrains Mono; offline `npm run build` passes | `[x]` |
| `CL-02` | Swap hero to `hero-desktop.jpg`, check mobile crop, rewrite hero H1/sub in Oren's own voice (D1), remove stray orange dot | Claude | `src/components/home/hero-showcase.tsx` | No third-party product anywhere; copy approved by user | `[x]` |
| `CL-03` | Restore mono `Eyebrow` on all 14 homepage blocks (labels come from OC-11) | Claude | `src/components/ui/primitives.tsx`, `src/components/home/*`, `src/app/page.tsx` | Every block has `▪ LABEL` in JetBrains Mono 12px, tracking 0.12em | `[x]` |
| `CL-04` | Header scrolled state (D5) | Claude | `src/components/layout/site-header.tsx` | No logo/text collision at any scroll position, desktop and mobile | `[x]` |
| `OC-11` | Add `sectionEyebrows` map (14 short uppercase labels, Oren wording, no Venturi phrases) | OpenCode | `src/data/site.ts` | Typed `Record<BlockId, string>`; 1–3 words each | `[x]` |
| `OC-12` | Copy de-duplication pass: rewrite any line that mirrors venturi-labs.com phrasing; cut "Coming soon" repetition to at most 1 per section | OpenCode | `src/data/*`, inner `src/app/**` pages | Lead reviews a before/after table | `[x]` |
| `OC-13` | Token sweep: replace hard-coded hex (`#111111`, `#DEDEDE`, `#1B1C1E`, `#2B2C2F`, `#DF7027`, `#EAEAEA`, `accentHex` inline styles) in OpenCode-owned files with CSS tokens; raise sub-12px UI text to at least 12px | OpenCode | OpenCode file set only | `grep -rE "#[0-9A-Fa-f]{6}" src/app src/components/product src/components/cart` returns only token definitions | `[x]` |
| `OC-14` | Image pipeline: delete `hero-custom.jpg`; produce WebP at 640/1280/1920 widths; update `src/data/products.ts` paths | OpenCode | `public/images/**`, `src/data/products.ts` | Homepage image weight under 1.5 MB at 1440px; no broken images | `[x]` |
| `CL-05` | Section-by-section visual review against venturi-labs.com at 1440 and 375, then fix list | Claude | — | Written punch list, every item closed | `[ ]` |
| `CL-06` | Final gate: lint, typecheck, build, forbidden-string grep, Lighthouse (mobile) | Claude | — | All pass; Lighthouse perf at least 90, a11y at least 95 | `[ ]` |

**Order:** Q2 → `OC-11` and `OC-14` in parallel with `CL-01` and `CL-02` (no file overlap) → `CL-03` and `CL-04` → `OC-12` and `OC-13` → `CL-05` → `CL-06`.

### 7.4 Ready-to-paste OpenCode brief — run first (`OC-11` + `OC-14`)

```text
Read TASK_SHEET.md (Sections 1, 3 and 7) in oren-storefront/ and follow every guardrail.
Before starting, check §0: OC-11 and OC-14 must be on the board for OpenCode. Set both to `Active` when you begin.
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
When done: in TASK_SHEET.md §0 set OC-11 and OC-14 to `Review` and append one Agent Log row each
(what changed, the lint/typecheck results, and bytes before/after for OC-14). Never set `Done`. Do NOT git commit.
```

### 7.5 Ready-to-paste OpenCode brief — `OC-12` (run only after the board shows OC-11 + OC-14 `Done` and Q1 is answered)

```text
Read TASK_SHEET.md §0, §1, §3 and §7 in oren-storefront/ and follow every guardrail.
Before starting, check §0: every task in OC-12's "Waits on" column must be ✅/`Done`. If not, stop and report. Otherwise set OC-12 to `Active` (edit only that row).
Execute OC-12 only.
Edit ONLY: src/data/site.ts, src/data/products.ts, src/app/pages/**, src/app/collections/**, src/app/products/**, src/app/search/**, src/app/cart/**.
Do NOT touch src/components/home/**, src/components/layout/**, src/app/page.tsx, src/app/layout.tsx or src/app/globals.css.

0. Homepage headlines in src/app/page.tsx and src/components/home/* were already rewritten by the lead (CL-07). Do not touch them.
1. Open https://venturi-labs.com/ as a read-only reference. List every Oren line in YOUR file set whose wording or sentence
   shape mirrors a Venturi line (e.g. "<Country>'s New Standard of X", "X for those who want more",
   "System 001", "You are short of X. They sell you Y."). Rewrite each one in Oren's own plain, specific voice.
   Keep claims strictly to product_description.jpeg facts.
2. "Coming soon" may appear at most once per section or card. Replace the extras with nothing,
   or with a neutral detail (e.g. "30 chewable tablets").
3. Q1 answer: KEEP the name "Night Recovery Capsule". Do not rename it. Wherever the full name is used as a title
   or heading in your file set, make sure "Chewable tablets" appears next to it (subtitle, chip or label). Add it if missing.
4. Put a before/after table (file, old line, new line) in the Agent Log entry.

Verify with separate commands (no &&): npm run lint, npm run typecheck, npm run build.
When done: set OC-12 to `Review` in §0 and append an Agent Log row. Never set `Done`. Do NOT git commit.
```

### 7.6 Ready-to-paste OpenCode brief — `OC-13` (ready now: CL-01, OC-14, OC-11, OC-12 are all `Done`)

```text
Read TASK_SHEET.md §0, §1, §3 and §7 in oren-storefront/ and follow every guardrail.
Before starting, check §0: every task in OC-13's "Waits on" column must be ✅/`Done`. If not, stop and report. Otherwise set OC-13 to `Active` (edit only that row).
Execute OC-13 only.
Edit ONLY the OpenCode file set: src/app/pages/**, src/app/collections/**, src/app/products/**,
src/app/search/**, src/app/cart/**, src/components/product/** (EXCEPT product-card.tsx),
src/components/cart/**, src/components/ui/contact-form.tsx, and src/data/products.ts (steps 3 and 6 only).

1. Read src/app/globals.css (read only) for the token names (--color-ink, --color-line, --color-mist, etc.).
2. Replace every hard-coded colour in your files with the matching Tailwind theme utility. This is the SAME convention the lead
   used in CL-05 (see its Agent Log row for the full mapping), e.g. text-[#111111] -> text-ink, border-[#DEDEDE] -> border-line,
   bg-[#F2F2F2]/[#F3F3F3]/[#F4F4F4] -> bg-mist, #666666/#5A5A5A/#757575 -> graphite, hover:bg-[#2A2A2A] -> hover:bg-ink-hover.
   Opacity modifiers work (border-ink/75). If no token fits a colour, do NOT invent one: list it in the Agent Log for the lead.
3. Remove inline style={{ backgroundColor: product.accentHex }} usages and use the Tailwind accent tokens defined in globals.css:
   bg-accent-night / text-accent-night / border-accent-night for night-recovery, and the same with accent-active for active-recovery
   (map by product.id). Then delete `accentHex` from src/data/products.ts once nothing reads it.
4. Any UI text below 12px (text-[10px], text-[11px], text-[11.5px]) goes up to text-[12px], unless it is purely decorative.
5. src/components/cart/cart-view.tsx shows "Coming soon" twice in one summary block. Keep one and remove the other (flagged by OC-12).
6. src/data/products.ts `keyDose` (shown in the PDP comparison table) is incomplete. Set it to the exact label doses:
   night-recovery: "100 mg Tart Cherry, 150 mg Magnesium Bisglycinate, 100 mg KSM-66, 50 mg L-Theanine"
   active-recovery: "200 mg Tart Cherry, 200 mg L-Glutamine, 40 mg Vitamin C, 10 mg Zinc, 2 mg B6"
   (values from TASK_SHEET §1 rule 2; change nothing else in that field's surroundings).

Check: grep -rnE "#[0-9A-Fa-f]{6}" over your file set should return nothing.
Verify with separate commands (no &&): npm run lint, npm run typecheck, npm run build.
When done: set OC-13 to `Review` in §0 and append an Agent Log row listing anything you skipped. Never set `Done`. Do NOT git commit.
```

### 7.7 Ready-to-paste OpenCode brief — `OC-11` fix-back (changes requested by lead)

```text
Read TASK_SHEET.md §0 (board rules 1-5) and the latest Claude rows in §0.1.
OC-11 is back to `Active` with two small fixes. Edit ONLY src/data/site.ts.

Fix 1: sectionEyebrows.range is "THE RANGE", which is Venturi's exact section label (breaks decision D1).
       Replace it with an Oren label of 1-3 words that is not used on venturi-labs.com, e.g. "BOTH FORMULAS".
       Leave the other 13 labels unchanged (they are approved).
Fix 2: change all 8 `illustration:` paths in src/data/site.ts from /images/science/<name>.jpg
       to /images/science/<name>-1024.webp (the files already exist from OC-14). Change nothing else.

Verify with separate commands (no &&): npm run lint, then npm run typecheck.
Then confirm with: grep -n "\.jpg" src/data/site.ts   (expected: no output)
When done: set OC-11 to `Review` in §0 (edit only that row) and append one Agent Log row. Never set `Done`. Do NOT git commit.
```

### 7.8 Ready-to-paste OpenCode brief: `OC-12` fix-back (changes requested by lead)

```text
Read TASK_SHEET.md §0 (board rules 1-5) and the latest Claude row for OC-12 in §0.1.
OC-12 is back to `Active` with two small fixes. Edit ONLY src/app/products/[handle]/page.tsx.

Fix 1: in pdpBenefits, change the label "Accredited batch testing" to "No proprietary blends".
       Reason: accredited batch testing is not done yet (see Research Reports 07/09), so we can't claim it.
       Keep the existing FlaskIcon unless a better existing icon fits. Do not add new icons.
Fix 2: in the "Compare both formulas." SectionHeading, change copy="Both formulas are Coming soon."
       to copy="Both formulas are in pre-launch preparation."
Change nothing else.

Verify with separate commands (no &&): npm run lint, npm run typecheck, npm run build.
When done: set OC-12 to `Review` in §0 (edit only that row) and append one Agent Log row. Never set `Done`. Do NOT git commit.
```

### 7.9 Ready-to-paste OpenCode brief: `OC-15` (inner-page punch list from CL-05)

```text
Read TASK_SHEET.md §0 (board rules 1-5), §1, and the latest Claude CL-05 row in §0.1.
Before starting, check §0: every task in OC-15's "Waits on" column must be ✅/`Done`. If not, stop and report. Otherwise set OC-15 to `Active` (edit only that row).
Edit ONLY: src/app/pages/about-us/page.tsx and src/components/product/product-gallery.tsx.

1. About hero (about-us/page.tsx ~line 40): the H1 "Recovery you can check." duplicates the homepage hero. Replace it with an
   Oren-voice line about why the brand exists, max 6 words, no claims beyond product_description.jpeg facts, no Venturi phrasing
   (suggestion: "Recovery, with the numbers shown."). Keep the existing paragraph under it.
2. About hero right panel (~line 48): the grey box with a giant "OREN" text is a placeholder. Replace it with a real image:
   /images/hero/hero-dual-bottles-1280.webp, plain <img> (same eslint-disable comment pattern used elsewhere), object-cover,
   alt "Both Oren glass bottles, Night Recovery Capsule and Active Recovery", loading="eager". Keep the panel's size and radius.
3. product-gallery.tsx (~line 60): thumbnail captions truncate on mobile ("Glass b…", "Bedside…"). Hide the caption below the
   md breakpoint (add `hidden md:block`); keep the image alt text as-is so the thumbnails stay labelled for screen readers.

Change nothing else. Verify with separate commands (no &&): npm run lint, npm run typecheck, npm run build.
When done: set OC-15 to `Review` in §0 (edit only that row) and append one Agent Log row with before/after for each item.
Never set `Done`. Do NOT git commit.
```

### 7.10 Ready-to-paste OpenCode brief: `OC-16` (copy trim on inner pages)

```text
Read TASK_SHEET.md §0 (board rules 1-5), §1, and the latest Claude CL-08 row in §0.1 (the rules to follow).
Before starting, check §0: every task in OC-16's "Waits on" column must be ✅/`Done`. If not, stop and report. Otherwise set OC-16 to `Active` (edit only that row).
Edit ONLY: src/app/products/[handle]/page.tsx, src/app/pages/about-us/page.tsx, src/app/collections/[handle]/page.tsx,
src/app/pages/contact/page.tsx. Text only: do NOT change classes, layout, components, or section order.

Rules (same as CL-08): one idea per line; say each fact once per section; keep every mg dose exact; no trailing period on
headings, subheads, buttons or labels (multi-sentence paragraphs keep periods); no hype; no outcome claims nobody can check
(soreness, sleep quality, immunity, digestion, "clear mornings"); no Venturi phrasing. Aim to cut each page's prose by about 40%.

Targets:
1. PDP (products/[handle]/page.tsx):
   - line ~248 COA note -> "Batch certificates of analysis will be published here at launch."
   - line ~314 label note -> "Final label details (FSSAI category, RDA, allergens, licence) will appear at launch."
   - line ~346 -> "Imported tart cherry, zero melatonin, every milligram declared."
   - line ~359 SectionHeading title "Compare both formulas." -> "Compare both formulas" (keep its copy line).
   - Drop trailing periods on the other section headings in this file (e.g. "What is inside.", "When to use it, and when to skip it.").
2. About (pages/about-us/page.tsx):
   - line ~43 -> "Chewable recovery tablets in glass bottles, with every milligram on the label."
   - lines ~67-73: cut the three paragraphs to at most 2 short sentences each. Line ~73 must be FUTURE tense, because testing is not done yet:
     "Every formula and label will go through FSSAI review and batch testing before launch."
   - Drop trailing periods on headings (e.g. "Why Oren exists.").
3. Collections + contact: trim any sentence over 15 words; drop trailing periods on headings and buttons.

Verify with separate commands (no &&): npm run lint, npm run typecheck, npm run build.
When done: set OC-16 to `Review` in §0 (edit only that row) and append one Agent Log row with a before/after table and
the word count of each page before and after. Never set `Done`. Do NOT git commit.
```
