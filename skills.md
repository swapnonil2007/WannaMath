# WannaMath Volume Upgrade Workflow (`skills.md`)

A repeatable, phase-gated engineering and authoring workflow for upgrading any volume of **WannaMath (`wanna math` v2.0)** from a lab-first syllabus into a full interactive textbook volume—matching the quality standard established in **Volume I** (commit `72de832`) and **Volume III** (commit `5beb37f`).

> **Antigravity Skill Integration:** A concise machine-discovered copy of this workflow also lives at [`.agents/skills/volume-upgrade-workflow/SKILL.md`](./.agents/skills/volume-upgrade-workflow/SKILL.md), so Antigravity automatically detects the workflow in this repository alongside explicit references to `@skills.md`.

---

## 1. What This Workflow Produces for Any Volume

Running all 6 phases on a volume delivers five concrete upgrades:

1. **Box-Free Editorial Hero Intuition (`heroIntro`) on Every Chapter**
   - Adds *The Question You Should Ask* and *In Simple Words & Math* (rendered cleanly without cards or boxes by [`src/components/layout/TopicPageShell.tsx`](./src/components/layout/TopicPageShell.tsx) via [`src/components/math/MathRichText.tsx`](./src/components/math/MathRichText.tsx)).
   - Fixes stale bridge copy and KaTeX syntax bugs across existing labs.
2. **Domain-Checked Formula Reference Sheets (`/formulas`) + Hero Links (`heroActionLinks`)**
   - Creates verified reference sheets under `src/lib/formulas/`, groups them cleanly by volume on [`/formulas`](./src/app/formulas/page.tsx), and wires direct action links from chapter headers into each relevant sheet.
3. **Zero-JS Server-Component Written Lessons (`VolXWrittenLessons.tsx`)**
   - Adds concise first-principles proofs, classification tables, edge-case guides, and physical intuition blocks beneath interactive labs in pure React Server Components under `src/components/lessons/`.
4. **Theorem Family Splits (`subParent` Overview + Dedicated Sibling Labs, When Needed)**
   - Breaks overloaded multi-theorem chapters into an interactive overview page (`labs: []`, shared navigation bar, theorem comparison matrix) plus dedicated sibling pages with focused `lazyLab` 2D/3D visualizations in [`src/components/visualizations/DynamicLabRenderer.tsx`](./src/components/visualizations/DynamicLabRenderer.tsx).
5. **Site-Wide Count, SEO, Accessibility & Build Verification**
   - Syncs textbook-wide chapter/lab totals, SEO metadata, archive status logs, and verifies TypeScript, Next.js static generation, rendered HTML (`0` `katex-error`), flat design rules, and accessibility before committing.

---

## 2. Current Textbook Upgrade Status

Use this table to pick your next target volume and check exact chapter IDs before writing a prompt:

| Volume | Registry File | Route Slug | Chapters | Labs | `heroIntro` | Formula Sheets | Written Lessons | Sub-Parent Family | Workflow Status |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :--- | :--- | :--- |
| **Vol I** | [`vol1-single-variable.ts`](./src/registry/vol1-single-variable.ts) | `/single-variable-calculus` | `17` (`1.1.1`–`1.4.2`) | `17` | `17 / 17` | `4` (`/formulas/limits`, `derivatives`, `taylor-expansions`, `integrals`) | [`Vol1WrittenLessons.tsx`](./src/components/lessons/Vol1WrittenLessons.tsx) (`12` chapters) + `1.1.1`/`1.2.5` sections (`17/17`) | `1.2.5` Mean Value Theorems (`1.2.5a–c`) | **Completed (100% Parity — Pass A)** |
| **Vol II** | [`vol2-linear-algebra.ts`](./src/registry/vol2-linear-algebra.ts) | `/linear-algebra` | `12` (`2.1.1`–`2.3.4`) | `12` | `12 / 12` | `2` (`/formulas/linear-algebra-spaces-systems`, `linear-algebra-eigen-decompositions`) | [`Vol2WrittenLessons.tsx`](./src/components/lessons/Vol2WrittenLessons.tsx) (`12/12` chapters) | None needed | **Completed (100% Parity — Pass A)** |
| **Vol III** | [`vol3-multivariable.ts`](./src/registry/vol3-multivariable.ts) | `/multivariable-calculus` | `26` (`3.1.1`–`3.3.7b`) | `42` | `26 / 26` | `5` (`/formulas/multivariable-derivatives`, `ode-methods`, `multiple-integrals-jacobians`, `convergence-gamma-beta`, `vector-calculus`) | [`Vol3WrittenLessons.tsx`](./src/components/lessons/Vol3WrittenLessons.tsx) (`23` chapters) + [`VectorIntegralTheoremsLessons.tsx`](./src/components/lessons/VectorIntegralTheoremsLessons.tsx) (`3` chapters; `26/26`) | `3.3.7` Vector Integral Theorems (`3.3.7a–b`) | **Completed (100% Parity — Pass B)** |
| **Vol IV** | [`vol4-differential-equations.ts`](./src/registry/vol4-differential-equations.ts) | `/differential-equations` | `13` (`4.1.1`–`4.4.2`) | `13` | `13 / 13` | `2` (`/formulas/differential-equations-odes`, `dynamical-systems-pdes`) | [`Vol4WrittenLessons.tsx`](./src/components/lessons/Vol4WrittenLessons.tsx) (`13` chapters) | None needed | **Completed (100% Parity)** |
| **Vol V** | [`vol5-transforms-complex.ts`](./src/registry/vol5-transforms-complex.ts) | `/transforms-complex-analysis` | `10` (`5.1.1`–`5.4.2`) | `11` | `10 / 10` | `2` (`/formulas/complex-analysis`, `laplace-fourier-transforms`) | [`Vol5WrittenLessons.tsx`](./src/components/lessons/Vol5WrittenLessons.tsx) (`10/10` chapters) | None needed | **Completed (100% Parity — Pass A)** |
| **Vol VI** | [`vol6-probability-numerical.ts`](./src/registry/vol6-probability-numerical.ts) | `/probability-numerical-methods` | `7` (`6.1.1`–`6.2.5`) | `9` | `7 / 7` | `2` (`/formulas/probability-distributions`, `numerical-analysis`) | [`Vol6WrittenLessons.tsx`](./src/components/lessons/Vol6WrittenLessons.tsx) (`7` chapters `6.1.1`–`6.2.5`) | None needed | **Completed (100% Parity)** |
| **Vol S** | [`vol-statistics.ts`](./src/registry/vol-statistics.ts) | `/statistics` | `31` (`S.1.1`–`S.11.3`) | `31` | `31 / 31` | `5` (`/formulas/statistics-descriptive-probability`, `statistics-distributions-transforms`, `statistics-sampling-estimation`, `statistics-inference-anova`, `statistics-regression-bayesian`) | [`VolSWrittenLessons.tsx`](./src/components/lessons/VolSWrittenLessons.tsx) (`31` chapters) | None needed | **Completed (100% Parity — MA20104 Expanded)** |

- **Current Published Totals:** `22` Formula Reference Sheets (`/formulas` across all `7` volumes), `85` Core Chapters / `104` Core Labs (`Volumes I–VI`), `116` Chapters / `135` Labs textbook-wide across `31` Modules (`Volumes I–VI` + `Volume S`).

---

## 3. How to Use This Workflow (Step-by-Step User Guide)

This workflow works best as a **disciplined, phase-gated conversation** rather than a giant one-shot request. Each phase finishes with a build and HTML verification before the next phase begins.

### Step 1: Open in Plan Mode (`/plan`) and Inspect Scope
Start a fresh task (or follow a clean commit) by running `/plan` with one of the starter prompts in **Section 4**. Tell the agent which volume you are upgrading and mention `@skills.md` (or *"follow `skills.md`"*).

Before clicking **Proceed** on the plan, check four things in the agent's blueprint:
- **Formula Sheet Split:** Are the proposed sheets grouped naturally around exam/problem-solving workflows (e.g., `2`–`5` focused sheets instead of one mega-page)?
- **Chapter Hero Links:** Does every chapter map to at least one matching formula sheet via `heroActionLinks`?
- **Written Lesson Targets:** Which chapters need deeper first-principles text (`VolXWrittenLessons.tsx`) below their labs?
- **Sub-Parent Candidates:** Are there any omnibus chapters trying to teach 2–3 distinct major theorems inside one cramped lab that should become a `subParent` family? (If none exist in that volume, explicitly tell the agent to keep Phase 5 light or omit splitting.)

### Step 2: Customize the Plan Before Phase 1 (Optional)
If you want different formula sheet names, additional proofs, attached lecture PDFs as reference sources, or no lab splitting, reply **while still in plan review** using the customization prompts in **Section 4.3**.

### Step 3: Execute One Phase at a Time
Once the plan matches what you want, run **one phase per prompt**:

```text
proceed with phase 1
```

Wait for the phase report (TypeScript + `npm run build` + built-HTML KaTeX scan), skim what changed, then move on:

```text
proceed with phase 2
```

Continue through **`proceed with phase 6`**. Because Phases 2 and 3 both build formula sheets, keeping them separate prevents formula bloat, missing domain conditions, or rushed KaTeX strings.

### Step 4: Inspect Locally (Optional `/browser` Check)
After Phase 5 or Phase 6, start `npm run dev` or use `/browser` to visually inspect dark mode (`#1E1F22`) and light mode (`#FFFBE4`), mobile stacking, 3D WebGL controls, and KaTeX alignment.

### Step 5: Ship Only After Phase 6 Passes
Phase 6 leaves your changes verified in the working tree without pushing. Once you are happy with the final walkthrough, explicitly command:

```text
commit and push
```

The agent will stage cleanly, commit on `main` as `swapnonil2007 <swapnonil2007@gmail.com>`, and push to `origin/main`.

---

## 4. Detailed Prompt Cookbook (What Specific Prompts to Write)

### 4.1 Master Full-Volume `/plan` Prompt Template

Copy and fill in the bracketed placeholders whenever you want to run the complete 6-phase workflow on any volume:

```text
/plan Follow the 6-phase workflow in @skills.md to upgrade [Volume X: Full Title] ([volume-slug], [N] chapters in [src/registry/volX-....ts]).

Target scope:
1. Phase 1: Add box-free heroIntro (questionToAsk + briefExplanation) to all [N] chapters, fix any stale bridge prose, and audit existing labs in this volume for KaTeX parse errors (such as unescaped & inside \text{}).
2. Phases 2–3: Upgrade /formulas support for [Volume X] and create [K] verified Formula Reference Sheets:
   - Sheet 1: [Topic group & chapters covered]
   - Sheet 2: [Topic group & chapters covered]
   Include explicit domain/hypothesis/accuracy caveats and wire heroActionLinks across every matching chapter.
3. Phase 4: Create a Server-Component lesson module (src/components/lessons/[VolXWrittenLessons.tsx]) with concise first-principles proofs, classification guides, and common traps for [list chapters or "all chapters lacking deep prose"].
4. Phase 5: [Either "Split Chapter [X.Y.Z] into a subParent Theorem Family Overview + dedicated sibling pages/labs" OR "Audit whether any chapter warrants a subParent split; if not, audit/refine existing lab rigor & Theorem/Comparison sections"].
5. Phase 6: Sync all textbook-wide counts, SEO metadata, AGENTS.md, archive status logs, docs/CURRICULUM_CATALOG.md, and skills.md; verify tsc, npm run build, HTML/KaTeX audit, and design/a11y checks. Do NOT commit until I say so.

Follow the exact phasewise cadence and wait for my "proceed with phase N" before each phase.
```

---

### 4.2 Ready-to-Paste Starter Prompts for Remaining Volumes

#### Volume II — Linear Algebra & Space Geometry (`9` chapters: `2.1.1`–`2.3.3`)

```text
/plan Follow @skills.md to upgrade Volume II: Linear Algebra & Space Geometry (linear-algebra, 9 chapters in src/registry/vol2-linear-algebra.ts) across 6 phases.

Suggested breakdown to review in the plan:
- Phase 1: Box-free heroIntro across all 9 chapters (2.1.1–2.3.3) + KaTeX/rigor audit of all 9 linear-algebra labs.
- Phase 2: Formula Sheet 1 — Vector Spaces, Four Fundamental Subspaces, Projections & Least Squares (covering 2.1.1–2.1.3 & 2.2.3), plus multi-volume /formulas wiring for vol-2.
- Phase 3: Formula Sheet 2 — Matrix Transformations, Determinants, Eigen-Systems, Quadratic Forms & SVD (covering 2.2.1–2.2.2 & 2.3.1–2.3.3), plus heroActionLinks across all 9 chapters.
- Phase 4: Pure Server-Component Vol2WrittenLessons.tsx adding rank-nullity proof intuition, Gram-Schmidt / normal equations derivations, Sylvester's law of inertia / signature tables, and SVD matrix-approximation geometry below the labs.
- Phase 5: Inspect 2.3.2 (Spectral Theorem & Quadratic Forms) or 2.1.3 (Four Subspaces) for theorem comparison tables / split opportunities and ensure zero gradient/a11y/KaTeX defects across Volume II labs.
- Phase 6: Sync site-wide formula counts (11 sheets), curriculum/status docs, skills.md table, and run full build + HTML verification. Hold commit/push until requested.
```

#### Volume IV — Differential Equations & Dynamical Systems (`8` chapters: `4.1.1`–`4.4.2`)

```text
/plan Follow @skills.md to upgrade Volume IV: Differential Equations & Dynamical Systems (differential-equations, 8 chapters in src/registry/vol4-differential-equations.ts) across 6 phases.

Suggested breakdown:
- Phase 1: Box-free heroIntro across all 8 chapters (4.1.1–4.4.2) + KaTeX/bridge audit across Volume IV labs.
- Phase 2: Formula Sheet 1 — First-Order ODEs, Picard Existence & Second-Order Oscillations / Resonance (4.1.1–4.2.2), plus vol-4 group wiring on /formulas.
- Phase 3: Formula Sheet 2 — Linear Phase Portraits (Trace-Determinant Plane), Nonlinear Stability & Heat/Wave PDEs (4.3.1–4.4.2), plus heroActionLinks across all 8 chapters.
- Phase 4: Server-Component Vol4WrittenLessons.tsx covering Picard-Lindelöf uniqueness traps, damping regimes (ζ < 1, = 1, > 1), Hartman-Grobman linearization vs. borderline centers, and Fourier separation of variables.
- Phase 5: Deepen 4.4.1/4.4.2 or trace-determinant classification guides & verify all Volume IV labs against Butterfly palette, a11y, and KaTeX rules.
- Phase 6: Sync counts, SEO metadata, archive logs, and skills.md; verify full build and static HTML audit without committing.
```

#### Volume V — Transforms & Complex Analysis (`8` chapters: `5.1.1`–`5.4.2`)

```text
/plan Follow @skills.md to upgrade Volume V: Transforms & Complex Analysis (transforms-complex-analysis, 8 chapters in src/registry/vol5-transforms-complex.ts) across 6 phases.

Suggested breakdown:
- Phase 1: Box-free heroIntro across all 8 chapters (5.1.1–5.4.2) + KaTeX audit across Volume V labs.
- Phase 2: Formula Sheet 1 — Complex Plane, Cauchy-Riemann, Cauchy Integral & Residue Theorem (5.1.1–5.2.2), plus vol-5 group wiring on /formulas.
- Phase 3: Formula Sheet 2 — Laplace Transforms (s-Plane, ROC, Convolution) & Fourier Series/Transform Pairs (5.3.1–5.4.2), plus heroActionLinks across all 8 chapters.
- Phase 4: Server-Component Vol5WrittenLessons.tsx covering harmonic conjugates, Laurent classification (removable/pole/essential), Jordan's lemma & keyhole contours, Laplace ROC convergence half-planes, and Gibbs/Parseval/Heisenberg uncertainty.
- Phase 5: Add a unified Transform & Complex Integration comparison guide or split/deepen high-density theorem chapters as warranted, plus static a11y/KaTeX audit.
- Phase 6: Sync counts, SEO, archive docs, and skills.md; run full verification without committing.
```

#### Volume VI — Probability, Statistics & Numerical Methods (`4` chapters: `6.1.1`–`6.2.2`)

```text
/plan Follow @skills.md to upgrade Volume VI: Probability, Statistics & Numerical Methods (probability-numerical-methods, 4 chapters in src/registry/vol6-probability-numerical.ts) across a compact 6-phase plan (combining Phase 2 & 3 into 1–2 tightly focused sheets if appropriate).

Suggested breakdown:
- Phase 1: Box-free heroIntro across 6.1.1–6.2.2 + KaTeX audit of all 4 Volume VI labs.
- Phases 2–3: Formula Reference Sheet(s) for Continuous/Joint Probability Densities & Numerical Quadrature / RK4 Error Bounds, plus heroActionLinks on 6.1.1–6.2.2.
- Phase 4: Server-Component Vol6WrittenLessons.tsx covering PDF normalization, independence vs. zero covariance, Gauss-Legendre node exactness (degree 2n - 1), and local vs. global truncation error (Euler vs. RK4).
- Phase 5: Audit numerical accuracy readouts, Butterfly palette contrast, and a11y across all 4 labs.
- Phase 6: Sync counts, docs, and skills.md; verify full tsc + build + static HTML audit without committing.
```

#### Volume S — Interactive Statistics: Foundations to Inference (`18` chapters: `S.1.1`–`S.6.3`)

```text
/plan Follow @skills.md to upgrade Volume S: Interactive Statistics (statistics, 18 chapters in src/registry/vol-statistics.ts) across 6 phases.

Suggested breakdown:
- Phase 1: Box-free heroIntro across all 18 chapters (S.1.1–S.6.3) + KaTeX/accessibility audit across all 18 statistics labs.
- Phase 2: Formula Sheet 1 — Descriptive Statistics, Probability, Bayes & Sampling/CLT (S.1.1–S.3.3), plus vol-s group wiring on /formulas.
- Phase 3: Formula Sheets 2 & 3 — Statistical Inference, Tests & ANOVA (S.4.1–S.5.3) + Regression, Regularization & Bayesian Conjugate Pairs (S.6.1–S.6.3), plus heroActionLinks across all 18 chapters.
- Phase 4: Server-Component VolSWrittenLessons.tsx covering Bessel's n-1 unbiased proof intuition, Simpson's paradox matrix, p-value vs. power traps, and Ridge/Lasso L2 vs. L1 geometry + Beta-Binomial/Normal-Normal conjugate tables.
- Phase 5: Inspect S.3.3 (t / chi^2 / F) or S.5.2 (Chi-Square & Simpson's Paradox) for theorem comparison tables / optional splits and run component a11y/design audit.
- Phase 6: Sync counts, StatisticsSidebar / SEO metadata, archive docs, and skills.md; verify build & static HTML audit without committing.
```

---

### 4.3 Prompts to Customize or Steer a Plan (Before Phase 1)

Use prompts like these when `/plan` proposes a breakdown you want to refine:

- **Attach your own PDFs / syllabus / handwritten formula notes:**
  ```text
  Also ground the Formula Reference Sheets and Phase 4 written derivations in the attached PDFs/notes. Match the notation, theorem order, and standard forms from those files, and call out any edge cases they emphasize.
  ```
- **Change formula sheet grouping:**
  ```text
  Revise the plan so Volume [X] publishes [3] formula sheets instead of [2]: put [topics A] in its own sheet, and move [topic B] to the second sheet. Update heroActionLinks accordingly.
  ```
- **Force or skip a `subParent` theorem split:**
  ```text
  In Phase 5, do NOT add new split labs—keep the existing labs and add Server-Component comparison tables instead.
  ```
  or:
  ```text
  In Phase 5, convert Chapter [X.Y.Z] into a nested subParent Theorem Family Overview (preserving its exact URL) with dedicated sibling chapters [X.Y.Za] and [X.Y.Zb] and separate focused labs.
  ```
- **Add written lessons to specific chapters:**
  ```text
  Include Chapter [X.Y.Z] and [X.Y.W] in Phase 4 Vol[X]WrittenLessons.tsx with a worked counterexample comparing [Theorem A] vs [Theorem B].
  ```

---

### 4.4 Prompts During Execution (`proceed with phase N`)

Standard phase progression:

```text
proceed with phase 1
```
*(repeat for `2`, `3`, `4`, `5`, `6` after reviewing each phase report)*

Mid-workflow steering prompts (if you spot something at the end of a phase):

- **Fix notation / domain condition on a just-created sheet:**
  ```text
  Before moving to the next phase, update the accuracyNotes in [sheet file] to explicitly mention [boundary condition / orientation / singularity caveat] and rebuild to verify zero KaTeX errors.
  ```
- **Link a new sheet to earlier volumes too:**
  ```text
  Also add the new [sheet-slug] to relatedSlugs on [existing Vol I / Vol III sheets] so students can jump between single-variable and [Volume X] formulas directly.
  ```

---

### 4.5 Scoped Single-Task Prompts (When Not Doing a Full 6-Phase Upgrade)

- **Only add `heroIntro` briefs to a volume:**
  ```text
  Following Phase 1 of @skills.md, add box-free heroIntro (questionToAsk + briefExplanation) to all chapters in [src/registry/volX-....ts] without adding formula sheets or modifying labs. Verify with tsc, npm run build, and a static HTML KaTeX audit.
  ```
- **Only add one new Formula Reference Sheet:**
  ```text
  Following Phases 2–3 of @skills.md, create a verified Formula Reference Sheet at src/lib/formulas/[sheetName].ts for [topic], register it in types.ts/index.ts, ensure /formulas displays its Volume group, wire heroActionLinks on chapters [IDs], and verify build + HTML KaTeX output.
  ```
- **Only add written prose below existing labs:**
  ```text
  Following Phase 4 of @skills.md, create pure Server Component lessons in src/components/lessons/[VolXWrittenLessons.tsx] for chapters [IDs], mount them in src/app/[volume]/[module]/[chapter]/page.tsx, ensure zero "use client" or gradients, and verify build + HTML audit.
  ```
- **Only split one crowded chapter into a Theorem Family:**
  ```text
  Following Phase 5 of @skills.md, turn Chapter [X.Y.Z] into a nested subParent Theorem Family Overview (labs: [], canonical URL preserved) with sibling chapters [X.Y.Za] and [X.Y.Zb], dedicated lazyLab visualizations registered in DynamicLabRenderer.tsx, Server Component navigation, and full count/HTML verification.
  ```
- **Run a standalone rigor, KaTeX, and accessibility audit:**
  ```text
  Run the full verification suite from @skills.md on [Volume X / entire repo]: check npx tsc --noEmit, npm run build, built HTML katex-error count, unescaped & inside \text{}, gradients, unlabeled inputs, and missing aria-hidden on Lucide icons. Report any failures without editing unless bugs are found.
  ```

---

### 4.6 Live Browser Verification, Bug-Fix & Shipping Prompts

- **Visual browser check (`/browser`):**
  ```text
  /browser Start the dev server (or inspect localhost:3000) and verify [chapter URLs and /formulas/slug]: check dark and light theme contrast, confirm zero hydration/console warnings, verify heroIntro renders box-free above the lab, verify 2D/3D canvases render cleanly, and test mobile responsiveness.
  ```
- **Fix a Next.js hydration or KaTeX error:**
  ```text
  We hit this error while running npm run dev: [paste exact stack trace]. Follow @skills.md hydration and KaTeX rules (e.g. React.lazy lazyLab wrappers instead of next/dynamic ssr:true, no unescaped & in \text{}), fix the root cause, verify via build/browser, and report what caused it.
  ```
- **Commit and push after verification:**
  ```text
  commit and push
  ```

---

## 5. Technical Execution Runbook (Phase-by-Phase File Map)

Agents executing this workflow follow these exact repository patterns:

### Phase 1 — `heroIntro` Briefs & Lab Rigor Audit
- **Files:** `src/registry/volX-*.ts` + any labs needing KaTeX/bridge fixes.
- **Registry Contract ([`src/registry/types.ts`](./src/registry/types.ts)):**
  - `heroIntro?: ChapterHeroIntro` (`questionToAsk: string`, `briefExplanation: string[]`).
  - Supports inline `$...$` and display `$$...$$` KaTeX rendered by [`MathRichText.tsx`](./src/components/math/MathRichText.tsx) inside [`TopicPageShell.tsx`](./src/components/layout/TopicPageShell.tsx#L264-L295).
  - Never wrap `heroIntro` in extra cards or gradient boxes—`TopicPageShell.tsx` renders it intentionally box-free above the 4-Step Pedagogical Rhythm and interactive lab switcher.
- **Audit Target:** Search existing labs in the target volume for unescaped `&` inside `\text{...}` (use `and` instead, as fixed in [`ConvergenceTestsTutorialLab.tsx`](./src/components/visualizations/integral-calculus/ConvergenceTestsTutorialLab.tsx#L76)), domain omissions, and stale chapter-count phrasing in `edgeCasesAndBridge`.

### Phases 2 & 3 — Multi-Volume `/formulas` Reference Library & `heroActionLinks`
- **Files:**
  - [`src/lib/formulas/types.ts`](./src/lib/formulas/types.ts) — Extend `FormulaSheetSlug` union and `FormulaSheetDefinition.volumeId` (currently `"vol-1" | "vol-2" | "vol-3" | "vol-5" | "vol-6"`; expand when onboarding `"vol-4"` or `"vol-s"`).
  - `src/lib/formulas/<newSheet>.ts` — Export `FormulaSheetDefinition` with `previewLatex`, `badge`, `accentHex`, `backChapterRoute`, `backChapterLabel`, `relatedSlugs`, `accuracyNotes`, and `sections` (`formulas`, `examples`, `table`, `bulletNotes`). Every non-trivial formula should include `condition` or `note` specifying domain, regularity ($C^1/C^2$), interval of convergence, or exception cases.
  - [`src/lib/formulas/index.ts`](./src/lib/formulas/index.ts) — Register in `ALL_FORMULA_SHEETS` and widen `getFormulaSheetsByVolume` parameter type.
  - [`src/app/formulas/page.tsx`](./src/app/formulas/page.tsx) — Fetch sheets via `getFormulaSheetsByVolume(...)` and render a `<FormulaSheetGroup />` with the volume's canonical route and accent hex.
  - `src/registry/volX-*.ts` — Add `heroActionLinks: [{ label, href }]` (`ChapterHeroActionLink`) on matching chapters so users can jump straight from the chapter header (`TopicPageShell.tsx` lines 189–211) to the exact formula sheet.
- **Already Dynamic (No Manual Edit Needed for New Sheets):**
  - [`src/components/formulas/FormulaSheetPageView.tsx`](./src/components/formulas/FormulaSheetPageView.tsx) and `/formulas/[slug]` pages generate dynamically from `ALL_FORMULA_SHEETS`.
  - [`src/app/sitemap.ts`](./src/app/sitemap.ts) and [`src/app/llms.txt/route.ts`](./src/app/llms.txt/route.ts) read `getAllFormulaSheets()` automatically.
  - Check [`src/lib/seo/structuredData.ts`](./src/lib/seo/structuredData.ts) (`buildFormulasIndexJsonLd`) to confirm volume metadata stays accurate.

### Phase 4 — Pure Server-Component Written Lessons
- **Files:**
  - Create `src/components/lessons/Vol<X>WrittenLessons.tsx` (follow [`Vol3WrittenLessons.tsx`](./src/components/lessons/Vol3WrittenLessons.tsx) as reference).
  - Mount each exported section by `chapter.slug` in [`src/app/[volume]/[module]/[chapter]/page.tsx`](./src/app/%5Bvolume%5D/%5Bmodule%5D/%5Bchapter%5D/page.tsx) directly inside `<TopicPageShell chapterId={chapter.id}>` alongside `<DynamicLabRenderer />`.
- **Mandatory Rules:**
  - **No `"use client"` directive**—keep written lessons `0 B` client JS overhead.
  - Use flat borders and design tokens (`bg-[var(--bg-panel)]`, `bg-[var(--bg-canvas)]`, `border-[var(--border-subtle)]`, `--math-ink-x` / `y` / `z` / `diff` / `sweep` / `upper` / `lower` / `grid`), `KaTeXMath`, and `MathRichText`.
  - Focus on concise high-signal content: geometric derivations, hypothesis checklists, 3–4 column failure/counterexample cards, and next-chapter bridges.

### Phase 5 — Nested `subParent` Theorem Family Split & Dedicated Labs
- **When to Split:** Only when an umbrella chapter merges two or more flagship theorems that deserve separate canvases, hypotheses, or 3D meshes (e.g., `1.2.5` *The Mean Value Theorems* -> `1.2.5a–c`, or `3.3.7` *Vector Integral Theorems* -> `3.3.7a` Stokes + `3.3.7b` Gauss Divergence).
- **Files & Pattern (Reference: `3.3.7` / [`VectorIntegralTheoremsLessons.tsx`](./src/components/lessons/VectorIntegralTheoremsLessons.tsx)):**
  1. Preserve the canonical parent chapter URL with `labs: []` and `subParent: { slug, title, badge }` in `src/registry/volX-*.ts` (`TopicPageShell.tsx` already displays `"Theorem Family Overview"` when `labs.length === 0`).
  2. Add sibling chapters (`X.Y.Za`, `X.Y.Zb`, ...) sharing the same `subParent` metadata.
  3. Build focused labs under `src/components/visualizations/<domain>/` importing shared primitives (`ThreeOrbitViewport`, `SvgCoordinatePlane2D`, etc.) from `@/components/visualizations/primitives`.
  4. Register each lab using `lazyLab(...)` (`React.lazy` + `<Suspense>`) in [`src/components/visualizations/DynamicLabRenderer.tsx`](./src/components/visualizations/DynamicLabRenderer.tsx); remove superseded combined lab files if replaced.
  5. Create `src/components/lessons/<Family>Lessons.tsx` (pure Server Component) with a shared `<FamilyNav activeSlug={...} />`, unified overview ladders/tables, and launch cards; wire in `src/app/[volume]/[module]/[chapter]/page.tsx`.

### Phase 6 — Site-Wide Count Sync, Docs & Verification
- **Check and update hardcoded volume/chapter/lab/sheet numbers in:**
  - [`src/app/roadmap/page.tsx`](./src/app/roadmap/page.tsx)
  - [`src/lib/seo/structuredData.ts`](./src/lib/seo/structuredData.ts)
  - [`src/app/opengraph-image.tsx`](./src/app/opengraph-image.tsx)
  - [`src/app/how-to-use/page.tsx`](./src/app/how-to-use/page.tsx) (update highlighted example tracks/chapters if split or expanded)
  - [`archive/01_GLOBAL_STATUS.md`](./archive/01_GLOBAL_STATUS.md) & [`archive/01_CURRENT_STATUS.md`](./archive/01_CURRENT_STATUS.md)
  - [`AGENTS.md`](./AGENTS.md), [`docs/CURRICULUM_CATALOG.md`](./docs/CURRICULUM_CATALOG.md), and **Section 2 of this `skills.md`**.

---

## 6. Non-Negotiable Design, Rigor & Anti-Hydration Rules

Every phase must pass these guardrails (derived from [`AGENTS.md`](./AGENTS.md), [`archive/02_DESIGN_SYSTEM_TOKENS.md`](./archive/02_DESIGN_SYSTEM_TOKENS.md), and prior fixes):

- **Strict No-Gradient Policy:** Never use `bg-gradient-*`, `linear-gradient`, or `radial-gradient` on UI surfaces, headers, buttons, or cards. Use flat surfaces and crisp `1px` borders.
- **Semantic Butterfly Colors + Theme Ink Helper:** Use [`getAdaptiveAccentInk(hex)`](./src/lib/accentInk.ts) (or `--math-ink-*` CSS tokens) for accent text so both Dark Mode (`#1E1F22`) and Light Mode (`#FFFBE4`) stay WCAG AA compliant. Pair every color with an explicit math label (`x`, `y`, `z`, `n`, `curl`, `div`, `L`, `R`).
- **Hydration Stability (`React.lazy`, Not `next/dynamic`):** Register labs with `lazyLab` in [`DynamicLabRenderer.tsx`](./src/components/visualizations/DynamicLabRenderer.tsx) and loaders like [`HeroIntegralPreviewLoader.tsx`](./src/components/visualizations/HeroIntegralPreviewLoader.tsx). Using `next/dynamic` with `ssr: true` around components that call `useId()` (such as `MathExpressionInput`) triggers React hydration ID mismatches on SSR/CSR boundary boundaries.
- **KaTeX Safety:** Never write bare `&` inside `\text{...}` (use `and` or separate text blocks); verify `0` `katex-error` nodes in generated server HTML.
- **Accessibility:** Every `<input>` and `<select>` must have an accessible label (`<label htmlFor=...>` or `aria-label`); every decorative Lucide icon must carry `aria-hidden="true"`.

---

## 7. Copy-Paste Verification & Git Commands (Windows PowerShell)

Run this exact check suite after any edit phase (especially Phases 1, 3, 4, 5, and 6):

### 7.1 TypeScript & Full Production Build

```powershell
npx tsc --noEmit; if ($LASTEXITCODE -eq 0) { npm run build }
```

### 7.2 Built-HTML `katex-error` & Regression Sweep (`.next/server/app`)

Runs against the fresh production output of `npm run build` to prove zero KaTeX parse errors exist in any rendered page:

```powershell
node -e '
const fs = require("fs");
const path = require("path");
function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else if (entry.name.endsWith(".html")) acc.push(full);
  }
  return acc;
}
const htmlFiles = walk(".next/server/app");
let katexErrors = 0;
for (const f of htmlFiles) {
  const html = fs.readFileSync(f, "utf8");
  const hits = (html.match(/katex-error/g) || []).length;
  if (hits > 0) {
    console.log("KATEX ERROR:", f, "count=", hits);
    katexErrors += hits;
  }
}
console.log("Scanned HTML files:", htmlFiles.length, "| Total katex-error:", katexErrors);
if (katexErrors > 0) process.exit(1);
'
```

### 7.3 Static Design & Accessibility Check on Touched TSX Files

Checks for forbidden gradients and missing `aria-hidden="true"` on Lucide icons across new/edited components:

```powershell
node -e '
const fs = require("fs");
const files = [
  "src/components/lessons/Vol3WrittenLessons.tsx",
  "src/app/formulas/page.tsx",
  "src/components/formulas/FormulaSheetPageView.tsx"
];
for (const f of files) {
  const s = fs.readFileSync(f, "utf8");
  const grads = (s.match(/bg-gradient-|linear-gradient|radial-gradient/g) || []).length;
  console.log(f, "| gradients:", grads, "| useClient:", /"use client"|'\''use client'\''/.test(s));
}
'
```

### 7.4 Mandatory Git Commit & Push Pattern (Only When Explicitly Asked)

Per [`AGENTS.md`](./AGENTS.md), always commit on `main` as `swapnonil2007 <swapnonil2007@gmail.com>` and push to `origin/main` using single-quoted strings in PowerShell (avoiding backticks inside double-quoted `-m` flags):

```powershell
git add -A; git status --short
# Inspect staged file list first (ensure zero stray/temp files), then:
git commit -m 'feat(vol-X): concise summary of volume upgrade' -m '- Phase 1–6 bullet summary'
if ($LASTEXITCODE -eq 0) { git push origin main }
if ($LASTEXITCODE -eq 0) { git status --short; git log -1 --format="%h (%D) %an <%ae> - %s" }
```
