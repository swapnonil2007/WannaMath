export interface GlossaryTerm {
  slug: string;
  term: string;
  category:
    | "Calculus"
    | "Linear Algebra"
    | "Multivariable & Vector"
    | "Differential Equations"
    | "Complex & Transforms"
    | "Numerical Methods"
    | "Statistics & Probability";
  visualDefinition: string;
  chapterId: string;
  formulaHref?: string;
  sameAs?: string;
}

function w(slug: string): string {
  return `https://en.wikipedia.org/wiki/${slug}`;
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    slug: "analytic-function",
    term: "Analytic Function (Holomorphic)",
    category: "Complex & Transforms",
    visualDefinition:
      "A complex function satisfying the Cauchy–Riemann equations everywhere on a domain, preserving 90° grid intersections conformally while stretching uniformly in every direction.",
    chapterId: "5.1.2",
    formulaHref: "/formulas/complex-analysis",
    sameAs: w("Analytic_function"),
  },
  {
    slug: "anova",
    term: "ANOVA (Analysis of Variance)",
    category: "Statistics & Probability",
    visualDefinition:
      "Splits total sample variance into between-group signal (SSB) and within-group noise (SSW), testing via the F-ratio whether separated group means exceed random scatter.",
    chapterId: "S.10.5",
    formulaHref: "/formulas/statistics-inference-anova",
    sameAs: w("Analysis_of_variance"),
  },
  {
    slug: "anscombes-quartet",
    term: "Anscombe's Quartet",
    category: "Statistics & Probability",
    visualDefinition:
      "Four radically different scatterplots—linear, curved, outlier-tilted, and vertical—that share identical means, variances, correlations (r ≈ 0.816), and OLS regression lines, proving plots are irreplaceable.",
    chapterId: "S.11.1",
    formulaHref: "/formulas/statistics-regression-bayesian",
    sameAs: w("Anscombe%27s_quartet"),
  },
  {
    slug: "autonomous-ode",
    term: "Autonomous Differential Equation",
    category: "Differential Equations",
    visualDefinition:
      "An ODE dy/dt = f(y) whose slope depends only on height y, producing a 1D phase line of equilibria where arrows flow between stable sinks and unstable sources.",
    chapterId: "4.1.2",
    formulaHref: "/formulas/differential-equations-odes",
    sameAs: w("Autonomous_system_(mathematics)"),
  },
  {
    slug: "basis-change-of-basis",
    term: "Basis & Change of Basis",
    category: "Linear Algebra",
    visualDefinition:
      "A minimal set of linearly independent vectors spanning a space; changing basis tilts and scales coordinate grid lines without moving the underlying geometric point.",
    chapterId: "2.1.2",
    formulaHref: "/formulas/linear-algebra-spaces-systems",
    sameAs: w("Change_of_basis"),
  },
  {
    slug: "bayes-theorem",
    term: "Bayes' Theorem",
    category: "Statistics & Probability",
    visualDefinition:
      "Updates prior belief into posterior probability after observing evidence by shrinking the sample space to the observed event slice inside a proportional mosaic tree.",
    chapterId: "S.2.2",
    formulaHref: "/formulas/statistics-descriptive-probability",
    sameAs: w("Bayes%27_theorem"),
  },
  {
    slug: "bayesian-updating",
    term: "Bayesian Conjugate Updating",
    category: "Statistics & Probability",
    visualDefinition:
      "Continuously shifts a prior density curve toward the likelihood peak as data arrive, producing a narrower posterior curve balancing prior weight and sample evidence.",
    chapterId: "S.11.3",
    formulaHref: "/formulas/statistics-regression-bayesian",
    sameAs: w("Bayesian_inference"),
  },
  {
    slug: "bernoulli-ode",
    term: "Bernoulli Differential Equation",
    category: "Differential Equations",
    visualDefinition:
      "A nonlinear equation y' + P(x)y = Q(x)yⁿ that straightens into a linear first-order ODE under the reciprocal power substitution v = y¹⁻ⁿ.",
    chapterId: "3.1.9",
    formulaHref: "/formulas/ode-methods",
    sameAs: w("Bernoulli_differential_equation"),
  },
  {
    slug: "bessels-correction",
    term: "Bessel's Correction (n − 1)",
    category: "Statistics & Probability",
    visualDefinition:
      "Dividing sample squared deviations by n − 1 instead of n compensates for measuring spread around the sample mean X̄ rather than the true population mean μ.",
    chapterId: "S.1.3",
    formulaHref: "/formulas/statistics-descriptive-probability",
    sameAs: w("Bessel%27s_correction"),
  },
  {
    slug: "beta-function",
    term: "Beta Function B(p, q)",
    category: "Multivariable & Vector",
    visualDefinition:
      "The Eulerian integral ∫₀¹ tᵖ⁻¹(1−t)ᵠ⁻¹ dt shaping polynomial domes on [0, 1] and unifying directly with Gamma functions via B(p, q) = Γ(p)Γ(q)/Γ(p+q).",
    chapterId: "3.2.6",
    formulaHref: "/formulas/convergence-gamma-beta",
    sameAs: w("Beta_function"),
  },
  {
    slug: "bias-variance-tradeoff",
    term: "Bias–Variance Tradeoff (MSE)",
    category: "Statistics & Probability",
    visualDefinition:
      "Decomposes estimator Mean Squared Error into squared systematic miss (Bias²) plus spread across repeated samples (Variance), balanced in shrinkage and KDE smoothing.",
    chapterId: "S.9.1",
    formulaHref: "/formulas/statistics-sampling-estimation",
    sameAs: w("Bias%E2%80%93variance_tradeoff"),
  },
  {
    slug: "binomial-distribution",
    term: "Binomial & Poisson Distributions",
    category: "Statistics & Probability",
    visualDefinition:
      "Counts successes in n independent Bernoulli trials (visually falling through Galton Board pegs), converging smoothly to the rare-event Poisson law as n → ∞ with np = λ.",
    chapterId: "S.4.1",
    formulaHref: "/formulas/statistics-distributions-transforms",
    sameAs: w("Binomial_distribution"),
  },
  {
    slug: "bisection-method",
    term: "Bisection & Regula Falsi",
    category: "Numerical Methods",
    visualDefinition:
      "Sign-change bracketing root-finders that trap a continuous root inside shrinking intervals [a, b]—halving error reliably each step via midpoint or secant cuts.",
    chapterId: "6.2.2",
    formulaHref: "/formulas/numerical-analysis",
    sameAs: w("Bisection_method"),
  },
  {
    slug: "bivariate-normal",
    term: "Bivariate Normal Distribution",
    category: "Statistics & Probability",
    visualDefinition:
      "A 3D Gaussian bell whose horizontal cross-sections form tilted Mahalanobis ellipses governed by correlation ρ, and whose vertical slices yield linear regression means.",
    chapterId: "S.6.3",
    formulaHref: "/formulas/statistics-distributions-transforms",
    sameAs: w("Multivariate_normal_distribution"),
  },
  {
    slug: "bootstrap-resampling",
    term: "Bootstrap Resampling",
    category: "Statistics & Probability",
    visualDefinition:
      "Estimates uncertainty and sampling distributions directly from data by repeatedly drawing n points with replacement—requiring no normality formula.",
    chapterId: "S.11.3",
    formulaHref: "/formulas/statistics-regression-bayesian",
    sameAs: w("Bootstrapping_(statistics)"),
  },
  {
    slug: "cauchy-euler-ode",
    term: "Cauchy–Euler Differential Equation",
    category: "Differential Equations",
    visualDefinition:
      "Equidimensional ODE x²y'' + bxy' + cy = 0 whose power-law solutions xᵐ and xᵐ ln x straighten into constant-coefficient exponentials under x = eᵗ.",
    chapterId: "4.2.5",
    formulaHref: "/formulas/differential-equations-odes",
    sameAs: w("Cauchy%E2%80%93Euler_equation"),
  },
  {
    slug: "cauchy-integral-formula",
    term: "Cauchy's Integral Formula",
    category: "Complex & Transforms",
    visualDefinition:
      "Shows that an analytic function's value (and all n-th derivatives) at an interior point z₀ is completely encoded by a counterclockwise contour integral circling around z₀.",
    chapterId: "5.2.2",
    formulaHref: "/formulas/complex-analysis",
    sameAs: w("Cauchy%27s_integral_formula"),
  },
  {
    slug: "cauchy-mvt",
    term: "Cauchy's Mean Value Theorem",
    category: "Calculus",
    visualDefinition:
      "Pairs two curves parametrically as (g(t), f(t)) so an interior tangent vector matches the chord slope [f(b)−f(a)]/[g(b)−g(a)], providing the geometric proof of L'Hôpital's rule.",
    chapterId: "1.2.5c",
    formulaHref: "/formulas/derivatives",
    sameAs: w("Mean_value_theorem"),
  },
  {
    slug: "cauchy-riemann-equations",
    term: "Cauchy–Riemann Equations",
    category: "Complex & Transforms",
    visualDefinition:
      "Partial derivative symmetry (u_x = v_y, u_y = −v_x) ensuring complex differentiability is direction-independent and orthogonal level curves u=c, v=k intersect at 90°.",
    chapterId: "5.1.2",
    formulaHref: "/formulas/complex-analysis",
    sameAs: w("Cauchy%E2%80%93Riemann_equations"),
  },
  {
    slug: "cauchy-schwarz-inequality",
    term: "Cauchy–Schwarz Inequality",
    category: "Linear Algebra",
    visualDefinition:
      "States geometrically that the projection of vector u onto v cannot exceed u's own length: |⟨u, v⟩| ≤ ‖u‖‖v‖, with equality only when vectors align collinearly.",
    chapterId: "2.2.4",
    formulaHref: "/formulas/linear-algebra-spaces-systems",
    sameAs: w("Cauchy%E2%80%93Schwarz_inequality"),
  },
  {
    slug: "cayley-hamilton-theorem",
    term: "Cayley–Hamilton Theorem",
    category: "Linear Algebra",
    visualDefinition:
      "Every square matrix satisfies its own characteristic polynomial p(A) = 0, turning high matrix powers Aᵏ into linear combinations of I, A, …, Aⁿ⁻¹.",
    chapterId: "2.3.4",
    formulaHref: "/formulas/linear-algebra-eigen-decompositions",
    sameAs: w("Cayley%E2%80%93Hamilton_theorem"),
  },
  {
    slug: "central-limit-theorem",
    term: "Central Limit Theorem (CLT)",
    category: "Statistics & Probability",
    visualDefinition:
      "Averages of n independent draws from skewed, uniform, or U-shaped populations converge onto a symmetric Gaussian bell shrinking in width at rate σ/√n.",
    chapterId: "S.8.1",
    formulaHref: "/formulas/statistics-sampling-estimation",
    sameAs: w("Central_limit_theorem"),
  },
  {
    slug: "chain-rule",
    term: "Chain Rule",
    category: "Calculus",
    visualDefinition:
      "Composes local linearizations like interlocking gears: a small Δx stretches by du/dx in the inner graph and then by dy/du in the outer graph.",
    chapterId: "1.2.3",
    formulaHref: "/formulas/derivatives",
    sameAs: w("Chain_rule"),
  },
  {
    slug: "chebyshevs-inequality",
    term: "Chebyshev's Inequality",
    category: "Statistics & Probability",
    visualDefinition:
      "Guarantees visually that at most 1/k² of any distribution's probability mass can lie beyond k standard deviations from the mean, regardless of shape.",
    chapterId: "S.3.2",
    formulaHref: "/formulas/statistics-descriptive-probability",
    sameAs: w("Chebyshev%27s_inequality"),
  },
  {
    slug: "chi-square-test",
    term: "Chi-Square Goodness-of-Fit & Independence",
    category: "Statistics & Probability",
    visualDefinition:
      "Sums normalized squared cell discrepancies (O − E)² / E across categories or contingency tables to measure how far observed counts drift from null expectations.",
    chapterId: "S.10.4",
    formulaHref: "/formulas/statistics-inference-anova",
    sameAs: w("Chi-squared_test"),
  },
  {
    slug: "cochrans-theorem",
    term: "Cochran's Theorem (X̄ ⊥ S²)",
    category: "Statistics & Probability",
    visualDefinition:
      "Orthogonally splits Normal sample vectors into mean and residual subspaces, proving X̄ and S² are independent and generating Student's t, χ², and Fisher's F laws.",
    chapterId: "S.8.2",
    formulaHref: "/formulas/statistics-sampling-estimation",
    sameAs: w("Cochran%27s_theorem"),
  },
  {
    slug: "confidence-interval",
    term: "Confidence Interval",
    category: "Statistics & Probability",
    visualDefinition:
      "A random interval centered on sample data that dances across repeated experiments; at 95% confidence, roughly 95 of 100 generated intervals capture the fixed true parameter.",
    chapterId: "S.9.2",
    formulaHref: "/formulas/statistics-sampling-estimation",
    sameAs: w("Confidence_interval"),
  },
  {
    slug: "conformal-mapping",
    term: "Conformal Mapping",
    category: "Complex & Transforms",
    visualDefinition:
      "An analytic complex transformation w = f(z) with f'(z) ≠ 0 that curves straight coordinate grids while preserving every local intersection angle.",
    chapterId: "5.1.2",
    formulaHref: "/formulas/complex-analysis",
    sameAs: w("Conformal_map"),
  },
  {
    slug: "continuity-ivt",
    term: "Continuity & Intermediate Value Theorem",
    category: "Calculus",
    visualDefinition:
      "A curve drawn without lifting the pen (lim f(x) = f(a)); if one endpoint sits below zero and the other above, the graph must cross the axis at least once.",
    chapterId: "1.1.3",
    formulaHref: "/formulas/limits",
    sameAs: w("Intermediate_value_theorem"),
  },
  {
    slug: "contour-map-level-curves",
    term: "Contour Maps & Level Curves",
    category: "Multivariable & Vector",
    visualDefinition:
      "2D slices obtained by intersecting a 3D terrain z = f(x, y) with horizontal planes z = k; closely packed contour rings mark steep cliffs.",
    chapterId: "3.1.1",
    formulaHref: "/formulas/multivariable-derivatives",
    sameAs: w("Level_set"),
  },
  {
    slug: "convolution-integral",
    term: "Convolution Integral (f * g)",
    category: "Complex & Transforms",
    visualDefinition:
      "Flips kernel g(−τ), slides it by shift t across signal f(τ), and integrates their overlapping product area—blending inputs through impulse responses or summing random variables.",
    chapterId: "5.3.2",
    formulaHref: "/formulas/laplace-fourier-transforms",
    sameAs: w("Convolution"),
  },
  {
    slug: "curl",
    term: "Curl (∇ × F)",
    category: "Multivariable & Vector",
    visualDefinition:
      "Measures local microscopic rotation in a vector field: imagine placing an infinitesimal paddlewheel in a fluid flow—its spin axis and angular speed give ∇ × F.",
    chapterId: "3.3.3",
    formulaHref: "/formulas/vector-calculus",
    sameAs: w("Curl_(mathematics)"),
  },
  {
    slug: "curvature-osculating-circle",
    term: "Curvature & Osculating Circle",
    category: "Calculus",
    visualDefinition:
      "The circle sharing the same position, tangent slope, and second derivative as a curve at a point; tight bends produce small radii R = 1/κ.",
    chapterId: "1.2.4",
    formulaHref: "/formulas/derivatives",
    sameAs: w("Osculating_circle"),
  },
  {
    slug: "curvilinear-coordinates",
    term: "Cylindrical & Spherical Coordinates",
    category: "Multivariable & Vector",
    visualDefinition:
      "Replaces Cartesian boxes dx dy dz with curved wedges: cylindrical r dr dθ dz and spherical shells ρ² sinφ dρ dφ dθ matching circular or radial symmetry.",
    chapterId: "3.2.3",
    formulaHref: "/formulas/multiple-integrals-jacobians",
    sameAs: w("Spherical_coordinate_system"),
  },
  {
    slug: "damped-harmonic-oscillator",
    term: "Damped Harmonic Oscillator",
    category: "Differential Equations",
    visualDefinition:
      "Couples complex characteristic roots s₁,₂ in the left half-plane to physical spring motion: oscillatory decay (underdamped), fastest return (critically damped), or sluggish creep (overdamped).",
    chapterId: "4.2.1",
    formulaHref: "/formulas/dynamical-systems-pdes",
    sameAs: w("Harmonic_oscillator"),
  },
  {
    slug: "derivative",
    term: "Derivative (Secant-to-Tangent)",
    category: "Calculus",
    visualDefinition:
      "The slope of the straight line formed when two points separated by horizontal step h slide together until the secant chord melts into the tangent line.",
    chapterId: "1.2.1",
    formulaHref: "/formulas/derivatives",
    sameAs: w("Derivative"),
  },
  {
    slug: "determinant",
    term: "Determinant (det A)",
    category: "Linear Algebra",
    visualDefinition:
      "The signed scaling factor by which a matrix transformation stretches unit square area (2D) or unit cube volume (3D)—collapsing to 0 when space flattens.",
    chapterId: "2.2.2",
    formulaHref: "/formulas/linear-algebra-spaces-systems",
    sameAs: w("Determinant"),
  },
  {
    slug: "directional-derivative",
    term: "Directional Derivative (D_û f)",
    category: "Multivariable & Vector",
    visualDefinition:
      "The slope of the curve carved by slicing a 3D surface with a vertical plane along unit direction û, computed geometrically as the dot product ∇f · û.",
    chapterId: "3.3.2",
    formulaHref: "/formulas/vector-calculus",
    sameAs: w("Directional_derivative"),
  },
  {
    slug: "divergence",
    term: "Divergence (∇ · F)",
    category: "Multivariable & Vector",
    visualDefinition:
      "Measures net outward flux density per unit volume at a point: positive divergence acts like a fluid source expanding outward, negative divergence like a sink.",
    chapterId: "3.3.3",
    formulaHref: "/formulas/vector-calculus",
    sameAs: w("Divergence"),
  },
  {
    slug: "divergence-theorem",
    term: "Divergence Theorem (Gauss's Theorem)",
    category: "Multivariable & Vector",
    visualDefinition:
      "Subdivides a 3D solid into tiny boxes whose shared interior face fluxes cancel, proving total outward flux through the closed shell equals the volume integral of divergence.",
    chapterId: "3.3.7b",
    formulaHref: "/formulas/vector-calculus",
    sameAs: w("Divergence_theorem"),
  },
  {
    slug: "double-integral",
    term: "Double Integral & Fubini's Theorem",
    category: "Multivariable & Vector",
    visualDefinition:
      "Stacks vertical 3D Riemann prisms under z = f(x, y) over a 2D base region D; slicing vertically (dy dx) or horizontally (dx dy) sums to the same signed volume.",
    chapterId: "3.2.1",
    formulaHref: "/formulas/multiple-integrals-jacobians",
    sameAs: w("Multiple_integral"),
  },
  {
    slug: "eigenvalues-eigenvectors",
    term: "Eigenvalues & Eigenvectors",
    category: "Linear Algebra",
    visualDefinition:
      "Special directions v that stay on their exact original span line when transformed by matrix A (Av = λv), only stretching or flipping by scalar λ.",
    chapterId: "2.3.1",
    formulaHref: "/formulas/linear-algebra-eigen-decompositions",
    sameAs: w("Eigenvalues_and_eigenvectors"),
  },
  {
    slug: "epsilon-delta-limit",
    term: "Epsilon–Delta (ε–δ) Limit",
    category: "Calculus",
    visualDefinition:
      "A challenge-response corridor game: for any vertical tolerance band (L − ε, L + ε), you can narrow a horizontal window (a − δ, a + δ) keeping the curve inside.",
    chapterId: "1.1.2",
    formulaHref: "/formulas/limits",
    sameAs: w("(%CE%B5,_%CE%B4)-definition_of_limit"),
  },
  {
    slug: "eulers-formula",
    term: "Euler's Formula (e^(iθ))",
    category: "Complex & Transforms",
    visualDefinition:
      "Traces a 3D helix projecting onto cosine and sine waves; in the 2D Argand plane, multiplying by e^(iθ) performs a pure counterclockwise rotation by angle θ.",
    chapterId: "5.1.1",
    formulaHref: "/formulas/complex-analysis",
    sameAs: w("Euler%27s_formula"),
  },
  {
    slug: "eulers-homogeneous-theorem",
    term: "Euler's Homogeneous Function Theorem",
    category: "Multivariable & Vector",
    visualDefinition:
      "Functions scaling radially as f(tx, ty) = tⁿf(x, y) satisfy x f_x + y f_y = n f—geometrically linking radial slope directly to homogeneity degree n.",
    chapterId: "3.1.6",
    formulaHref: "/formulas/multivariable-derivatives",
    sameAs: w("Homogeneous_function"),
  },
  {
    slug: "exact-ode",
    term: "Exact Differential Equation & Integrating Factor",
    category: "Differential Equations",
    visualDefinition:
      "Form M dx + N dy = 0 whose trajectories are level contours of a scalar potential F(x, y) = C whenever ∂M/∂y = ∂N/∂x (zero curl).",
    chapterId: "4.1.3",
    formulaHref: "/formulas/differential-equations-odes",
    sameAs: w("Exact_differential_equation"),
  },
  {
    slug: "four-fundamental-subspaces",
    term: "Four Fundamental Subspaces & Rank–Nullity",
    category: "Linear Algebra",
    visualDefinition:
      "Splits ℝⁿ orthogonally into Row Space ⊥ Null Space and ℝᵐ into Column Space ⊥ Left Null Space, showing how r active dimensions leave n − r collapsed.",
    chapterId: "2.1.3",
    formulaHref: "/formulas/linear-algebra-spaces-systems",
    sameAs: w("Rank%E2%80%93nullity_theorem"),
  },
  {
    slug: "fourier-series",
    term: "Fourier Series & Gibbs Phenomenon",
    category: "Complex & Transforms",
    visualDefinition:
      "Reconstructs periodic waveforms by chaining rotating phasor epicycles at harmonic frequencies, revealing a persistent ~9% Gibbs overshoot near jump discontinuities.",
    chapterId: "5.4.1",
    formulaHref: "/formulas/laplace-fourier-transforms",
    sameAs: w("Fourier_series"),
  },
  {
    slug: "fourier-transform",
    term: "Fourier Transform",
    category: "Complex & Transforms",
    visualDefinition:
      "Winds a time signal f(t) around the origin at test frequency ω; whenever ω matches a hidden oscillation, the curve's center of mass spikes in the frequency spectrum.",
    chapterId: "5.4.2",
    formulaHref: "/formulas/laplace-fourier-transforms",
    sameAs: w("Fourier_transform"),
  },
  {
    slug: "frobenius-method",
    term: "Frobenius & Power Series ODEs",
    category: "Differential Equations",
    visualDefinition:
      "Builds Taylor or fractional power solutions around ordinary and regular singular points, revealing how complex-plane poles cap the convergence radius.",
    chapterId: "4.2.6",
    formulaHref: "/formulas/differential-equations-odes",
    sameAs: w("Frobenius_method"),
  },
  {
    slug: "fubinis-theorem",
    term: "Fubini's Theorem",
    category: "Multivariable & Vector",
    visualDefinition:
      "Allows swapping iterated integration order (dy dx ↔ dx dy) over bounded regions by slicing the exact same 3D volume horizontally instead of vertically.",
    chapterId: "3.2.1",
    formulaHref: "/formulas/multiple-integrals-jacobians",
    sameAs: w("Fubini%27s_theorem"),
  },
  {
    slug: "fundamental-theorem-of-calculus",
    term: "Fundamental Theorem of Calculus (FTC)",
    category: "Calculus",
    visualDefinition:
      "Moving the right edge x of accumulated area A(x) = ∫ₐˣ f(t) dt adds a thin vertical strip of height f(x), proving visually that A'(x) = f(x).",
    chapterId: "1.3.2",
    formulaHref: "/formulas/integrals",
    sameAs: w("Fundamental_theorem_of_calculus"),
  },
  {
    slug: "galton-board",
    term: "Galton Board (Quincunx)",
    category: "Statistics & Probability",
    visualDefinition:
      "Balls bouncing left/right off triangular pegs physically sum independent Bernoulli coin flips, stacking into Binomial bars that approach a Normal bell curve.",
    chapterId: "S.4.1",
    formulaHref: "/formulas/statistics-distributions-transforms",
    sameAs: w("Galton_board"),
  },
  {
    slug: "gamma-function",
    term: "Gamma Function Γ(z)",
    category: "Multivariable & Vector",
    visualDefinition:
      "Interpolates discrete factorials (n−1)! smoothly across real numbers via ∫₀∞ tᶻ⁻¹ e⁻ᵗ dt, linking directly to Gaussian area through Γ(1/2) = √π.",
    chapterId: "3.2.6",
    formulaHref: "/formulas/convergence-gamma-beta",
    sameAs: w("Gamma_function"),
  },
  {
    slug: "gaussian-elimination-rref",
    term: "Gaussian Elimination & RREF",
    category: "Linear Algebra",
    visualDefinition:
      "Slides and rotates intersecting lines or 3D planes via row operations without changing their intersection set, exposing pivots, free variables, and consistency.",
    chapterId: "2.1.4",
    formulaHref: "/formulas/linear-algebra-spaces-systems",
    sameAs: w("Gaussian_elimination"),
  },
  {
    slug: "gradient-vector",
    term: "Gradient Vector (∇f)",
    category: "Multivariable & Vector",
    visualDefinition:
      "Arrows at every point pointing perpendicular to contour lines or level surfaces in the exact direction of steepest uphill climb, with length equal to maximum slope.",
    chapterId: "3.1.4",
    formulaHref: "/formulas/vector-calculus",
    sameAs: w("Gradient"),
  },
  {
    slug: "greens-theorem",
    term: "Green's Theorem",
    category: "Multivariable & Vector",
    visualDefinition:
      "Subdivides a 2D loop into tiny spinning cells whose shared interior edges cancel in opposite directions, leaving total boundary circulation equal to integrated 2D curl.",
    chapterId: "3.3.5",
    formulaHref: "/formulas/vector-calculus",
    sameAs: w("Green%27s_theorem"),
  },
  {
    slug: "heat-equation",
    term: "Heat Equation (Thermal Diffusion)",
    category: "Differential Equations",
    visualDefinition:
      "Curves bending downward (u_xx < 0) cool while valleys warm up, exponentially damping spiky high-frequency Fourier modes n² times faster than smooth waves.",
    chapterId: "4.4.1",
    formulaHref: "/formulas/dynamical-systems-pdes",
    sameAs: w("Heat_equation"),
  },
  {
    slug: "hermitian-unitary-matrices",
    term: "Hermitian & Unitary Matrices",
    category: "Linear Algebra",
    visualDefinition:
      "Complex generalizations of symmetric and orthogonal matrices: Hermitian matrices lock all eigenvalues onto the real axis while Unitary matrices rotate lengths unchanged on the unit circle.",
    chapterId: "2.3.4",
    formulaHref: "/formulas/linear-algebra-eigen-decompositions",
    sameAs: w("Hermitian_matrix"),
  },
  {
    slug: "hessian-second-derivative-test",
    term: "Hessian Matrix & Second Derivative Test",
    category: "Multivariable & Vector",
    visualDefinition:
      "Approximates a 3D surface around a flat critical point as a bowl (minimum), dome (maximum), or Pringle saddle using eigenvalues of the second-derivative Hessian.",
    chapterId: "3.1.7",
    formulaHref: "/formulas/multivariable-derivatives",
    sameAs: w("Second_partial_derivative_test"),
  },
  {
    slug: "histogram-kde",
    term: "Histogram Density & KDE",
    category: "Statistics & Probability",
    visualDefinition:
      "Normalizes bar area to 1 (frequency / (n·Δx)) so uneven bins never mislead, and smooths data into Kernel Density curves controlled by bandwidth h.",
    chapterId: "S.1.1",
    formulaHref: "/formulas/statistics-descriptive-probability",
    sameAs: w("Kernel_density_estimation"),
  },
  {
    slug: "hypothesis-testing-power",
    term: "Hypothesis Testing, p-Value & Power",
    category: "Statistics & Probability",
    visualDefinition:
      "Places null (H₀) and alternative (H₁) bells side by side: sliding the critical threshold trades false-alarm tail area (α) against true discovery Power (1 − β).",
    chapterId: "S.10.1",
    formulaHref: "/formulas/statistics-inference-anova",
    sameAs: w("Statistical_hypothesis_testing"),
  },
  {
    slug: "improper-integrals",
    term: "Improper Integrals & Convergence Tests",
    category: "Multivariable & Vector",
    visualDefinition:
      "Measures whether infinite tails or vertical asymptotes enclose finite area (like 1/x² for x ≥ 1) or diverge endlessly (like 1/x), mirroring infinite series tests.",
    chapterId: "3.2.5",
    formulaHref: "/formulas/convergence-gamma-beta",
    sameAs: w("Improper_integral"),
  },
  {
    slug: "integration-by-parts",
    term: "Integration by Parts",
    category: "Calculus",
    visualDefinition:
      "Splits a bounding rectangle of area u·v into two complementary curve regions ∫ u dv + ∫ v du = Δ(uv), swapping hard integrals for simpler dual areas.",
    chapterId: "1.3.3",
    formulaHref: "/formulas/integrals",
    sameAs: w("Integration_by_parts"),
  },
  {
    slug: "jacobi-gauss-seidel",
    term: "Jacobi & Gauss–Seidel Solvers",
    category: "Numerical Methods",
    visualDefinition:
      "Iterative linear solvers bouncing orthogonally between hyperplane lines toward the solution—Gauss–Seidel uses each fresh coordinate immediately for faster staircase convergence.",
    chapterId: "6.2.1",
    formulaHref: "/formulas/numerical-analysis",
    sameAs: w("Gauss%E2%80%93Seidel_method"),
  },
  {
    slug: "jacobian-determinant",
    term: "Jacobian Matrix & Determinant",
    category: "Multivariable & Vector",
    visualDefinition:
      "Morphs an orthogonal (u, v) grid into curved (x, y) coordinates; |det J| measures the exact local area or volume stretching factor of each warped differential cell.",
    chapterId: "3.2.4",
    formulaHref: "/formulas/multiple-integrals-jacobians",
    sameAs: w("Jacobian_matrix_and_determinant"),
  },
  {
    slug: "lagrange-interpolation",
    term: "Lagrange & Newton Interpolation",
    category: "Numerical Methods",
    visualDefinition:
      "Threads a unique degree-n polynomial through n + 1 data nodes using cardinal 1/0 basis peaks L_k(x), revealing boundary Runge oscillations on uniform grids.",
    chapterId: "6.2.3",
    formulaHref: "/formulas/numerical-analysis",
    sameAs: w("Lagrange_polynomial"),
  },
  {
    slug: "lagrange-multipliers",
    term: "Lagrange Multipliers",
    category: "Multivariable & Vector",
    visualDefinition:
      "Finds constrained extrema where a constraint curve kisses a level contour tangentially—forcing their normal gradient vectors to align collinearly (∇f = λ∇g).",
    chapterId: "3.1.8",
    formulaHref: "/formulas/multivariable-derivatives",
    sameAs: w("Lagrange_multiplier"),
  },
  {
    slug: "lagrange-mvt",
    term: "Lagrange's Mean Value Theorem",
    category: "Calculus",
    visualDefinition:
      "Guarantees at least one interior point c on any smooth curve where the instantaneous tangent line runs perfectly parallel to the chord connecting endpoints.",
    chapterId: "1.2.5b",
    formulaHref: "/formulas/derivatives",
    sameAs: w("Mean_value_theorem"),
  },
  {
    slug: "laplace-transform",
    term: "Laplace Transform & s-Plane",
    category: "Complex & Transforms",
    visualDefinition:
      "Lifts time signals into the 3D complex s = σ + iω plane where poles rise like infinite mountain peaks, ROC defines convergence half-planes, and slicing σ = 0 gives frequency gain.",
    chapterId: "5.3.1",
    formulaHref: "/formulas/laplace-fourier-transforms",
    sameAs: w("Laplace_transform"),
  },
  {
    slug: "laurent-series",
    term: "Laurent Series & Annular Convergence",
    category: "Complex & Transforms",
    visualDefinition:
      "Extends Taylor series with negative powers 1/(z − z₀)ᵏ inside concentric rings between singularities, isolating the crucial 1/(z − z₀) residue coefficient.",
    chapterId: "5.2.3",
    formulaHref: "/formulas/complex-analysis",
    sameAs: w("Laurent_series"),
  },
  {
    slug: "law-of-large-numbers",
    term: "Law of Large Numbers (LLN)",
    category: "Statistics & Probability",
    visualDefinition:
      "Tracks running sample averages X̄ₙ as sample size grows, watching erratic early swings funnel permanently onto the true population expectation μ.",
    chapterId: "S.8.1",
    formulaHref: "/formulas/statistics-sampling-estimation",
    sameAs: w("Law_of_large_numbers"),
  },
  {
    slug: "least-squares-projection",
    term: "Least Squares Orthogonal Projection",
    category: "Linear Algebra",
    visualDefinition:
      "When Ax = b has no exact solution, drops a perpendicular shadow from b onto Column Space C(A) so the residual error e = b − A x̂ has minimum Euclidean length.",
    chapterId: "2.2.3",
    formulaHref: "/formulas/linear-algebra-spaces-systems",
    sameAs: w("Least_squares"),
  },
  {
    slug: "limits-lhl-rhl",
    term: "Limits (Left-Hand & Right-Hand)",
    category: "Calculus",
    visualDefinition:
      "Measures the height a curve approaches from the left (x → a⁻) and right (x → a⁺) regardless of whether the point at x = a is filled, missing, or jumped.",
    chapterId: "1.1.1",
    formulaHref: "/formulas/limits",
    sameAs: w("Limit_of_a_function"),
  },
  {
    slug: "line-integral-work",
    term: "Line Integral (Work & Circulation)",
    category: "Multivariable & Vector",
    visualDefinition:
      "Accumulates how strongly a vector field pushes along a curved path C (∫ F · dr), turning path-independent whenever F = ∇φ is a conservative gradient field.",
    chapterId: "3.3.4",
    formulaHref: "/formulas/vector-calculus",
    sameAs: w("Line_integral"),
  },
  {
    slug: "linear-regression-ols",
    term: "Linear Regression (OLS & R²)",
    category: "Statistics & Probability",
    visualDefinition:
      "Fits the line minimizing the total area of literal vertical squared residual boxes drawn from each data point to the line, with R² measuring explained variance.",
    chapterId: "S.11.1",
    formulaHref: "/formulas/statistics-regression-bayesian",
    sameAs: w("Linear_regression"),
  },
  {
    slug: "linear-transformation-matrix",
    term: "Linear Transformation (Matrix)",
    category: "Linear Algebra",
    visualDefinition:
      "Maps space while keeping grid lines straight, parallel, and evenly spaced with the origin fixed—completely determined by where basis vectors î and ĵ land.",
    chapterId: "2.2.1",
    formulaHref: "/formulas/linear-algebra-spaces-systems",
    sameAs: w("Linear_map"),
  },
  {
    slug: "maximum-likelihood-estimation",
    term: "Maximum Likelihood Estimation (MLE)",
    category: "Statistics & Probability",
    visualDefinition:
      "Slides a distribution curve across observed sample ticks to find the parameter θ̂ maximizing the joint probability height (log-likelihood peak) of the data.",
    chapterId: "S.9.1",
    formulaHref: "/formulas/statistics-sampling-estimation",
    sameAs: w("Maximum_likelihood_estimation"),
  },
  {
    slug: "mean-vs-median",
    term: "Mean vs. Median (Outlier Leverage)",
    category: "Statistics & Probability",
    visualDefinition:
      "Models the mean as a physical seesaw fulcrum pulled dramatically by distant outliers (minimizing squared L₂ distance), while the median stays anchored at the 50% count split.",
    chapterId: "S.1.2",
    formulaHref: "/formulas/statistics-descriptive-probability",
    sameAs: w("Mean"),
  },
  {
    slug: "moment-generating-function",
    term: "Moment Generating Function (MGF)",
    category: "Statistics & Probability",
    visualDefinition:
      "Encodes all raw moments E[Xʳ] inside the slope, curvature, and Taylor derivatives of M_X(t) = E[eᵗˣ] at t = 0, turning independent sums into simple products.",
    chapterId: "S.3.2",
    formulaHref: "/formulas/statistics-descriptive-probability",
    sameAs: w("Moment-generating_function"),
  },
  {
    slug: "multivariable-limits",
    term: "Multivariable Limits (Two-Path Test)",
    category: "Multivariable & Vector",
    visualDefinition:
      "A 2D limit exists only if approaching (a, b) along every straight line, parabola, and spiral converges to the exact same surface height.",
    chapterId: "3.1.2",
    formulaHref: "/formulas/multivariable-derivatives",
    sameAs: w("Limit_of_a_function#Functions_of_several_variables"),
  },
  {
    slug: "newton-raphson-method",
    term: "Newton–Raphson Method",
    category: "Calculus",
    visualDefinition:
      "Drops down the tangent line at current guess xₙ to where it hits the x-axis, snapping rapidly onto roots with quadratic precision.",
    chapterId: "1.2.2",
    formulaHref: "/formulas/numerical-analysis",
    sameAs: w("Newton%27s_method"),
  },
  {
    slug: "normal-distribution-qq",
    term: "Normal Distribution & Q-Q Plots",
    category: "Statistics & Probability",
    visualDefinition:
      "The symmetric bell governed by mean μ and spread σ (68–95–99.7 rule); plotting sample quantiles against standard Normal Z-scores yields a straight line for Gaussian data.",
    chapterId: "S.4.3",
    formulaHref: "/formulas/statistics-distributions-transforms",
    sameAs: w("Normal_distribution"),
  },
  {
    slug: "numerical-quadrature",
    term: "Numerical Quadrature (Trapezoidal, Simpson, Gauss)",
    category: "Numerical Methods",
    visualDefinition:
      "Approximates definite integrals via linear trapezoids O(h²), parabolic Simpson arcs O(h⁴), or optimal Gauss–Legendre interior nodes achieving exactness on high-degree polynomials.",
    chapterId: "6.2.4",
    formulaHref: "/formulas/numerical-analysis",
    sameAs: w("Numerical_integration"),
  },
  {
    slug: "partial-derivative-tangent-plane",
    term: "Partial Derivatives & Tangent Plane",
    category: "Multivariable & Vector",
    visualDefinition:
      "Slices a 3D surface parallel to the x- and y-axes to measure directional slopes ∂f/∂x and ∂f/∂y, spanning the flat plane kissing the surface at (x₀, y₀).",
    chapterId: "3.1.3",
    formulaHref: "/formulas/multivariable-derivatives",
    sameAs: w("Partial_derivative"),
  },
  {
    slug: "pdf-vs-cdf",
    term: "PDF vs. CDF (Probability Density & Cumulative)",
    category: "Statistics & Probability",
    visualDefinition:
      "For continuous variables, area under density f(x) between a and b equals the vertical height jump F(b) − F(a) on the monotonically rising CDF curve.",
    chapterId: "6.1.1",
    formulaHref: "/formulas/probability-distributions",
    sameAs: w("Probability_density_function"),
  },
  {
    slug: "phase-portrait-trace-determinant",
    term: "Phase Portrait & Trace–Determinant Plane",
    category: "Differential Equations",
    visualDefinition:
      "Plots (x(t), y(t)) velocity arrows simultaneously across the state plane; coordinates (τ, Δ) classify equilibria instantly into nodes, saddles, spirals, or centers.",
    chapterId: "4.3.1",
    formulaHref: "/formulas/dynamical-systems-pdes",
    sameAs: w("Phase_portrait"),
  },
  {
    slug: "power-series-radius",
    term: "Power Series & Radius of Convergence",
    category: "Calculus",
    visualDefinition:
      "A polynomial of infinite degree converging inside a symmetric disk |x − c| < R limited by the nearest singularity in the complex plane (like ±i for 1/(1+x²)).",
    chapterId: "1.4.2",
    formulaHref: "/formulas/taylor-expansions",
    sameAs: w("Radius_of_convergence"),
  },
  {
    slug: "probability-integral-transform",
    term: "Probability Integral Transform (PIT)",
    category: "Statistics & Probability",
    visualDefinition:
      "Pushing any continuous random variable through its own CDF U = F_X(X) flattens it into Uniform(0, 1)—and reflecting uniform draws off F⁻¹(U) simulates any law.",
    chapterId: "S.5.2",
    formulaHref: "/formulas/statistics-distributions-transforms",
    sameAs: w("Probability_integral_transform"),
  },
  {
    slug: "quadratic-forms-spectral-theorem",
    term: "Quadratic Forms & Spectral Theorem",
    category: "Linear Algebra",
    visualDefinition:
      "Rotates tilted conic or quadric surfaces xᵀAx = c via orthogonal eigenvectors into clean principal axes where cross-terms vanish and eigenvalues dictate shape.",
    chapterId: "2.3.2",
    formulaHref: "/formulas/linear-algebra-eigen-decompositions",
    sameAs: w("Spectral_theorem"),
  },
  {
    slug: "residue-theorem",
    term: "Residue Theorem",
    category: "Complex & Transforms",
    visualDefinition:
      "Collapses an entire closed contour integral to 2πi times the sum of local 1/(z − zₖ) residues at enclosed poles, unlocking hard real improper integrals.",
    chapterId: "5.2.4",
    formulaHref: "/formulas/complex-analysis",
    sameAs: w("Residue_theorem"),
  },
  {
    slug: "resonance-beats",
    term: "Resonance & Beats (Forced Oscillations)",
    category: "Differential Equations",
    visualDefinition:
      "Driving a spring near its natural frequency ωₙ produces pulsing beat envelopes when detuned, 90° phase lag at resonance, and bounded/unbounded amplitude peaks.",
    chapterId: "4.2.2",
    formulaHref: "/formulas/dynamical-systems-pdes",
    sameAs: w("Resonance"),
  },
  {
    slug: "ridge-vs-lasso",
    term: "Ridge (L₂) vs. Lasso (L₁) Regularization",
    category: "Statistics & Probability",
    visualDefinition:
      "Elliptical MSE contours expand until touching a circular Ridge ball (shrinking weights smoothly) or a diamond-cornered Lasso ball (snapping weak coefficients to exact zero).",
    chapterId: "S.11.2",
    formulaHref: "/formulas/statistics-regression-bayesian",
    sameAs: w("Lasso_(statistics)"),
  },
  {
    slug: "riemann-sum",
    term: "Riemann Sum",
    category: "Calculus",
    visualDefinition:
      "Tiles the region beneath a curve with N narrow rectangles (left, right, or midpoint heights); as N → ∞, jagged staircase error vanishes onto exact signed area.",
    chapterId: "1.3.1",
    formulaHref: "/formulas/integrals",
    sameAs: w("Riemann_sum"),
  },
  {
    slug: "rolles-theorem",
    term: "Rolle's Theorem",
    category: "Calculus",
    visualDefinition:
      "If a smooth curve starts and ends at the exact same height f(a) = f(b), it must turn horizontal with tangent slope f'(c) = 0 at least once inside (a, b).",
    chapterId: "1.2.5a",
    formulaHref: "/formulas/derivatives",
    sameAs: w("Rolle%27s_theorem"),
  },
  {
    slug: "runge-kutta-rk4",
    term: "Runge–Kutta (RK4) Method",
    category: "Numerical Methods",
    visualDefinition:
      "Samples four slope probes (start k₁, midpoints k₂/k₃, end k₄) inside each step h to hug curved ODE trajectories with fourth-order O(h⁴) accuracy.",
    chapterId: "6.2.5",
    formulaHref: "/formulas/numerical-analysis",
    sameAs: w("Runge%E2%80%93Kutta_methods"),
  },
  {
    slug: "simpsons-paradox",
    term: "Simpson's Paradox",
    category: "Statistics & Probability",
    visualDefinition:
      "A positive trend or higher success rate inside every subgroup reverses completely when pooled together due to unequal confounding group sizes.",
    chapterId: "S.10.4",
    formulaHref: "/formulas/statistics-inference-anova",
    sameAs: w("Simpson%27s_paradox"),
  },
  {
    slug: "singular-value-decomposition",
    term: "Singular Value Decomposition (SVD)",
    category: "Linear Algebra",
    visualDefinition:
      "Factors any rectangular matrix A = UΣVᵀ into three pure geometric steps: orthogonal input rotation Vᵀ, perpendicular axis scaling Σ, and output rotation U.",
    chapterId: "2.3.3",
    formulaHref: "/formulas/linear-algebra-eigen-decompositions",
    sameAs: w("Singular_value_decomposition"),
  },
  {
    slug: "slope-field",
    term: "Slope Field (Direction Field)",
    category: "Differential Equations",
    visualDefinition:
      "Places tiny tangent line segments with slope f(t, y) across a grid; solution curves flow smoothly along the needles without crossing wherever Picard uniqueness holds.",
    chapterId: "4.1.1",
    formulaHref: "/formulas/differential-equations-odes",
    sameAs: w("Slope_field"),
  },
  {
    slug: "solids-of-revolution",
    term: "Solids of Revolution (Disk, Washer, Shell)",
    category: "Calculus",
    visualDefinition:
      "Spins a 2D curve 360° around an axis in 3D, slicing volume either perpendicular to the axis (disks/washers) or into concentric cylindrical shells.",
    chapterId: "1.3.4",
    formulaHref: "/formulas/integrals",
    sameAs: w("Solid_of_revolution"),
  },
  {
    slug: "stokes-theorem",
    term: "Stokes' Theorem",
    category: "Multivariable & Vector",
    visualDefinition:
      "Any 3D cap surface stretched over a fixed boundary loop carries the exact same curl flux ∬(∇ × F) · dS, equaling the line work ∮ F · dr around the rim.",
    chapterId: "3.3.7a",
    formulaHref: "/formulas/vector-calculus",
    sameAs: w("Stokes%27_theorem"),
  },
  {
    slug: "surface-integral-flux",
    term: "Surface Integral & Flux",
    category: "Multivariable & Vector",
    visualDefinition:
      "Covers a curved 3D surface with parametric patches r_u × r_v and measures how much vector field flow punches perpendicularly through the mesh.",
    chapterId: "3.3.6",
    formulaHref: "/formulas/vector-calculus",
    sameAs: w("Surface_integral"),
  },
  {
    slug: "system-reliability-hazard",
    term: "System Reliability & Hazard Rate",
    category: "Statistics & Probability",
    visualDefinition:
      "Models survival curves R(t) and instantaneous failure hazard h(t) as series chains (weakest link) versus parallel or k-out-of-n redundant backups.",
    chapterId: "S.4.4",
    formulaHref: "/formulas/statistics-distributions-transforms",
    sameAs: w("Reliability_engineering"),
  },
  {
    slug: "taylor-series",
    term: "Taylor & Maclaurin Series",
    category: "Calculus",
    visualDefinition:
      "Matches a function's height, slope, curvature, and higher derivatives at one point x = a so polynomial curves hug nonlinear functions increasingly tightly.",
    chapterId: "1.2.4",
    formulaHref: "/formulas/taylor-expansions",
    sameAs: w("Taylor_series"),
  },
  {
    slug: "triple-integral",
    term: "Triple Integral (6-Order Slicing)",
    category: "Multivariable & Vector",
    visualDefinition:
      "Integrates scalar density over 3D voxel blocks dV across any of 6 axis permutations (dz dy dx, etc.), bounded by curved entry and exit surfaces.",
    chapterId: "3.2.2",
    formulaHref: "/formulas/multiple-integrals-jacobians",
    sameAs: w("Multiple_integral"),
  },
  {
    slug: "variation-of-parameters",
    term: "Variation of Parameters",
    category: "Differential Equations",
    visualDefinition:
      "Promotes constant weights C₁, C₂ to dynamic functions u₁(t), u₂(t) modulated by the Wronskian to build exact particular solutions for arbitrary forcing terms.",
    chapterId: "4.2.4",
    formulaHref: "/formulas/differential-equations-odes",
    sameAs: w("Variation_of_parameters"),
  },
  {
    slug: "vector-span",
    term: "Vector Span & Linear Combinations",
    category: "Linear Algebra",
    visualDefinition:
      "The full line, flat plane, or 3D space reachable by scaling and adding generator arrows c₁v₁ + c₂v₂.",
    chapterId: "2.1.1",
    formulaHref: "/formulas/linear-algebra-spaces-systems",
    sameAs: w("Linear_span"),
  },
  {
    slug: "wave-equation",
    term: "Wave Equation & Normal Modes",
    category: "Differential Equations",
    visualDefinition:
      "Splits string vibrations into counter-propagating d'Alembert waves reflecting at pinned ends, or superposes stationary sinusoidal standing normal modes.",
    chapterId: "4.4.2",
    formulaHref: "/formulas/dynamical-systems-pdes",
    sameAs: w("Wave_equation"),
  },
  {
    slug: "wronskian",
    term: "Wronskian Determinant",
    category: "Differential Equations",
    visualDefinition:
      "Measures the signed 2D phase-space parallelogram area spanned by (y₁, y₁') and (y₂, y₂'): nonzero area guarantees linearly independent ODE solutions.",
    chapterId: "3.1.10",
    formulaHref: "/formulas/ode-methods",
    sameAs: w("Wronskian"),
  },
];
