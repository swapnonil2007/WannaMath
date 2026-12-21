# 03 — Guide for Adding New Volumes, Modules, Chapters & Labs (`wanna math` v2.0)

**wanna math** is organized as a **7-Volume Engineering Mathematics & Statistics Textbook** (6 Core Engineering Math Volumes + Statistics Volume S) using a strict **4-Tier Pedagogical Taxonomy**:
`Volume (/[volume]) → Module (/[volume]/[module]) → Chapter (/[volume]/[module]/[chapter]) → Section/Lab (#lab-slug)`.

Follow this 4-step workflow whenever building a new chapter or interactive laboratory.

---

## Step 1: Register or Update the Chapter in `src/registry/vol*.ts`
Open the corresponding volume registry file in `src/registry/`:
- `src/registry/vol1-single-variable.ts`
- `src/registry/vol2-linear-algebra.ts`
- `src/registry/vol3-multivariable.ts`
- `src/registry/vol4-differential-equations.ts`
- `src/registry/vol5-transforms-complex.ts`
- `src/registry/vol6-probability-numerical.ts`
- `src/registry/vol-statistics.ts`

Each `ChapterMetadata` entry (defined in `src/registry/types.ts`) contains:
- `id`: Hierarchical numeric ID (e.g., `"3.1.1"`, `"3.2.1"`, `"S.1.1"`)
- `slug`: URL-safe chapter slug (e.g., `"surfaces-level-curves"`, `"double-integrals"`)
- `title` & `subtitle`: Academic title and concise geometric summary
- `status`: `'published' | 'in-progress' | 'planned'`
- `estimatedMinutes`: Typical study duration
- `prerequisites`: Array of chapter IDs resolved automatically into clickable Prerequisite Chips by `getPrerequisiteChapters()`
- `relatedChapters`: Optional array of cross-volume chapter IDs resolved by `getRelatedChapters()`
- `keyEquationsLatex`: Array of governing LaTeX formulas rendered in the chapter header
- `heroIntro`: Box-free intuition brief (`questionToAsk` + `briefExplanation`)
- `heroActionLinks`: Direct links to companion `/formulas/*` reference sheets
- `pedagogicalRhythm`: The 4-step chapter narrative (*Physical/Geometric Question*, *Interactive Visual Lab*, *Color-Coded Symbolic Formalization*, *Edge Cases & Bridge*)
- `labs`: Array of `LabMetadata` items (`id`, `slug`, `title`, `componentKey`, `summary`, `dimensionBadge`, `formulaLatex`)

---

## Step 2: Build Interactive Laboratories in `src/components/visualizations/`
1. Place chapter-specific visualization components in `src/components/visualizations/<domain>/` and shared canvas primitives in `src/components/visualizations/primitives/`.
2. Always integrate:
   - `<KaTeXMath />` (`src/components/math/KaTeXMath.tsx`) for Computer Modern math rendering (`role="math"`).
   - `<MathExpressionInput />` or `<UnifiedMathFormulaBar />` (`src/components/math/`) + `compileMathExpression` (`src/lib/mathParser.ts`) for custom equations and bounds.
   - `<SafeLink />` (`src/components/navigation/SafeLink.tsx`, default `prefetch={false}`) instead of raw `next/link` for navigation links.
   - Semantic Butterfly palette hex codes from `archive/02_DESIGN_SYSTEM_TOKENS.md` with zero decorative gradients and WCAG AA `getAdaptiveAccentInk()`.

---

## Step 3: Register Lazy Lab & Wire the Chapter Renderer
1. Register each `LabMetadata.componentKey` using `lazyLab(...)` (`React.lazy` + `<Suspense>`) inside `src/components/visualizations/DynamicLabRenderer.tsx` (never `next/dynamic` with `ssr: true`).
2. In `src/app/[volume]/[module]/[chapter]/page.tsx`, mount any pure Server-Component written lesson (`src/components/lessons/VolXWrittenLessons.tsx`) and `<DynamicLabRenderer />` inside `<TopicPageShell />`.

---

## Step 4: Verify Build, SEO/GEO Checks & Update Archive
1. Run `npx tsc --noEmit`, `npm run lint`, `npm run build`, and `node scripts/verify-seo-geo.mjs` — all must exit `0` (`0` `katex-error`, `0` missing metadata).
2. Update `archive/01_GLOBAL_STATUS.md`, `archive/01_CURRENT_STATUS.md`, and `docs/CURRICULUM_CATALOG.md`.
3. Commit using your configured local Git identity (never overwrite another contributor's Git config).
