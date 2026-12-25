# Information Architecture & Sitemap — Manish Gupta Portfolio

> Preserves the established obsidian/charcoal + bone-white + ember/flame palette and `Space Grotesk` / `Instrument Serif` / `Inter` / `JetBrains Mono` typography while completely restructuring layout rhythm, content density, and page architecture.

## Core Design Principles Applied
- **Focused Homepage (5 chapters):** Eliminated the 11-section kitchen sink and both buzzing marquees.
- **No Template Repetition:** Alternating open-canvas spreads, editorial feature plates, typographic index lists, and generous whitespace replace repetitive card grids and eyebrow formulas.
- **Individual Engineer Voice:** Removed agency-style bloat; consolidated 17 overlapping services into 5 clear engineering pillars while keeping every `/service/:id` detail route intact.
- **Content Integrity:** All project details, testimonials, experience, education, and recognition come strictly from verified project data. Zero fabricated metrics or client names.

## Primary Navigation (Minimal)
- Wordmark: `Manish Gupta` (`/`)
- Links: `Work` (`/projects`) · `Services` (`/services`) · `Writing` (`/blogs`) · `About` (`/about`)
- Primary Action: `Contact` (`/contact`)

## Sitemap

| Route | Purpose | Primary Visitor | Primary Action | Key Contents |
|---|---|---|---|---|
| `/` | Establish identity, taste, and credibility immediately | Hiring managers, founders, clients | Explore flagship work or contact | Asymmetric Hero · 3 Flagship Work Plates · 5 Focus Capabilities · Editorial Pull-Quote · 3 Recent Notes · Quiet Closing CTA |
| `/projects` | Visual & structured work discovery | Prospective clients, recruiters | Open a case study | Editorial/Index view toggle · Underline category filters · Asymmetric spreads or Swiss tabular index with hover preview |
| `/project/:id` | Deep narrative case study | Technical leads, founders | Assess fit / visit live site / contact | Hero + metadata ledger · Interactive gallery · Narrative overview · Challenge vs. Solution contrast · Features & Highlights · Outcomes · Next case study |
| `/services` | Concise capability overview without agency bloat | Founders, SMBs, agencies | Scope a project or inspect spec | 5 Engineering Pillars grouping all 17 specializations · 4-phase Working Rhythm · Buyer FAQ |
| `/service/:id` | Detailed capability specification | Buyers researching specific need | Inquire or inspect related project | Editorial header · Overview & outcomes ledger · Process phases · Related real projects · Industries |
| `/about` | Personal credibility & career story | Recruiters, founders, collaborators | Download resume or connect | Portrait + first-person essay · Principles & verified stats · Experience / Education / Buildathon timeline · Categorized technical stack |
| `/blogs` | Curated engineering field notes | Engineers, peers, clients | Read an essay | Category filter · Lead essay spread · Chronological hairline essay index |
| `/blog/:id` | Distraction-free long-form reading | Readers | Read & continue to next note | Optimal `66ch` measure · Scoped dark-mode prose · Author bio link · Next article |
| `/contact` | Conversion-focused direct inquiry | Prospective clients, hiring teams | Submit inquiry or email directly | Availability & IST context · One-click email copy · Direct channels · Accessible architectural form with inline `onBlur` validation & focusable error summary |
| `/terms`, `/privacy` | Legal reference | All visitors | Read terms | Clean typographic legal document |

## Removed / Reorganized
- Removed top & bottom buzzword marquees (`MarqueeBanner`).
- Removed excessive corner registration ticks, fake GPS coordinates (`19.07°N`), and repetitive `01 /` eyebrow dashes on every section.
- Moved full `Experience`, `Education`, `Stack`, and long `About` narrative to dedicated `/about` page.
- Moved `FAQ` from homepage to `/services` where project buyers evaluate engagement terms.
- Replaced homepage inline contact form with a dedicated `/contact` page while keeping a clear closing invitation on `/`.
- Consolidated 17 flat service accordion rows on `/services` into 5 scannable pillars while keeping all 17 `/service/:id` URLs live.
