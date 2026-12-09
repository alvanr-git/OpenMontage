# PropertySpy Guides & Launch Research Standards

These rules govern all public Knowledge Hub guides (`propertyspy/lib/guidesData.js`, `propertyspy/lib/liveResearchInsights.js`) and project-level Research sections (`propertyspy/lib/launchResearch.js`, `propertyspy/pages/launches/[slug].js`, `propertyspy/components/MobileLaunchView.js`).

## 1. Guides: First-Person Agent Voice, Direct Reader Address & Gated Proprietary Methodology
- Write all guides in **first-person practising-agent voice (`we / our / us`)** paired with **direct second-person reader address (`you / your`)** (e.g. *"We analysed over 200 condos..."*, *"what matters to you"*, *"your house"*, *"your budget"*, *"before you sign"*) rather than detached third-person summaries (*"What 200+ condo research shows..."*, *"Worked Example: ..."*, or *"Contact PropertySpy"*).
- Ensure every guide's `subtitle`, `summary`, and `workedExample.scenario` speak directly to the reader (`you / your`) so both the `/guides` index cards and individual playbooks feel like a personal advisory conversation.
- Present clear property-agent findings, directional trends, and practical buyer recommendations grounded in our live Neon database and GLS tracking.
- Never publish internal underwriting recipes, exact developer breakeven cost-stack breakdowns, raw bank credit formulas, or proprietary residual land-value math.
- Give readers enough insight to see that we have done our research, and invite them to message us for detailed project-specific or household-specific analysis.

## 2. Self-Updating Learning Points
- Keep guide and launch learning points connected to live Neon Postgres caveats (`condo_transactions`), newly launched project sales, and the extensible `GLS_RECENT_AWARDS_WATCHLIST` in `lib/liveResearchInsights.js`.
- Update `GLS_RECENT_AWARDS_WATCHLIST` whenever new URA or HDB Government Land Sales tenders close so learning points continue to grow automatically.

## 3. Layman-Friendly Launch Research Dossiers
- Every active and upcoming new launch with available units (excluding sold-out projects) must render a plain-English **Research** section covering:
  - What the project offers and how it compares locally (`analysisParagraphs`),
  - Clear selling points explaining why the project is a good buy (`sellingPoints`),
  - Specific reader buyer profiles explaining who it fits best (`buyerProfiles`),
  - A practical stack/unit tip with a contact CTA for deeper private advice (`agentTip`).
- Write strictly for everyday layman readers (no technical acronyms such as `ppr`, `IQR`, `OLS`, `GPR`, `P75`, zero maintenance-fee dollar tables, zero em-dashes, and zero banned corporate jargon).

## 4. Scene-First Hooks, Honest Trade-Offs & Rational Proof
- **Open With a Lived Buyer Micro-Moment (Not a Textbook Definition):** In guide introductions, `workedExample.scenario`, and launch `analysisParagraphs`, anchor the opening in a specific, recognizable Singapore buyer moment (e.g., paying years of rent while waiting on a new GLS site, juggling cars in a narrow terrace porch, or facing a \$3M ABSD bill on a second residential home) instead of generic macro commentary.
- **Pair Every Scene With Verifiable Numbers:** Immediately back the lived moment with concrete database evidence (entry quantum, holding cost, land/built-up scale, 1km school radius, MRT walk time, or resale caveat context) so readers feel the situation emotionally and validate it rationally.
- **State the Real Trade-Off Plainly:** In every guide and launch `agentTip`, name the actual catch or decision friction (such as lease decay, west-facing stacks, exit-buyer pool limits, or opportunity cost vs. nearby resale) to reinforce unbiased advisory trust and drive qualified private enquiries.

