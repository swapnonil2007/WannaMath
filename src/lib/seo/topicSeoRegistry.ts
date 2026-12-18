import type { FormulaSheetDefinition } from "@/lib/formulas/types";
import { stripMathDelimiters } from "@/lib/mathText";
import { cleanMetadataText } from "@/lib/seo/siteConfig";
import type {
  ModuleMetadata,
  ResolvedChapterContext,
  VolumeMetadata,
} from "@/registry/types";

export interface TopicEntityRef {
  name: string;
  sameAs: string;
}

export interface TopicSeoOverlay {
  /** Concise SERP-optimized <title> before " | Wanna Math" (<= 50 chars target) */
  seoTitle: string;
  /** Answer-first, visual-intent <meta name="description"> (120–158 chars) */
  seoDescription: string;
  /** High-intent organic & AI search queries */
  keywords: string[];
  /** Alternate learner phrasing for Schema.org alternateName & site search */
  searchAliases?: string[];
  /** Canonical Wikipedia entities for Knowledge Graph & LLM disambiguation */
  aboutEntities?: TopicEntityRef[];
}

function wiki(name: string, slug: string): TopicEntityRef {
  return { name, sameAs: `https://en.wikipedia.org/wiki/${slug}` };
}

export const VOLUME_SEO_MAP: Record<string, TopicSeoOverlay> = {
  "single-variable-calculus": {
    seoTitle: "Single-Variable Calculus Visualized (Vol. I)",
    seoDescription:
      "Learn single-variable calculus visually: interactive 2D/3D labs for limits, derivatives, Mean Value Theorems, Riemann sums, solids of revolution & series.",
    keywords: [
      "single variable calculus visualization",
      "calculus explained visually",
      "limits derivatives integrals interactive",
      "riemann sums 3D solids of revolution",
      "calculus formula sheets",
    ],
    searchAliases: ["Calculus 1 & 2 Explained Visually", "Interactive Single-Variable Calculus"],
    aboutEntities: [wiki("Calculus", "Calculus"), wiki("Differential calculus", "Differential_calculus")],
  },
  "linear-algebra": {
    seoTitle: "Linear Algebra Explained Visually (Vol. II)",
    seoDescription:
      "Visualize linear algebra in 2D & 3D: vector span, Gaussian elimination, matrix transformations, determinants, least squares, eigenvalues, spectral forms & SVD.",
    keywords: [
      "linear algebra explained visually",
      "linear algebra visualization",
      "eigenvalues eigenvectors visualizer",
      "SVD geometric intuition 3D",
      "matrix transformation interactive",
    ],
    searchAliases: ["Visual Linear Algebra", "Geometric Linear Algebra Textbook"],
    aboutEntities: [wiki("Linear algebra", "Linear_algebra"), wiki("Eigenvalues and eigenvectors", "Eigenvalues_and_eigenvectors")],
  },
  "multivariable-calculus": {
    seoTitle: "Multivariable & Vector Calculus 3D (Vol. III)",
    seoDescription:
      "Explore multivariable & vector calculus in 3D: level curves, partial derivatives, gradients, Lagrange multipliers, double/triple integrals, Jacobians, curl & Stokes.",
    keywords: [
      "multivariable calculus 3D visualization",
      "vector calculus explained visually",
      "double and triple integrals 3D",
      "divergence curl stokes theorem visual",
      "jacobian determinant interactive",
    ],
    searchAliases: ["Calculus 3 Visualized", "3D Multivariable Calculus Playground"],
    aboutEntities: [wiki("Multivariable calculus", "Multivariable_calculus"), wiki("Vector calculus", "Vector_calculus")],
  },
  "differential-equations": {
    seoTitle: "Differential Equations & PDEs Visualized (Vol. IV)",
    seoDescription:
      "Interactive differential equations & PDEs: slope fields, damped & forced resonance, variation of parameters, phase plane portraits, heat diffusion & wave modes.",
    keywords: [
      "differential equations visualization",
      "slope field direction field visualizer",
      "phase portrait interactive",
      "harmonic oscillator resonance visual",
      "heat equation wave equation simulation",
    ],
    searchAliases: ["ODEs and PDEs Explained Visually", "Dynamical Systems Visualizer"],
    aboutEntities: [wiki("Differential equation", "Differential_equation"), wiki("Partial differential equation", "Partial_differential_equation")],
  },
  "transforms-complex-analysis": {
    seoTitle: "Complex Analysis, Laplace & Fourier (Vol. V)",
    seoDescription:
      "Visualize complex analysis & transforms: Euler's helix, conformal maps, Cauchy residues, 3D Laplace s-plane poles/zeros, convolution, Fourier series & spectra.",
    keywords: [
      "laplace transform explained visually",
      "fourier transform explained visually",
      "complex analysis conformal mapping visual",
      "s-plane poles and zeros 3D",
      "residue theorem contour integration visual",
    ],
    searchAliases: ["Fourier and Laplace Transforms Visualized", "Complex Analysis Interactive"],
    aboutEntities: [wiki("Complex analysis", "Complex_analysis"), wiki("Fourier transform", "Fourier_transform"), wiki("Laplace transform", "Laplace_transform")],
  },
  "probability-numerical-methods": {
    seoTitle: "Probability & Numerical Methods Visuals (Vol. VI)",
    seoDescription:
      "Interactive numerical methods & engineering probability: PDFs/CDFs, 3D bivariate Gaussians, Jacobi/Gauss-Seidel, Newton-Raphson, interpolation, quadrature & RK4.",
    keywords: [
      "numerical methods visualization",
      "newton raphson bisection visualizer",
      "runge kutta RK4 visual",
      "numerical quadrature error simulation",
      "bivariate gaussian 3D visualizer",
    ],
    searchAliases: ["Numerical Analysis Visualized", "Engineering Probability and Numerical Methods"],
    aboutEntities: [wiki("Numerical analysis", "Numerical_analysis"), wiki("Runge–Kutta methods", "Runge%E2%80%93Kutta_methods")],
  },
  statistics: {
    seoTitle: "Statistics & Probability Visualized (Vol. S)",
    seoDescription:
      "Learn statistics visually across 31 interactive labs: histograms, Bayes' theorem, distributions, CLT, MLE, confidence intervals, p-values, ANOVA, OLS & Ridge/Lasso.",
    keywords: [
      "statistics explained visually",
      "interactive statistics visualizations",
      "linear regression explained visually",
      "central limit theorem simulation",
      "bayes theorem interactive visual",
      "hypothesis testing p-value visualizer",
    ],
    searchAliases: ["Visual Statistics Textbook", "Interactive Probability and Statistics"],
    aboutEntities: [wiki("Statistics", "Statistics"), wiki("Probability theory", "Probability_theory")],
  },
};

export const MODULE_SEO_MAP: Record<string, TopicSeoOverlay> = {
  "single-variable-calculus/limits-continuity": {
    seoTitle: "Limits & Continuity Visualized (Mod. 1.1)",
    seoDescription: "Visualize one-sided limits (LHL & RHL), epsilon-delta neighborhoods, asymptotes, and the Intermediate Value Theorem with interactive plots.",
    keywords: ["limits explained visually", "epsilon delta visualizer", "continuity IVT interactive"],
    aboutEntities: [wiki("Limit of a function", "Limit_of_a_function")],
  },
  "single-variable-calculus/differential-calculus": {
    seoTitle: "Derivatives & Mean Value Theorems (Mod. 1.2)",
    seoDescription: "Explore secant-to-tangent slopes, Newton-Raphson root finding, chain rule kinematics, Taylor curvature, and Rolle/Lagrange/Cauchy Mean Value Theorems.",
    keywords: ["derivatives explained visually", "mean value theorem visual", "taylor curvature visualizer"],
    aboutEntities: [wiki("Derivative", "Derivative")],
  },
  "single-variable-calculus/integral-calculus": {
    seoTitle: "Single-Variable Integration Visuals (Mod. 1.3)",
    seoDescription: "See Riemann sums converge to definite area, the Fundamental Theorem of Calculus, u-substitution/IBP geometry, and 3D solids of revolution.",
    keywords: ["riemann sums visualizer", "fundamental theorem of calculus visual", "solids of revolution 3D"],
    aboutEntities: [wiki("Integral", "Integral")],
  },
  "single-variable-calculus/infinite-series": {
    seoTitle: "Infinite Series & Power Series Visuals (Mod. 1.4)",
    seoDescription: "Inspect partial sum sequences, geometric series convergence, and complex disk radius of convergence for Taylor power series.",
    keywords: ["infinite series visualization", "power series radius of convergence visual"],
    aboutEntities: [wiki("Series (mathematics)", "Series_(mathematics)")],
  },
  "linear-algebra/vectors-subspaces": {
    seoTitle: "Vectors, Span & Four Subspaces (Mod. 2.1)",
    seoDescription: "Explore 2D/3D vector span, linear independence, change of basis, rank-nullity across the four fundamental subspaces, and Gaussian elimination RREF.",
    keywords: ["vector span 3D visualizer", "four fundamental subspaces visual", "gaussian elimination RREF interactive"],
    aboutEntities: [wiki("Vector space", "Vector_space")],
  },
  "linear-algebra/linear-transformations": {
    seoTitle: "Matrix Transformations & Projections (Mod. 2.2)",
    seoDescription: "Visualize matrix multiplication as space warps, determinants as oriented area/volume, least-squares orthogonal projections, and Cauchy-Schwarz.",
    keywords: ["matrix transformation visualizer", "determinant geometric meaning", "least squares projection visual"],
    aboutEntities: [wiki("Linear map", "Linear_map"), wiki("Determinant", "Determinant")],
  },
  "linear-algebra/eigen-systems-svd": {
    seoTitle: "Eigenvalues, Spectral Theorem & SVD (Mod. 2.3)",
    seoDescription: "Sweep vectors to locate invariant eigenvectors, inspect quadratic form principal axes, factor matrices into 3-stage SVD, and explore Hermitian spectra.",
    keywords: ["eigenvalues eigenvectors visual", "SVD explained visually", "quadratic forms spectral theorem"],
    aboutEntities: [wiki("Singular value decomposition", "Singular_value_decomposition")],
  },
  "multivariable-calculus/differential-calculus": {
    seoTitle: "Multivariable Differential Calculus (Mod. 3.1)",
    seoDescription: "Slice 3D surfaces and contour maps, probe tangent planes, gradients, Taylor Hessians, Euler's theorem, Lagrange multipliers, and ODE methods.",
    keywords: ["multivariable differential calculus 3D", "partial derivatives tangent plane visual", "lagrange multipliers 3D"],
    aboutEntities: [wiki("Partial derivative", "Partial_derivative")],
  },
  "multivariable-calculus/integral-calculus": {
    seoTitle: "Multiple Integrals & Jacobians 3D (Mod. 3.2)",
    seoDescription: "Visualize 3D double and triple integrals, Fubini order switching, cylindrical/spherical grids, Jacobian pullbacks, improper integrals & Gamma/Beta.",
    keywords: ["double integrals 3D visualizer", "triple integrals 3D", "jacobian change of variables visual"],
    aboutEntities: [wiki("Multiple integral", "Multiple_integral"), wiki("Jacobian matrix and determinant", "Jacobian_matrix_and_determinant")],
  },
  "multivariable-calculus/vector-calculus": {
    seoTitle: "Vector Calculus & Integral Theorems (Mod. 3.3)",
    seoDescription: "Visualize gradients, directional derivatives, vector field divergence & curl, line integrals, surface flux, Green's, Stokes' & Gauss's Divergence theorems.",
    keywords: ["vector calculus 3D visualization", "divergence and curl visual", "stokes divergence theorem 3D"],
    aboutEntities: [wiki("Vector calculus", "Vector_calculus")],
  },
  "differential-equations/first-order-odes": {
    seoTitle: "First-Order ODEs & Slope Fields (Mod. 4.1)",
    seoDescription: "Trace integral curves through interactive direction fields, inspect autonomous phase lines & bifurcations, and solve exact ODEs with integrating factors.",
    keywords: ["slope field visualizer", "direction field generator", "first order ODEs interactive"],
    aboutEntities: [wiki("Ordinary differential equation", "Ordinary_differential_equation")],
  },
  "differential-equations/second-order-oscillations": {
    seoTitle: "Harmonic Oscillators, Resonance & ODEs (Mod. 4.2)",
    seoDescription: "Explore damped harmonic oscillators, forced beats & resonance, constant-coefficient ODEs, variation of parameters, Cauchy-Euler & Frobenius series.",
    keywords: ["damped harmonic oscillator visualizer", "forced resonance beats visual", "higher order ODEs interactive"],
    aboutEntities: [wiki("Harmonic oscillator", "Harmonic_oscillator")],
  },
  "differential-equations/phase-plane-systems": {
    seoTitle: "Phase Plane Portraits & Limit Cycles (Mod. 4.3)",
    seoDescription: "Classify 2D linear nodes, saddles, spirals & centers on the trace-determinant plane, and probe nonlinear nullclines and limit cycles interactively.",
    keywords: ["phase portrait visualizer", "trace determinant plane", "nonlinear nullclines limit cycles"],
    aboutEntities: [wiki("Phase portrait", "Phase_portrait")],
  },
  "differential-equations/partial-differential-equations": {
    seoTitle: "Heat & Wave PDEs Interactive Labs (Mod. 4.4)",
    seoDescription: "Watch 1D/2D heat diffusion smooth sharp spikes and explore vibrating string normal modes, harmonics, and d'Alembert traveling waves.",
    keywords: ["heat equation simulation", "wave equation normal modes visualizer", "PDEs interactive"],
    aboutEntities: [wiki("Heat equation", "Heat_equation"), wiki("Wave equation", "Wave_equation")],
  },
  "transforms-complex-analysis/complex-functions-conformal": {
    seoTitle: "Euler's Formula & Conformal Mapping (Mod. 5.1)",
    seoDescription: "Explore the complex plane, Euler's 3D helix & phasors, Cauchy-Riemann analyticity, harmonic conjugates, and interactive conformal grid mappings.",
    keywords: ["euler formula visual", "conformal mapping visualizer", "cauchy riemann equations"],
    aboutEntities: [wiki("Conformal map", "Conformal_map")],
  },
  "transforms-complex-analysis/contour-integration": {
    seoTitle: "Contour Integration & Residue Theorem (Mod. 5.2)",
    seoDescription: "Compare complex path independence, Cauchy's integral formula, Taylor/Laurent annular series, and residue theorem evaluation of real integrals.",
    keywords: ["contour integration visual", "residue theorem interactive", "laurent series visualizer"],
    aboutEntities: [wiki("Contour integration", "Contour_integration")],
  },
  "transforms-complex-analysis/laplace-transforms": {
    seoTitle: "Laplace Transforms & s-Plane 3D (Mod. 5.3)",
    seoDescription: "Orbit 3D Laplace s-plane magnitude surfaces, regions of convergence, poles/zeros, impulse responses, and interactive flip-and-slide convolution.",
    keywords: ["laplace transform s-plane 3D", "convolution flip slide visualizer", "poles zeros ROC"],
    aboutEntities: [wiki("Laplace transform", "Laplace_transform")],
  },
  "transforms-complex-analysis/fourier-analysis": {
    seoTitle: "Fourier Series & Fourier Transform (Mod. 5.4)",
    seoDescription: "Build waveforms from rotating epicycles, observe Gibbs ringing, and wind signals around the origin to visualize continuous Fourier spectra.",
    keywords: ["fourier series epicycles gibbs", "fourier transform winding visual", "time frequency uncertainty"],
    aboutEntities: [wiki("Fourier analysis", "Fourier_analysis")],
  },
  "probability-numerical-methods/probability-distributions": {
    seoTitle: "Engineering PDFs, CDFs & Joint Laws (Mod. 6.1)",
    seoDescription: "Connect continuous probability densities to cumulative CDFs and inspect 3D bivariate Gaussian surfaces, marginals, and covariance ellipses.",
    keywords: ["PDF CDF interactive visualizer", "bivariate normal 3D visualization"],
    aboutEntities: [wiki("Probability distribution", "Probability_distribution")],
  },
  "probability-numerical-methods/numerical-methods": {
    seoTitle: "Numerical Solvers, Roots & RK4 Labs (Mod. 6.2)",
    seoDescription: "Compare Jacobi & Gauss-Seidel solvers, Bisection & Newton-Raphson roots, Lagrange interpolation, quadrature error scaling, and Euler/Heun/RK4 ODE stepping.",
    keywords: ["numerical methods visualizer", "newton raphson bisection", "RK4 runge kutta visual"],
    aboutEntities: [wiki("Numerical analysis", "Numerical_analysis")],
  },
  "statistics/exploratory-data-analysis": {
    seoTitle: "Exploratory Data Analysis & Center/Spread (S.1)",
    seoDescription: "Experiment with histogram bin widths, KDE smoothing, mean vs. median outlier leverage, Bessel's n-1 variance correction, and boxplots.",
    keywords: ["histogram KDE visualizer", "mean vs median interactive", "bessel correction n-1 visual"],
    aboutEntities: [wiki("Exploratory data analysis", "Exploratory_data_analysis")],
  },
  "statistics/probability-axioms-bayes": {
    seoTitle: "Probability Axioms & Bayes' Theorem (Mod. S.2)",
    seoDescription: "Visualize Kolmogorov axioms, Venn independence areas, conditional probability universe shrinking, Total Probability, and Bayes mosaic trees.",
    keywords: ["bayes theorem explained visually", "conditional probability visual", "venn probability interactive"],
    aboutEntities: [wiki("Bayes' theorem", "Bayes%27_theorem")],
  },
  "statistics/random-variables-moments": {
    seoTitle: "Random Variables, Moments & MGFs (Mod. S.3)",
    seoDescription: "Explore discrete, continuous & mixed PMF/PDF/CDF jumps, expectations, moment generating functions, quantiles, and Chebyshev's inequality.",
    keywords: ["PMF PDF CDF interactive", "moment generating function intuition", "chebyshev inequality visual"],
    aboutEntities: [wiki("Random variable", "Random_variable")],
  },
  "statistics/special-distributions-reliability": {
    seoTitle: "Special Distributions & Reliability (Mod. S.4)",
    seoDescription: "Simulate Binomial, Poisson, Geometric, Exponential, Gamma, Weibull, Beta, and Normal Z-score / Q-Q distributions plus series-parallel system reliability.",
    keywords: ["binomial poisson normal visualizer", "Q-Q plot explained visually", "hazard rate reliability visual"],
    aboutEntities: [wiki("Normal distribution", "Normal_distribution")],
  },
  "statistics/functions-of-random-variables": {
    seoTitle: "Functions of Random Variables Y=g(X) (Mod. S.5)",
    seoDescription: "See how monotone and many-to-one transformations y=g(x) warp density, and use the Probability Integral Transform to sample any distribution.",
    keywords: ["transformation of random variable visual", "probability integral transform simulation"],
    aboutEntities: [wiki("Probability integral transform", "Probability_integral_transform")],
  },
  "statistics/joint-distributions": {
    seoTitle: "Joint Distributions & Bivariate Normal (Mod. S.6)",
    seoDescription: "Slice non-rectangular joint PDFs, separate zero covariance from independence, and tilt 3D Bivariate Normal Mahalanobis ellipses and regression lines.",
    keywords: ["joint probability distribution visual", "bivariate normal 3D ellipse", "correlation vs independence"],
    aboutEntities: [wiki("Multivariate normal distribution", "Multivariate_normal_distribution")],
  },
  "statistics/transformations-sums-rvs": {
    seoTitle: "2D Jacobians & Sum Convolutions (Mod. S.7)",
    seoDescription: "Transform 2D random vectors via Jacobian determinants and slide densities in interactive convolutions to see sums of random variables form.",
    keywords: ["random vector jacobian transformation", "convolution of random variables visual"],
    aboutEntities: [wiki("Convolution of probability distributions", "Convolution_of_probability_distributions")],
  },
  "statistics/sampling-distributions-clt": {
    seoTitle: "Law of Large Numbers & CLT Simulator (Mod. S.8)",
    seoDescription: "Trigger live sampling animations for LLN convergence, the Central Limit Theorem, Cochran's independence, and Student's t, chi-square & F curves.",
    keywords: ["central limit theorem simulation", "law of large numbers visual", "t chi-square F distributions"],
    aboutEntities: [wiki("Central limit theorem", "Central_limit_theorem")],
  },
  "statistics/estimation-confidence-intervals": {
    seoTitle: "MLE Estimation & Confidence Intervals (Mod. S.9)",
    seoDescription: "Compare Method of Moments vs. Maximum Likelihood bias-variance tradeoffs, and run 100-interval coverage experiments for means, variances & proportions.",
    keywords: ["maximum likelihood estimation visual", "confidence interval simulation", "wald vs wilson interval"],
    aboutEntities: [wiki("Confidence interval", "Confidence_interval"), wiki("Maximum likelihood estimation", "Maximum_likelihood_estimation")],
  },
  "statistics/hypothesis-testing-anova": {
    seoTitle: "Hypothesis Testing, Chi-Square & ANOVA (Mod. S.10)",
    seoDescription: "Visualize Type I/II errors, statistical power, Neyman-Pearson regions, Student/Welch t-tests, chi-square, Simpson's Paradox & one-way ANOVA.",
    keywords: ["hypothesis testing p-value power visual", "one way ANOVA explained visually", "simpson's paradox interactive"],
    aboutEntities: [wiki("Statistical hypothesis testing", "Statistical_hypothesis_testing"), wiki("Analysis of variance", "Analysis_of_variance")],
  },
  "statistics/regression-bayesian-modeling": {
    seoTitle: "Linear Regression, Ridge/Lasso & Bayes (Mod. S.11)",
    seoDescription: "Drag OLS regression dots with Anscombe's Quartet, inspect 3D multiple regression with L1 Lasso vs L2 Ridge geometry, and run Bayesian conjugate updates.",
    keywords: ["linear regression explained visually", "ridge vs lasso geometric intuition", "bayesian updating bootstrap interactive"],
    aboutEntities: [wiki("Linear regression", "Linear_regression"), wiki("Bayesian inference", "Bayesian_inference")],
  },
};

export const FORMULA_SHEET_SEO_MAP: Record<string, TopicSeoOverlay> = {
  limits: {
    seoTitle: "Limits Formula Sheet & Evaluation Rules",
    seoDescription: "Verified limits formula sheet: standard trig, exponential & logarithmic limits, LHL/RHL rules, indeterminate forms, squeeze theorem & algebraic tricks.",
    keywords: ["limits formula sheet", "standard limits list", "indeterminate forms cheat sheet"],
    aboutEntities: [wiki("Limit of a function", "Limit_of_a_function")],
  },
  derivatives: {
    seoTitle: "Derivatives Formula Sheet & Rules",
    seoDescription: "Complete derivatives formula sheet: power, trig, inverse trig, exponential/log rules, chain, product, quotient, implicit differentiation & MVT conditions.",
    keywords: ["derivatives formula sheet", "differentiation rules cheat sheet", "mean value theorem conditions"],
    aboutEntities: [wiki("Differentiation rules", "Differentiation_rules")],
  },
  "taylor-expansions": {
    seoTitle: "Taylor & Maclaurin Series Formula Sheet",
    seoDescription: "Verified Taylor & Maclaurin series expansions for eˣ, sin x, cos x, ln(1+x), arctan x, and binomial series with exact intervals of convergence.",
    keywords: ["taylor series formula sheet", "maclaurin series expansions table", "radius of convergence summary"],
    aboutEntities: [wiki("Taylor series", "Taylor_series")],
  },
  integrals: {
    seoTitle: "Integrals Formula Sheet & Techniques",
    seoDescription: "Verified integral formulas & techniques: standard antiderivatives, u-substitution, integration by parts, partial fractions, trig sub & solids of revolution.",
    keywords: ["integrals formula sheet", "integration formulas cheat sheet", "integration by parts u-substitution"],
    aboutEntities: [wiki("Lists of integrals", "Lists_of_integrals")],
  },
  "linear-algebra-spaces-systems": {
    seoTitle: "Linear Algebra Spaces & Systems Formulas",
    seoDescription: "Formula sheet for vector spaces, basis & dimension, rank-nullity theorem, RREF Gauss elimination, matrix operations, inner products & Cauchy-Schwarz.",
    keywords: ["linear algebra formula sheet", "rank nullity theorem formula", "cauchy schwarz inner product"],
    aboutEntities: [wiki("Linear algebra", "Linear_algebra")],
  },
  "linear-algebra-eigen-decompositions": {
    seoTitle: "Eigenvalues, Spectral & SVD Formula Sheet",
    seoDescription: "Reference sheet for characteristic polynomials, diagonalization, Hermitian & Unitary matrices, quadratic forms, Cayley-Hamilton & SVD geometry.",
    keywords: ["eigenvalues eigenvectors formula sheet", "SVD formula sheet", "cayley hamilton spectral theorem"],
    aboutEntities: [wiki("Matrix decomposition", "Matrix_decomposition")],
  },
  "multivariable-derivatives": {
    seoTitle: "Multivariable Derivatives & Extrema Sheet",
    seoDescription: "Multivariable calculus formula sheet: partial derivatives, Clairaut's theorem, tangent planes, multivariable chain rule, Euler's theorem, Hessian & Lagrange.",
    keywords: ["multivariable calculus formula sheet", "partial derivatives tangent plane formula", "hessian lagrange multipliers"],
    aboutEntities: [wiki("Multivariable calculus", "Multivariable_calculus")],
  },
  "ode-methods": {
    seoTitle: "ODE Methods, Wronskian & Operators Sheet",
    seoDescription: "Ordinary differential equations sheet: integrating factors, Bernoulli substitution, Wronskian tests, D-operator shortcuts, Variation of Parameters & Cauchy-Euler.",
    keywords: ["ODE formula sheet", "integrating factor bernoulli formula", "variation of parameters wronskian"],
    aboutEntities: [wiki("Ordinary differential equation", "Ordinary_differential_equation")],
  },
  "multiple-integrals-jacobians": {
    seoTitle: "Multiple Integrals & Jacobians Formula Sheet",
    seoDescription: "Reference sheet for Fubini double & triple integrals, polar/cylindrical/spherical volume elements, and 2D/3D Jacobian change-of-variables determinants.",
    keywords: ["multiple integrals formula sheet", "spherical cylindrical jacobian formula", "fubini theorem"],
    aboutEntities: [wiki("Multiple integral", "Multiple_integral")],
  },
  "convergence-gamma-beta": {
    seoTitle: "Series Tests, Gamma & Beta Formula Sheet",
    seoDescription: "Improper integral comparisons, complete infinite series convergence decision table, and Eulerian Gamma & Beta function identities and reflection formulas.",
    keywords: ["series convergence tests cheat sheet", "gamma and beta function formulas", "improper integrals tests"],
    aboutEntities: [wiki("Convergence tests", "Convergence_tests"), wiki("Gamma function", "Gamma_function")],
  },
  "vector-calculus": {
    seoTitle: "Vector Calculus & Integral Theorems Sheet",
    seoDescription: "Vector calculus formula sheet: Del operator, gradient, divergence, curl identities, line & surface integrals, and Green's, Stokes' & Gauss's theorems.",
    keywords: ["vector calculus formula sheet", "del identities div grad curl", "green stokes divergence theorem formulas"],
    aboutEntities: [wiki("Vector calculus identities", "Vector_calculus_identities")],
  },
  "differential-equations-odes": {
    seoTitle: "ODEs, Exactness & Frobenius Formula Sheet",
    seoDescription: "Verified ODE formula sheet: exact equations, integrating factors, higher-order characteristic roots, Variation of Parameters, Cauchy-Euler & Frobenius series.",
    keywords: ["differential equations formula sheet", "exact ODE integrating factor", "frobenius power series method"],
    aboutEntities: [wiki("Ordinary differential equation", "Ordinary_differential_equation")],
  },
  "dynamical-systems-pdes": {
    seoTitle: "Oscillations, Phase Plane & PDEs Sheet",
    seoDescription: "Formula sheet for damped/forced harmonic oscillators, resonance gain, Poincaré trace-determinant classification, 1D/2D Heat diffusion & Wave PDEs.",
    keywords: ["harmonic oscillator resonance formula", "trace determinant phase portrait", "heat wave equation formulas"],
    aboutEntities: [wiki("Dynamical system", "Dynamical_system")],
  },
  "complex-analysis": {
    seoTitle: "Complex Analysis & Residues Formula Sheet",
    seoDescription: "Complex analysis formula sheet: Euler's formula, Cauchy-Riemann conditions, Cauchy integral formula, Taylor/Laurent series, singularities & Residue Theorem.",
    keywords: ["complex analysis formula sheet", "cauchy riemann residue theorem", "laurent series formulas"],
    aboutEntities: [wiki("Complex analysis", "Complex_analysis")],
  },
  "laplace-fourier-transforms": {
    seoTitle: "Laplace & Fourier Transforms Formula Sheet",
    seoDescription: "Verified Laplace & Fourier transforms sheet: standard pairs, s-plane ROC, convolution theorem, Parseval's identity, Fourier series & uncertainty principle.",
    keywords: ["laplace transform formula sheet", "fourier transform table properties", "convolution parseval identities"],
    aboutEntities: [wiki("Laplace transform", "Laplace_transform"), wiki("Fourier transform", "Fourier_transform")],
  },
  "probability-distributions": {
    seoTitle: "Engineering Probability & Bivariate Sheet",
    seoDescription: "Formula sheet for continuous PDFs, CDFs, expectation, moments, hazard rates, joint marginals, covariance, correlation & bivariate normal densities.",
    keywords: ["engineering probability formula sheet", "PDF CDF expectation moments", "bivariate normal covariance"],
    aboutEntities: [wiki("Probability density function", "Probability_density_function")],
  },
  "numerical-analysis": {
    seoTitle: "Numerical Analysis & RK4 Formula Sheet",
    seoDescription: "Numerical methods sheet: Jacobi/Gauss-Seidel convergence, Bisection, Regula Falsi & Newton-Raphson rates, Lagrange/Newton interpolation, Simpson & RK4.",
    keywords: ["numerical analysis formula sheet", "newton raphson bisection convergence", "simpson trapezoidal rk4 formulas"],
    aboutEntities: [wiki("Numerical analysis", "Numerical_analysis")],
  },
  "statistics-descriptive-probability": {
    seoTitle: "EDA, Probability & Moments Formula Sheet",
    seoDescription: "Statistics reference sheet covering histograms, Freedman-Diaconis bins, mean/median/variance (n-1), Kolmogorov axioms, Bayes' theorem, RVs & MGFs.",
    keywords: ["descriptive statistics formula sheet", "bayes theorem probability formulas", "MGF chebyshev inequality"],
    aboutEntities: [wiki("Descriptive statistics", "Descriptive_statistics")],
  },
  "statistics-distributions-transforms": {
    seoTitle: "Distributions & Joint Laws Formula Sheet",
    seoDescription: "Formula sheet for Binomial, Poisson, Exponential, Gamma, Weibull, Beta, Normal, system reliability, Y=g(X) Jacobians, Bivariate Normal & convolutions.",
    keywords: ["probability distributions table formula sheet", "reliability hazard rate", "bivariate normal jacobian"],
    aboutEntities: [wiki("List of probability distributions", "List_of_probability_distributions")],
  },
  "statistics-sampling-estimation": {
    seoTitle: "CLT, Sampling & Confidence Intervals Sheet",
    seoDescription: "Statistics sheet for LLN, Central Limit Theorem, t/chi-square/F sampling laws, Method of Moments, MLE, Fisher info & 1-/2-sample confidence intervals.",
    keywords: ["central limit theorem sampling formula", "confidence interval formulas", "MLE method of moments"],
    aboutEntities: [wiki("Confidence interval", "Confidence_interval")],
  },
  "statistics-inference-anova": {
    seoTitle: "Hypothesis Testing, Chi-Square & ANOVA Sheet",
    seoDescription: "Statistical inference formula sheet: Type I/II error, power, Neyman-Pearson, Z/t/Welch tests, chi-square goodness-of-fit, contingency & one-way ANOVA.",
    keywords: ["hypothesis testing formula sheet", "ANOVA F test formulas", "chi square t test formulas"],
    aboutEntities: [wiki("Statistical hypothesis testing", "Statistical_hypothesis_testing")],
  },
  "statistics-regression-bayesian": {
    seoTitle: "Linear Regression, Ridge/Lasso & Bayes Sheet",
    seoDescription: "Regression & Bayes formula sheet: OLS slope/intercept, R², residual diagnostics, Ridge L2 & Lasso L1 penalties, Beta-Binomial/Normal conjugate updates.",
    keywords: ["linear regression OLS formula sheet", "ridge lasso regression formulas", "bayesian conjugate prior table"],
    aboutEntities: [wiki("Ordinary least squares", "Ordinary_least_squares")],
  },
};

export const CHAPTER_SEO_MAP: Record<string, TopicSeoOverlay> = {
  // ── Volume I: Single-Variable Calculus ─────────────────────────────────────
  "1.1.1": {
    seoTitle: "Limits Explained Visually: LHL, RHL & Graphs",
    seoDescription: "Explore left-hand & right-hand limits (LHL & RHL), removable holes, jump discontinuities, and limits at infinity through interactive probes.",
    keywords: ["limits explained visually", "left hand and right hand limit visualization", "limits at infinity interactive", "indeterminate 0/0 limits"],
    searchAliases: ["Limits LHL and RHL Visualizer", "One-Sided Limits Explained Visually"],
    aboutEntities: [wiki("Limit of a function", "Limit_of_a_function"), wiki("One-sided limit", "One-sided_limit")],
  },
  "1.1.2": {
    seoTitle: "Epsilon-Delta Limits Visualizer & Proof",
    seoDescription: "Drag the epsilon tolerance band and shrink delta interactively to understand the formal epsilon-delta definition of a limit visually.",
    keywords: ["epsilon delta limit visualizer", "epsilon delta definition explained visually", "formal limit proof interactive"],
    searchAliases: ["Epsilon Delta Neighborhood Interactive", "Visual Epsilon-Delta Proof"],
    aboutEntities: [wiki("(ε, δ)-definition of limit", "(%CE%B5,_%CE%B4)-definition_of_limit")],
  },
  "1.1.3": {
    seoTitle: "Continuity, Discontinuities & IVT Visualized",
    seoDescription: "Classify removable, jump, and infinite discontinuities, and locate roots dynamically with the Intermediate Value Theorem bisection lab.",
    keywords: ["continuity and discontinuity visualization", "intermediate value theorem visual", "IVT bisection interactive"],
    searchAliases: ["Intermediate Value Theorem Explained Visually", "Types of Discontinuities Visualizer"],
    aboutEntities: [wiki("Continuous function", "Continuous_function"), wiki("Intermediate value theorem", "Intermediate_value_theorem")],
  },
  "1.2.1": {
    seoTitle: "Derivatives Explained Visually: Secant to Tangent",
    seoDescription: "Shrink step h toward zero and watch secant lines snap into instantaneous tangent slopes—understanding derivatives visually in 2D.",
    keywords: ["derivative explained visually", "secant line to tangent line animation", "instantaneous rate of change visual", "geometric meaning of derivative"],
    searchAliases: ["Secant to Tangent Homotopy", "Derivative Visual Intuition"],
    aboutEntities: [wiki("Derivative", "Derivative"), wiki("Tangent", "Tangent")],
  },
  "1.2.2": {
    seoTitle: "Local Linearity, Differentials & Newton-Raphson",
    seoDescription: "Zoom into smooth curves to see local linearity and step through interactive Newton-Raphson tangent root-finding iterations.",
    keywords: ["newton raphson method visualizer", "local linearity tangent approximation", "differentials dy vs delta y visual"],
    searchAliases: ["Newton's Method Interactive Visualizer", "Linear Approximation Visual"],
    aboutEntities: [wiki("Newton's method", "Newton%27s_method"), wiki("Linear approximation", "Linear_approximation")],
  },
  "1.2.3": {
    seoTitle: "Chain Rule, Implicit & Related Rates Visual",
    seoDescription: "Watch composite rate-of-change gears multiply via the Chain Rule and explore implicit curves and related-rates motion visually.",
    keywords: ["chain rule explained visually", "implicit differentiation interactive", "related rates visualization"],
    searchAliases: ["Chain Rule Visual Intuition", "Composite Function Derivative Visualizer"],
    aboutEntities: [wiki("Chain rule", "Chain_rule"), wiki("Related rates", "Related_rates")],
  },
  "1.2.4": {
    seoTitle: "Taylor Polynomials & Curvature Visualizer",
    seoDescription: "Raise polynomial degree n to watch Taylor approximations hug nonlinear curves and inspect osculating circles of curvature.",
    keywords: ["taylor series visualization", "taylor polynomial approximation interactive", "osculating circle curvature visualizer"],
    searchAliases: ["Taylor Approximation Interactive", "Curvature Osculating Circle Visual"],
    aboutEntities: [wiki("Taylor's theorem", "Taylor%27s_theorem"), wiki("Osculating circle", "Osculating_circle")],
  },
  "1.2.5": {
    seoTitle: "Mean Value Theorems: Rolle, Lagrange & Cauchy",
    seoDescription: "Compare Rolle's Theorem, Lagrange's MVT, and Cauchy's Parametric MVT side by side—bridging horizontal tangents to L'Hôpital's rule.",
    keywords: ["mean value theorem explained visually", "rolle lagrange cauchy MVT comparison"],
    searchAliases: ["Mean Value Theorems Overview", "Rolle vs Lagrange vs Cauchy MVT"],
    aboutEntities: [wiki("Mean value theorem", "Mean_value_theorem")],
  },
  "1.2.5a": {
    seoTitle: "Rolle's Theorem Explained Visually (Interactive)",
    seoDescription: "Adjust equal-height endpoints f(a)=f(b) and locate stationary points where the tangent line turns flat under Rolle's Theorem.",
    keywords: ["rolle's theorem visualization", "rolle's theorem interactive lab", "horizontal tangent theorem"],
    searchAliases: ["Rolle's Theorem Interactive Graph"],
    aboutEntities: [wiki("Rolle's theorem", "Rolle%27s_theorem")],
  },
  "1.2.5b": {
    seoTitle: "Lagrange's Mean Value Theorem Visualizer",
    seoDescription: "Drag interval endpoints [a, b] and watch an interior tangent line align perfectly parallel to the average-slope secant chord.",
    keywords: ["lagrange mean value theorem visual", "MVT parallel tangent visualizer", "mean value theorem interactive"],
    searchAliases: ["Lagrange MVT Interactive"],
    aboutEntities: [wiki("Mean value theorem", "Mean_value_theorem")],
  },
  "1.2.5c": {
    seoTitle: "Cauchy's Mean Value Theorem & L'Hôpital Visual",
    seoDescription: "Explore parametric curves (x(t), y(t)) to see Cauchy's Mean Value Theorem and understand why L'Hôpital's rule works visually.",
    keywords: ["cauchy mean value theorem visual", "parametric mean value theorem", "l'hopital rule geometric proof"],
    searchAliases: ["Cauchy MVT Interactive Visualizer"],
    aboutEntities: [wiki("Mean value theorem", "Mean_value_theorem#Cauchy's_mean_value_theorem")],
  },
  "1.3.1": {
    seoTitle: "Riemann Sums Interactive 1D Area Visualizer",
    seoDescription: "Refine left, right, midpoint, and Darboux rectangles interactively and watch discrete sums converge to the definite integral.",
    keywords: ["riemann sum visualizer", "riemann sum interactive calculator", "darboux sums definite integral visual"],
    searchAliases: ["1D Riemann Sums Interactive", "Area Under Curve Visualizer"],
    aboutEntities: [wiki("Riemann sum", "Riemann_sum"), wiki("Darboux integral", "Darboux_integral")],
  },
  "1.3.2": {
    seoTitle: "Fundamental Theorem of Calculus Visualized",
    seoDescription: "Drag upper limit x to watch accumulated area A(x) grow simultaneously with height f(x)—seeing why integration and differentiation invert.",
    keywords: ["fundamental theorem of calculus explained visually", "FTC accumulation vs slope interactive"],
    searchAliases: ["FTC Visual Proof", "Accumulation Function Visualizer"],
    aboutEntities: [wiki("Fundamental theorem of calculus", "Fundamental_theorem_of_calculus")],
  },
  "1.3.3": {
    seoTitle: "u-Substitution & Integration by Parts Visual",
    seoDescription: "See u-substitution as domain stretching and Integration by Parts as complementary rectangle areas u dv + v du = Δ(uv).",
    keywords: ["u substitution visual intuition", "integration by parts geometry visual", "IBP rectangle area proof"],
    searchAliases: ["Integration by Parts Explained Visually", "u-Substitution Geometric Meaning"],
    aboutEntities: [wiki("Integration by substitution", "Integration_by_substitution"), wiki("Integration by parts", "Integration_by_parts")],
  },
  "1.3.4": {
    seoTitle: "Solids of Revolution 3D Visualizer (Disk/Shell)",
    seoDescription: "Spin curves around axes in 3D WebGL to compare Disk, Washer, and Cylindrical Shell volume slices interactively.",
    keywords: ["solids of revolution 3D visualizer", "disk washer shell method 3D", "volume of revolution interactive"],
    searchAliases: ["Disk and Washer Method 3D", "Cylindrical Shells 3D Visualization"],
    aboutEntities: [wiki("Solid of revolution", "Solid_of_revolution")],
  },
  "1.4.1": {
    seoTitle: "Infinite Series & Partial Sums Visualizer",
    seoDescription: "Plot partial sum trajectories S_N, geometric ratio rⁿ decay, and harmonic divergence bounds in an interactive 1D series lab.",
    keywords: ["infinite series visualization", "partial sums geometric series visualizer", "harmonic series divergence visual"],
    searchAliases: ["Sequences and Partial Sums Interactive"],
    aboutEntities: [wiki("Series (mathematics)", "Series_(mathematics)")],
  },
  "1.4.2": {
    seoTitle: "Power Series & Radius of Convergence Visual",
    seoDescription: "Inspect the complex disk of convergence |z - c| < R and watch Taylor partial sums snap inside the interval of convergence.",
    keywords: ["power series radius of convergence visual", "interval of convergence interactive", "analytic function convergence"],
    searchAliases: ["Power Series Convergence Visualizer"],
    aboutEntities: [wiki("Power series", "Power_series"), wiki("Radius of convergence", "Radius_of_convergence")],
  },

  // ── Volume II: Linear Algebra & Space Geometry ─────────────────────────────
  "2.1.1": {
    seoTitle: "Vectors, Linear Combinations & Span in 2D/3D",
    seoDescription: "Combine 2D and 3D basis vectors interactively to visualize linear combinations, collinear collapse, and spanned planes in WebGL.",
    keywords: ["vector span 3D visualizer", "linear combination explained visually", "span of vectors interactive"],
    searchAliases: ["Vector Span Explained Visually"],
    aboutEntities: [wiki("Linear span", "Linear_span"), wiki("Linear combination", "Linear_combination")],
  },
  "2.1.2": {
    seoTitle: "Linear Independence & Change of Basis Visual",
    seoDescription: "Skew coordinate grids interactively to convert coordinates between standard and custom bases using change-of-basis matrices.",
    keywords: ["change of basis explained visually", "linear independence visualizer", "custom basis coordinate grid"],
    searchAliases: ["Basis and Change of Basis Interactive"],
    aboutEntities: [wiki("Change of basis", "Change_of_basis"), wiki("Linear independence", "Linear_independence")],
  },
  "2.1.3": {
    seoTitle: "Four Fundamental Subspaces & Rank-Nullity",
    seoDescription: "Explore row space, null space, column space, and left null space orthogonality in 3D and verify the Rank-Nullity Theorem visually.",
    keywords: ["four fundamental subspaces visualization", "rank nullity theorem visual", "column space null space 3D"],
    searchAliases: ["Fundamental Theorem of Linear Algebra Visual"],
    aboutEntities: [wiki("Rank–nullity theorem", "Rank%E2%80%93nullity_theorem")],
  },
  "2.1.4": {
    seoTitle: "Gaussian Elimination & RREF Interactive Visual",
    seoDescription: "Step through row operations toward RREF while watching intersecting 2D lines or 3D planes reveal unique, infinite, or zero solutions.",
    keywords: ["gaussian elimination RREF interactive", "row reduction planes 3D visual", "linear system rank consistency"],
    searchAliases: ["Gauss-Jordan RREF Visualizer"],
    aboutEntities: [wiki("Gaussian elimination", "Gaussian_elimination")],
  },
  "2.2.1": {
    seoTitle: "Matrix Transformations 2D/3D Visualized",
    seoDescription: "Edit 2×2 and 3×3 matrix columns and animate unit grids warping under rotations, shears, reflections, and compositions BA.",
    keywords: ["matrix transformation visualizer 2D 3D", "linear transformation interactive", "matrix multiplication geometry"],
    searchAliases: ["Linear Transformations Explained Visually"],
    aboutEntities: [wiki("Transformation matrix", "Transformation_matrix")],
  },
  "2.2.2": {
    seoTitle: "Determinants Explained Visually: Area & Volume",
    seoDescription: "Drag column vectors to watch det(A) measure signed parallelogram area in 2D and parallelepiped volume scaling in 3D—flattening at det=0.",
    keywords: ["determinant geometric meaning visual", "determinant area volume scaling 3D", "determinant explained visually"],
    searchAliases: ["Geometric Interpretation of Determinant"],
    aboutEntities: [wiki("Determinant", "Determinant")],
  },
  "2.2.3": {
    seoTitle: "Orthogonal Projections & Least Squares Visual",
    seoDescription: "Drop perpendicular error vectors onto column subspaces to see why orthogonal projections solve overdetermined least squares Ax ≈ b.",
    keywords: ["orthogonal projection least squares visual", "gram schmidt projection interactive", "normal equations geometry"],
    searchAliases: ["Least Squares Projection Explained Visually"],
    aboutEntities: [wiki("Projection (linear algebra)", "Projection_(linear_algebra)"), wiki("Least squares", "Least_squares")],
  },
  "2.2.4": {
    seoTitle: "Inner Products, Norms & Cauchy-Schwarz Visual",
    seoDescription: "Compare Euclidean, weighted, and Lp norms alongside the geometric Cauchy-Schwarz inequality |⟨u, v⟩| ≤ ‖u‖‖v‖.",
    keywords: ["inner product cauchy schwarz visual", "vector norms L1 L2 Linf unit ball", "orthogonality geometry"],
    searchAliases: ["Cauchy-Schwarz Inequality Visual"],
    aboutEntities: [wiki("Inner product space", "Inner_product_space"), wiki("Cauchy–Schwarz inequality", "Cauchy%E2%80%93Schwarz_inequality")],
  },
  "2.3.1": {
    seoTitle: "Eigenvalues & Eigenvectors Explained Visually",
    seoDescription: "Sweep unit vectors around the circle or sphere until Av aligns collinearly with v—revealing eigenvectors and eigenvalues geometrically.",
    keywords: ["eigenvalues and eigenvectors explained visually", "eigenvector visualizer interactive", "invariant directions matrix"],
    searchAliases: ["Visualizing Eigenvalues and Eigenvectors"],
    aboutEntities: [wiki("Eigenvalues and eigenvectors", "Eigenvalues_and_eigenvectors")],
  },
  "2.3.2": {
    seoTitle: "Quadratic Forms & Spectral Theorem Visual",
    seoDescription: "Rotate symmetric matrices into principal eigenvector axes to turn tilted quadratic forms xᵀAx into clean ellipses, hyperbolas, or saddles.",
    keywords: ["quadratic forms spectral theorem visual", "principal axes diagonalization", "positive definite matrix geometry"],
    searchAliases: ["Spectral Theorem Explained Visually"],
    aboutEntities: [wiki("Spectral theorem", "Spectral_theorem"), wiki("Quadratic form", "Quadratic_form")],
  },
  "2.3.3": {
    seoTitle: "SVD (Singular Value Decomposition) Visualized",
    seoDescription: "Watch any matrix A = UΣVᵀ split into three clear geometric steps: input rotation Vᵀ, principal axis stretch Σ, and output rotation U.",
    keywords: ["SVD explained visually", "singular value decomposition 3D visualizer", "SVD geometric interpretation"],
    searchAliases: ["Singular Value Decomposition Interactive"],
    aboutEntities: [wiki("Singular value decomposition", "Singular_value_decomposition")],
  },
  "2.3.4": {
    seoTitle: "Hermitian, Unitary & Cayley-Hamilton Visual",
    seoDescription: "Inspect complex eigenvalues of Hermitian, skew-Hermitian, and Unitary matrices on the complex plane and verify Cayley-Hamilton.",
    keywords: ["hermitian unitary matrices eigenvalues", "cayley hamilton theorem interactive", "complex matrix spectrum"],
    searchAliases: ["Hermitian and Unitary Matrices Explained"],
    aboutEntities: [wiki("Hermitian matrix", "Hermitian_matrix"), wiki("Cayley–Hamilton theorem", "Cayley%E2%80%93Hamilton_theorem")],
  },

  // ── Volume III: Multivariable & Vector Calculus ────────────────────────────
  "3.1.1": {
    seoTitle: "3D Surfaces, Level Curves & Contours Lab",
    seoDescription: "Plot custom 3D surfaces z = f(x, y) and slice horizontal height planes to see how topographic contour maps form in real time.",
    keywords: ["3D surface and contour map visualizer", "level curves visualization", "topographic contour plot interactive"],
    searchAliases: ["Level Curves and Surfaces Visualizer"],
    aboutEntities: [wiki("Level set", "Level_set")],
  },
  "3.1.2": {
    seoTitle: "Multivariable Limits & Differentiability 3D",
    seoDescription: "Test 2D limits along lines vs. parabolas (y = kx²) and inspect the tangent-plane error cone to distinguish continuity from differentiability.",
    keywords: ["multivariable limits two path test visual", "differentiability tangent plane error cone", "2D limit path dependence"],
    searchAliases: ["Multivariable Limits Visualizer"],
    aboutEntities: [wiki("Limit of a function", "Limit_of_a_function#Functions_of_several_variables")],
  },
  "3.1.3": {
    seoTitle: "Partial Derivatives & Tangent Planes 3D Lab",
    seoDescription: "Slice 3D surfaces along constant x and y planes to visualize ∂f/∂x, ∂f/∂y, tangent planes, Clairaut mixed partials, and chain rule trees.",
    keywords: ["partial derivatives tangent plane 3D visualizer", "clairaut theorem fxy fyx visual", "multivariable chain rule"],
    searchAliases: ["Partial Derivatives Explained Visually"],
    aboutEntities: [wiki("Partial derivative", "Partial_derivative"), wiki("Tangent space", "Tangent_space")],
  },
  "3.1.4": {
    seoTitle: "Gradient Vector & Directional Derivatives 3D",
    seoDescription: "See why ∇f points perpendicular to level curves in the direction of steepest ascent and trace gradient ascent paths on 3D terrains.",
    keywords: ["gradient vector explained visually", "directional derivative 3D visualization", "steepest ascent gradient lab"],
    searchAliases: ["Gradient and Directional Derivative Visual"],
    aboutEntities: [wiki("Gradient", "Gradient"), wiki("Directional derivative", "Directional_derivative")],
  },
  "3.1.5": {
    seoTitle: "Multivariable Taylor Expansions & Hessian",
    seoDescription: "Compare 1st-order tangent planes against 2nd-order quadratic Hessian paraboloids in 3D to approximate curved surfaces locally.",
    keywords: ["multivariable taylor expansion 3D", "quadratic approximation hessian visual", "taylor polynomial 2 variables"],
    searchAliases: ["2D Taylor Approximation Visualizer"],
    aboutEntities: [wiki("Taylor's theorem", "Taylor%27s_theorem#Taylor's_theorem_for_multivariate_functions")],
  },
  "3.1.6": {
    seoTitle: "Homogeneous Functions & Euler's Theorem Lab",
    seoDescription: "Verify radial scaling f(tx, ty) = tⁿf(x, y) and test Euler's first- and second-order partial derivative identities on 3D surfaces.",
    keywords: ["euler theorem homogeneous functions", "homogeneous function scaling visual", "second order euler theorem"],
    searchAliases: ["Euler's Theorem on Homogeneous Functions"],
    aboutEntities: [wiki("Homogeneous function", "Homogeneous_function")],
  },
  "3.1.7": {
    seoTitle: "Maxima, Minima & Saddle Points 3D Visualizer",
    seoDescription: "Classify local extrema and saddles via Hessian eigenvalues (rt - s²), and inspect degenerate D = 0 critical points visually.",
    keywords: ["second derivative test saddle point 3D", "hessian maxima minima visualizer", "multivariable extrema lab"],
    searchAliases: ["Multivariable Extrema & Saddle Points"],
    aboutEntities: [wiki("Second partial derivative test", "Second_partial_derivative_test")],
  },
  "3.1.8": {
    seoTitle: "Lagrange Multipliers Explained Visually (3D)",
    seoDescription: "Slide constraint curves across contour maps until ∇f = λ∇g becomes tangent—understanding constrained optimization visually.",
    keywords: ["lagrange multipliers explained visually", "lagrange multipliers 3D interactive", "constrained optimization visual"],
    searchAliases: ["Lagrange Multipliers Geometric Intuition"],
    aboutEntities: [wiki("Lagrange multiplier", "Lagrange_multiplier")],
  },
  "3.1.9": {
    seoTitle: "First-Order LDE & Bernoulli ODE Visualizer",
    seoDescription: "Visualize integrating factors μ(x) and nonlinear Bernoulli substitutions v = y¹⁻ⁿ transforming curved slopes into linear ODEs.",
    keywords: ["bernoulli differential equation visual", "integrating factor ODE interactive", "first order linear ODE"],
    searchAliases: ["LDE and Bernoulli Equation Lab"],
    aboutEntities: [wiki("Bernoulli differential equation", "Bernoulli_differential_equation")],
  },
  "3.1.10": {
    seoTitle: "Linear ODEs, Wronskian & Root Regimes Lab",
    seoDescription: "Explore Wronskian phase-area independence and watch real, repeated, and complex characteristic roots shape second-order ODE curves.",
    keywords: ["wronskian linear independence visual", "characteristic equation ODE roots", "second order linear ODE"],
    searchAliases: ["Wronskian and Characteristic Roots Visual"],
    aboutEntities: [wiki("Wronskian", "Wronskian")],
  },
  "3.1.11": {
    seoTitle: "D-Operator, Variation of Parameters & Euler ODE",
    seoDescription: "Step through inverse operator 1/f(D) shortcuts, Variation of Parameters envelopes, and x = eᵗ Cauchy-Euler transformations.",
    keywords: ["inverse D operator method ODE", "variation of parameters interactive", "cauchy euler differential equation"],
    searchAliases: ["Operator Method & Cauchy-Euler ODEs"],
    aboutEntities: [wiki("Variation of parameters", "Variation_of_parameters")],
  },
  "3.2.1": {
    seoTitle: "Double Integrals 3D Visualizer & Fubini's Theorem",
    seoDescription: "Explore 3D Riemann prisms under z = f(x, y), compare Type I vs. Type II slicing, and swap integration order with Fubini's Theorem.",
    keywords: ["double integral 3D visualizer", "fubini theorem change order of integration", "riemann volume prisms 3D"],
    searchAliases: ["Double Integrals Explained Visually", "3D Double Integral Calculator"],
    aboutEntities: [wiki("Multiple integral", "Multiple_integral"), wiki("Fubini's theorem", "Fubini%27s_theorem")],
  },
  "3.2.2": {
    seoTitle: "Triple Integrals 3D Volume & Slicing Visualizer",
    seoDescription: "Rotate 3D domains across all 6 integration orders (dz dy dx, etc.) and inspect voxel density integrals interactively in WebGL.",
    keywords: ["triple integral 3D visualization", "6 order slicing triple integral", "3D volume integration visualizer"],
    searchAliases: ["Triple Integrals Explained Visually"],
    aboutEntities: [wiki("Multiple integral", "Multiple_integral")],
  },
  "3.2.3": {
    seoTitle: "Polar, Cylindrical & Spherical Coordinates 3D",
    seoDescription: "Visualize polar wedges r dr dθ, cylindrical shells, and 3D spherical volume elements ρ² sinφ dρ dφ dθ with live coordinate cages.",
    keywords: ["cylindrical and spherical coordinates 3D visualizer", "polar coordinates area element r dr dtheta", "spherical coordinate cage 3D"],
    searchAliases: ["Curvilinear Coordinates 3D Lab"],
    aboutEntities: [wiki("Spherical coordinate system", "Spherical_coordinate_system"), wiki("Cylindrical coordinate system", "Cylindrical_coordinate_system")],
  },
  "3.2.4": {
    seoTitle: "Jacobian Determinant Explained Visually (2D/3D)",
    seoDescription: "Morph (u, v) grids continuously into curved (x, y) domains and watch |det J| measure local tangent parallelogram area distortion.",
    keywords: ["jacobian determinant explained visually", "jacobian change of variables visualization", "uv to xy grid morphing"],
    searchAliases: ["Jacobian Pullback Visual Intuition"],
    aboutEntities: [wiki("Jacobian matrix and determinant", "Jacobian_matrix_and_determinant")],
  },
  "3.2.5": {
    seoTitle: "Improper Integrals & Series Tests Visualizer",
    seoDescription: "Compare infinite tails under 1/xᵖ curves against discrete series partial sums and test convergence with an interactive diagnostic lab.",
    keywords: ["improper integral convergence visualizer", "integral test p-series convergence", "convergence divergence tests interactive"],
    searchAliases: ["Improper Integrals & Series Convergence"],
    aboutEntities: [wiki("Improper integral", "Improper_integral")],
  },
  "3.2.6": {
    seoTitle: "Gamma & Beta Functions Interactive Visualizer",
    seoDescription: "Explore continuous factorial Γ(z), the Γ(1/2) = √π Gaussian bridge, and the symmetric Beta surface B(p, q) in 2D and 3D.",
    keywords: ["gamma function visualization", "beta function gamma relation", "eulerian integrals interactive"],
    searchAliases: ["Gamma & Beta Functions Explained Visually"],
    aboutEntities: [wiki("Gamma function", "Gamma_function"), wiki("Beta function", "Beta_function")],
  },
  "3.3.1": {
    seoTitle: "Gradient Operator (∇φ) & 3D Level Surfaces",
    seoDescription: "Enter any 2D/3D scalar field and point to compute ∇φ step by step and inspect normal vectors on marching-tetrahedra level surfaces.",
    keywords: ["gradient of scalar field 3D calculator", "level surface normal vector 3D", "gradient operator del phi"],
    searchAliases: ["3D Gradient Field Visualizer"],
    aboutEntities: [wiki("Gradient", "Gradient")],
  },
  "3.3.2": {
    seoTitle: "Directional Derivatives Calculator & 3D Visual",
    seoDescription: "Compute D_û f = ∇f · û at any point and direction vector, and visualize the vertical slicing plane and 1D ray slope curve.",
    keywords: ["directional derivative calculator visual", "directional derivative 3D slicing plane", "rate of change along vector"],
    searchAliases: ["Directional Derivative Interactive Lab"],
    aboutEntities: [wiki("Directional derivative", "Directional_derivative")],
  },
  "3.3.3": {
    seoTitle: "Divergence & Curl Explained Visually (3D Lab)",
    seoDescription: "Drop paddlewheels and flux boxes into 2D/3D vector fields to see divergence (source/sink), curl (rotation), and Jacobian field decomposition.",
    keywords: ["vector field divergence and curl explained visually", "divergence and curl 3D visualizer", "streamlines vector field interactive"],
    searchAliases: ["Div and Curl Interactive Playground"],
    aboutEntities: [wiki("Divergence", "Divergence"), wiki("Curl (mathematics)", "Curl_(mathematics)")],
  },
  "3.3.4": {
    seoTitle: "Line Integrals (Work & Circulation) Visual",
    seoDescription: "Deform curves between endpoints inside vector fields to watch tangential work ∫ F · dr accumulate and test conservative path independence.",
    keywords: ["line integral work circulation visual", "conservative vector field path independence", "line integral interactive"],
    searchAliases: ["Line Integrals Explained Visually"],
    aboutEntities: [wiki("Line integral", "Line_integral")],
  },
  "3.3.5": {
    seoTitle: "Green's Theorem Explained Visually (2D Curl)",
    seoDescription: "Watch microscopic interior curl cells cancel along shared edges until their sum equals boundary circulation ∮ F · dr around the loop.",
    keywords: ["green's theorem explained visually", "boundary circulation vs interior curl", "green's theorem interactive"],
    searchAliases: ["Green's Theorem 2D Visual Proof"],
    aboutEntities: [wiki("Green's theorem", "Green%27s_theorem")],
  },
  "3.3.6": {
    seoTitle: "Surface Integrals & 3D Flux Visualizer",
    seoDescription: "Inspect parametric surface patches (u, v), normal vectors r_u × r_v, and volumetric flux piercing curved 3D meshes.",
    keywords: ["surface integral flux 3D visualization", "parametric surface normal r_u x r_v", "flux integral interactive"],
    searchAliases: ["Surface Integrals Explained Visually"],
    aboutEntities: [wiki("Surface integral", "Surface_integral")],
  },
  "3.3.7": {
    seoTitle: "Vector Integral Theorems: Green, Stokes, Gauss",
    seoDescription: "Compare the Fundamental Theorem of Calculus, Green's, Stokes', and Gauss's Divergence theorems inside one unified dω ↔ ∂Ω framework.",
    keywords: ["green stokes divergence theorem comparison", "generalized stokes theorem overview", "vector integral theorems"],
    searchAliases: ["Vector Integral Theorems Overview"],
    aboutEntities: [wiki("Generalized Stokes theorem", "Generalized_Stokes_theorem")],
  },
  "3.3.7a": {
    seoTitle: "Stokes' Theorem Explained Visually (3D Lab)",
    seoDescription: "Stretch 3D cap surfaces anchored to a fixed rim and watch curl flux ∬(∇×F)·dS remain invariant and equal to boundary work ∮ F·dr.",
    keywords: ["stokes theorem explained visually", "stokes theorem 3D visualization", "curl flux cap invariance"],
    searchAliases: ["Stokes' Theorem 3D Interactive"],
    aboutEntities: [wiki("Stokes' theorem", "Stokes%27_theorem")],
  },
  "3.3.7b": {
    seoTitle: "Gauss's Divergence Theorem 3D Visualizer",
    seoDescription: "Divide closed 3D volumes into divergence voxels and see interior face fluxes cancel—proving outward shell flux equals volume divergence.",
    keywords: ["gauss divergence theorem 3D visualizer", "divergence theorem explained visually", "closed shell flux vs divergence"],
    searchAliases: ["Divergence Theorem 3D Interactive"],
    aboutEntities: [wiki("Divergence theorem", "Divergence_theorem")],
  },

  // ── Volume IV: Differential Equations & Dynamical Systems ──────────────────
  "4.1.1": {
    seoTitle: "Slope Fields & Direction Fields Visualizer",
    seoDescription: "Click anywhere on a live dy/dx slope field to trace integral trajectories and inspect Picard existence and uniqueness barriers.",
    keywords: ["slope field visualizer interactive", "direction field generator online", "picard uniqueness ODE visual"],
    searchAliases: ["Direction Fields Interactive Lab"],
    aboutEntities: [wiki("Slope field", "Slope_field")],
  },
  "4.1.2": {
    seoTitle: "Separable ODEs & Phase-Line Bifurcations",
    seoDescription: "Track stable vs. unstable equilibria on 1D autonomous phase lines and trigger saddle-node and pitchfork bifurcations interactively.",
    keywords: ["autonomous ode phase line bifurcation", "separable differential equations visual", "logistic growth equilibrium visual"],
    searchAliases: ["Autonomous ODE Phase Line Lab"],
    aboutEntities: [wiki("Autonomous system (mathematics)", "Autonomous_system_(mathematics)")],
  },
  "4.1.3": {
    seoTitle: "Exact Differential Equations & Integrating Factor",
    seoDescription: "Inspect non-exact curl ∂M/∂y − ∂N/∂x vs. exact scalar potential contours F(x, y) = C after applying an integrating factor.",
    keywords: ["exact differential equations visual", "integrating factor potential contours", "M dx + N dy = 0"],
    searchAliases: ["Exact ODEs & Potential Contours"],
    aboutEntities: [wiki("Exact differential equation", "Exact_differential_equation")],
  },
  "4.2.1": {
    seoTitle: "Damped Harmonic Oscillator Interactive Visual",
    seoDescription: "Drag damping ζ and stiffness k to watch characteristic roots cross into undamped, underdamped, critically damped, and overdamped motion.",
    keywords: ["damped harmonic oscillator visualization", "underdamped critically damped overdamped", "spring mass damper phase portrait"],
    searchAliases: ["Harmonic Oscillator 2nd-Order ODE Lab"],
    aboutEntities: [wiki("Harmonic oscillator", "Harmonic_oscillator")],
  },
  "4.2.2": {
    seoTitle: "Forced Oscillations, Beats & Resonance Lab",
    seoDescription: "Sweep driving frequency ω near natural frequency ωₙ to watch acoustic beats, 90° phase lag, and resonant amplitude blowup.",
    keywords: ["forced oscillation resonance beats visualizer", "resonance frequency response curve", "secular resonance ODE"],
    searchAliases: ["Resonance & Beats Interactive Simulator"],
    aboutEntities: [wiki("Resonance", "Resonance")],
  },
  "4.2.3": {
    seoTitle: "Higher-Order Constant-Coefficient ODEs Lab",
    seoDescription: "Explore characteristic polynomial roots of 3rd- and 4th-order linear ODEs and watch repeated and complex modes superpose.",
    keywords: ["higher order linear ODEs visual", "characteristic roots multiplicity ODE", "constant coefficient differential equations"],
    searchAliases: ["General Constant-Coefficient ODEs"],
    aboutEntities: [wiki("Linear differential equation", "Linear_differential_equation")],
  },
  "4.2.4": {
    seoTitle: "Variation of Parameters Interactive Visualizer",
    seoDescription: "Watch time-varying weights u₁(t) and u₂(t) adapt the homogeneous basis continuously to satisfy any forcing term g(t).",
    keywords: ["variation of parameters explained visually", "wronskian green function ODE", "particular solution ODE"],
    searchAliases: ["Method of Variation of Parameters Lab"],
    aboutEntities: [wiki("Variation of parameters", "Variation_of_parameters")],
  },
  "4.2.5": {
    seoTitle: "Cauchy-Euler (Equidimensional) ODEs Visual",
    seoDescription: "Toggle between linear x-axis and logarithmic t = ln x coordinates to watch Cauchy-Euler powers xʳ become constant-coefficient modes.",
    keywords: ["cauchy euler equation visual", "equidimensional ODE x=e^t", "indicial equation roots"],
    searchAliases: ["Cauchy-Euler Differential Equations"],
    aboutEntities: [wiki("Cauchy–Euler equation", "Cauchy%E2%80%93Euler_equation")],
  },
  "4.2.6": {
    seoTitle: "Power Series ODEs & Frobenius Method Lab",
    seoDescription: "Compare Airy, Legendre, and Bessel series truncations as degree N increases and locate singular points in the complex plane.",
    keywords: ["power series solution ODE frobenius", "airy bessel series convergence visual", "regular singular point ODE"],
    searchAliases: ["Frobenius & Power Series ODEs"],
    aboutEntities: [wiki("Frobenius method", "Frobenius_method")],
  },
  "4.3.1": {
    seoTitle: "2D Linear Phase Portraits Visualizer (ODEs)",
    seoDescription: "Drag trace τ and determinant Δ across the Poincaré plane to morph 2D linear phase portraits between nodes, saddles, spirals & centers.",
    keywords: ["phase portrait visualizer 2D", "trace determinant diagram interactive", "nodes saddles spirals centers"],
    searchAliases: ["Linear Phase Plane Portraits Lab"],
    aboutEntities: [wiki("Phase portrait", "Phase_portrait")],
  },
  "4.3.2": {
    seoTitle: "Nonlinear Phase Plane: Nullclines & Limit Cycles",
    seoDescription: "Plot x'=0 and y'=0 nullclines, linearize Jacobians at equilibria, and observe Van der Pol limit cycles and predator-prey orbits.",
    keywords: ["nonlinear phase portrait nullclines", "limit cycle van der pol visualizer", "lotka volterra phase plane"],
    searchAliases: ["Nullclines & Limit Cycles Interactive"],
    aboutEntities: [wiki("Limit cycle", "Limit_cycle"), wiki("Nullcline", "Nullcline")],
  },
  "4.4.1": {
    seoTitle: "Heat Equation 1D/2D Diffusion Simulator",
    seoDescription: "Sculpt initial temperature profiles and watch high-frequency Fourier spikes decay exponentially faster than smooth modes under diffusion.",
    keywords: ["heat equation simulation 1D 2D", "thermal diffusion PDE visualizer", "fourier mode decay heat equation"],
    searchAliases: ["Heat Equation Interactive PDE Lab"],
    aboutEntities: [wiki("Heat equation", "Heat_equation")],
  },
  "4.4.2": {
    seoTitle: "Wave Equation & Normal Modes Visualizer",
    seoDescription: "Pluck strings into standing normal modes or split pulses into left- and right-traveling d'Alembert waves in 1D and 2D.",
    keywords: ["wave equation normal modes visualizer", "d'alembert traveling waves", "vibrating string harmonics 2D"],
    searchAliases: ["Wave Equation Interactive Simulator"],
    aboutEntities: [wiki("Wave equation", "Wave_equation")],
  },

  // ── Volume V: Transforms & Complex Analysis ────────────────────────────────
  "5.1.1": {
    seoTitle: "Euler's Formula Explained Visually (3D Helix)",
    seoDescription: "Orbit the 3D helix (t, cos t, sin t) and spin phasors in the Argand plane to see why e^(iθ) = cos θ + i sin θ bridges exponentials and rotation.",
    keywords: ["euler's formula explained visually", "complex plane phasor helix 3D", "e^ix cos x + i sin x visual"],
    searchAliases: ["Euler's Helix & Complex Phasors"],
    aboutEntities: [wiki("Euler's formula", "Euler%27s_formula")],
  },
  "5.1.2": {
    seoTitle: "Cauchy-Riemann & Conformal Mapping Visual",
    seoDescription: "Watch orthogonal grids stay 90° conformal under analytic maps w = f(z) while non-analytic maps shear, plus harmonic contour orthogonality.",
    keywords: ["conformal mapping interactive visualizer", "cauchy riemann equations visual", "harmonic conjugates orthogonal"],
    searchAliases: ["Complex Analyticity & Conformal Maps"],
    aboutEntities: [wiki("Conformal map", "Conformal_map"), wiki("Cauchy–Riemann equations", "Cauchy%E2%80%93Riemann_equations")],
  },
  "5.2.1": {
    seoTitle: "Complex Line Integrals & ML-Bound Visual",
    seoDescription: "Compare open paths in the complex plane to see why analytic functions are path-independent while z̄ depends on route geometry.",
    keywords: ["complex line integral path independence", "ML inequality complex analysis", "contour path integral z bar"],
    searchAliases: ["Complex Path Independence Lab"],
    aboutEntities: [wiki("Contour integration", "Contour_integration")],
  },
  "5.2.2": {
    seoTitle: "Cauchy's Integral Formula & Derivatives Lab",
    seoDescription: "Move poles inside and outside closed contours to watch Cauchy's Theorem vanish and Cauchy's Integral Formula extract interior values.",
    keywords: ["cauchy integral formula visualization", "cauchy integral theorem contour", "winding number complex integral"],
    searchAliases: ["Cauchy Integral Formula Interactive"],
    aboutEntities: [wiki("Cauchy's integral formula", "Cauchy%27s_integral_formula")],
  },
  "5.2.3": {
    seoTitle: "Laurent Series Annulus & Singularities Visual",
    seoDescription: "Explore concentric annular disks between poles to distinguish Taylor convergence from Laurent principal-part singularities.",
    keywords: ["laurent series annulus convergence visual", "isolated singularities removable pole essential", "complex taylor laurent"],
    searchAliases: ["Laurent Series & Singularities Lab"],
    aboutEntities: [wiki("Laurent series", "Laurent_series")],
  },
  "5.2.4": {
    seoTitle: "Residue Theorem & Contour Integration Visual",
    seoDescription: "Enclose complex poles with semicircular and keyhole contours to compute tough real improper and trigonometric integrals via 2πi Σ Res.",
    keywords: ["residue theorem contour integration visual", "evaluate real integrals using residues", "jordan lemma semicircle contour"],
    searchAliases: ["Residue Theorem Interactive Lab"],
    aboutEntities: [wiki("Residue theorem", "Residue_theorem")],
  },
  "5.3.1": {
    seoTitle: "Laplace Transform & 3D s-Plane Poles/Zeros",
    seoDescription: "Inspect 3D |F(σ + iω)| s-plane mountain peaks, drag poles/zeros, and slice σ = 0 to connect stability, ROC, and frequency response.",
    keywords: ["laplace transform explained visually", "laplace s-plane poles zeros 3D", "region of convergence ROC visual"],
    searchAliases: ["3D Laplace s-Plane Visualizer"],
    aboutEntities: [wiki("Laplace transform", "Laplace_transform"), wiki("Pole–zero plot", "Pole%E2%80%93zero_plot")],
  },
  "5.3.2": {
    seoTitle: "Convolution Integral Flip & Slide Visualizer",
    seoDescription: "Drag time shift t to watch g(t - τ) flip and slide across f(τ), shading the overlap integral and building (f * g)(t) point by point.",
    keywords: ["convolution integral flip and slide animation", "convolution visualizer interactive", "impulse step response convolution"],
    searchAliases: ["Convolution Explained Visually"],
    aboutEntities: [wiki("Convolution", "Convolution")],
  },
  "5.4.1": {
    seoTitle: "Fourier Series, Epicycles & Gibbs Phenomenon",
    seoDescription: "Stack rotating epicycles to reconstruct square and sawtooth waves and zoom into the persistent 9% Gibbs overshoot near jumps.",
    keywords: ["fourier series epicycles gibbs phenomenon", "fourier harmonics visualizer", "gibbs overshoot square wave"],
    searchAliases: ["Fourier Series Interactive Playground"],
    aboutEntities: [wiki("Fourier series", "Fourier_series"), wiki("Gibbs phenomenon", "Gibbs_phenomenon")],
  },
  "5.4.2": {
    seoTitle: "Fourier Transform Explained Visually (Lab)",
    seoDescription: "Wind a signal around the origin at frequency ω and watch its center of mass spike—revealing spectra and time-frequency uncertainty.",
    keywords: ["fourier transform explained visually", "fourier transform winding machine interactive", "time frequency uncertainty spectrum"],
    searchAliases: ["Continuous Fourier Transform Visualizer"],
    aboutEntities: [wiki("Fourier transform", "Fourier_transform")],
  },

  // ── Volume VI: Probability & Numerical Methods ─────────────────────────────
  "6.1.1": {
    seoTitle: "Continuous PDF, CDF & Expectation Visual",
    seoDescription: "Shade probability intervals under f_X(x) while tracking F_X(x) height jumps, median cuts, and mean balance points.",
    keywords: ["PDF vs CDF interactive visualizer", "probability density cumulative distribution visual", "expectation integral"],
    searchAliases: ["PDF and CDF Explained Visually"],
    aboutEntities: [wiki("Probability density function", "Probability_density_function")],
  },
  "6.1.2": {
    seoTitle: "Bivariate Joint PDF & Covariance 3D Visual",
    seoDescription: "Orbit 3D bivariate Gaussian domes, slice conditional densities f(y | x₀), and tilt correlation ρ across covariance ellipses.",
    keywords: ["bivariate normal distribution 3D visualizer", "joint probability marginalization 3D", "covariance ellipse visual"],
    searchAliases: ["Joint Bivariate Distributions 3D"],
    aboutEntities: [wiki("Joint probability distribution", "Joint_probability_distribution")],
  },
  "6.2.1": {
    seoTitle: "Jacobi vs. Gauss-Seidel Iterative Solvers",
    seoDescription: "Trace 2D/3D cobweb convergence steps for Jacobi and Gauss-Seidel iterations and see why diagonal dominance guarantees contraction.",
    keywords: ["jacobi vs gauss seidel convergence visualizer", "iterative linear solver interactive", "spectral radius diagonal dominance"],
    searchAliases: ["Jacobi & Gauss-Seidel Visual Lab"],
    aboutEntities: [wiki("Gauss–Seidel method", "Gauss%E2%80%93Seidel_method"), wiki("Jacobi method", "Jacobi_method")],
  },
  "6.2.2": {
    seoTitle: "Bisection, Newton-Raphson & Root Finding Lab",
    seoDescription: "Compare Bisection, Regula Falsi, Fixed-Point cobwebs, and quadratic Newton-Raphson root convergence side by side.",
    keywords: ["bisection method vs newton raphson visualizer", "regula falsi fixed point iteration", "root finding algorithms interactive"],
    searchAliases: ["Transcendental Root-Finding Visualizer"],
    aboutEntities: [wiki("Root-finding algorithms", "Root-finding_algorithms")],
  },
  "6.2.3": {
    seoTitle: "Lagrange & Newton Interpolation Visualizer",
    seoDescription: "Drag interpolation nodes to build cardinal Lagrange polynomials, finite difference tables, and trigger high-degree Runge oscillations.",
    keywords: ["lagrange interpolation runge phenomenon visual", "newton divided difference table", "polynomial interpolation interactive"],
    searchAliases: ["Newton & Lagrange Interpolation Lab"],
    aboutEntities: [wiki("Lagrange polynomial", "Lagrange_polynomial"), wiki("Runge's phenomenon", "Runge%27s_phenomenon")],
  },
  "6.2.4": {
    seoTitle: "Numerical Quadrature: Trapezoidal, Simpson, RK",
    seoDescription: "Compare Trapezoidal, Simpson's 1/3, and Gauss-Legendre rules on log-log error slope plots to verify O(h²) vs. O(h⁴) convergence.",
    keywords: ["trapezoidal simpson gauss quadrature visual", "numerical integration error log-log", "simpson rule visualizer"],
    searchAliases: ["Numerical Quadrature Error Lab"],
    aboutEntities: [wiki("Numerical integration", "Numerical_integration")],
  },
  "6.2.5": {
    seoTitle: "Euler, Heun & Runge-Kutta (RK4) Visualizer",
    seoDescription: "Inspect the four weighted slope probes k₁, k₂, k₃, k₄ inside a single step h and watch RK4 hug curved ODE trajectories.",
    keywords: ["runge kutta rk4 vs euler method visualizer", "RK4 slope probes k1 k2 k3 k4", "numerical ODE solver interactive"],
    searchAliases: ["Runge-Kutta RK4 Explained Visually"],
    aboutEntities: [wiki("Runge–Kutta methods", "Runge%E2%80%93Kutta_methods")],
  },

  // ── Volume S: Interactive Statistics & Probability ─────────────────────────
  "S.1.1": {
    seoTitle: "Histograms, Binning & KDE Bias-Variance Lab",
    seoDescription: "Adjust histogram bin widths, Freedman-Diaconis rules, and KDE bandwidths h to see how binning hides or exposes data structure.",
    keywords: ["histogram bin width KDE visualizer", "kernel density estimation bandwidth", "exploratory data analysis visual"],
    searchAliases: ["Histograms and Density Curves Lab"],
    aboutEntities: [wiki("Histogram", "Histogram"), wiki("Kernel density estimation", "Kernel_density_estimation")],
  },
  "S.1.2": {
    seoTitle: "Mean, Median & Mode Outlier Seesaw Visual",
    seoDescription: "Drag an outlier along a mechanical balance beam to watch the mean chase leverage while the median resists—minimizing L₂ vs. L₁ loss.",
    keywords: ["mean vs median outlier interactive", "mean median balance beam visual", "L1 vs L2 loss optimality"],
    searchAliases: ["Mean, Median, Mode Explained Visually"],
    aboutEntities: [wiki("Mean", "Mean"), wiki("Median", "Median")],
  },
  "S.1.3": {
    seoTitle: "Variance, Bessel's n-1 Correction & Boxplots",
    seoDescription: "Understand why sample variance divides by n − 1 geometrically and inspect IQR fences, outliers, and skewness on live boxplots.",
    keywords: ["why divide by n-1 sample variance visual", "bessel correction intuition", "boxplot IQR skewness interactive"],
    searchAliases: ["Bessel's Correction & Boxplots Visual"],
    aboutEntities: [wiki("Bessel's correction", "Bessel%27s_correction"), wiki("Box plot", "Box_plot")],
  },
  "S.2.1": {
    seoTitle: "Probability Axioms, Venn & Independence Lab",
    seoDescription: "Resize overlapping event circles to test Kolmogorov axioms, inclusion-exclusion P(A∪B), and exact statistical independence P(A∩B)=P(A)P(B).",
    keywords: ["venn diagram probability independence", "kolmogorov probability axioms visual", "inclusion exclusion interactive"],
    searchAliases: ["Axiomatic Probability & Venn Areas"],
    aboutEntities: [wiki("Probability axioms", "Probability_axioms")],
  },
  "S.2.2": {
    seoTitle: "Bayes' Theorem & Conditional Probability Visual",
    seoDescription: "Watch conditioning shrink the sample space and explore Bayes' Theorem, Total Probability, and base-rate paradoxes via interactive mosaic trees.",
    keywords: ["bayes theorem explained visually", "bayes theorem interactive mosaic tree", "conditional probability base rate fallacy", "law of total probability visual"],
    searchAliases: ["Bayes' Theorem Interactive Visualizer", "Conditional Probability Tree"],
    aboutEntities: [wiki("Bayes' theorem", "Bayes%27_theorem"), wiki("Conditional probability", "Conditional_probability")],
  },
  "S.3.1": {
    seoTitle: "Discrete, Continuous & Mixed RVs (PMF/PDF/CDF)",
    seoDescription: "Compare discrete PMF spikes, smooth continuous PDFs, and mixed point-mass CDF jumps inside one unified random variable lab.",
    keywords: ["PMF PDF CDF interactive visualizer", "mixed random variable CDF jumps", "discrete vs continuous random variable"],
    searchAliases: ["PMF, PDF & CDF Explained Visually"],
    aboutEntities: [wiki("Cumulative distribution function", "Cumulative_distribution_function")],
  },
  "S.3.2": {
    seoTitle: "Expectation, MGFs & Chebyshev Inequality Lab",
    seoDescription: "Inspect moments generated by M_X(t) derivatives at t = 0, bound heavy tails with Chebyshev's inequality, and meet Cauchy's missing mean.",
    keywords: ["moment generating function intuition", "chebyshev inequality visual", "expectation variance moments"],
    searchAliases: ["Moments, MGF & Chebyshev Visual"],
    aboutEntities: [wiki("Moment-generating function", "Moment-generating_function"), wiki("Chebyshev's inequality", "Chebyshev%27s_inequality")],
  },
  "S.4.1": {
    seoTitle: "Binomial, Poisson, Geometric & Galton Board",
    seoDescription: "Drop balls down an interactive Galton Board and compare Binomial, Poisson, Geometric, Negative Binomial & Hypergeometric PMFs.",
    keywords: ["galton board interactive simulator", "binomial poisson geometric visualizer", "discrete probability distributions"],
    searchAliases: ["Discrete Distributions & Galton Board"],
    aboutEntities: [wiki("Binomial distribution", "Binomial_distribution"), wiki("Poisson distribution", "Poisson_distribution")],
  },
  "S.4.2": {
    seoTitle: "Exponential, Gamma, Weibull & Beta Visuals",
    seoDescription: "Test memoryless Exponential waiting times, Gamma arrival sums, Weibull bathtub hazards, heavy-tailed Pareto, and Beta shapes.",
    keywords: ["exponential gamma weibull beta visualizer", "continuous probability distributions interactive", "memoryless property exponential"],
    searchAliases: ["Special Continuous Distributions Lab"],
    aboutEntities: [wiki("Exponential distribution", "Exponential_distribution"), wiki("Weibull distribution", "Weibull_distribution")],
  },
  "S.4.3": {
    seoTitle: "Normal Distribution, Z-Scores & Q-Q Plots",
    seoDescription: "Shade 68-95-99.7 sigma intervals under Gaussian curves and diagnose skewness or heavy tails on interactive Normal Q-Q plots.",
    keywords: ["normal distribution z score visualizer", "Q-Q plot explained visually", "empirical rule 68 95 99.7 interactive"],
    searchAliases: ["Normal Bell Curve & Q-Q Plot Lab"],
    aboutEntities: [wiki("Normal distribution", "Normal_distribution"), wiki("Q–Q plot", "Q%E2%80%93Q_plot")],
  },
  "S.4.4": {
    seoTitle: "Reliability: Survival, Hazard & k-out-of-n Lab",
    seoDescription: "Build series chains, parallel backups, and k-out-of-n voting systems to watch survival curves R(t), hazard rates, and MTTF shift.",
    keywords: ["reliability engineering hazard rate visual", "series parallel k out of n system", "survival function MTTF"],
    searchAliases: ["System Reliability & Hazard Rate Lab"],
    aboutEntities: [wiki("Reliability engineering", "Reliability_engineering"), wiki("Failure rate", "Failure_rate")],
  },
  "S.5.1": {
    seoTitle: "Distribution of Y = g(X) Transformations Lab",
    seoDescription: "Watch nonlinear functions y = g(x) stretch, fold, and pile up probability density across monotone and multi-branch preimages.",
    keywords: ["distribution of function of random variable", "Y = g(X) jacobian CDF method visual", "change of variables probability"],
    searchAliases: ["Random Variable Transformation Visual"],
    aboutEntities: [wiki("Probability density function", "Probability_density_function#Function_of_random_variables_and_change_of_variables_in_the_probability_density_function")],
  },
  "S.5.2": {
    seoTitle: "Probability Integral Transform & Inverse CDF",
    seoDescription: "See why U = F_X(X) turns any continuous distribution flat uniform and reflect U(0,1) draws off F⁻¹(u) to simulate arbitrary laws.",
    keywords: ["probability integral transform simulation", "inverse CDF sampling interactive", "universality of the uniform"],
    searchAliases: ["Inverse Transform Sampling Visualizer"],
    aboutEntities: [wiki("Probability integral transform", "Probability_integral_transform")],
  },
  "S.6.1": {
    seoTitle: "Joint PMF/PDFs & Non-Rectangular Marginals",
    seoDescription: "Project joint mass onto x/y margins, slice conditional curves f(y | x₀), and see why triangular supports force statistical dependence.",
    keywords: ["joint PMF PDF marginal conditional visual", "non rectangular joint support dependence", "conditional density slice"],
    searchAliases: ["Joint & Marginal Distributions Lab"],
    aboutEntities: [wiki("Marginal distribution", "Marginal_distribution")],
  },
  "S.6.2": {
    seoTitle: "Covariance, Correlation & Zero-Corr Counterexample",
    seoDescription: "Test why independence implies Cov(X, Y) = 0 while circular or parabolic symmetry gives zero correlation despite total dependence.",
    keywords: ["correlation vs independence counterexample", "covariance product moments visual", "law of total expectation"],
    searchAliases: ["Zero Covariance vs Dependence Visual"],
    aboutEntities: [wiki("Covariance and correlation", "Covariance_and_correlation")],
  },
  "S.6.3": {
    seoTitle: "Bivariate Normal & Mahalanobis Ellipses (3D)",
    seoDescription: "Adjust correlation ρ in 3D to tilt Bivariate Normal ellipses, track conditional regression E[Y | x₀], and inspect Mahalanobis contours.",
    keywords: ["bivariate normal distribution 3D visual", "mahalanobis distance ellipses", "conditional regression bivariate normal"],
    searchAliases: ["Bivariate Gaussian 3D Explorer"],
    aboutEntities: [wiki("Multivariate normal distribution", "Multivariate_normal_distribution"), wiki("Mahalanobis distance", "Mahalanobis_distance")],
  },
  "S.7.1": {
    seoTitle: "2D Random-Vector Jacobian Transformations",
    seoDescription: "Map (X, Y) squares into (U, V) = g(X, Y) (like Box-Muller polar or X+Y, X/Y) and watch |det J| reweight joint probability area.",
    keywords: ["2D jacobian random variable transformation", "box muller transform visual", "bivariate transformation probability"],
    searchAliases: ["2D Random Vector Jacobian Lab"],
    aboutEntities: [wiki("Jacobian matrix and determinant", "Jacobian_matrix_and_determinant")],
  },
  "S.7.2": {
    seoTitle: "Sums of Random Variables: Convolution & MGF",
    seoDescription: "Slide f_Y(s − x) across f_X(x) to watch uniform triangles and Gamma sums emerge via convolution and MGF multiplication.",
    keywords: ["convolution of random variables visual", "sum of independent random variables", "MGF sum closure"],
    searchAliases: ["Probability Convolution Interactive"],
    aboutEntities: [wiki("Convolution of probability distributions", "Convolution_of_probability_distributions")],
  },
  "S.8.1": {
    seoTitle: "Central Limit Theorem & LLN Interactive Visual",
    seoDescription: "Draw samples from skewed, uniform, or bimodal populations and watch sample means morph into a tight Normal bell at speed 1/√n.",
    keywords: ["central limit theorem interactive simulation", "law of large numbers visualizer", "CLT sampling distribution animation"],
    searchAliases: ["Central Limit Theorem Explained Visually", "CLT Simulator Online"],
    aboutEntities: [wiki("Central limit theorem", "Central_limit_theorem"), wiki("Law of large numbers", "Law_of_large_numbers")],
  },
  "S.8.2": {
    seoTitle: "Sampling Laws: Student's t, Chi-Square & F",
    seoDescription: "Verify Cochran's theorem X̄ ⊥ S² empirically and compare heavy-tailed Student's t, χ², and Fisher's F sampling curves as df vary.",
    keywords: ["student t chi square f distribution visualizer", "cochran theorem Xbar S2 independent", "sampling distributions degrees of freedom"],
    searchAliases: ["t, Chi-Square & F Sampling Laws"],
    aboutEntities: [wiki("Student's t-distribution", "Student%27s_t-distribution"), wiki("Chi-squared distribution", "Chi-squared_distribution")],
  },
  "S.9.1": {
    seoTitle: "Maximum Likelihood (MLE) & Bias-Variance Lab",
    seoDescription: "Scrub parameter θ along the log-likelihood curve to find the MLE peak and compare MoM vs. MLE bias, variance, and MSE visually.",
    keywords: ["maximum likelihood estimation MLE explained visually", "bias variance tradeoff estimator", "method of moments vs MLE"],
    searchAliases: ["MLE & Bias-Variance Tradeoff Visual"],
    aboutEntities: [wiki("Maximum likelihood estimation", "Maximum_likelihood_estimation"), wiki("Bias–variance tradeoff", "Bias%E2%80%93variance_tradeoff")],
  },
  "S.9.2": {
    seoTitle: "Confidence Intervals Coverage Simulator",
    seoDescription: "Generate 100 repeated 95% confidence intervals for means and variances and watch ~95% capture true μ—seeing why confidence is long-run coverage.",
    keywords: ["confidence interval coverage simulation", "what does 95% confidence interval mean visually", "t vs z confidence interval"],
    searchAliases: ["Confidence Intervals Explained Visually"],
    aboutEntities: [wiki("Confidence interval", "Confidence_interval")],
  },
  "S.9.3": {
    seoTitle: "Proportion CIs: Wald vs. Wilson Score Lab",
    seoDescription: "Test extreme proportions near p = 0 or 1 to see why naive Wald intervals collapse while Wilson score intervals maintain true coverage.",
    keywords: ["wald vs wilson score confidence interval", "binomial proportion confidence interval coverage", "wilson score visual"],
    searchAliases: ["Proportion Confidence Intervals Lab"],
    aboutEntities: [wiki("Binomial proportion confidence interval", "Binomial_proportion_confidence_interval")],
  },
  "S.10.1": {
    seoTitle: "Hypothesis Testing, p-Value & Power Visual",
    seoDescription: "Slide critical thresholds on overlapping H₀/H₁ bells to balance Type I error α, Type II error β, statistical power, and p-values.",
    keywords: ["hypothesis testing p-value power visualizer", "type I and type II error interactive", "neyman pearson lemma visual", "p-value intuition"],
    searchAliases: ["p-Values & Statistical Power Explained Visually"],
    aboutEntities: [wiki("Statistical hypothesis testing", "Statistical_hypothesis_testing"), wiki("p-value", "P-value")],
  },
  "S.10.2": {
    seoTitle: "One- & Two-Sample Z, t, Paired & Welch Tests",
    seoDescription: "Compare 1-sample t, paired-difference t, pooled 2-sample t, and Welch's unequal-variance t-test interactively on live data.",
    keywords: ["paired t test vs welch t test interactive", "two sample t test visualizer", "student t test comparison"],
    searchAliases: ["Z, Student t, Paired & Welch Tests"],
    aboutEntities: [wiki("Welch's t-test", "Welch%27s_t-test"), wiki("Student's t-test", "Student%27s_t-test")],
  },
  "S.10.3": {
    seoTitle: "Variance (χ², F) & Proportion Z Hypothesis Tests",
    seoDescription: "Inspect asymmetric chi-square variance rejection tails, F-ratio process variance comparisons, and 2-sample pooled proportion Z-tests.",
    keywords: ["chi square variance test F test", "two proportion z test pooled", "variance ratio hypothesis test"],
    searchAliases: ["Variance & Proportion Tests Lab"],
    aboutEntities: [wiki("F-test of equality of variances", "F-test_of_equality_of_variances")],
  },
  "S.10.4": {
    seoTitle: "Chi-Square Tests & Simpson's Paradox Visual",
    seoDescription: "Test contingency table independence with Pearson χ² cells and flip subgroup trends to trigger Simpson's Paradox visually.",
    keywords: ["simpson's paradox explained visually", "chi square goodness of fit contingency visual", "categorical data testing"],
    searchAliases: ["Simpson's Paradox & Chi-Square Lab"],
    aboutEntities: [wiki("Simpson's paradox", "Simpson%27s_paradox"), wiki("Chi-squared test", "Chi-squared_test")],
  },
  "S.10.5": {
    seoTitle: "One-Way ANOVA Explained Visually (F-Test)",
    seoDescription: "Slide group means apart and widen within-group noise to see ANOVA split total variance into SSB (signal) vs. SSW (noise).",
    keywords: ["one way ANOVA explained visually", "between vs within group variance ANOVA", "ANOVA F test interactive"],
    searchAliases: ["ANOVA Variance Decomposition Visual"],
    aboutEntities: [wiki("Analysis of variance", "Analysis_of_variance")],
  },
  "S.11.1": {
    seoTitle: "Linear Regression Explained Visually: OLS & R²",
    seoDescription: "Drag scatter points to see squared residual boxes shrink in OLS linear regression, explore R², and load Anscombe's Quartet.",
    keywords: ["linear regression explained visually", "linear regression interactive visualization", "ordinary least squares OLS visualizer", "anscombe's quartet interactive", "R squared correlation visual"],
    searchAliases: ["Ordinary Least Squares Explained Visually", "Interactive Linear Regression Playground"],
    aboutEntities: [wiki("Linear regression", "Linear_regression"), wiki("Ordinary least squares", "Ordinary_least_squares"), wiki("Anscombe's quartet", "Anscombe%27s_quartet")],
  },
  "S.11.2": {
    seoTitle: "Multiple Regression 3D & Ridge vs Lasso Visual",
    seoDescription: "Orbit 3D regression planes for two predictors and see geometrically why Lasso's L₁ diamond zeros weights while Ridge's L₂ circle shrinks smoothly.",
    keywords: ["multiple linear regression 3D visualizer", "ridge vs lasso regression L1 L2 geometric intuition", "regularization geometry interactive"],
    searchAliases: ["Ridge vs Lasso Explained Visually", "3D Multiple Regression Plane"],
    aboutEntities: [wiki("Lasso (statistics)", "Lasso_(statistics)"), wiki("Ridge regression", "Ridge_regression")],
  },
  "S.11.3": {
    seoTitle: "Bayesian Updating (Prior to Posterior) Visual",
    seoDescription: "Slide sample size n and prior belief strength to watch Beta-Binomial priors morph into posteriors alongside live bootstrap resampling.",
    keywords: ["bayesian updating prior posterior interactive", "beta binomial conjugate prior visual", "bootstrap resampling simulator"],
    searchAliases: ["Bayesian Inference Explained Visually", "Prior Likelihood Posterior Lab"],
    aboutEntities: [wiki("Bayesian inference", "Bayesian_inference"), wiki("Bootstrapping (statistics)", "Bootstrapping_(statistics)")],
  },
};

export function getChapterSeo(resolved: ResolvedChapterContext): TopicSeoOverlay {
  const { chapter, volume, module: mod } = resolved;
  const entry = CHAPTER_SEO_MAP[chapter.id];
  if (entry) return entry;

  const cleanTitle = stripMathDelimiters(chapter.title);
  const cleanSub = stripMathDelimiters(chapter.subtitle);
  return {
    seoTitle: cleanMetadataText(`${cleanTitle} Visualized`, 50),
    seoDescription: cleanMetadataText(
      `${cleanSub} Interactive 2D/3D math visualization in ${volume.title} (${stripMathDelimiters(mod.title)}).`,
      158
    ),
    keywords: [
      cleanTitle,
      `${cleanTitle} explained visually`,
      `${cleanTitle} visualization`,
      volume.title,
      stripMathDelimiters(mod.title),
    ],
  };
}

export function getVolumeSeo(volume: VolumeMetadata): TopicSeoOverlay {
  const entry = VOLUME_SEO_MAP[volume.slug];
  if (entry) return entry;
  return {
    seoTitle: cleanMetadataText(`Vol. ${volume.volumeNumber}: ${volume.title}`, 50),
    seoDescription: cleanMetadataText(volume.description, 158),
    keywords: [volume.title, `${volume.title} visual`, "interactive math textbook"],
  };
}

export function getModuleSeo(
  volume: VolumeMetadata,
  mod: ModuleMetadata
): TopicSeoOverlay {
  const key = `${volume.slug}/${mod.slug}`;
  const entry = MODULE_SEO_MAP[key];
  if (entry) return entry;
  const cleanTitle = stripMathDelimiters(mod.title);
  return {
    seoTitle: cleanMetadataText(`${cleanTitle} (Mod. ${mod.numberLabel})`, 50),
    seoDescription: cleanMetadataText(stripMathDelimiters(mod.description), 158),
    keywords: [cleanTitle, `${cleanTitle} interactive`, volume.title],
  };
}

export function getFormulaSheetSeo(sheet: FormulaSheetDefinition): TopicSeoOverlay {
  const entry = FORMULA_SHEET_SEO_MAP[sheet.slug];
  if (entry) return entry;
  return {
    seoTitle: cleanMetadataText(sheet.shortTitle, 50),
    seoDescription: cleanMetadataText(sheet.subtitle, 158),
    keywords: [sheet.title, `${sheet.shortTitle} formula sheet`, "math formula sheet"],
  };
}
