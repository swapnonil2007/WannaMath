# 01 — Global 6-Volume Curriculum & Build Status (`wanna math` v2.0)

> **Last Updated:** 2026-12-21 — All 6 Core Volumes (`85` Chapters, `104` Labs) + `22` Formula Reference Sheets (Print/PDF + Copy LaTeX) + **Statistics Volume (`Volume S`, `11` Modules, `31/31` Chapters, `31` Labs)** + **SEO/GEO/AIO Upgrade (`https://wannamath.app`, `146` dynamic OG PNGs, `/visualizations`, `/glossary`, `Ctrl+K` Search, `robots.ts` bot filtering, `public/BingSiteAuth.xml`, IndexNow)** + **Cloudflare Workers Static Assets Migration (`output: "export"`, `wrangler.jsonc`, `public/_headers`, `public/_redirects`, `<SafeLink>`, `.webp` doodles, tightened top chrome — `352` static routes, `workers_dev: false`)**
> **Active Branch:** `main` (`https://github.com/swapnonil2007/WannaMath.git`)
> **Master Architecture Plan:** [`archive/00_MASTER_TEXTBOOK_PLAN.md`](./00_MASTER_TEXTBOOK_PLAN.md)

---

## 1. Executive Summary of Volumes I–VI

| Volume | Slug | Accent Token | Modules | Chapters | Status |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **Volume I: Single-Variable Calculus** | `/single-variable-calculus` | `#8D9FCE` (Periwinkle) | 4 | 17 | **`published` (17/17 Published — 17 Labs + `Vol1WrittenLessons` + 4 Formula Sheets Live)** |
| **Volume II: Linear Algebra & Space Geometry** | `/linear-algebra` | `#96B898` (Sage Green) | 3 | 12 | **`published` (12/12 Published — 12 Labs + `Vol2WrittenLessons` [12/12] + 2 Formula Sheets Live)** |
| **Volume III: Multivariable & Vector Calculus** | `/multivariable-calculus` | `#029091` (Deep Teal) | 3 | 26 | **`published` (26/26 Published — 42 Labs + `Vol3WrittenLessons` [23] & `VectorIntegralTheoremsLessons` [3] [26/26] + 5 Formula Sheets Live)** |
| **Volume IV: Differential Equations & Dynamical Systems** | `/differential-equations` | `#D35323` (Persimmon) | 4 | 13 | **`published` (13/13 Published — 13 Labs + `Vol4WrittenLessons` + 2 Formula Sheets Live)** |
| **Volume V: Transforms & Complex Analysis** | `/transforms-complex-analysis` | `#D5658B` (Dusty Rose) | 4 | 10 | **`published` (10/10 Published — 11 Labs + `Vol5WrittenLessons` [10/10] + 2 Formula Sheets Live)** |
| **Volume VI: Probability, Statistics & Numerical Methods** | `/probability-numerical-methods` | `#AAA36D` (Olive Gold) | 2 | 7 | **`published` (7/7 Published — 9 Labs + `Vol6WrittenLessons` [7/7] + 2 Formula Sheets Live)** |
| **Statistics Volume (`Volume S`): Statistics & Probability** *(Separate `Statistics` drawer)* | `/statistics` | `#8D9FCE` (Periwinkle) | 11 | 31 | **`published` (31/31 Published — 31 Labs + `VolSWrittenLessons` + 5 Formula Sheets Live)** |

---

## 2. Detailed Chapter Status Matrix — Volume I: Single-Variable Calculus (`/single-variable-calculus`)

### Module 1.1: Limits & Continuity (`/single-variable-calculus/limits-continuity`) — **ALL PUBLISHED (3/3)**
| Chapter ID | Canonical Route | Title | Status | Live Interactive Component Keys |
| :--- | :--- | :--- | :--- | :--- |
| `1.1.1` | `/single-variable-calculus/limits-continuity/limits` | Limits, Left-Hand & Right-Hand Approach (LHL & RHL) | **`published`** | `OneSidedLimitsExplorerLab`, `LimitsAtInfinityAndTechniquesLab` *(+ Hero Link -> `/formulas/limits`)* |
| `1.1.2` | `/single-variable-calculus/limits-continuity/epsilon-delta-limits` | $\varepsilon$-$\delta$ Neighborhoods & Limit Convergence | **`published`** | `EpsilonDeltaCorridorLab` *(+ Hero Link -> `/formulas/limits`)* |
| `1.1.3` | `/single-variable-calculus/limits-continuity/continuity-ivt` | Continuity, Intermediate Value Theorem & Asymptotes | **`published`** | `IVTBisectionLab` *(+ Hero Link -> `/formulas/limits`)* |

### Module 1.2: Differential Calculus & Local Linearity (`/single-variable-calculus/differential-calculus`) — **ALL PUBLISHED (8/8)**
| Chapter ID | Canonical Route | Title | Status | Live Interactive Component Keys |
| :--- | :--- | :--- | :--- | :--- |
| `1.2.1` | `/single-variable-calculus/differential-calculus/secant-tangent-homotopy` | Secant-to-Tangent Homotopy & Instantaneous Rate | **`published`** | `SecantTangentLab` *(+ Hero Link -> `/formulas/derivatives`)* |
| `1.2.2` | `/single-variable-calculus/differential-calculus/local-linearity-differentials` | Local Linearity, Differentials & Newton-Raphson | **`published`** | `NewtonRaphsonLab` *(+ Hero Link -> `/formulas/derivatives`)* |
| `1.2.3` | `/single-variable-calculus/differential-calculus/chain-rule-kinematics` | Chain Rule, Implicit Differentiation & Related Rates | **`published`** | `ChainRulePropagatorLab` *(+ Hero Link -> `/formulas/derivatives`)* |
| `1.2.4` | `/single-variable-calculus/differential-calculus/taylor-polynomials-curvature` | Taylor Polynomials & Curvature Osculating Circles | **`published`** | `TaylorCurvatureLab` *(+ Hero Link -> `/formulas/taylor-expansions`)* |
| `1.2.5` | `/single-variable-calculus/differential-calculus/mean-value-theorems` | *Sub-Parent: The Mean Value Theorems* — Rolle, Lagrange & Cauchy Overview | **`published`** | *Theorem Family Overview (0 Labs; + Hero Link -> `/formulas/derivatives`)* |
| `1.2.5a` | `/single-variable-calculus/differential-calculus/rolles-theorem` | *Sub-Parent: The Mean Value Theorems* — Rolle's Theorem: Horizontal Tangents & Stationary Points | **`published`** | `RollesTheoremLab` *(+ Hero Link -> `/formulas/derivatives`)* |
| `1.2.5b` | `/single-variable-calculus/differential-calculus/lagrange-mean-value-theorem` | *Sub-Parent: The Mean Value Theorems* — Lagrange's Mean Value Theorem (LMVT): Parallel Tangents | **`published`** | `LagrangeMVTLab` *(+ Hero Link -> `/formulas/derivatives`)* |
| `1.2.5c` | `/single-variable-calculus/differential-calculus/cauchy-mean-value-theorem` | *Sub-Parent: The Mean Value Theorems* — Cauchy's Mean Value Theorem (CMVT): Parametric Tangents & L'Hôpital Bridge | **`published`** | `CauchyMVTLab` *(+ Hero Link -> `/formulas/derivatives`)* |

### Module 1.3: Single-Variable Integration & Accumulation (`/single-variable-calculus/integral-calculus`) — **ALL PUBLISHED (4/4)**
| Chapter ID | Canonical Route | Title | Status | Live Interactive Component Keys |
| :--- | :--- | :--- | :--- | :--- |
| `1.3.1` | `/single-variable-calculus/integral-calculus/riemann-sums-1d` | 1D Riemann Sums, Darboux Bounds & Definite Area | **`published`** | `Riemann1DLab` *(+ Hero Link -> `/formulas/integrals`)* |
| `1.3.2` | `/single-variable-calculus/integral-calculus/fundamental-theorem-calculus` | The Fundamental Theorem of Calculus: Accumulation vs. Slope | **`published`** | `FTCAccumulationLab` *(+ Hero Link -> `/formulas/integrals`)* |
| `1.3.3` | `/single-variable-calculus/integral-calculus/substitution-integration-by-parts` | $u$-Substitution & Integration by Parts Geometry | **`published`** | `SubstitutionIBPLab` *(+ Hero Link -> `/formulas/integrals`)* |
| `1.3.4` | `/single-variable-calculus/integral-calculus/solids-of-revolution` | Solids of Revolution: Disks, Washers & Cylindrical Shells | **`published`** | `SolidOfRevolutionLab` *(+ Hero Link -> `/formulas/integrals`)* |

### Module 1.4: Infinite Series & Power Series Convergence (`/single-variable-calculus/infinite-series`) — **ALL PUBLISHED (2/2)**
| Chapter ID | Canonical Route | Title | Status | Live Interactive Component Keys |
| :--- | :--- | :--- | :--- | :--- |
| `1.4.1` | `/single-variable-calculus/infinite-series/sequences-partial-sums` | Sequences, Partial Sums & Geometric Convergence | **`published`** | `PartialSumSeriesLab` *(+ Hero Link -> `/formulas/convergence-gamma-beta#series-decision-table`)* |
| `1.4.2` | `/single-variable-calculus/infinite-series/power-series-convergence` | Power Series, Radius of Convergence & Analytic Functions | **`published`** | `PowerSeriesConvergenceLab` *(+ Hero Link -> `/formulas/taylor-expansions#convergence-summary`)* |

*(All 4 Modules, all 17 Chapters with box-free `heroIntro` & `heroActionLinks`, pure Server-Component `Vol1WrittenLessons.tsx` [12 sections] + `1.1.1`/`1.2.5` sections, all 17 accessibility-verified Interactive Labs, and all 4 Formula Reference Sheets `/formulas/{limits,derivatives,taylor-expansions,integrals}` of **Volume I** are 100% Published; detailed index in [`archive/volumes/vol_01_single_variable/README.md`](./volumes/vol_01_single_variable/README.md).)*

---

## 3. Detailed Chapter Status Matrix — Volume III: Multivariable & Vector Calculus (`/multivariable-calculus`)

### Module 3.1: Differential Calculus (`/multivariable-calculus/differential-calculus`) — **ALL PUBLISHED (11/11)**
| Chapter ID | Canonical Route | Title | Status | Live Interactive Component Keys |
| :--- | :--- | :--- | :--- | :--- |
| `3.1.1` | `/multivariable-calculus/differential-calculus/surfaces-level-curves` | Surfaces, Level Curves & Contour Maps | **`published`** | `SurfaceContourSlicerLab` |
| `3.1.2` | `/multivariable-calculus/differential-calculus/partial-derivatives-tangent-planes` | Partial Derivatives, Mixed Partials, Chain Rule & Tangent Planes | **`published`** | `PartialDerivativeTangentPlaneLab`, `HigherOrderChainImplicitLab` |
| `3.1.3` | `/multivariable-calculus/differential-calculus/gradient-directional-derivatives` | The Gradient Vector & Directional Derivatives | **`published`** | `GradientDirectionalDerivativeLab`, `GradientAscentAndLevelSurfaceLab` |
| `3.1.4` | `/multivariable-calculus/differential-calculus/lagrange-multipliers` | Lagrange Multipliers & Constrained Optimization | **`published`** | `LagrangeMultipliersLab` |
| `3.1.5` | `/multivariable-calculus/differential-calculus/limits-and-differentiability` | Multivariable Limits, Continuity & Differentiability | **`published`** | `MultivariableLimitsPathsLab`, `DifferentiabilityErrorConeLab` |
| `3.1.6` | `/multivariable-calculus/differential-calculus/taylor-expansions` | Taylor Expansions: Single-Variable & Multivariable | **`published`** | `SingleVariableTaylorLab`, `MultivariableTaylorHessianLab` |
| `3.1.7` | `/multivariable-calculus/differential-calculus/homogeneous-functions-eulers-theorem` | Homogeneous Functions & Euler's Theorems | **`published`** | `HomogeneousScalingRayLab`, `EulersTheoremSecondOrderLab` |
| `3.1.8` | `/multivariable-calculus/differential-calculus/maxima-minima-extrema` | Maxima & Minima: General Method & Second Derivative Test | **`published`** | `HessianSecondDerivativeTestLab`, `GeneralMethodDegenerateExtremaLab` |
| `3.1.9` | `/multivariable-calculus/differential-calculus/first-order-lde-bernoulli` | *Sub-Parent: Differential Equations* — First-Order ODEs: LDE, Integrating Factors & Bernoulli | **`published`** | `LinearOdeIntegratingFactorLab`, `BernoulliReductionLab` |
| `3.1.10` | `/multivariable-calculus/differential-calculus/linear-odes-wronskian-roots` | *Sub-Parent: Differential Equations* — Linear ODEs: Independence, Wronskian & Root Regimes | **`published`** | `WronskianPhaseAreaLab`, `CharacteristicRootsSolutionLab` |
| `3.1.11` | `/multivariable-calculus/differential-calculus/operator-variation-cauchy-euler` | *Sub-Parent: Differential Equations* — Operator Method ($D$), Variation of Parameters & Cauchy-Euler | **`published`** | `OperatorMethodTutorialLab`, `VariationOfParametersCauchyEulerLab` |

### Module 3.2: Integral Calculus (`/multivariable-calculus/integral-calculus`) — **ALL PUBLISHED**
| Chapter ID | Canonical Route | Title | Status | Live Interactive Component Keys |
| :--- | :--- | :--- | :--- | :--- |
| `3.2.1` | `/multivariable-calculus/integral-calculus/double-integrals` | Double Integrals & Fubini's Theorem | **`published`** | `RiemannVolumeLab`, `IteratedOrderChangeLab` |
| `3.2.2` | `/multivariable-calculus/integral-calculus/triple-integrals` | Triple Integrals, 6-Order Slicing & Density | **`published`** | `TripleIntegralOrderLab`, `TripleVoxelDensityLab` |
| `3.2.3` | `/multivariable-calculus/integral-calculus/coordinate-systems` | Curvilinear Coordinates: Polar, Cylindrical & Spherical | **`published`** | `PolarCoordinateAreaLab`, `Curvilinear3DSurfacesAndElementLab` |
| `3.2.4` | `/multivariable-calculus/integral-calculus/jacobians` | The Jacobian & Change of Variables Pullback | **`published`** | `DualGridMorphingAndTangentLab`, `JacobianIntegralPullbackLab` |
| `3.2.5` | `/multivariable-calculus/integral-calculus/convergence-and-divergence` | Convergence & Divergence (Improper Integrals & Series Tests) | **`published`** | `ImproperIntegralConvergenceLab`, `ConvergenceTestsTutorialLab` |
| `3.2.6` | `/multivariable-calculus/integral-calculus/gamma-and-beta-functions` | Gamma & Beta Functions | **`published`** | `GammaFunctionLab`, `BetaFunctionLab` |

> **Legacy Route Redirects:** `/visualization` $\rightarrow$ `/visualizations`, `/calculus` $\rightarrow$ `/multivariable-calculus`, `/calculus/:slug` $\rightarrow$ `/multivariable-calculus/integral-calculus/:slug`, `/multivariable-calculus/multiple-integrals(/*)` $\rightarrow$ `/multivariable-calculus/integral-calculus(/*)`, and `/multivariable-calculus/multivariable-differentiation(/*)` $\rightarrow$ `/multivariable-calculus/differential-calculus(/*)` are permanently redirected (`301`) via **`public/_redirects`** on Cloudflare Workers Static Assets.
> **Historical Build Logs:** Preserved in [`archive/phase_logs/`](./phase_logs/) and indexed in [`archive/volumes/vol_03_multivariable/README.md`](./volumes/vol_03_multivariable/README.md).

### Module 3.3: Vector Calculus & Integral Theorems (`/multivariable-calculus/vector-calculus`) — **ALL PUBLISHED (9/9)**
| Chapter ID | Canonical Route | Title | Status | Live Interactive Component Keys |
| :--- | :--- | :--- | :--- | :--- |
| `3.3.1` | `/multivariable-calculus/vector-calculus/gradient-of-scalar-fields` | The Gradient Operator (∇φ), Level Surfaces & Normals | **`published`** | `VectorGradientCalculatorLab` *(+ Hero Link -> `/formulas/vector-calculus`)* |
| `3.3.2` | `/multivariable-calculus/vector-calculus/directional-derivatives` | Directional Derivatives (D_û f = ∇f · û) & Rate of Change | **`published`** | `DirectionalDerivativeCalculatorLab` *(+ Hero Link -> `/formulas/vector-calculus`)* |
| `3.3.3` | `/multivariable-calculus/vector-calculus/vector-fields-divergence-curl` | Vector Fields, Divergence & Curl | **`published`** | `DivCurlProbeLab`, `VectorFieldStreamlineExplorerLab`, `DivCurlDecompositionLab` *(+ Hero Link -> `/formulas/vector-calculus`)* |
| `3.3.4` | `/multivariable-calculus/vector-calculus/line-integrals-work` | Line Integrals (Work & Circulation) | **`published`** | `LineIntegralWorkLab` *(+ Hero Link -> `/formulas/vector-calculus`)* |
| `3.3.5` | `/multivariable-calculus/vector-calculus/greens-theorem` | Green's Theorem | **`published`** | `GreensTheoremLab` *(+ Hero Link -> `/formulas/vector-calculus`)* |
| `3.3.6` | `/multivariable-calculus/vector-calculus/surface-integrals-flux` | Surface Integrals & Flux | **`published`** | `SurfaceFluxLab` *(+ Hero Link -> `/formulas/vector-calculus`)* |
| `3.3.7` | `/multivariable-calculus/vector-calculus/stokes-divergence-theorems` | *Sub-Parent: Vector Integral Theorems* — Green, Stokes & Gauss Overview | **`published`** | *Theorem Family Overview (0 Labs; + Hero Link -> `/formulas/vector-calculus`)* |
| `3.3.7a` | `/multivariable-calculus/vector-calculus/stokes-theorem` | *Sub-Parent: Vector Integral Theorems* — Stokes' Theorem: 3D Cap Surface Invariance & Boundary Rim Work | **`published`** | `StokesTheoremLab` *(+ Hero Link -> `/formulas/vector-calculus`)* |
| `3.3.7b` | `/multivariable-calculus/vector-calculus/divergence-theorem` | *Sub-Parent: Vector Integral Theorems* — Gauss's Divergence Theorem: Closed-Shell Flux & Volume Divergence | **`published`** | `DivergenceTheoremLab` *(+ Hero Link -> `/formulas/vector-calculus`)* |

> **Volume III Parity & Formula Reference Sheets (`/formulas`):** All `26` Volume III chapters include box-free `heroIntro` briefs (`26/26`), `heroActionLinks` (`26/26`, including `3.1.1` → `/formulas/multivariable-derivatives#partials-tangent-plane`), pure Server-Component written prose (`23` sections in `Vol3WrittenLessons.tsx` + `3` sections in `VectorIntegralTheoremsLessons.tsx` = `26/26`), `5` dedicated Volume III reference sheets (`/formulas/multivariable-derivatives`, `/formulas/ode-methods`, `/formulas/multiple-integrals-jacobians`, `/formulas/convergence-gamma-beta`, `/formulas/vector-calculus`), and full lab accessibility across all `42` Volume III labs (`0` missing `aria-hidden`, `91` `aria-pressed` stateful buttons).
>
> **Textbook-Wide Parity Summary — Volumes I, II, IV, V, VI & S (`90/90` + `26/26` Vol III = `116/116` Chapters, `135` Labs):**
> - **Volume I (`single-variable-calculus` — `17/17` Chapters, `17` Labs):** Added `heroIntro` (`17/17`), `heroActionLinks` (`17/17`, Option A Module `1.4` anchors to `/formulas/convergence-gamma-beta#series-decision-table` & `/formulas/taylor-expansions#convergence-summary`), pure Server-Component `Vol1WrittenLessons.tsx` (`12` dedicated sections + `1.1.1`/`1.2.5` sections), and full lab a11y parity (`25` `aria-hidden="true"`, `29` `aria-pressed`).
> - **Volume II (`linear-algebra` — `12/12` Chapters, `12` Labs):** Added `heroIntro` & `heroActionLinks` (`12/12`), `2` Formula Reference Sheets (`/formulas/linear-algebra-spaces-systems`, `/formulas/linear-algebra-eigen-decompositions`), `Vol2WrittenLessons.tsx` (`12/12` chapters including `2.2.2`, `2.3.2`, `2.3.3`), `3` new interactive chapters (`2.1.4` `GaussEliminationRrefLab`, `2.2.4` `InnerProductNormCauchySchwarzLab`, `2.3.4` `ComplexMatrixSpectrumCayleyLab`), and `22` `aria-pressed` lab fixes.
> - **Volume IV (`differential-equations` — `13/13` Chapters, `13` Labs):** Added `heroIntro` & `heroActionLinks` (`13/13`), `2` Formula Reference Sheets (`/formulas/differential-equations-odes`, `/formulas/dynamical-systems-pdes`), `Vol4WrittenLessons.tsx` (`13/13`), and `5` dedicated ODE chapters (`4.1.3` `ExactOdePotentialLab`, `4.2.3` `ConstantCoeffHigherOrderLab`, `4.2.4` `VariationOfParametersLab`, `4.2.5` `CauchyEulerEquidimensionalLab`, `4.2.6` `PowerSeriesOdeLab`) while preserving all `8` existing canonical URLs.
> - **Volume V (`transforms-complex-analysis` — `10/10` Chapters, `11` Labs):** Added `heroIntro` & `heroActionLinks` (`10/10`), `2` Formula Reference Sheets (`/formulas/complex-analysis` & `/formulas/laplace-fourier-transforms`), `Vol5WrittenLessons.tsx` (`10/10` chapters covering `5.1.1`–`5.4.2`), `ComplexLimitHarmonicLab` on `5.1.2`, `2` new Module `5.2` chapters (`5.2.1` `ComplexLineIntegralPathLab`, `5.2.3` `TaylorLaurentAnnulusLab`), upgraded `CauchyContourLab` ($n$-th derivatives) & `ResidueTheoremLab` (Unit-Circle Trig & Jordan's Lemma Fourier) while preserving canonical URLs `5.2.2` and `5.2.4`, and `5` `aria-pressed` lab fixes.
> - **Volume VI (`probability-numerical-methods` — `7/7` Chapters, `9` Labs):** Added `heroIntro` & `heroActionLinks` (`7/7`), `2` Formula Reference Sheets (`/formulas/probability-distributions` & `/formulas/numerical-analysis`), `Vol6WrittenLessons.tsx` (`7/7` chapters covering `6.1.1`–`6.2.5`), `3` new interactive chapters (`6.2.1` `JacobiGaussSeidelLab`, `6.2.2` `BracketingRootFindingLab` + `OpenRootFindingLab`, `6.2.3` `FiniteDifferenceNewtonLab` + `LagrangeInterpolationLab`), preserving canonical URLs `6.2.4` and `6.2.5`, plus `3` `aria-pressed` lab fixes.
> - **Volume S (`statistics` — `11` Modules `S.1`–`S.11`, `31/31` Chapters, `31` Labs):** Reorganized & expanded for full MA20104 Probability & Statistics coverage (`S.1`–`S.11`) alongside preserved EDA, ANOVA, OLS/Ridge/Lasso, and Bayesian/Bootstrap topics; added `heroIntro` & `heroActionLinks` (`31/31`), `5` Formula Reference Sheets (`/formulas/statistics-descriptive-probability`, `/formulas/statistics-distributions-transforms`, `/formulas/statistics-sampling-estimation`, `/formulas/statistics-inference-anova`, `/formulas/statistics-regression-bayesian`), pure Server-Component `VolSWrittenLessons.tsx` (`31/31`), bidirectional cross-links with Volume VI (`6.1.1`, `6.1.2`), and `aria-pressed` / a11y polish across all `31` interactive labs.

---

## 3. Shared Visualization Primitives & Completed Volume III Tracks
1. **Track 1 (COMPLETED — `4747a9f`):** Extracted shared visualization & numerical quadrature primitives inside [`src/components/visualizations/primitives/`](../src/components/visualizations/primitives/index.ts):
   - `ThreeOrbitViewport.tsx` — Reusable React + Three.js WebGL stage with `OrbitControls`, camera reset, and coordinate frame badge.
   - `threeScenePrimitives.ts` — `mathToThreeVec3`, `disposeThreeObject`, `createCoordinateAxesAndGrid`, `createParametricSurfaceMesh`, and `createVectorArrow3D`.
   - `SvgCoordinatePlane2D.tsx` — Accessible 2D SVG coordinate plane with `worldToSvgX/Y`, grid lines, and click-to-world coordinates.
   - `contourMarchingSquares.ts` — `extractLevelCurveSegments` marching-squares 2D contour solver.
   - `quadrature.ts` — `integrate1DGaussLegendre`, `integrate2DIterated`, `integrate3DIterated`, `computePartialDerivatives2D`, and `computeJacobian2D`.
2. **Track 2 (COMPLETED — `c6d4bc1`):** Built **Volume III, Module 3.1 (`multivariable-differentiation`)** — Chapters `3.1.1` through `3.1.4` (`SurfaceContourSlicerLab`, `PartialDerivativeTangentPlaneLab`, `GradientDirectionalDerivativeLab`, `LagrangeMultipliersLab`).
3. **Track 3 (COMPLETED — `5aa336c`):** Built **Volume III, Module 3.3 (`vector-calculus`)** — Chapters `3.3.1` through `3.3.5` (`DivCurlProbeLab`, `LineIntegralWorkLab`, `GreensTheoremLab`, `SurfaceFluxLab`, `StokesDivergenceLab`).
4. **Module 3.2 Integral Calculus Expansion (COMPLETED — `ec1ff6b`):** Unified Module `3.2` under **Integral Calculus (`/multivariable-calculus/integral-calculus`)** and published Chapter `3.2.5` (`convergence-and-divergence`: `ImproperIntegralConvergenceLab`, `ConvergenceTestsTutorialLab`) and Chapter `3.2.6` (`gamma-and-beta-functions`: `GammaFunctionLab`, `BetaFunctionLab`), bringing **Volume III to `15/15` chapters (`21` interactive labs)**.
5. **Volume III Module 3.1 (`Differential Calculus`) 6-Phase Buildout (COMPLETED — `da64a67`..`cce75f7`, [`DIFFERENTIAL_CALCULUS_PLAN.md`](./volumes/vol_03_multivariable/DIFFERENTIAL_CALCULUS_PLAN.md)):** Unified Module `3.1` under **Differential Calculus (`differential-calculus`)**, added `subParent` grouping metadata (`Differential Equations` for `3.1.9`–`3.1.11`), and published all `11/11` chapters (`3.1.1`–`3.1.11`).
6. **All Core Volumes I–VI & Statistics Volume S Published (100% Textbook-Wide Completion):**
   - **Core Volumes I–VI:** **`20` Modules, `85/85` Chapters, `104/104` Interactive Labs, `17` Formula Reference Sheets.**
   - **Statistics Volume (`Volume S`, `/statistics`):** **`11` Modules (`S.1`–`S.11`), `31/31` Chapters (`S.1.1`–`S.11.3`), `31/31` Interactive Labs, `5` Formula Reference Sheets.**
   - **Textbook-Wide Totals:** **`7` Volumes, `31` Modules, `116/116` Chapters, `135/135` Interactive Labs, `22` Formula Reference Sheets, `109` Glossary Terms, `352` static routes (`189` HTML pages, `146` dynamic OG PNGs, `17` XML/JSON/Markdown/PWA routes).**
