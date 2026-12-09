---
trigger: always_on
description: Architectural rules, contextual SEO internal linking anchors, and schema standards for PropertySpy new launch write-ups and project dossiers.
---

# PropertySpy: New Launch Write-Ups & Dossiers Guide

When generating or updating new launch dossiers and project write-ups, produce high-converting, SEO-optimized editorial descriptions that naturally weave in contextual internal linking anchors across the PropertySpy ecosystem.

---

### 1. Architectural Rules for Write-Ups (`description`)

Follow these 5 core rules for the development overview (`description`):

1. **Length & Structure:**
   - **150 to 220 words** divided into exactly **3 concise paragraphs**:
     - **Paragraph 1 (The Development & Developer):** Name the project, developer pedigree, district/neighborhood, and architectural positioning.
     - **Paragraph 2 (Lived Micro-Moment, Connectivity & Micro-Market Context):** Translate the project's strongest lifestyle or connectivity advantage into a concrete, relatable daily moment (e.g., sheltered morning commute, walking kids to a 1km primary school, or unobstructed park views without highway noise — never generic brochure fluff), grounded in exact MRT stations, expressways, schools, and comparable developments.
     - **Paragraph 3 (Investment Merits, Honest Buyer Fit & Layouts):** Tenure, unit mix highlights, price positioning, clear buyer fit (including any honest trade-off such as entry PSF vs. nearby resale or compact vs. family layouts), and appeal to owner-occupiers vs. investors.

   *(Keep prose crisp and avoid em-dashes `—` in public website copy.)*

2. **Anchor Phrases to Naturally Include:**
   Include at least **3 to 4** of the following exact or near-exact high-intent phrases so the PropertySpy frontend can auto-link them contextually:
   - **District / Micro-Market:** Explicitly write the district code and name, e.g., *"District 15"*, *"East Coast enclave"*, *"District 10"*, *"Orchard Road belt"*, or *"Jurong Lake District"*.
   - **Market Comparables & History:** Reference transaction context, e.g., *"historical transactions in the district"*, *"past resale caveats"*, or *"healthy rental yields"*.
   - **Property Segment:** Mention the asset type, e.g., *"new launch condominium"*, *"luxury penthouses"*, or *"surrounding landed enclaves"*.
   - **Action & Advisory:** Conclude with advisory phrasing, e.g., *"consult PropertySpy specialists"*, *"request VVIP showflat access"*, or *"direct developer pricing"*.

3. **Inter-Project Cross-Referencing:**
   - If the project has direct competing launches in the same district, naturally mention 1 or 2 by their official name.
   - *Example for Grand Dunman:* "Positioned within the prime RCR East Coast corridor alongside projects like **The Continuum** and **Tembusu Grand**..."
   - *Example for Sora:* "Situated in the Jurong Lake District adjacent to **The LakeGarden Residences**..."
   *(PropertySpy frontend automatically converts these project names into clickable links to their respective dossiers).*

4. **URL Formatting (Crucial):**
   - **NEVER hardcode external publication URLs or competitor sites.**
   - If generating Markdown links directly, **ALWAYS use root-relative paths**, never absolute domains:
     - Correct: `[browse all District 15 launches](/launches?district=D15)`
     - Correct: `[past transaction records](/transactions)`
     - Correct: `[Singapore landed listings](/listings?category=landed)`
     - WRONG: `https://propertyspy.com/launches...` (breaks local dev and staging)
     - WRONG: Linking to third-party portals (PropertyGuru, EdgeProp, Straits Times, etc.)

5. **Editorial Tone:**
   - Authoritative, refined, and institutional-grade real estate advisory tone.
   - Avoid empty marketing fluff; prioritize factual connectivity, reputable schools, layout utility, and capital preservation fundamentals.

---

### 2. Standardized Output Schema Requirements

Ensure generated JSON / Google Sheet records strictly adhere to these naming conventions:

- `title`: Official marketing name (e.g., `Grand Dunman`, `The LakeGarden Residences`)
- `slug`: Clean lowercase kebab-case without special characters (e.g., `grand-dunman`, `the-lakegarden-residences`)
- `district`: Standardized format `D` + 2-digit number (e.g., `D15`, `D09`, `D10`, `D22`, `D01`)
- `developer`: Official developer entity (e.g., `SingHaiyi Group & CSC Land Group`)
- `tenure`: Clean classification (e.g., `99-year Leasehold`, `Freehold`, `999-year Leasehold`)
- `propertyType`: `Condominium`, `Executive Condominium`, or `Mixed-Use Development`
- `description`: The 3-paragraph write-up following the anchor rules above.
- `comparableProjects`: (Optional Array) 2 to 3 slugs of competing developments (e.g., `["the-continuum", "tembusu-grand"]`)
- `tags`: Array of 3 to 5 micro-market tags (e.g., `["District 15", "East Coast", "Mega-Launch", "Near MRT", "Top Picks"]`)

---

### 3. Canonical Example

> **Project:** *Grand Dunman (District 15)*
>
> "Introducing **Grand Dunman**, a landmark **new launch condominium** by SingHaiyi Group, situated just a 2-minute stroll from Dakota MRT in coveted **District 15**. Spanning seven residential blocks with unobstructed views towards Marina Bay and the East Coast, the development redefines luxury city-fringe living.
>
> Residents benefit from rapid transit connectivity via the Circle Line to the CBD and Paya Lebar Central, alongside proximity to renowned schools including Kong Hwa School and Chung Cheng High. Positioned within the East Coast corridor alongside notable peers like **The Continuum** and **Tembusu Grand**, the development bridges tranquil suburban charm with urban convenience.
>
> Featuring 1,008 curated residences ranging from 1-bedroom luxury suites to expansive 5-bedroom penthouses, the project delivers unmatched full-condo facilities and resort landscaping. With strong rental yield potential and robust capital preservation underpinned by **historical transactions in District 15**, Grand Dunman represents an outstanding opportunity. Contact **PropertySpy** to request direct developer pricing and floor plans."
