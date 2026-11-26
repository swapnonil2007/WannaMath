# AGENTS.md — WannaMath (`wanna math` v2.0) Agent Handoff & Engineering Guide

Welcome! If you are a new AI agent or developer taking over this repository, **read this file first**. It is designed so you can understand the entire 6-Volume Engineering Mathematics Textbook architecture, 4-tier taxonomy, design constraints, git workflow, and current development phase within 60 seconds.

---

## 1. Quick Orientation & Archive Links

All project plans, design tokens, and volume/phase progress logs are stored in the [`/archive`](./archive) directory:

1. **[`archive/00_MASTER_TEXTBOOK_PLAN.md`](./archive/00_MASTER_TEXTBOOK_PLAN.md)** — **v2.0 MASTER PLAN:** 4-Tier Pedagogical Taxonomy (`Volume → Module → Chapter → Section/Lab`), complete 6-Volume Curriculum Map, 4-Step Chapter Rhythm, and folder architecture.
2. **[`archive/01_GLOBAL_STATUS.md`](./archive/01_GLOBAL_STATUS.md)** & **[`archive/01_CURRENT_STATUS.md`](./archive/01_CURRENT_STATUS.md)** — **READ THIS FIRST** to see which Volumes, Modules, and Chapters are `published`, `in-progress`, or `planned`.
3. **[`archive/02_DESIGN_SYSTEM_TOKENS.md`](./archive/02_DESIGN_SYSTEM_TOKENS.md)** — Strict color palette hex codes (from the user's butterfly reference sheet), semantic mathematical color roles, traditional math typography rules, and the **strict no-gradient policy**.
4. **[`archive/03_ADDING_NEW_TOPICS_GUIDE.md`](./archive/03_ADDING_NEW_TOPICS_GUIDE.md)** — Step-by-step guide for registering new chapters in `src/registry/volX-*.ts`, using shared visualization primitives (`src/components/visualizations/primitives/`), and building 4-tier chapter pages (`/[volume]/[module]/[chapter]`).
5. **[`archive/volumes/`](./archive/volumes/)** & **[`archive/phase_logs/`](./archive/phase_logs/)** — Volume-specific completion logs and preserved v1.0 Phase 1–5 logs.

---

## 2. Git & Repository Rules

- **Remote Repository:** `https://github.com/swapnonil2007/WannaMath.git`
- **Branch:** `main`
- **Commit Author & Push Identity (Mandatory):**
  - `user.name`: `swapnonil2007`
  - `user.email`: `swapnonil2007@gmail.com`
  - `credential.https://github.com.username`: `swapnonil2007` (configured so Git Credential Manager selects `swapnonil2007` when pushing to `origin/main`)
- **Workflow:** At the end of every phase or chapter milestone, update `archive/01_GLOBAL_STATUS.md` and `archive/01_CURRENT_STATUS.md`, verify `npm run build` passes with zero errors, and commit & push to `origin/main`.

---

## 3. Non-Negotiable Visual & Pedagogical Rules

1. **No Unnecessary Gradients:**
   - Do **not** use decorative multi-stop color gradients on backgrounds, cards, buttons, or headers.
   - Use flat, solid surfaces (`#1E1F22` dark drafting canvas, `#26282C` elevated panels, `#35383F` crisp `1px` borders in Dark Mode; `#FFFBE4` warm textbook ivory canvas, `#F6F0D0` panels in Light Mode).
2. **Restrained Semantic Color Palette:**
   - Use only the approved hex codes from the user's butterfly palette (documented in `archive/02_DESIGN_SYSTEM_TOKENS.md`).
   - Colors in visualizations must carry **consistent mathematical meaning** (`#8D9FCE` Periwinkle for $x$ / first variable / outer bound; `#96B898` Sage Green for $y$ / second variable / middle bound; `#029091` Deep Teal for $z$ / third variable / volume interior; `#B95869` Crimson & `#D5658B` Dusty Rose for upper/lower boundary curves; `#D35323` Persimmon for active sweep handles and Jacobian vectors; `#FBEAA4` Buttermilk Cream for differential elements $dA, dV$; `#AAA36D` Olive Gold for coordinate cages).
   - Never use color alone to convey UI state—always pair color highlights with explicit mathematical symbols ($x, y, z, u, v, J$), labels, or icons.
3. **Traditional & Eye-Comfortable Math Typography:**
   - **Prose / Explanations:** Academic serif (`Newsreader` / `Georgia` fallback).
   - **Equations & Symbols:** `KaTeX` (`KaTeX_Main` Computer Modern serif).
   - **UI Controls & Labels:** `IBM Plex Sans`.
   - **Numerical Readouts:** `JetBrains Mono` with `tabular-nums` so slider changes never cause layout shift.
4. **4-Tier Multi-Volume Textbook Architecture:**
   - Every chapter lives at `/[volume]/[module]/[chapter]` (for example, `/multivariable-calculus/multiple-integrals/double-integrals`) and is registered in `src/registry/vol1-single-variable.ts` through `src/registry/vol6-probability-numerical.ts` (aggregated in `src/registry/index.ts`).
   - Legacy `/calculus/*`, `/multivariable-calculus/multiple-integrals/*`, and `/multivariable-calculus/multivariable-differentiation/*` URLs redirect permanently to `/multivariable-calculus/integral-calculus/*` and `/multivariable-calculus/differential-calculus/*` via `next.config.ts` (the legacy route files in `src/app/calculus/*` also remain valid static fallbacks).

---

## 4. Key Folder Paths & Shared Primitives Conventions (v2.0)

- **Curriculum Registry (`src/registry/`):**
  - `src/registry/types.ts` — `VolumeMetadata`, `ModuleMetadata`, `ChapterMetadata`, `LabMetadata`, and `PedagogicalRhythm`.
  - `src/registry/vol1-single-variable.ts` .. `vol6-probability-numerical.ts` — Per-volume curriculum manifests.
  - `src/registry/index.ts` — Lookup helpers (`getVolumeBySlug`, `getModuleBySlugs`, `getChapterBySlugs`, `getChapterById`, `getAdjacentChapters`, `getAllResolvedChapters`).
- **4-Tier App Router Pages (`src/app/`):**
  - `src/app/[volume]/page.tsx` — Tier 1 Volume Overview.
  - `src/app/[volume]/[module]/page.tsx` — Tier 2 Module Overview.
  - `src/app/[volume]/[module]/[chapter]/page.tsx` — Tier 3 Chapter Lesson & Interactive Lab dispatcher wrapped in `TopicPageShell.tsx`.
- **Shared Visualization Primitives (`src/components/visualizations/primitives/`):**
  - Always import shared 3D/2D/numerical helpers from `@/components/visualizations/primitives`:
    - `ThreeOrbitViewport` — WebGL `OrbitControls` stage with camera reset and automatic geometry/material disposal.
    - `mathToThreeVec3`, `disposeThreeObject`, `createCoordinateAxesAndGrid`, `createParametricSurfaceMesh`, `createVectorArrow3D`.
    - `SvgCoordinatePlane2D` — Accessible 2D SVG coordinate plane with `toSvgX`, `toSvgY`, and click-to-world probing.
    - `extractLevelCurveSegments` — Marching-squares 2D level curve extractor.
    - `integrate1DGaussLegendre`, `integrate2DIterated`, `integrate3DIterated`, `computePartialDerivatives2D`, `computeJacobian2D`.
- **Math Expression Input (`src/components/math/MathExpressionInput.tsx`):**
  - Pass `allowedVars: string[]` and `prefixLatex?: string` (e.g., `prefixLatex="f(x,y) ="`).
  - `compileMathExpression(expr, allowedVars)` returns `{ raw, tex, valid, error, evaluate }` (use `.tex` for KaTeX strings).

---

## 5. Immediate Handoff Checkpoint (Next Step for Incoming Agent)

- **Completed & Pushed (`origin/main`):**
  - **v2.0 Phase A (`f849ddc`):** 6-Volume modular registry, 4-tier routing (`/[volume]/[module]/[chapter]`), `TopicPageShell.tsx` upgrade, and `TextbookSidebar.tsx` TOC drawer.
  - **v2.0 Track 1 (`4747a9f`):** Shared visualization & quadrature primitives in `src/components/visualizations/primitives/`.
  - **v2.0 Track 2 (`c6d4bc1`):** **Volume III, Module 3.1 (`multivariable-differentiation`)** — All 4 chapters (`3.1.1`–`3.1.4`) and 4 labs published.
  - **v2.0 Track 3 (Phase D — `5aa336c`):** **Volume III, Module 3.3 (`vector-calculus`)** — All 5 chapters (`3.3.1`–`3.3.5`) and 5 labs (`DivCurlProbeLab`, `LineIntegralWorkLab`, `GreensTheoremLab`, `SurfaceFluxLab`, `StokesDivergenceLab`) published.
  - **Module 3.2 Integral Calculus Expansion (`ec1ff6b`):** Unified Module `3.2` under **Integral Calculus (`integral-calculus`)** (`3.2.1`–`3.2.6`) with `gammaReal`/`betaReal` primitives and published Chapter `3.2.5` (`convergence-and-divergence`) and Chapter `3.2.6` (`gamma-and-beta-functions`).
  - **Module 3.1 Differential Calculus Expansion — Phase 1 (`da64a67`):** Unified Module `3.1` under **Differential Calculus (`differential-calculus`)**, added optional `subParent` grouping metadata (`Differential Equations` sub-parent for `3.1.9`–`3.1.11`), and published Chapter `3.1.5` (`limits-and-differentiability`).
  - **Module 3.1 Differential Calculus Expansion — Phase 2 (`319c9f9`):** Published Chapter `3.1.6` (`taylor-expansions`) and deepened Chapter `3.1.2` (`partial-derivatives-tangent-planes`).
  - **Module 3.1 Differential Calculus Expansion — Phase 3 (`8e321bc`):** Published Chapter `3.1.7` (`homogeneous-functions-eulers-theorem`: `HomogeneousScalingRayLab`, `EulersTheoremSecondOrderLab`) and Chapter `3.1.8` (`maxima-minima-extrema`: `HessianSecondDerivativeTestLab`, `GeneralMethodDegenerateExtremaLab`), bringing Volume III to `19` published chapters (`30` interactive labs).
  - **Module 3.1 Differential Calculus Expansion — Phase 4 (`9cd85f8`):** Published Chapter `3.1.9` (`first-order-lde-bernoulli`: `LinearOdeIntegratingFactorLab`, `BernoulliReductionLab`) under the nested **Differential Equations** sub-parent, bringing Volume III to `20` published chapters (`32` interactive labs).
  - **Module 3.1 Differential Calculus Expansion — Phase 5 (`9980bff`):** Published Chapter `3.1.10` (`linear-odes-wronskian-roots`: `WronskianPhaseAreaLab`, `CharacteristicRootsSolutionLab`) under the nested **Differential Equations** sub-parent, bringing Volume III to `21` published chapters (`34` interactive labs).
  - **Module 3.1 Differential Calculus Expansion — Phase 6 (`cce75f7`):** Published Chapter `3.1.11` (`operator-variation-cauchy-euler`: `OperatorMethodTutorialLab`, `VariationOfParametersCauchyEulerLab`) under the nested **Differential Equations** sub-parent, completing **all `22/22` chapters (`36` interactive labs) of Volume III (`multivariable-calculus`)**.
  - **Volume I Module 1.1 (`limits-continuity` — `ca32088`):** Published Chapters `1.1.1` (`epsilon-delta-limits`: `EpsilonDeltaCorridorLab`) and `1.1.2` (`continuity-ivt`: `IVTBisectionLab`) in [`src/registry/vol1-single-variable.ts`](./src/registry/vol1-single-variable.ts).
  - **Volume I Module 1.2 (`differential-calculus` — `3a22c05`):** Published all 4 chapters (`1.2.1`–`1.2.4`: `SecantTangentLab`, `NewtonRaphsonLab`, `ChainRulePropagatorLab`, `TaylorCurvatureLab`).
  - **Volume I Module 1.3 (`integral-calculus` — `c6f37a8`):** Published all 4 chapters (`1.3.1`–`1.3.4`: `Riemann1DLab`, `FTCAccumulationLab`, `SubstitutionIBPLab`, `SolidOfRevolutionLab`).
  - **Volume I Module 1.4 (`infinite-series` — `432ea9d`):** Published final 2 chapters (`1.4.1`–`1.4.2`: `PartialSumSeriesLab`, `PowerSeriesConvergenceLab`), completing **all `12/12` chapters (`12` interactive labs) of Volume I (`single-variable-calculus`)**.
  - **Vector Calculus & Del Operator Expansion (Phases 1–4 — `cd2221b`):** Deepened explanations & added `GradientAscentAndLevelSurfaceLab` (`3.1.3`), `VectorFieldStreamlineExplorerLab` + `DivCurlDecompositionLab` (`3.3.1`), plus Del Quartet, paradoxes, identities & theorem summaries across `3.3.1`–`3.3.5`.
  - **Volume IV Module 4.1 (`first-order-odes` — Phase 1 — `888034e`):** Published Chapters `4.1.1` (`direction-fields-integral-curves`: `SlopeFieldTracerLab`) and `4.1.2` (`separable-linear-odes`: `AutonomousPhaseLineLab`).
  - **Volume IV Module 4.2 (`second-order-oscillations` — Phase 2 — `b48e504`):** Published Chapters `4.2.1` (`damped-harmonic-oscillators`: `HarmonicOscillatorLab`) and `4.2.2` (`forced-oscillations-resonance`: `ForcedResonanceLab`).
  - **Volume IV Module 4.3 (`phase-plane-systems` — Phase 3 — `6df03c6`):** Published Chapters `4.3.1` (`linear-phase-portraits`: `TraceDeterminantPhaseLab`) and `4.3.2` (`nonlinear-nullclines-limit-cycles`: `NonlinearPhasePortraitLab`).
  - **Module 3.3 (`vector-calculus`) Gradient & Directional Derivative Expansion (`2c4370d`):** Added Chapters `3.3.1` (`gradient-of-scalar-fields`: `VectorGradientCalculatorLab`) and `3.3.2` (`directional-derivatives`: `DirectionalDerivativeCalculatorLab`) with 2D/3D custom function & point/vector calculators, marching-tetrahedra 3D level surfaces, and step-by-step derivations (renumbering `3.3.3`–`3.3.7` while keeping all existing slugs intact).
  - **Volume IV Module 4.4 (`partial-differential-equations` — Phase 4 — `329466f`):** Published Chapters `4.4.1` (`heat-equation-diffusion`: `HeatEquationDiffusionLab`) and `4.4.2` (`wave-equation-normal-modes`: `WaveEquationModesLab`), completing **all `8/8` chapters (`8` interactive labs) of Volume IV (`differential-equations`)** for **`61` live interactive labs textbook-wide**.
  - **Volume II Module 2.1 (`vectors-subspaces` — Phase 1 — `286299d`):** Planned [`VOLUME_2_PLAN.md`](./archive/volumes/vol_02_linear_algebra/VOLUME_2_PLAN.md) and published `2.1.1` (`VectorSpanExplorerLab`), `2.1.2` (`ChangeOfBasisLab`), and `2.1.3` (`FourSubspacesLab`) for **`64` live interactive labs textbook-wide**.
  - **Volume II Module 2.2 (`linear-transformations` — Phase 2 — `cdda0fc`):** Published `2.2.1` (`MatrixTransformationLab`), `2.2.2` (`DeterminantVolumeLab`), and `2.2.3` (`LeastSquaresProjectionLab`), reaching **`6/9` Volume II chapters** and **`67` live interactive labs textbook-wide**.
  - **Volume II Module 2.3 (`eigen-systems-svd` — Phase 3 — `acd0321`):** Published `2.3.1` (`EigenvectorCompassLab`), `2.3.2` (`QuadraticFormLab`), and `2.3.3` (`SVDThreeStageLab`), completing **all `9/9` chapters (`9` interactive labs) of Volume II (`linear-algebra`)** for **`70` live interactive labs textbook-wide**.
  - **Volume V Module 5.1 (`complex-functions-conformal` — Phase 1 — `cbdb1ad`):** Planned [`VOLUME_5_PLAN.md`](./archive/volumes/vol_05_transforms_complex/VOLUME_5_PLAN.md) (`9cc11a3`) and published `5.1.1` (`EulerHelixPhasorLab`) and `5.1.2` (`ConformalMappingLab`) for **`72` live interactive labs textbook-wide**.
  - **Volume V Module 5.2 (`contour-integration` — Phase 2 — `145786f`):** Published `5.2.1` (`CauchyContourLab`) and `5.2.2` (`ResidueTheoremLab`), reaching **`4/8` Volume V chapters** and **`74` live interactive labs textbook-wide**.
  - **Volume V Module 5.3 (`laplace-transforms` — Phase 3 — `6b52a20`):** Published `5.3.1` (`LaplaceSPlane3DLab`) and `5.3.2` (`ConvolutionFlipSlideLab`), reaching **`6/8` Volume V chapters** and **`76` live interactive labs textbook-wide**.
  - **Volume V Module 5.4 (`fourier-analysis` — Phase 4 — `16485db`):** Published `5.4.1` (`FourierSeriesGibbsLab`) and `5.4.2` (`FourierTransformWindingLab`), completing **all `8/8` chapters (`8` interactive labs) of Volume V (`transforms-complex-analysis`)** for **`78` live interactive labs textbook-wide**.
  - **Volume VI Module 6.1 (`probability-distributions` — Phase 1 — `e863ef4`):** Planned [`VOLUME_6_PLAN.md`](./archive/volumes/vol_06_probability_numerical/VOLUME_6_PLAN.md) (`1e2ef01`) and published `6.1.1` (`PDFCDFMomentLab`) and `6.1.2` (`BivariateGaussianLab`) for **`80` live interactive labs textbook-wide**.
  - **Volume VI Module 6.2 (`numerical-methods` — Phase 2 — `9a809f5`):** Published `6.2.1` (`NumericalQuadratureLab`) and `6.2.2` (`RungeKuttaSlopeLab`), completing **all `4/4` chapters (`4` interactive labs) of Volume VI (`probability-numerical-methods`)** and **100% of all 6 Volumes (`65/65` chapters, `82` interactive labs textbook-wide)**.
  - **SEO, GEO, CWV, A11y & Visual Polish (Phases 1–5 — `469a153`):** Completed metadata/JSON-LD/GEO, dynamic code splitting, demand-driven Three.js render loop, adaptive WCAG AA ink tokens, and Lighthouse `100/100/100/100` optimization.
  - **Statistics Volume (`Volume S`, `/statistics`) — Phase 0 Blueprint Planned (`5cac493`):** Authored the 6-phase master plan [`STATISTICS_PLAN.md`](./archive/volumes/vol_07_statistics/STATISTICS_PLAN.md) & [`README.md`](./archive/volumes/vol_07_statistics/README.md) (`S.1`–`S.6`, 18 beginner-to-advanced chapters & interactive labs) with dedicated **`Statistics TOC`** navbar drawer beside the untouched **`6-Volume TOC`**.
  - **Statistics Volume — Phase 1 (`S.1` Descriptive Statistics — `edb88f0`):** Built `src/registry/vol-statistics.ts`, `src/components/layout/StatisticsSidebar.tsx`, wired `Navbar.tsx` + `layout.tsx` + `src/registry/index.ts` (keeping the `6-Volume TOC` untouched), and published **Module S.1 (`descriptive-statistics`)**: `S.1.1` (`HistogramBinningShapeLab`), `S.1.2` (`MeanMedianSeesawLab`), and `S.1.3` (`SpreadBoxplotBesselLab`) (`3/18` Statistics chapters, **`85` live interactive labs textbook-wide**).
  - **Statistics Volume — Phase 2 (`S.2` Probability Foundations & Discrete Laws — `5595b0d`):** Published **Module S.2 (`probability-foundations-discrete`)**: `S.2.1` (`VennProbabilityAreaLab`), `S.2.2` (`BayesMosaicTreeLab`), and `S.2.3` (`GaltonBoardDiscreteLab`) (`6/18` Statistics chapters, **`88` live interactive labs textbook-wide**).
  - **Statistics Volume — Phase 3 (`S.3` Continuous Laws, Sampling & CLT — `7467cbe`):** Published **Module S.3 (`sampling-central-limit-theorem`)**: `S.3.1` (`NormalZScoreQQPlotLab`), `S.3.2` (`CentralLimitTheoremAnimatorLab`), and `S.3.3` (`SamplingDistributionsTChi2FLab`) (`9/18` Statistics chapters, **`91` live interactive labs textbook-wide**).
  - **Statistics Volume — Phase 4 (`S.4` Statistical Inference — `1d5a886`):** Published **Module S.4 (`statistical-inference`)**: `S.4.1` (`MaximumLikelihoodBiasVarianceLab`), `S.4.2` (`ConfidenceIntervalCoverageLab`), and `S.4.3` (`HypothesisPowerOverlapLab`) (`12/18` Statistics chapters, **`94` live interactive labs textbook-wide**).
  - **Statistics Volume — Phase 5 (`S.5` Group Comparisons & ANOVA — `5ef496b`):** Published **Module S.5 (`group-comparisons-anova`)**: `S.5.1` (`TwoSamplePairedWelchLab`), `S.5.2` (`ChiSquareContingencySimpsonLab`), and `S.5.3` (`AnovaBetweenWithinLab`) (`15/18` Statistics chapters, **`97` live interactive labs textbook-wide**).
  - **Statistics Volume — Phase 6 (`S.6` Regression, Regularization & Bayesian Inference — `fa1d4ba`):** Published **Module S.6 (`regression-bayesian-advanced`)**: `S.6.1` (`OLSRegressionAnscombeLab`), `S.6.2` (`MultipleRegression3DRegularizationLab`), and `S.6.3` (`BayesianUpdatingAndBootstrapLab`) plus `llms.txt` completion sync — **100% of Statistics Volume (`18/18` chapters, `18` labs; `100` live interactive labs textbook-wide)**.
  - **How to Use Wanna Math (`/how-to-use`):** Added dedicated onboarding & interactive user guide (`HowToUseInteractiveDemo.tsx`, Navbar `How to Use` link, `Footer.tsx`, `sitemap.ts`, `llms.txt`, and `HowTo` JSON-LD).
  - **Volume I Content & Formula Improvements (Phases 1–6 — `72de832`):** Added box-free hero prose sections (*The Question You Should Ask* & *In Simple Words & Math*) via `ChapterHeroIntro` + `MathRichText` across Volume I (`17/17` chapters); published `4` verified Formula Reference Sheets (`/formulas/limits`, `/formulas/derivatives`, `/formulas/taylor-expansions`, `/formulas/integrals`) + `/formulas` index with hero redirect buttons on `1.1.1`, `1.2.1`, `1.2.4`, and `1.3.1`; inserted Chapter `1.1.1` (`limits`: `OneSidedLimitsExplorerLab`, `LimitsAtInfinityAndTechniquesLab`) ahead of `1.1.2` (`epsilon-delta-limits`) and `1.1.3` (`continuity-ivt`); added nested **The Mean Value Theorems** sub-parent under Module `1.2` (`1.2.5` Overview, `1.2.5a` `RollesTheoremLab`, `1.2.5b` `LagrangeMVTLab`, `1.2.5c` `CauchyMVTLab`); and replaced `next/dynamic` (`ssr: true`) with `React.lazy` + `<Suspense>` in `HeroIntegralPreviewLoader.tsx` & `DynamicLabRenderer.tsx`.
  - **Volume III Content, Formula Sheets & Vector Integral Theorems (Phases 1–6 — `5beb37f`):** Added box-free `heroIntro` briefs across all `26/26` Volume III chapters and fixed stale registry/KaTeX text (`ConvergenceTestsTutorialLab.tsx`, `3.1.4`, `3.1.11`); upgraded `/formulas` to a multi-volume library (`9` sheets total) by publishing `5` verified Volume III reference sheets (`/formulas/multivariable-derivatives`, `/formulas/ode-methods`, `/formulas/multiple-integrals-jacobians`, `/formulas/convergence-gamma-beta`, `/formulas/vector-calculus`) with hero links across Volume III; added written first-principles sections (`Vol3WrittenLessons.tsx`) for `3.1.1`, `3.1.2`, `3.1.4`, `3.1.7`, `3.1.8`, `3.2.1`, `3.2.2`; and converted `3.3.7` (`stokes-divergence-theorems`) into the **Vector Integral Theorems** sub-parent overview alongside dedicated `3.3.7a` (`StokesTheoremLab`) and `3.3.7b` (`DivergenceTheoremLab`), bringing Volume III to `26` chapters / `42` labs, core 6 volumes to `72` chapters / `88` labs, and **`106` interactive labs textbook-wide**.
  - **Linear Algebra (Vol II), Numerical Analysis (Vol VI) & Complex Analysis (Vol V) Expansion & Formula Sheets (Phases 1–8 — `33186a4`):** Upgraded **Volume II** (`12/12` chapters, `12` labs, `2` formula sheets `/formulas/linear-algebra-spaces-systems` & `/formulas/linear-algebra-eigen-decompositions`, `Vol2WrittenLessons.tsx`, `GaussEliminationRrefLab`, `InnerProductNormCauchySchwarzLab`, `ComplexMatrixSpectrumCayleyLab`), **Volume VI Numerical Analysis** (`7/7` Vol VI chapters, `9` labs, `/formulas/numerical-analysis`, `Vol6WrittenLessons.tsx`, `JacobiGaussSeidelLab`, `BracketingRootFindingLab`, `OpenRootFindingLab`, `FiniteDifferenceNewtonLab`, `LagrangeInterpolationLab`, preserving `6.2.4` & `6.2.5` canonical URLs), and **Volume V Complex Analysis** (`10/10` Vol V chapters, `11` labs, `/formulas/complex-analysis`, `Vol5WrittenLessons.tsx`, `ComplexLimitHarmonicLab`, `ComplexLineIntegralPathLab`, `TaylorLaurentAnnulusLab`, upgraded `CauchyContourLab` & `ResidueTheoremLab`, preserving `5.2.2` & `5.2.4` canonical URLs). Brings `/formulas` to **`13` reference sheets**, core 6 volumes to **`80` chapters / `99` labs**, textbook-wide totals to **`98` chapters / `117` interactive labs**, and **`168` static pages built**.
  - **Volume V (`5.3`–`5.4`) & Volume VI (`6.1`) Completion Upgrade (Phases 1–4 — `db54c18`):** Published `/formulas/laplace-fourier-transforms` (`vol-5`) and `/formulas/probability-distributions` (`vol-6`) bringing `/formulas` to **`15` reference sheets** (`170` static pages built); wired `heroActionLinks` on `5.3.1`–`5.4.2` and `6.1.1`–`6.1.2`; appended Server-Component lessons (`LaplaceSPlaneRocLesson`, `ConvolutionTheoremLesson`, `FourierSeriesGibbsLesson`, `FourierTransformUncertaintyLesson` in `Vol5WrittenLessons.tsx`; `ContinuousPdfCdfLesson`, `JointBivariateCovarianceLesson` in `Vol6WrittenLessons.tsx` covering `7/7` Vol VI chapters); and added `aria-pressed` states across `LaplaceSPlane3DLab`, `ConvolutionFlipSlideLab`, `FourierSeriesGibbsLab`, `FourierTransformWindingLab`, `PDFCDFMomentLab`, and `BivariateGaussianLab`.
  - **Volume IV & Volume S Final Textbook Upgrade (Phases 1–8):** Upgraded **Volume IV (`13/13` chapters, `13` labs)** and **Volume S (`18/18` chapters, `18` labs)**: published `5` verified `/formulas` sheets (`/formulas/differential-equations-odes`, `/formulas/dynamical-systems-pdes`, `/formulas/statistics-descriptive-probability`, `/formulas/statistics-inference-anova`, `/formulas/statistics-regression-bayesian` — **`20` total** across all `7` volumes); added dedicated chapters & `lazyLab` interactive explorers `4.1.3` (`ExactOdePotentialLab`), `4.2.3` (`ConstantCoeffHigherOrderLab`), `4.2.4` (`VariationOfParametersLab`), `4.2.5` (`CauchyEulerEquidimensionalLab`), and `4.2.6` (`PowerSeriesOdeLab`) preserving all `8` existing canonical URLs; added box-free `heroIntro` & `heroActionLinks` (`13/13` Vol IV, `18/18` Vol S); authored pure Server-Component `Vol4WrittenLessons.tsx` (`13/13`) and `VolSWrittenLessons.tsx` (`18/18`); polished `aria-hidden` / `aria-pressed` across all Vol IV & all `18` Vol S labs; and synced site-wide counts (`85` core / `103` total chapters, `104` core / `122` total labs, `180` static pages built).
- **Immediate Next Phase:**
  - **Core 6 Volumes + Statistics Volume (`Volume S`) + `/how-to-use` + Multi-Volume `/formulas` Complete:** Ready for new features or topic additions on user request.
