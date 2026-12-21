# Complete Curriculum Catalog — Volumes I–VI & Statistics Volume S

All **6 Core Volumes, 20 Modules, 85 Chapters, and 104 Interactive Laboratories** in **wanna math** (`v2.0`) are **`published`** and statically pre-rendered under `/[volume]/[module]/[chapter]` (alongside the **11-Module, 31-Chapter Statistics Volume (`Volume S`, `/statistics`)** for **116 Chapters and 135 Labs** textbook-wide across **31 Modules**, plus **22 Dedicated Formula Reference Sheets** under `/formulas`).

---

## Executive Curriculum Matrix

| Volume | Route Base | Accent Hex | Modules | Chapters | Interactive Labs | Status |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **Volume I: Single-Variable Calculus** | `/single-variable-calculus` | `#8D9FCE` (Periwinkle) | 4 | 17 | 17 *(+4 Formula Sheets)* | `published` |
| **Volume II: Linear Algebra & Space Geometry** | `/linear-algebra` | `#96B898` (Sage Green) | 3 | 12 | 12 *(+2 Formula Sheets)* | `published` |
| **Volume III: Multivariable & Vector Calculus** | `/multivariable-calculus` | `#029091` (Deep Teal) | 3 | 26 | 42 *(+5 Formula Sheets)* | `published` |
| **Volume IV: Differential Equations & Dynamical Systems** | `/differential-equations` | `#D35323` (Persimmon) | 4 | 13 | 13 *(+2 Formula Sheets)* | `published` |
| **Volume V: Transforms & Complex Analysis** | `/transforms-complex-analysis` | `#D5658B` (Dusty Rose) | 4 | 10 | 11 *(+2 Formula Sheets)* | `published` |
| **Volume VI: Probability, Statistics & Numerical Methods** | `/probability-numerical-methods` | `#AAA36D` (Olive Gold) | 2 | 7 | 9 *(+2 Formula Sheets)* | `published` |
| **Core 6-Volume Total** | **`/[volume]/[module]/[chapter]`** | **6-Volume Textbook** | **20** | **85** | **104** *(+17 Core Sheets)* | **100% Live** |
| **Volume S: Interactive Statistics & Probability** | `/statistics` | `#8D9FCE` (Periwinkle) | 11 | 31 | 31 *(+5 Formula Sheets)* | **100% Live** |
| **Textbook-Wide Total (Volumes I–VI + S)** | **`/[volume]/[module]/[chapter]`** | **7 Volumes** | **31** | **116** | **135** *(+22 Total Sheets)* | **100% Live** |

---

## Volume I: Single-Variable Calculus (`/single-variable-calculus`)

- **Registry Source:** [`src/registry/vol1-single-variable.ts`](../src/registry/vol1-single-variable.ts)
- **Lab Directory:** `src/components/visualizations/single-variable/`
- **Written Lessons Module:** [`Vol1WrittenLessons.tsx`](../src/components/lessons/Vol1WrittenLessons.tsx)
- **Formula Reference Index:** [`/formulas`](../src/app/formulas/page.tsx) (`/formulas/limits`, `/formulas/derivatives`, `/formulas/taylor-expansions`, `/formulas/integrals`)

### Module 1.1: Limits & Continuity (`/single-variable-calculus/limits-continuity`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `1.1.1` | `/single-variable-calculus/limits-continuity/limits` | Limits, Left-Hand & Right-Hand Approach (LHL & RHL) | 30 min | `2D` | `OneSidedLimitsExplorerLab`, `LimitsAtInfinityAndTechniquesLab` *(Hero Link: `/formulas/limits`)* |
| `1.1.2` | `/single-variable-calculus/limits-continuity/epsilon-delta-limits` | ε-δ Neighborhoods & Limit Convergence | 25 min | `2D` | `EpsilonDeltaCorridorLab` *(Hero Link: `/formulas/limits`)* |
| `1.1.3` | `/single-variable-calculus/limits-continuity/continuity-ivt` | Continuity, Intermediate Value Theorem & Asymptotes | 20 min | `2D` | `IVTBisectionLab` *(Hero Link: `/formulas/limits`)* |

### Module 1.2: Differential Calculus & Local Linearity (`/single-variable-calculus/differential-calculus`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `1.2.1` | `/single-variable-calculus/differential-calculus/secant-tangent-homotopy` | Secant-to-Tangent Homotopy & Instantaneous Rate | 25 min | `2D` | `SecantTangentLab` *(Hero Link: `/formulas/derivatives`)* |
| `1.2.2` | `/single-variable-calculus/differential-calculus/local-linearity-differentials` | Local Linearity, Differentials & Newton-Raphson | 25 min | `2D` | `NewtonRaphsonLab` *(Hero Link: `/formulas/derivatives`)* |
| `1.2.3` | `/single-variable-calculus/differential-calculus/chain-rule-kinematics` | Chain Rule, Implicit Differentiation & Related Rates | 25 min | `2D` | `ChainRulePropagatorLab` *(Hero Link: `/formulas/derivatives`)* |
| `1.2.4` | `/single-variable-calculus/differential-calculus/taylor-polynomials-curvature` | Taylor Polynomials & Curvature Osculating Circles | 30 min | `2D` | `TaylorCurvatureLab` *(Hero Link: `/formulas/taylor-expansions`)* |
| `1.2.5` | `/single-variable-calculus/differential-calculus/mean-value-theorems` | *Mean Value Theorems* — Rolle, Lagrange & Cauchy Overview | 20 min | `Overview` | *Theorem Family Overview (0 Labs)* *(Hero Link: `/formulas/derivatives`)* |
| `1.2.5a` | `/single-variable-calculus/differential-calculus/rolles-theorem` | *Mean Value Theorems* — Rolle's Theorem: Horizontal Tangents & Stationary Points | 25 min | `2D` | `RollesTheoremLab` *(Hero Link: `/formulas/derivatives`)* |
| `1.2.5b` | `/single-variable-calculus/differential-calculus/lagrange-mean-value-theorem` | *Mean Value Theorems* — Lagrange's Mean Value Theorem (LMVT): Parallel Tangents | 30 min | `2D` | `LagrangeMVTLab` *(Hero Link: `/formulas/derivatives`)* |
| `1.2.5c` | `/single-variable-calculus/differential-calculus/cauchy-mean-value-theorem` | *Mean Value Theorems* — Cauchy's Mean Value Theorem (CMVT): Parametric Tangents & L'Hôpital Bridge | 30 min | `Dual 2D` | `CauchyMVTLab` *(Hero Link: `/formulas/derivatives`)* |

### Module 1.3: Single-Variable Integration & Accumulation (`/single-variable-calculus/integral-calculus`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `1.3.1` | `/single-variable-calculus/integral-calculus/riemann-sums-1d` | 1D Riemann Sums, Darboux Bounds & Definite Area | 25 min | `2D` | `Riemann1DLab` *(Hero Link: `/formulas/integrals`)* |
| `1.3.2` | `/single-variable-calculus/integral-calculus/fundamental-theorem-calculus` | The Fundamental Theorem of Calculus: Accumulation vs. Slope | 30 min | `2D` | `FTCAccumulationLab` *(Hero Link: `/formulas/integrals`)* |
| `1.3.3` | `/single-variable-calculus/integral-calculus/substitution-integration-by-parts` | u-Substitution & Integration by Parts Geometry | 25 min | `2D` | `SubstitutionIBPLab` *(Hero Link: `/formulas/integrals`)* |
| `1.3.4` | `/single-variable-calculus/integral-calculus/solids-of-revolution` | Solids of Revolution: Disks, Washers & Cylindrical Shells | 30 min | `2D + 3D` | `SolidOfRevolutionLab` *(Hero Link: `/formulas/integrals`)* |

### Module 1.4: Infinite Series & Power Series Convergence (`/single-variable-calculus/infinite-series`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `1.4.1` | `/single-variable-calculus/infinite-series/sequences-partial-sums` | Sequences, Partial Sums & Geometric Convergence | 25 min | `2D` | `PartialSumSeriesLab` *(Hero Link: `/formulas/convergence-gamma-beta#series-decision-table`)* |
| `1.4.2` | `/single-variable-calculus/infinite-series/power-series-convergence` | Power Series, Radius of Convergence & Analytic Functions | 25 min | `2D` | `PowerSeriesConvergenceLab` *(Hero Link: `/formulas/taylor-expansions#convergence-summary`)* |

### Volume I Formula Reference Sheets (`/formulas`)
| Sheet Slug | Canonical Route | Linked Hero Chapters | Scope & Special Verifications |
| :--- | :--- | :--- | :--- |
| `limits` | `/formulas/limits` | `1.1.1`–`1.1.3` (`limits`–`continuity-ivt`) | Limit laws, trig/exp limits, L'Hôpital caveats, even-root conditions |
| `derivatives` | `/formulas/derivatives` | `1.2.1`–`1.2.3`, `1.2.5`–`1.2.5c` (`secant-tangent-homotopy`–`cauchy-mean-value-theorem`) | Differentiation rules, trig, inverse trig, hyperbolic, $a^x / \log_a x$, Mean Value Theorems |
| `taylor-expansions` | `/formulas/taylor-expansions` | `1.2.4`, `1.4.2` (`taylor-polynomials-curvature`, `power-series-convergence`) | Maclaurin series for $e^x$, $\ln(1\pm x)$, trig, inverse trig, $(1+x)^\alpha$ & intervals $I$ |
| `integrals` | `/formulas/integrals` | `1.3.1`–`1.3.4` (`riemann-sums-1d`–`solids-of-revolution`) | Standard antiderivatives, $\operatorname{sech} u \to \tan^{-1}(\sinh u)+C$, $\frac{1}{u\sqrt{u^2-a^2}} \to \frac{1}{a}\sec^{-1}(\|u\|/a)+C$ |

*(Note: Chapter `1.4.1` links directly to `/formulas/convergence-gamma-beta#series-decision-table` alongside Module `3.2.5`.)*

---

## Volume II: Linear Algebra & Space Geometry (`/linear-algebra`)

- **Registry Source:** [`src/registry/vol2-linear-algebra.ts`](../src/registry/vol2-linear-algebra.ts)
- **Lab Directory:** `src/components/visualizations/linear-algebra/`
- **Written Lessons Module:** [`Vol2WrittenLessons.tsx`](../src/components/lessons/Vol2WrittenLessons.tsx)

### Module 2.1: Vectors, Span & The Fundamental Subspaces (`/linear-algebra/vectors-subspaces`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `2.1.1` | `/linear-algebra/vectors-subspaces/vectors-linear-combinations` | Vectors, Linear Combinations & Span in 2D/3D | 25 min | `2D + 3D` | `VectorSpanExplorerLab` *(Hero Link: `/formulas/linear-algebra-spaces-systems`)* |
| `2.1.2` | `/linear-algebra/vectors-subspaces/basis-change-of-basis` | Linear Independence, Basis & Change of Basis | 25 min | `2D` | `ChangeOfBasisLab` *(Hero Link: `/formulas/linear-algebra-spaces-systems`)* |
| `2.1.3` | `/linear-algebra/vectors-subspaces/four-fundamental-subspaces` | The Four Fundamental Subspaces & Rank-Nullity | 30 min | `2D + 3D` | `FourSubspacesLab` *(Hero Link: `/formulas/linear-algebra-spaces-systems`)* |
| `2.1.4` | `/linear-algebra/vectors-subspaces/linear-systems-gauss-elimination` | Linear Systems, Rank Consistency & Gauss Elimination | 30 min | `2D` | `GaussEliminationRrefLab` *(Hero Link: `/formulas/linear-algebra-spaces-systems`)* |

### Module 2.2: Matrices as Linear Transformations & Determinants (`/linear-algebra/linear-transformations`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `2.2.1` | `/linear-algebra/linear-transformations/matrix-transformations-2d-3d` | Matrix Multiplication as Composition of Transformations | 25 min | `2D` | `MatrixTransformationLab` *(Hero Link: `/formulas/linear-algebra-spaces-systems`)* |
| `2.2.2` | `/linear-algebra/linear-transformations/determinants-volume-scaling` | Determinants as Oriented Area & Parallelepiped Volume Scaling | 25 min | `2D + 3D` | `DeterminantVolumeLab` *(Hero Link: `/formulas/linear-algebra-eigen-decompositions`)* |
| `2.2.3` | `/linear-algebra/linear-transformations/orthogonality-least-squares` | Orthogonality, Projections & Least-Squares Fitting | 30 min | `2D + 3D` | `LeastSquaresProjectionLab` *(Hero Link: `/formulas/linear-algebra-spaces-systems`)* |
| `2.2.4` | `/linear-algebra/linear-transformations/inner-products-norms-cauchy-schwarz` | Inner Products, Norms, Orthogonality & Cauchy–Schwarz | 30 min | `2D` | `InnerProductNormCauchySchwarzLab` *(Hero Link: `/formulas/linear-algebra-spaces-systems`)* |

### Module 2.3: Eigen-Systems, Diagonalization & SVD (`/linear-algebra/eigen-systems-svd`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `2.3.1` | `/linear-algebra/eigen-systems-svd/eigenvalues-eigenvectors` | Eigenvalues, Eigenvectors & Invariant Directions | 30 min | `2D` | `EigenvectorCompassLab` *(Hero Link: `/formulas/linear-algebra-eigen-decompositions`)* |
| `2.3.2` | `/linear-algebra/eigen-systems-svd/quadratic-forms-spectral` | Spectral Theorem, Quadratic Forms & Principal Axes | 25 min | `2D + 3D` | `QuadraticFormLab` *(Hero Link: `/formulas/linear-algebra-eigen-decompositions`)* |
| `2.3.3` | `/linear-algebra/eigen-systems-svd/singular-value-decomposition` | Singular Value Decomposition (SVD) Geometry | 30 min | `2D` | `SVDThreeStageLab` *(Hero Link: `/formulas/linear-algebra-eigen-decompositions`)* |
| `2.3.4` | `/linear-algebra/eigen-systems-svd/hermitian-unitary-cayley-hamilton` | Hermitian, Skew-Hermitian, Unitary Matrices & Cayley–Hamilton | 30 min | `2D` | `ComplexMatrixSpectrumCayleyLab` *(Hero Link: `/formulas/linear-algebra-eigen-decompositions`)* |

### Volume II Formula Reference Sheets (`/formulas`)
| Sheet Slug | Canonical Route | Linked Volume II Chapters | Scope & Special Verifications |
| :--- | :--- | :--- | :--- |
| `linear-algebra-spaces-systems` | `/formulas/linear-algebra-spaces-systems` | `2.1.1`–`2.2.1`, `2.2.3`–`2.2.4` | $\mathbb{R}$ vs. $\mathbb{C}$ vector spaces, subspace test, REF/RREF & Rouché–Capelli rank consistency, basis/dimension, rank–nullity, change of basis, inner products ($\langle \mathbf{u}, \mathbf{v} \rangle = \mathbf{u}^H\mathbf{v}$), induced norms, Gram–Schmidt & Cauchy–Schwarz |
| `linear-algebra-eigen-decompositions` | `/formulas/linear-algebra-eigen-decompositions` | `2.2.2`, `2.3.1`–`2.3.4` | Determinants & row-operation signs, Hermitian/Skew-Hermitian/Unitary eigenvalue localization, diagonalization ($AM=GM$ caveat), Cayley–Hamilton, Sylvester quadratic signatures & SVD |

---

## Volume III: Multivariable & Vector Calculus (`/multivariable-calculus`)

- **Registry Source:** [`src/registry/vol3-multivariable.ts`](../src/registry/vol3-multivariable.ts)
- **Lab Directories:** `multivariable-differentiation/`, `integral-calculus/`, `double-integrals/`, `triple-integrals/`, `coordinate-systems/`, `jacobians/`, `vector-calculus/`
- **Written Lessons Modules:** [`Vol3WrittenLessons.tsx`](../src/components/lessons/Vol3WrittenLessons.tsx) (`23` chapters) & [`VectorIntegralTheoremsLessons.tsx`](../src/components/lessons/VectorIntegralTheoremsLessons.tsx) (`3` chapters — `26/26` coverage)

### Module 3.1: Differential Calculus (`/multivariable-calculus/differential-calculus`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Labs (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `3.1.1` | `/multivariable-calculus/differential-calculus/surfaces-level-curves` | Surfaces, Level Curves & Contour Maps | 25 min | `2D + 3D` | `SurfaceContourSlicerLab` (`2D + 3D`) |
| `3.1.2` | `/multivariable-calculus/differential-calculus/partial-derivatives-tangent-planes` | Partial Derivatives, Mixed Partials, Chain Rule & Tangent Planes | 40 min | `2D + 3D` | `PartialDerivativeTangentPlaneLab` (`2D + 3D`), `HigherOrderChainImplicitLab` (`2D + 3D`) |
| `3.1.3` | `/multivariable-calculus/differential-calculus/gradient-directional-derivatives` | The Gradient Vector & Directional Derivatives | 40 min | `2D + 3D` | `GradientDirectionalDerivativeLab` (`2D + 3D`), `GradientAscentAndLevelSurfaceLab` (`2D + 3D`) |
| `3.1.4` | `/multivariable-calculus/differential-calculus/lagrange-multipliers` | Lagrange Multipliers & Constrained Optimization | 30 min | `2D + 3D` | `LagrangeMultipliersLab` (`2D + 3D`) |
| `3.1.5` | `/multivariable-calculus/differential-calculus/limits-and-differentiability` | Multivariable Limits, Continuity & Differentiability | 35 min | `2D + 3D` | `MultivariableLimitsPathsLab` (`2D + 3D`), `DifferentiabilityErrorConeLab` (`2D + 3D`) |
| `3.1.6` | `/multivariable-calculus/differential-calculus/taylor-expansions` | Taylor Expansions: Single-Variable & Multivariable | 35 min | `2D + 3D` | `SingleVariableTaylorLab` (`2D`), `MultivariableTaylorHessianLab` (`3D`) |
| `3.1.7` | `/multivariable-calculus/differential-calculus/homogeneous-functions-eulers-theorem` | Homogeneous Functions & Euler's Theorems | 35 min | `2D + 3D` | `HomogeneousScalingRayLab` (`2D + 3D`), `EulersTheoremSecondOrderLab` (`2D`) |
| `3.1.8` | `/multivariable-calculus/differential-calculus/maxima-minima-extrema` | Maxima & Minima: General Method & Second Derivative Test | 35 min | `2D + 3D` | `HessianSecondDerivativeTestLab` (`2D + 3D`), `GeneralMethodDegenerateExtremaLab` (`2D + 3D`) |
| `3.1.9` | `/multivariable-calculus/differential-calculus/first-order-lde-bernoulli` | *Sub-Parent: Differential Equations* — First-Order ODEs: LDE, Integrating Factors & Bernoulli's Equation | 35 min | `Dual 2D` | `LinearOdeIntegratingFactorLab` (`2D`), `BernoulliReductionLab` (`Dual 2D`) |
| `3.1.10` | `/multivariable-calculus/differential-calculus/linear-odes-wronskian-roots` | *Sub-Parent: Differential Equations* — Linear ODEs: Linear Independence, Wronskian & Root Regimes | 40 min | `2D` | `WronskianPhaseAreaLab` (`2D`), `CharacteristicRootsSolutionLab` (`2D`) |
| `3.1.11` | `/multivariable-calculus/differential-calculus/operator-variation-cauchy-euler` | *Sub-Parent: Differential Equations* — Operator Method (D), Variation of Parameters & Cauchy-Euler Equations | 45 min | `2D` | `OperatorMethodTutorialLab` (`2D`), `VariationOfParametersCauchyEulerLab` (`2D`) |

### Module 3.2: Integral Calculus (`/multivariable-calculus/integral-calculus`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Labs (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `3.2.1` | `/multivariable-calculus/integral-calculus/double-integrals` | Double Integrals & Fubini's Theorem | 35 min | `2D + 3D` | `RiemannVolumeLab` (`2D + 3D`), `IteratedOrderChangeLab` (`2D + 3D`) |
| `3.2.2` | `/multivariable-calculus/integral-calculus/triple-integrals` | Triple Integrals, 6-Order Slicing & Density | 40 min | `3D + 2D Shadow` | `TripleIntegralOrderLab` (`2D + 3D`), `TripleVoxelDensityLab` (`3D`) |
| `3.2.3` | `/multivariable-calculus/integral-calculus/coordinate-systems` | Curvilinear Coordinates: Polar, Cylindrical & Spherical | 35 min | `2D & 3D` | `PolarCoordinateAreaLab` (`2D`), `Curvilinear3DSurfacesAndElementLab` (`3D`) |
| `3.2.4` | `/multivariable-calculus/integral-calculus/jacobians` | The Jacobian & Change of Variables Pullback | 40 min | `Dual 2D & 3D` | `DualGridMorphingAndTangentLab` (`Dual 2D`), `JacobianIntegralPullbackLab` (`2D + 3D`) |
| `3.2.5` | `/multivariable-calculus/integral-calculus/convergence-and-divergence` | Convergence & Divergence (Improper Integrals & Series Tests) | 45 min | `2D` | `ImproperIntegralConvergenceLab` (`2D`), `ConvergenceTestsTutorialLab` (`2D`) |
| `3.2.6` | `/multivariable-calculus/integral-calculus/gamma-and-beta-functions` | Gamma & Beta Functions (Eulerian Integrals) | 40 min | `2D + 3D` | `GammaFunctionLab` (`2D`), `BetaFunctionLab` (`2D + 3D`) |

### Module 3.3: Vector Calculus & Integral Theorems (`/multivariable-calculus/vector-calculus`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Labs (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `3.3.1` | `/multivariable-calculus/vector-calculus/gradient-of-scalar-fields` | The Gradient Operator (∇φ), Level Surfaces & Normals | 35 min | `2D + 3D` | `VectorGradientCalculatorLab` (`2D + 3D`) |
| `3.3.2` | `/multivariable-calculus/vector-calculus/directional-derivatives` | Directional Derivatives (D_û f = ∇f · û) & Rate of Change | 35 min | `2D + 3D` | `DirectionalDerivativeCalculatorLab` (`2D + 3D`) |
| `3.3.3` | `/multivariable-calculus/vector-calculus/vector-fields-divergence-curl` | Vector Fields, Divergence & Curl | 45 min | `2D + 3D` | `DivCurlProbeLab` (`2D + 3D`), `VectorFieldStreamlineExplorerLab` (`2D + 3D`), `DivCurlDecompositionLab` (`3D`) |
| `3.3.4` | `/multivariable-calculus/vector-calculus/line-integrals-work` | Line Integrals (Work & Circulation) | 30 min | `2D + 3D` | `LineIntegralWorkLab` (`2D + 3D`) |
| `3.3.5` | `/multivariable-calculus/vector-calculus/greens-theorem` | Green's Theorem | 30 min | `2D` | `GreensTheoremLab` (`2D`) |
| `3.3.6` | `/multivariable-calculus/vector-calculus/surface-integrals-flux` | Surface Integrals & Flux | 35 min | `3D` | `SurfaceFluxLab` (`3D`) |
| `3.3.7` | `/multivariable-calculus/vector-calculus/stokes-divergence-theorems` | *Vector Integral Theorems* — Green, Stokes & Gauss Overview | 20 min | `Overview` | *Theorem Family Overview (0 Labs)* *(Hero Link: `/formulas/vector-calculus`)* |
| `3.3.7a` | `/multivariable-calculus/vector-calculus/stokes-theorem` | *Vector Integral Theorems* — Stokes' Theorem: 3D Cap Surface Invariance & Boundary Rim Work | 35 min | `3D` | `StokesTheoremLab` *(Hero Link: `/formulas/vector-calculus`)* |
| `3.3.7b` | `/multivariable-calculus/vector-calculus/divergence-theorem` | *Vector Integral Theorems* — Gauss's Divergence Theorem: Closed-Shell Flux & Volume Divergence | 35 min | `3D` | `DivergenceTheoremLab` *(Hero Link: `/formulas/vector-calculus`)* |

### Volume III Formula Reference Sheets (`/formulas`)
| Sheet Slug | Canonical Route | Linked Volume III Chapters | Scope & Special Verifications |
| :--- | :--- | :--- | :--- |
| `multivariable-derivatives` | `/formulas/multivariable-derivatives` | `3.1.1`–`3.1.8` | Partials, Clairaut/Peano caveat, Chain Rule, Euler homogeneous identities, Hessian $D=0$ caveat, Lagrange regularity ($\nabla g \neq \mathbf{0}$) |
| `ode-methods` | `/formulas/ode-methods` | `3.1.9`–`3.1.11` | Integrating factors, Bernoulli ($y\equiv 0$ equilibrium caveat), Wronskian/Abel, $1/f(D)$ shortcuts & resonance, monic Variation of Parameters, Cauchy-Euler ($x>0$) |
| `multiple-integrals-jacobians` | `/formulas/multiple-integrals-jacobians` | `3.2.1`–`3.2.4` | Type I/II slicing, Fubini order-reversal rescue, 6-order shadow walls, Polar/Cylindrical/Spherical scale factors, 2D/3D Jacobians, mass & moments |
| `convergence-gamma-beta` | `/formulas/convergence-gamma-beta` | `3.2.5`, `3.2.6` | Flipped improper $p$-tests, 9-row infinite series convergence table, $\Gamma(z)$ reflection/duplication/poles, $\mathrm{B}(p,q)$ trig/Gamma unification, Wallis integrals |
| `vector-calculus` | `/formulas/vector-calculus` | `3.1.3`, `3.3.1`–`3.3.7b` | Del ($\nabla, \nabla\cdot, \nabla\times, \nabla^2$) in Cartesian/Cylindrical/Spherical, $C^2$ & product identities, directional derivatives, FTLI (simply connected caveat) & Big Four Theorems |

---

## Volume IV: Differential Equations & Dynamical Systems (`/differential-equations`)

- **Registry Source:** [`src/registry/vol4-differential-equations.ts`](../src/registry/vol4-differential-equations.ts)
- **Lab Directory:** `src/components/visualizations/differential-equations/`
- **Written Lessons Module:** [`Vol4WrittenLessons.tsx`](../src/components/lessons/Vol4WrittenLessons.tsx)

### Module 4.1: First-Order ODEs, Exactness & Slope Fields (`/differential-equations/first-order-odes`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `4.1.1` | `/differential-equations/first-order-odes/direction-fields-integral-curves` | Direction Fields, Integral Curves & Picard Existence | 30 min | `2D` | `SlopeFieldTracerLab` *(Hero Link: `/formulas/differential-equations-odes`)* |
| `4.1.2` | `/differential-equations/first-order-odes/separable-linear-odes` | Separable, Linear & Autonomous Phase-Line Models | 30 min | `2D` | `AutonomousPhaseLineLab` *(Hero Link: `/formulas/differential-equations-odes`)* |
| `4.1.3` | `/differential-equations/first-order-odes/exact-differential-equations` | First-Order Exact Differential Equations & Integrating Factors | 35 min | `2D` | `ExactOdePotentialLab` *(Hero Link: `/formulas/differential-equations-odes`)* |

### Module 4.2: Linear Differential Equations, Oscillations & Series Solutions (`/differential-equations/second-order-oscillations`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `4.2.1` | `/differential-equations/second-order-oscillations/damped-harmonic-oscillators` | Harmonic Oscillators: Undamped, Underdamped & Overdamped | 35 min | `2D` | `HarmonicOscillatorLab` *(Hero Link: `/formulas/dynamical-systems-pdes`)* |
| `4.2.2` | `/differential-equations/second-order-oscillations/forced-oscillations-resonance` | Forced Oscillations, Beats & Resonance Frequency Response | 35 min | `2D` | `ForcedResonanceLab` *(Hero Link: `/formulas/dynamical-systems-pdes`)* |
| `4.2.3` | `/differential-equations/second-order-oscillations/general-linear-constant-coefficients` | General Linear ODEs with Constant Coefficients | 35 min | `2D` | `ConstantCoeffHigherOrderLab` *(Hero Link: `/formulas/differential-equations-odes`)* |
| `4.2.4` | `/differential-equations/second-order-oscillations/variation-of-parameters` | Method of Variation of Parameters | 35 min | `2D` | `VariationOfParametersLab` *(Hero Link: `/formulas/differential-equations-odes`)* |
| `4.2.5` | `/differential-equations/second-order-oscillations/cauchy-euler-equations` | Cauchy–Euler (Equidimensional) Equations | 35 min | `Dual 2D` | `CauchyEulerEquidimensionalLab` *(Hero Link: `/formulas/differential-equations-odes`)* |
| `4.2.6` | `/differential-equations/second-order-oscillations/power-series-solutions-odes` | Power Series Solutions of ODEs & Frobenius Method | 40 min | `2D` | `PowerSeriesOdeLab` *(Hero Link: `/formulas/differential-equations-odes`)* |

### Module 4.3: Systems of ODEs & Phase Plane Portraits (`/differential-equations/phase-plane-systems`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `4.3.1` | `/differential-equations/phase-plane-systems/linear-phase-portraits` | 2D Linear Phase Portraits: Nodes, Saddles, Spirals & Centers | 35 min | `Dual 2D` | `TraceDeterminantPhaseLab` *(Hero Link: `/formulas/dynamical-systems-pdes`)* |
| `4.3.2` | `/differential-equations/phase-plane-systems/nonlinear-nullclines-limit-cycles` | Nonlinear Stability, Nullclines & Limit Cycles | 35 min | `2D` | `NonlinearPhasePortraitLab` *(Hero Link: `/formulas/dynamical-systems-pdes`)* |

### Module 4.4: Partial Differential Equations (`/differential-equations/partial-differential-equations`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `4.4.1` | `/differential-equations/partial-differential-equations/heat-equation-diffusion` | The 1D/2D Heat Equation & Diffusive Smoothing | 35 min | `2D + 3D` | `HeatEquationDiffusionLab` *(Hero Link: `/formulas/dynamical-systems-pdes`)* |
| `4.4.2` | `/differential-equations/partial-differential-equations/wave-equation-normal-modes` | The Wave Equation, Normal Modes & D'Alembert's Solution | 35 min | `2D + 3D` | `WaveEquationModesLab` *(Hero Link: `/formulas/dynamical-systems-pdes`)* |

### Volume IV Formula Reference Sheets (`/formulas`)
| Sheet Slug | Canonical Route | Linked Volume IV Chapters | Scope & Special Verifications |
| :--- | :--- | :--- | :--- |
| `differential-equations-odes` | `/formulas/differential-equations-odes` | `4.1.1`–`4.1.3`, `4.2.3`–`4.2.6` | Picard–Lindelöf, Exact ODEs & simply connected caveat, integrating factors $\mu(x),\mu(y)$, $n$th-order constant-coefficient characteristic roots & $t^s$ resonance shift, monic Variation of Parameters, Cauchy–Euler ($x>0$), and Power Series / 3-case Frobenius table |
| `dynamical-systems-pdes` | `/formulas/dynamical-systems-pdes` | `4.2.1`–`4.2.2`, `4.3.1`–`4.4.2` | Damping ratio $\zeta$, complex $s$-plane root locus, resonance cutoff ($\zeta \ge 1/\sqrt{2}$), Poincaré $(\tau,\Delta)$ table, Hartman–Grobman/limit cycles, Heat Neumann energy conservation & Wave d'Alembert/Chladni modes |

---

## Volume V: Transforms & Complex Analysis (`/transforms-complex-analysis`)

- **Registry Source:** [`src/registry/vol5-transforms-complex.ts`](../src/registry/vol5-transforms-complex.ts)
- **Lab Directory:** `src/components/visualizations/transforms-complex/`
- **Written Lessons Module:** [`Vol5WrittenLessons.tsx`](../src/components/lessons/Vol5WrittenLessons.tsx)

### Module 5.1: Complex Numbers & Conformal Mappings (`/transforms-complex-analysis/complex-functions-conformal`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `5.1.1` | `/transforms-complex-analysis/complex-functions-conformal/euler-formula-complex-plane` | Complex Plane, Euler's Formula & Phasor Geometry | 25 min | `2D + 3D` | `EulerHelixPhasorLab` *(Hero Link: `/formulas/complex-analysis`)* |
| `5.1.2` | `/transforms-complex-analysis/complex-functions-conformal/cauchy-riemann-conformal` | Complex Limits, Analyticity, Cauchy-Riemann & Harmonic Conjugates | 35 min | `Dual 2D` | `ComplexLimitHarmonicLab`, `ConformalMappingLab` *(Hero Link: `/formulas/complex-analysis`)* |

### Module 5.2: Contour Integration, Laurent Series & Residues (`/transforms-complex-analysis/contour-integration`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `5.2.1` | `/transforms-complex-analysis/contour-integration/complex-line-integrals-path-independence` | Complex Line Integrals, Path Independence & ML-Bound | 25 min | `2D` | `ComplexLineIntegralPathLab` *(Hero Link: `/formulas/complex-analysis`)* |
| `5.2.2` | `/transforms-complex-analysis/contour-integration/cauchy-integral-formula` | Cauchy's Integral Theorem, Integral Formula & Derivatives | 30 min | `2D` | `CauchyContourLab` *(Hero Link: `/formulas/complex-analysis`)* |
| `5.2.3` | `/transforms-complex-analysis/contour-integration/singularities-taylor-laurent-series` | Singularities, Taylor Series & Laurent Annular Expansions | 35 min | `2D` | `TaylorLaurentAnnulusLab` *(Hero Link: `/formulas/complex-analysis`)* |
| `5.2.4` | `/transforms-complex-analysis/contour-integration/poles-residue-theorem` | Residue Theorem & Evaluation of Real Integrals | 30 min | `2D + 3D` | `ResidueTheoremLab` *(Hero Link: `/formulas/complex-analysis`)* |

### Module 5.3: Laplace Transforms & s-Plane Poles/Zeros (`/transforms-complex-analysis/laplace-transforms`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `5.3.1` | `/transforms-complex-analysis/laplace-transforms/s-plane-poles-zeros` | The s-Plane Surface, Poles/Zeros & Region of Convergence | 35 min | `2D + 3D` | `LaplaceSPlane3DLab` *(Hero Link: `/formulas/laplace-fourier-transforms`)* |
| `5.3.2` | `/transforms-complex-analysis/laplace-transforms/impulse-response-convolution` | Impulse Response, Step Response & Convolution Integral | 30 min | `2D` | `ConvolutionFlipSlideLab` *(Hero Link: `/formulas/laplace-fourier-transforms`)* |

### Module 5.4: Fourier Series & Fourier Transforms (`/transforms-complex-analysis/fourier-analysis`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `5.4.1` | `/transforms-complex-analysis/fourier-analysis/fourier-series-gibbs` | Orthogonal Harmonics, Epicycles & Gibbs Phenomenon | 30 min | `2D` | `FourierSeriesGibbsLab` *(Hero Link: `/formulas/laplace-fourier-transforms`)* |
| `5.4.2` | `/transforms-complex-analysis/fourier-analysis/fourier-transform-spectra` | Continuous Fourier Transform & Time-Frequency Uncertainty | 30 min | `Dual 2D` | `FourierTransformWindingLab` *(Hero Link: `/formulas/laplace-fourier-transforms`)* |

### Volume V Formula Reference Sheets (`/formulas`)
| Sheet Slug | Canonical Route | Linked Volume V Chapters | Scope & Special Verifications |
| :--- | :--- | :--- | :--- |
| `complex-analysis` | `/formulas/complex-analysis` | `5.1.1`–`5.2.4` | Complex limits, $|z|^2$ analyticity trap, Cartesian/polar Cauchy–Riemann & $C^1$ sufficiency, harmonic conjugates & Milne–Thomson, line integrals & ML-bound, Cauchy–Goursat, CIF & $n$-th derivatives, Taylor/Laurent annular expansions, and Type I–III residue recipes |
| `laplace-fourier-transforms` | `/formulas/laplace-fourier-transforms` | `5.3.1`–`5.4.2` | Unilateral/bilateral Laplace integrals, causal ROC & BIBO stability, FVT instability caveat, $8$ standard Laplace pairs + worked IVP, orthogonal Fourier series, Parseval energy, Gibbs overshoot ($\approx 8.95\%$), $6$ continuous Fourier pairs, Plancherel identity & Heisenberg–Gabor Uncertainty |

---

## Volume VI: Probability, Statistics & Numerical Methods (`/probability-numerical-methods`)

- **Registry Source:** [`src/registry/vol6-probability-numerical.ts`](../src/registry/vol6-probability-numerical.ts)
- **Lab Directory:** `src/components/visualizations/probability-numerical/`
- **Written Lessons Module:** [`Vol6WrittenLessons.tsx`](../src/components/lessons/Vol6WrittenLessons.tsx)

### Module 6.1: Engineering Probability & Joint Distributions (`/probability-numerical-methods/probability-distributions`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `6.1.1` | `/probability-numerical-methods/probability-distributions/continuous-pdfs-cdfs` | Continuous PDFs, CDFs & Expectation Integrals | 25 min | `2D` | `PDFCDFMomentLab` *(Hero Link: `/formulas/probability-distributions`)* |
| `6.1.2` | `/probability-numerical-methods/probability-distributions/joint-bivariate-distributions` | Joint Bivariate Distributions, Marginalization & Covariance | 30 min | `2D + 3D` | `BivariateGaussianLab` *(Hero Link: `/formulas/probability-distributions`)* |

### Module 6.2: Numerical Linear Solvers, Root-Finding, Interpolation & Quadrature (`/probability-numerical-methods/numerical-methods`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `6.2.1` | `/probability-numerical-methods/numerical-methods/iterative-linear-solvers` | Iterative Linear Solvers: Jacobi & Gauss–Seidel | 25 min | `2D` | `JacobiGaussSeidelLab` *(Hero Link: `/formulas/numerical-analysis`)* |
| `6.2.2` | `/probability-numerical-methods/numerical-methods/transcendental-root-finding` | Transcendental Equations: Bisection, Regula Falsi, Fixed-Point & Newton–Raphson | 35 min | `2D` | `BracketingRootFindingLab`, `OpenRootFindingLab` *(Hero Link: `/formulas/numerical-analysis`)* |
| `6.2.3` | `/probability-numerical-methods/numerical-methods/finite-differences-interpolation` | Finite Differences, Newton & Lagrange Interpolation | 35 min | `2D` | `FiniteDifferenceNewtonLab`, `LagrangeInterpolationLab` *(Hero Link: `/formulas/numerical-analysis`)* |
| `6.2.4` | `/probability-numerical-methods/numerical-methods/numerical-quadrature-error` | Trapezoidal, Simpson's & Gauss-Legendre Quadrature | 30 min | `2D` | `NumericalQuadratureLab` *(Hero Link: `/formulas/numerical-analysis`)* |
| `6.2.5` | `/probability-numerical-methods/numerical-methods/runge-kutta-ode-solvers` | Euler, Heun & Runge-Kutta (RK4) Trajectory Stepping | 30 min | `2D` | `RungeKuttaSlopeLab` *(Hero Link: `/formulas/numerical-analysis`)* |

### Volume VI Formula Reference Sheets (`/formulas`)
| Sheet Slug | Canonical Route | Linked Volume VI Chapters | Scope & Special Verifications |
| :--- | :--- | :--- | :--- |
| `probability-distributions` | `/formulas/probability-distributions` | `6.1.1`, `6.1.2` | Continuous PDFs/CDFs, survival & hazard rates, monotone transformation Jacobian, LOTUS/MGF/Chebyshev bounds, $6$ canonical distributions, marginalization, $\operatorname{Cov}=0 \not\Rightarrow$ independence trap, exact conditional Gaussian slice & Mahalanobis ellipses |
| `numerical-analysis` | `/formulas/numerical-analysis` | `6.2.1`–`6.2.5` | Jacobi & Gauss–Seidel ($A=D+L+U$, strict diagonal dominance caveat), Bisection/Regula Falsi/Fixed-Point ($|g'|<1$)/Newton–Raphson ($f'\neq 0$ caveat), finite difference operators, Newton forward/backward, Lagrange basis & Cauchy error remainder, Trapezoidal ($O(h^2)$), Simpson's 1/3 ($O(h^4)$, even-$n$ caveat), Gauss–Legendre ($2n-1$), and Euler/Heun/RK4 |

---

## Volume S: Interactive Statistics & Probability: Foundations to Inference (`/statistics`)

- **Registry Source:** [`src/registry/vol-statistics.ts`](../src/registry/vol-statistics.ts)
- **Lab Directory:** `src/components/visualizations/statistics/`
- **Written Lessons Module:** [`VolSWrittenLessons.tsx`](../src/components/lessons/VolSWrittenLessons.tsx) (`31/31` chapters)

### Module S.1: Exploratory Data Analysis & Descriptive Statistics (`/statistics/exploratory-data-analysis`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `S.1.1` | `/statistics/exploratory-data-analysis/data-types-histograms-eda` | Data Types, Histograms, Binning & Empirical Distributions | 25 min | `2D` | `HistogramBinningShapeLab` *(Hero Link: `/formulas/statistics-descriptive-probability#descriptive-eda-center-spread`)* |
| `S.1.2` | `/statistics/exploratory-data-analysis/central-tendency-mean-median-mode` | Measures of Center: Mean, Median, Mode & Outlier Leverage | 25 min | `2D` | `MeanMedianSeesawLab` *(Hero Link: `/formulas/statistics-descriptive-probability#descriptive-eda-center-spread`)* |
| `S.1.3` | `/statistics/exploratory-data-analysis/dispersion-variance-iqr-boxplots` | Spread, Variance ($n - 1$ Bessel's Correction), Boxplots & Skewness | 30 min | `2D` | `SpreadBoxplotBesselLab` *(Hero Link: `/formulas/statistics-descriptive-probability#descriptive-eda-center-spread`)* |

### Module S.2: Probability Foundations, Conditioning & Bayes' Theorem (`/statistics/probability-axioms-bayes`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `S.2.1` | `/statistics/probability-axioms-bayes/probability-definitions-axioms-independence` | Classical, Relative Frequency & Axiomatic Probability, Set Algebra & Independence | 25 min | `2D` | `VennProbabilityAreaLab` *(Hero Link: `/formulas/statistics-descriptive-probability#probability-axioms-bayes`)* |
| `S.2.2` | `/statistics/probability-axioms-bayes/conditional-multiplication-total-probability-bayes` | Conditional Probability, Multiplication Rule, Law of Total Probability & Bayes' Theorem | 30 min | `2D` | `BayesMosaicTreeLab` *(Hero Link: `/formulas/statistics-descriptive-probability#probability-axioms-bayes`)* |

### Module S.3: Random Variables, Moments, MGFs & Inequalities (`/statistics/random-variables-moments`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `S.3.1` | `/statistics/random-variables-moments/discrete-continuous-mixed-random-variables` | Discrete, Continuous & Mixed Random Variables: PMF, PDF & CDF Jumps | 30 min | `2D` | `RandomVariablesCdfLab` *(Linked to `6.1.1`; Hero Link: `/formulas/statistics-descriptive-probability#random-variables-cdf`)* |
| `S.3.2` | `/statistics/random-variables-moments/expectation-moments-mgf-chebyshev` | Expectation, Moments, MGFs ($M_X(t)$), Quantiles & Chebyshev's Inequality | 35 min | `2D` | `MomentsMgfChebyshevLab` *(Hero Link: `/formulas/statistics-descriptive-probability#moments-mgf-chebyshev`)* |

### Module S.4: Special Distributions & System Reliability (`/statistics/special-distributions-reliability`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `S.4.1` | `/statistics/special-distributions-reliability/special-discrete-distributions` | Special Discrete Laws: Uniform, Binomial, Geometric, Negative Binomial, Hypergeometric & Poisson | 35 min | `2D` | `GaltonBoardDiscreteLab` *(Hero Link: `/formulas/statistics-distributions-transforms#special-discrete-distributions`)* |
| `S.4.2` | `/statistics/special-distributions-reliability/special-continuous-distributions` | Special Continuous Laws: Uniform, Exponential, Gamma, Weibull, Pareto, Beta & Cauchy | 35 min | `2D` | `SpecialContinuousDistributionsLab` *(Linked to `6.1.1`; Hero Link: `/formulas/statistics-distributions-transforms#special-continuous-distributions`)* |
| `S.4.3` | `/statistics/special-distributions-reliability/normal-distribution-z-scores-qq-plots` | The Normal Distribution, $Z$-Scores, 68–95–99.7 Rule & Q-Q Diagnostics | 25 min | `2D` | `NormalZScoreQQPlotLab` *(Linked to `6.1.1`; Hero Link: `/formulas/statistics-distributions-transforms#special-continuous-distributions`)* |
| `S.4.4` | `/statistics/special-distributions-reliability/system-reliability-series-parallel` | Reliability Engineering: Survival, Hazard Rate, Series, Parallel & $k$-out-of-$n$ Systems | 30 min | `2D` | `SystemReliabilityLab` *(Hero Link: `/formulas/statistics-distributions-transforms#system-reliability`)* |

### Module S.5: Functions of a Random Variable (`/statistics/functions-of-random-variables`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `S.5.1` | `/statistics/functions-of-random-variables/distribution-of-function-cdf-jacobian` | Distribution of $Y = g(X)$: CDF Method, Monotone & Many-to-One Branch Transformations | 30 min | `2D` | `FunctionOfRandomVariableLab` *(Linked to `6.1.1`; Hero Link: `/formulas/statistics-distributions-transforms#functions-of-random-variable`)* |
| `S.5.2` | `/statistics/functions-of-random-variables/probability-integral-transform-simulation` | The Probability Integral Transform & Generalized Inverse-CDF Simulation | 25 min | `2D` | `ProbabilityIntegralTransformLab` *(Hero Link: `/formulas/statistics-distributions-transforms#functions-of-random-variable`)* |

### Module S.6: Joint Distributions, Covariance & Bivariate Normal (`/statistics/joint-distributions`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `S.6.1` | `/statistics/joint-distributions/joint-pmf-pdf-nonrectangular-marginals` | Joint PMF Tables, Non-Rectangular Joint PDFs & Marginal/Conditional Laws | 35 min | `2D` | `JointPMFPDFSupportLab` *(Linked to `6.1.2`; Hero Link: `/formulas/statistics-distributions-transforms#joint-distributions-bivariate-normal`)* |
| `S.6.2` | `/statistics/joint-distributions/product-moments-correlation-independence` | Product Moments, Correlation, Total Expectation & Independence vs. Zero Covariance | 30 min | `2D` | `JointMomentsCovarianceLab` *(Linked to `6.1.2`; Hero Link: `/formulas/statistics-distributions-transforms#joint-distributions-bivariate-normal`)* |
| `S.6.3` | `/statistics/joint-distributions/bivariate-normal-distribution` | The Bivariate Normal Distribution, Conditional Regression & Mahalanobis Ellipses | 30 min | `2D` | `BivariateNormalExplorerLab` *(Linked to `6.1.2`; Hero Link: `/formulas/statistics-distributions-transforms#joint-distributions-bivariate-normal`)* |

### Module S.7: Transformations & Sums of Random Variables (`/statistics/transformations-sums-rvs`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `S.7.1` | `/statistics/transformations-sums-rvs/bivariate-jacobian-transformations` | 2D Random-Vector Jacobian Transformations $(U, V) = g(X, Y)$ | 30 min | `Dual 2D` | `BivariateJacobianTransformLab` *(Hero Link: `/formulas/statistics-distributions-transforms#transformations-sums-convolution`)* |
| `S.7.2` | `/statistics/transformations-sums-rvs/sums-of-random-variables-convolution-mgf` | Distributions of Sums of Random Variables: Convolution & MGF Methods | 30 min | `2D` | `SumConvolutionMGFLab` *(Hero Link: `/formulas/statistics-distributions-transforms#transformations-sums-convolution`)* |

### Module S.8: Sampling Distributions & The Central Limit Theorem (`/statistics/sampling-distributions-clt`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `S.8.1` | `/statistics/sampling-distributions-clt/law-of-large-numbers-central-limit-theorem` | The Law of Large Numbers (LLN) & The Central Limit Theorem (CLT) | 35 min | `2D` | `CentralLimitTheoremAnimatorLab` *(Hero Link: `/formulas/statistics-sampling-estimation#lln-clt-asymptotics`)* |
| `S.8.2` | `/statistics/sampling-distributions-clt/normal-sampling-distributions-t-chi2-f` | Normal Sampling Laws: $\bar{X} \perp S^2$, $(n-1)S^2/\sigma^2 \sim \chi^2_{n-1}$, Student's $t$, $\chi^2$ & Fisher's $F$ | 35 min | `2D` | `SamplingDistributionsTChi2FLab` *(Hero Link: `/formulas/statistics-sampling-estimation#normal-sampling-distributions`)* |

### Module S.9: Point Estimation & Confidence Intervals (`/statistics/estimation-confidence-intervals`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `S.9.1` | `/statistics/estimation-confidence-intervals/point-estimation-unbiasedness-mom-mle` | Point Estimation: Unbiasedness, Consistency, Method of Moments (MoM) vs. MLE & MSE | 30 min | `2D` | `MaximumLikelihoodBiasVarianceLab` *(Hero Link: `/formulas/statistics-sampling-estimation#point-estimation-mom-mle`)* |
| `S.9.2` | `/statistics/estimation-confidence-intervals/normal-confidence-intervals-means-variances` | 1-Sample & 2-Sample Normal Confidence Intervals: Means ($\mu$, $\mu_1-\mu_2$) & Variances ($\sigma^2$, $\sigma_1^2/\sigma_2^2$) | 30 min | `2D` | `ConfidenceIntervalCoverageLab` *(Hero Link: `/formulas/statistics-sampling-estimation#confidence-intervals-normal-proportions`)* |
| `S.9.3` | `/statistics/estimation-confidence-intervals/proportion-confidence-intervals` | 1-Sample & 2-Sample Confidence Intervals for Proportions (Wald vs. Wilson Score) | 25 min | `2D` | `ProportionConfidenceIntervalLab` *(Hero Link: `/formulas/statistics-sampling-estimation#confidence-intervals-normal-proportions`)* |

### Module S.10: Hypothesis Testing, Categorical Tests & ANOVA (`/statistics/hypothesis-testing-anova`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `S.10.1` | `/statistics/hypothesis-testing-anova/hypothesis-testing-power-neyman-pearson` | Hypothesis Testing, Critical Regions, Type I/II Errors, Power & Neyman–Pearson Lemma | 35 min | `2D` | `HypothesisPowerOverlapLab` *(Hero Link: `/formulas/statistics-inference-anova#hypothesis-power-neyman-pearson`)* |
| `S.10.2` | `/statistics/hypothesis-testing-anova/normal-mean-tests-one-two-sample` | 1-Sample & 2-Sample Normal Mean Tests: $Z$, Student's $t$, Paired $t$ & Welch's $t$ | 30 min | `2D` | `TwoSamplePairedWelchLab` *(Hero Link: `/formulas/statistics-inference-anova#normal-mean-variance-proportion-tests`)* |
| `S.10.3` | `/statistics/hypothesis-testing-anova/variance-and-proportion-hypothesis-tests` | 1- & 2-Sample Variance Tests ($\chi^2$, $F$) & Proportion $Z$-Tests | 30 min | `2D` | `VarianceAndProportionTestsLab` *(Hero Link: `/formulas/statistics-inference-anova#normal-mean-variance-proportion-tests`)* |
| `S.10.4` | `/statistics/hypothesis-testing-anova/chi-square-goodness-of-fit-contingency-simpson` | Chi-Square Goodness-of-Fit, Contingency Tables & Simpson's Paradox | 30 min | `2D` | `ChiSquareContingencySimpsonLab` *(Hero Link: `/formulas/statistics-inference-anova#chi-square-gof-contingency`)* |
| `S.10.5` | `/statistics/hypothesis-testing-anova/one-way-anova-f-test-variance-decomposition` | One-Way ANOVA: Between vs. Within Variance & Multiple Comparisons | 30 min | `2D` | `AnovaBetweenWithinLab` *(Hero Link: `/formulas/statistics-inference-anova#one-way-anova-f-test`)* |

### Module S.11: Regression, Regularization & Bayesian Modeling (`/statistics/regression-bayesian-modeling`)
| ID | Route | Chapter Title | Est. | Mode | Interactive Lab (`componentKey`) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `S.11.1` | `/statistics/regression-bayesian-modeling/correlation-ols-linear-regression` | Correlation ($r$), OLS Linear Regression, $R^2$ & Anscombe's Quartet | 30 min | `2D` | `OLSRegressionAnscombeLab` *(Hero Link: `/formulas/statistics-regression-bayesian#correlation-ols-simple`)* |
| `S.11.2` | `/statistics/regression-bayesian-modeling/multiple-regression-diagnostics-regularization` | Multiple Linear Regression (3D), Diagnostics & Ridge/Lasso Shrinkage | 35 min | `2D + 3D` | `MultipleRegression3DRegularizationLab` *(Hero Link: `/formulas/statistics-regression-bayesian#multiple-regression-regularization`)* |
| `S.11.3` | `/statistics/regression-bayesian-modeling/bayesian-updating-bootstrap-mcmc` | Bayesian Conjugate Updating (Prior $\to$ Posterior) & Bootstrap Resampling | 35 min | `2D` | `BayesianUpdatingAndBootstrapLab` *(Hero Link: `/formulas/statistics-regression-bayesian#bayesian-conjugate-bootstrap`)* |

### Volume S Formula Reference Sheets (`/formulas`)
| Sheet Slug | Canonical Route | Linked Volume S Modules | Scope & Special Verifications |
| :--- | :--- | :--- | :--- |
| `statistics-descriptive-probability` | `/formulas/statistics-descriptive-probability` | `S.1`–`S.3` | Density histograms, $L_1/L_2$ optimality, Bessel $(n-1)$, Kolmogorov axioms, Multiplication & Total Probability, Bayes, Discrete/Continuous/Mixed CDF jumps, moments, MGFs & Cauchy caveat, Markov/Chebyshev |
| `statistics-distributions-transforms` | `/formulas/statistics-distributions-transforms` | `S.4`–`S.7` | 7 discrete & 8 continuous distributions (incl. Cauchy), Series/Parallel/$k$-out-of-$n$ reliability & MTTF, $Y=g(X)$ branches & PIT, non-rectangular supports, $\operatorname{Cov}=0 \not\Rightarrow$ indep., Bivariate Normal, 2D Jacobians & Convolution/MGF additivity |
| `statistics-sampling-estimation` | `/formulas/statistics-sampling-estimation` | `S.8`–`S.9` | LLN & CLT, Cochran $\bar{X}\perp S^2$ & $(n-1)S^2/\sigma^2\sim\chi^2_{n-1}$, $t/\chi^2/F$, MoM vs. MLE, CRLB, 1/2-sample Normal mean & asymmetric $\chi^2/F$ variance CIs, Wald vs. Wilson/Newcombe proportion CIs |
| `statistics-inference-anova` | `/formulas/statistics-inference-anova` | `S.10` | Critical/acceptance regions, Type I/II, Power & Neyman–Pearson Lemma, 1/2-sample $Z/t$/Paired/Welch tests, $\chi^2/F$ variance & pooled proportion $Z$-tests, GoF ($k-1-m$) & Simpson's Paradox, One-Way ANOVA |
| `statistics-regression-bayesian` | `/formulas/statistics-regression-bayesian` | `S.11` | Pearson $r$, OLS $b_1$, $R^2$, confidence vs. prediction bands, normal equations, VIF, Ridge ($L_2$) vs. Lasso ($L_1$) geometry, Beta–Binomial/Normal–Normal conjugate updates & Bootstrap |
