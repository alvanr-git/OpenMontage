# PropertySpy Website Design, Style, Format & Content Review Gate

Every update, redesign, component, guide, article, or new feature in `propertyspy` MUST be audited against all four pillars below before closing the session.

---

## 1. Design & Visual System
- **Palette & Tokens:** Use the warm paper-and-ink palette defined in `styles/globals.css` (`#FAF8F4` cream paper, `#F2EDE4` warm secondary tint, `#0B1F3A` deep navy ink, `#B8963E` / `#8C6D1F` brass accents, `#D6CFC2` hairline borders).
- **Consistent Radii & Borders:** Cards (`--radius-card: 6px`) and interactive controls (`--radius-control: 6px`) use consistent sharp architectural corners with `--border-strong: #D6CFC2` (elevating to `#0B1F3A` on hover). Never revert to bright `#3B82F6` blue card borders or mismatched `12px`/`14px` outer cages.
- **Typography:** Strictly two font families only — `'DM Serif Display', serif` for display/headings and `'DM Sans', sans-serif` with `font-variant-numeric: tabular-nums` for body text, prices, PSF, and tables. Never reference `Fraunces` or add a third monospace font.
- **Zero AI-Slop Chrome:**
  - Open tool, directory, news, guide, and calculator pages directly with editorial mastheads (zero dark `.page-hero` SaaS marketing banners).
  - Start sections directly with `<h1>` or `<h2>` — zero `ALL CAPS` eyebrow kickers, zero colored square dot prefixes, zero decorative `01`/`02` numbering, and zero rainbow pill/tag walls inside cards.
  - Group secondary panels with hairline dividers and warm tint (`#F2EDE4`) instead of nested card-in-card cages.

---

## 2. Style, Format & Motion Hygiene
- **Reusable Motion Primitives (`styles/globals.css`):** Use standardized primitives instead of ad-hoc inline JS `onMouseEnter`/`onMouseLeave` DOM mutations:
  - `.ps-card`, `.ps-card-media`, `.ps-card-title` for card hover lift, subtle media zoom, and tactile `:active` tap press.
  - `.ps-tab-btn` + `<div key={activeTab} className="ps-panel-swap">` for underline tabs and smooth panel swaps.
  - `.ps-row-link` and `.ps-arrow-link` / `.ps-arrow` for editorial index rows and arrow glides.
  - `.ps-faq-trigger`, `.ps-faq-panel`, `.ps-faq-icon` for smooth CSS Grid accordion expand/collapse.
  - `.ps-reveal` and `.ps-stagger` for progressive reveals (always backed by the `IntersectionObserver` + `900ms` failsafe in `pages/_app.js` so content can never get stuck invisible).
- **Transition Hygiene:** Name explicit CSS properties (`transform`, `opacity`, `border-color`, `box-shadow`, `background-color`, `color`, `grid-template-rows`) under `--ease-out-expo: cubic-bezier(0.22, 1, 0.36, 1)`. **Never** use `transition: all`. Guard hover transforms behind `@media (hover: hover)` and respect `@media (prefers-reduced-motion: reduce)`.
- **Safe Hydration & Images:** Use `<style dangerouslySetInnerHTML={{ __html: ... }} />` instead of raw template strings in JSX `<style>` tags to avoid React hydration mismatches (`#425`/`#423`). Always pair remote/Drive property card images with a clean local district (`/images/districts/d<N>.jpg`) or waterfront (`/images/guides/singapore-condo-waterfront.jpg`) `onError` fallback (only districts `[2,3,4,5,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,25,26,27,28]` have dedicated JPGs).

---

## 3. Content, Editorial & Conversion Consistency
- **Standardized `TL;DR`:** Use `<EditorialTldr />` (`label="TL;DR"`) for summaries on guides and news articles; never revert to `"Key Takeaways"`.
- **Contextual FAQs Only:** Standalone `/faq` is permanently retired (`308 -> /guides` in `next.config.js`). Embed `<ContextualFaq />` with surface/topic-matched items across guides, regulations, listings, launches, landed directory, transactions, and news.
- **Site-Wide Cross-Linking:** Include `<RelatedContentHub />` matching relevant property cards, guides, and market briefs (plus `#calculator-budget-matches` in `PropertyCalculators.js`), backed by `injectContextualLinks()` with `currentPath` self-link prevention.
- **Bottom-Right Desktop Pop-Out CTAs:** Keep contact widgets anchored cleanly at bottom-right on desktop (`> 1120px`, non-blocking scroll) and pass contextual payloads via `ps:open-contact-popup` / `data-open-contact="true"` with `autoPrefill`.
- **Editorial Copy & Data Rules:**
  - **Zero em-dashes (`—`) or banned corporate jargon (`Strategic Move & Investor Action`, `calibre`, `benchmark your portfolio`).**
- **Visual & Zoning Context Accuracy:** Every hero photo, map, and caption must match the exact Singapore URA land zoning, tenure, and buyer eligibility of the article, and all editorial guide cards on `/guides` must use unique, non-repeating `heroImage` thumbnails. Never pair a residential-zoned conservation street (such as Emerald Hill, Cairnhill, or Koon Seng Road) with zero-ABSD pure commercial copy or unrestricted foreign-buyer claims, and never label HDB estates (such as The Pinnacle@Duxton) as private CCR condominiums.
  - Zero maintenance fee tables, share values, or cadastral/permit noise inside public project descriptions (`property_editorial_standards.md`).
  - Use root-relative internal URLs (`/listings`, `/guides/...`, `/regulations`) — never hardcode external portal domains or absolute production URLs.
  - Landed transactions serve Alvan's ground-truth dataset only (`lib/landedTransactions.js`, `lib/landedDirectory.js`) — never reintroduce URA REALIS landed fallbacks.

---

## 4. Mandatory Pre-Delivery Verification Gate
Before concluding any website or content feature task:
1. Run `npm run build` in `..\propertyspy` (`scripts/verify-build.mjs` + `next build`) — must exit `0` with all TEST 1–TEST 8 checks green.
2. Run `python eco.py verify` in `PropSpyandCEO` — must pass all cross-repository contract & policy checks.
3. Verify live rendering at `http://localhost:3000` on **desktop (`1440x900`)** and **mobile (`390x844`)**: confirm `0` React hydration errors, `0` broken component images, `0` horizontal overflow (`scrollWidth <= innerWidth`), working interactive states (tabs, FAQs, hover/tap cards, contact pop-out prefill), and visually inspect the final screenshot before reporting to the user.
