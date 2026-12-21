---
name: volume-upgrade-workflow
description: >-
  Guides the 6-phase WannaMath textbook volume upgrade workflow (heroIntro prose,
  multi-volume /formulas reference sheets, Server-Component VolXWrittenLessons,
  subParent theorem-family splits with lazyLab 2D/3D labs, and site-wide count/SEO sync).
  Use when planning or executing upgrades to any WannaMath volume (Vol II, IV, V, VI, S),
  adding /formulas reference sheets, creating written lesson modules, splitting crowded
  chapters into theorem families, or running KaTeX/HTML/a11y verification.
---

# WannaMath Volume Upgrade Workflow

Run this 6-phase workflow to upgrade any WannaMath textbook volume to the standard established in Volume I (`72de832`) and Volume III (`5beb37f`). See [`../../../skills.md`](../../../skills.md) for the complete user prompt cookbook, current volume status matrix, and exact schemas.

## Phase Cadence (One Phase Per User Turn)

1. **Plan First (`/plan`):** Break work cleanly into Phases 1–6 matched to the target `src/registry/volX-*.ts` manifest (proposing natural Formula Reference Sheet groupings, `VolXWrittenLessons` targets, and optional `subParent` theorem splits). Wait for user approval or customization before editing.
2. **Phase 1 — `heroIntro` & Lab Rigor Audit:**
   - Add `heroIntro` (`questionToAsk` + `briefExplanation`, rendered box-free by [`TopicPageShell.tsx`](../../../src/components/layout/TopicPageShell.tsx) via [`MathRichText.tsx`](../../../src/components/math/MathRichText.tsx)) to every chapter in the volume.
   - Audit existing volume labs for stale bridges and KaTeX parse errors (e.g., replace `&` inside `\text{...}` with `and`).
3. **Phases 2 & 3 — Multi-Volume `/formulas` Reference Library + `heroActionLinks`:**
   - Extend `FormulaSheetSlug` and `volumeId` in [`src/lib/formulas/types.ts`](../../../src/lib/formulas/types.ts), create domain-checked sheets in `src/lib/formulas/`, register them in [`src/lib/formulas/index.ts`](../../../src/lib/formulas/index.ts), add `<FormulaSheetGroup />` in [`src/app/formulas/page.tsx`](../../../src/app/formulas/page.tsx), check [`structuredData.ts`](../../../src/lib/seo/structuredData.ts), and wire `heroActionLinks` in `src/registry/volX-*.ts`.
4. **Phase 4 — Pure Server-Component Written Lessons:**
   - Create `src/components/lessons/Vol<X>WrittenLessons.tsx` with **no `"use client"` directive** (`0 B` client JS), flat surface tokens (`--bg-panel`, `--bg-canvas`, `--border-subtle`), `KaTeXMath`, and `MathRichText`, and mount sections by `chapter.slug` inside [`src/app/[volume]/[module]/[chapter]/page.tsx`](../../../src/app/%5Bvolume%5D/%5Bmodule%5D/%5Bchapter%5D/page.tsx).
5. **Phase 5 — `subParent` Theorem Family Splits & Focused Labs (When Warranted):**
   - Preserve canonical parent slug as a `labs: []` overview with `subParent` metadata, add sibling chapters (`X.Y.Za`, `X.Y.Zb`), register split labs using `lazyLab(...)` (`React.lazy` + `<Suspense>`, never `next/dynamic` `ssr: true`) in [`DynamicLabRenderer.tsx`](../../../src/components/visualizations/DynamicLabRenderer.tsx), and add Server-Component navigation/comparison views under `src/components/lessons/`.
6. **Phase 6 — Site-Wide Count Sync & Archive Docs:**
   - Update chapter/lab/sheet totals in [`roadmap/page.tsx`](../../../src/app/roadmap/page.tsx), [`structuredData.ts`](../../../src/lib/seo/structuredData.ts), [`opengraph-image.tsx`](../../../src/app/opengraph-image.tsx), [`how-to-use/page.tsx`](../../../src/app/how-to-use/page.tsx), [`archive/01_GLOBAL_STATUS.md`](../../../archive/01_GLOBAL_STATUS.md), [`archive/01_CURRENT_STATUS.md`](../../../archive/01_CURRENT_STATUS.md), [`AGENTS.md`](../../../AGENTS.md), [`docs/CURRICULUM_CATALOG.md`](../../../docs/CURRICULUM_CATALOG.md), and [`../../../skills.md`](../../../skills.md).

## Mandatory Verification After Each Edit Phase

Run in Windows PowerShell before concluding any phase:
1. `npx tsc --noEmit` and `npm run build` must exit `0`.
2. Scan `out/**/*.html` for `katex-error` (`0` allowed) — or run `node scripts/verify-seo-geo.mjs` — and verify newly touched routes appear in rendered HTML.
3. Verify touched TSX files contain `0` multi-stop gradients, WCAG AA `getAdaptiveAccentInk` contrast, labeled inputs, and `aria-hidden="true"` on decorative Lucide icons.
4. Keep changes uncommitted after Phase 6 until the user explicitly requests `commit and push` (using the contributor's existing local Git identity and active branch/remote).
