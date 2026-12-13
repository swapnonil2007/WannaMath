import type { FormulaSheetSlug } from "@/lib/formulas/types";
import type { DoodleId } from "@/lib/doodles/catalog";

export interface DoodlePlacement {
  id: DoodleId;
  whisper?: string;
}

const VOLUME_MASCOTS: Record<string, DoodlePlacement> = {
  "single-variable-calculus": {
    id: "graph",
    whisper: "Zoom in until curves look straight",
  },
  "linear-algebra": {
    id: "percel-box",
    whisper: "Matrices stretch space & volume",
  },
  "multivariable-calculus": {
    id: "chilling-planet",
    whisper: "Contour lines wrap every surface",
  },
  "differential-equations": {
    id: "whistiling-music",
    whisper: "Oscillations, waves & resonance",
  },
  "transforms-complex-analysis": {
    id: "ufo",
    whisper: "Warp ODEs into the s-plane",
  },
  "probability-numerical-methods": {
    id: "compass",
    whisper: "Converge step by careful step",
  },
  statistics: {
    id: "stat",
    whisper: "Plot the data before averaging",
  },
};

const VOLUME_BOTANICALS: Record<string, DoodleId> = {
  "single-variable-calculus": "blue-flower",
  "linear-algebra": "leaf",
  "multivariable-calculus": "green-bush",
  "differential-equations": "small-flower",
  "transforms-complex-analysis": "plant-vase",
  "probability-numerical-methods": "plant",
  statistics: "tall-vase-plant",
};

const MODULE_DOODLES: Record<string, DoodlePlacement> = {
  "single-variable-calculus/limits-continuity": {
    id: "bear-catching-fish",
    whisper: "Approaching the hole without touching",
  },
  "single-variable-calculus/differential-calculus": {
    id: "girl-on-a-sketboard",
    whisper: "Instantaneous slope along the curve",
  },
  "single-variable-calculus/integral-calculus": {
    id: "books",
    whisper: "Stacking slices into total area",
  },
  "single-variable-calculus/infinite-series": {
    id: "turtoise",
    whisper: "Infinite steps still reach a finite sum!",
  },
  "linear-algebra/vectors-subspaces": {
    id: "hand-holding-pencil",
    whisper: "Spanning spaces with basis arrows",
  },
  "linear-algebra/linear-transformations": {
    id: "cat-drawing-a-rat",
    whisper: "Grids warp cleanly under matrices",
  },
  "linear-algebra/eigen-systems-svd": {
    id: "chess-pawn",
    whisper: "Eigenvectors keep their direction",
  },
  "multivariable-calculus/differential-calculus": {
    id: "chilling-planet",
    whisper: "Climbing 3D surfaces along gradients",
  },
  "multivariable-calculus/integral-calculus": {
    id: "percel-box",
    whisper: "dV = dx dy dz volume elements",
  },
  "multivariable-calculus/vector-calculus": {
    id: "sailing-ship",
    whisper: "Circulation, wind fields & flux",
  },
  "differential-equations/first-order-odes": {
    id: "man-on-a-cycle",
    whisper: "Riding tangent arrows through slope fields",
  },
  "differential-equations/second-order-oscillations": {
    id: "drums",
    whisper: "Damping, beats & natural frequencies",
  },
  "differential-equations/phase-plane-systems": {
    id: "butterfly",
    whisper: "Orbits, spirals & saddle portraits",
  },
  "differential-equations/partial-differential-equations": {
    id: "music-note-stand",
    whisper: "Standing waves & heat diffusion",
  },
  "transforms-complex-analysis/complex-functions-conformal": {
    id: "fish-in-fish-jar",
    whisper: "Harmonic & angle-preserving maps",
  },
  "transforms-complex-analysis/contour-integration": {
    id: "honey-bee",
    whisper: "Buzzing closed loops around poles",
  },
  "transforms-complex-analysis/laplace-transforms": {
    id: "ufo",
    whisper: "Lifting time ODEs into the s-plane",
  },
  "transforms-complex-analysis/fourier-analysis": {
    id: "fox-with-headphones",
    whisper: "Decomposing signals into frequencies",
  },
  "probability-numerical-methods/probability-distributions": {
    id: "dice",
    whisper: "Densities, moments & covariance",
  },
  "probability-numerical-methods/numerical-methods": {
    id: "alarm-clock",
    whisper: "Fast iterations, tight error bounds",
  },
  "statistics/exploratory-data-analysis": {
    id: "stat",
    whisper: "Look at the distribution before summarizing",
  },
  "statistics/probability-axioms-bayes": {
    id: "key-opens-lock",
    whisper: "Bayes' rule unlocks updated odds",
  },
  "statistics/random-variables-moments": {
    id: "koala-with-a-ballon",
    whisper: "Expectation, variance & MGF tails",
  },
  "statistics/special-distributions-reliability": {
    id: "halp-battery",
    whisper: "Poisson arrivals & survival lifetimes",
  },
  "statistics/functions-of-random-variables": {
    id: "roller-skating",
    whisper: "Transforming random variables smoothly",
  },
  "statistics/joint-distributions": {
    id: "fish",
    whisper: "Marginal & conditional slices together",
  },
  "statistics/transformations-sums-rvs": {
    id: "pickup-truck",
    whisper: "Convolutions & 2D Jacobians",
  },
  "statistics/sampling-distributions-clt": {
    id: "dog-with-birthday-cap",
    whisper: "Sample means converge to the bell curve!",
  },
  "statistics/estimation-confidence-intervals": {
    id: "mr-rabbit",
    whisper: "Tracking unknown parameters with CIs",
  },
  "statistics/hypothesis-testing-anova": {
    id: "scientist",
    whisper: "Weighing signal against random noise",
  },
  "statistics/regression-bayesian-modeling": {
    id: "llama",
    whisper: "Fitting lines, penalties & posteriors",
  },
};

const CHAPTER_HERO_OVERRIDES: Record<string, DoodlePlacement> = {
  limits: {
    id: "a-guy-looking-right",
    whisper: "Peek from the left and right!",
  },
  "epsilon-delta-limits": {
    id: "bear-catching-fish",
    whisper: "Trap f(x) inside the epsilon corridor",
  },
  "continuity-ivt": {
    id: "birds",
    whisper: "Crossing without lifting the pen",
  },
  "secant-tangent-homotopy": {
    id: "girl-on-a-sketboard",
    whisper: "Shrink h until secant locks into tangent",
  },
  "taylor-polynomials-curvature": {
    id: "sketch",
    whisper: "Matching slope and curvature locally",
  },
  "mean-value-theorems": {
    id: "compass",
    whisper: "Three theorems sharing one chord idea",
  },
  "sequences-partial-sums": {
    id: "turtoise",
    whisper: "Zeno's tortoise catches the limit!",
  },
  "four-fundamental-subspaces": {
    id: "chess-pawn",
    whisper: "Orthogonal complements meet at 90 degrees",
  },
  "matrix-transformations-2d-3d": {
    id: "cat-drawing-a-rat",
    whisper: "Transform the entire coordinate grid",
  },
  "singular-value-decomposition": {
    id: "percel-box",
    whisper: "Rotate, stretch along axes, rotate",
  },
  "lagrange-multipliers": {
    id: "exclamation-mark",
    whisper: "Parallel gradients mark constrained peaks!",
  },
  "double-integrals": {
    id: "percel-box",
    whisper: "Stack Riemann columns over the xy-domain",
  },
  "gradient-of-scalar-fields": {
    id: "chick-on-a-giraffe",
    whisper: "Points straight uphill on the surface",
  },
  "vector-fields-divergence-curl": {
    id: "whistiling-music",
    whisper: "Sources, sinks & local paddlewheel spin",
  },
  "line-integrals-work": {
    id: "man-on-a-cycle",
    whisper: "Total work along the curve",
  },
  "stokes-theorem": {
    id: "sailing-ship",
    whisper: "Boundary circulation = surface curl flux",
  },
  "damped-harmonic-oscillators": {
    id: "thrumpet",
    whisper: "Underdamped, critical & overdamped decay",
  },
  "forced-oscillations-resonance": {
    id: "drums",
    whisper: "Match natural frequency -> resonance!",
  },
  "wave-equation-normal-modes": {
    id: "guitar",
    whisper: "Harmonic modes on a vibrating string",
  },
  "fourier-series-gibbs": {
    id: "bird-singing",
    whisper: "Pure sine harmonics rebuild square waves",
  },
  "fourier-transform-spectra": {
    id: "fox-with-headphones",
    whisper: "Winding signals to uncover frequencies",
  },
  "central-tendency-mean-median-mode": {
    id: "chick-on-a-giraffe",
    whisper: "One tall outlier pulls the mean!",
  },
  "conditional-multiplication-total-probability-bayes": {
    id: "key-opens-lock",
    whisper: "Flip P(A|B) with base rates",
  },
  "hypothesis-testing-power-neyman-pearson": {
    id: "stressed-bird",
    whisper: "Balance alpha error against power!",
  },
  "bayesian-updating-bootstrap-mcmc": {
    id: "cat-confused",
    whisper: "Prior beliefs meet fresh data",
  },
};

const MODULE_ROTATION_POOLS: Record<string, DoodleId[]> = {
  "single-variable-calculus/limits-continuity": [
    "a-guy-looking-right",
    "bear-catching-fish",
    "birds",
  ],
  "single-variable-calculus/differential-calculus": [
    "girl-on-a-sketboard",
    "hand-holding-pencil",
    "sketch",
    "ideaaaa",
  ],
  "single-variable-calculus/integral-calculus": [
    "books",
    "percel-box",
    "feather-quill",
  ],
  "single-variable-calculus/infinite-series": [
    "turtoise",
    "baloon",
    "alarm-clock",
  ],
  "linear-algebra/vectors-subspaces": [
    "hand-holding-pencil",
    "compass",
    "little-elephant",
  ],
  "linear-algebra/linear-transformations": [
    "cat-drawing-a-rat",
    "percel-box",
    "butterfly",
  ],
  "linear-algebra/eigen-systems-svd": [
    "chess-pawn",
    "ideaaaa",
    "graph",
  ],
  "multivariable-calculus/differential-calculus": [
    "chilling-planet",
    "confused",
    "exclamation-mark",
    "man-demonstrating-facing-right",
  ],
  "multivariable-calculus/integral-calculus": [
    "percel-box",
    "books",
    "compass",
  ],
  "multivariable-calculus/vector-calculus": [
    "sailing-ship",
    "whistiling-music",
    "man-on-a-cycle",
  ],
  "differential-equations/first-order-odes": [
    "man-on-a-cycle",
    "compass",
    "sailing-ship",
  ],
  "differential-equations/second-order-oscillations": [
    "thrumpet",
    "drums",
    "guitar",
  ],
  "differential-equations/phase-plane-systems": [
    "butterfly",
    "birds",
    "chilling-planet",
  ],
  "differential-equations/partial-differential-equations": [
    "music-note-stand",
    "guitar",
    "bird-singing",
  ],
  "transforms-complex-analysis/complex-functions-conformal": [
    "fish-in-fish-jar",
    "butterfly",
    "chilling-planet",
  ],
  "transforms-complex-analysis/contour-integration": [
    "honey-bee",
    "compass",
    "birds",
  ],
  "transforms-complex-analysis/laplace-transforms": [
    "ufo",
    "laptop-1",
    "ideaaaa",
  ],
  "transforms-complex-analysis/fourier-analysis": [
    "bird-singing",
    "fox-with-headphones",
    "man-listening-to-music",
  ],
  "probability-numerical-methods/probability-distributions": [
    "dice",
    "stat",
    "fish",
  ],
  "probability-numerical-methods/numerical-methods": [
    "alarm-clock",
    "laptop-1",
    "graph",
  ],
  "statistics/exploratory-data-analysis": [
    "stat",
    "chick-on-a-giraffe",
    "exam-paper",
  ],
  "statistics/probability-axioms-bayes": [
    "key-opens-lock",
    "dice",
    "ideaaaa",
  ],
  "statistics/random-variables-moments": [
    "koala-with-a-ballon",
    "baloon",
    "dice",
  ],
  "statistics/special-distributions-reliability": [
    "halp-battery",
    "alarm-clock",
    "construction-sign",
  ],
  "statistics/functions-of-random-variables": [
    "roller-skating",
    "cat-drawing-a-rat",
    "little-elephant",
  ],
  "statistics/joint-distributions": [
    "fish",
    "butterfly",
    "stat",
  ],
  "statistics/transformations-sums-rvs": [
    "pickup-truck",
    "dice",
    "truck",
  ],
  "statistics/sampling-distributions-clt": [
    "dog-with-birthday-cap",
    "stat",
    "baloon",
  ],
  "statistics/estimation-confidence-intervals": [
    "mr-rabbit",
    "compass",
    "scientist",
  ],
  "statistics/hypothesis-testing-anova": [
    "stressed-bird",
    "scientist",
    "exclamation-mark",
  ],
  "statistics/regression-bayesian-modeling": [
    "llama",
    "cat-confused",
    "graph",
  ],
};

const CHAPTER_CLOSING_POOL: DoodleId[] = [
  "another-coffee-mug",
  "coffee-cup",
  "birds",
  "blue-flower",
  "small-flower",
  "leaf",
  "plant",
  "plant-vase",
  "tall-vase-plant",
  "green-bush",
  "baloon",
  "ladybug",
  "dog",
  "black-n-white-cat",
  "dog-with-a-ball",
  "pencil",
  "feather-quill",
  "envelop",
  "exercise",
  "chilling",
  "man-listening-to-music",
  "random-uncle",
  "man-giving-flowers-from-a-smartphone",
  "truck",
  "construction-sign",
  "sun-clouds-birds",
];

const FORMULA_SHEET_DOODLES: Record<FormulaSheetSlug, DoodlePlacement> = {
  limits: {
    id: "a-guy-looking-right",
    whisper: "Indeterminate forms & standard limits",
  },
  derivatives: {
    id: "graph",
    whisper: "Slopes, rules & MVT checkpoints",
  },
  "taylor-expansions": {
    id: "sketch",
    whisper: "Series coefficients & radii of convergence",
  },
  integrals: {
    id: "books",
    whisper: "Antiderivatives, IBP & solids",
  },
  "linear-algebra-spaces-systems": {
    id: "hand-holding-pencil",
    whisper: "Bases, rank-nullity & row reduction",
  },
  "linear-algebra-eigen-decompositions": {
    id: "chess-pawn",
    whisper: "Eigenvalues, spectral forms & SVD",
  },
  "multivariable-derivatives": {
    id: "chilling-planet",
    whisper: "Partials, Euler's theorem & Hessians",
  },
  "ode-methods": {
    id: "man-on-a-cycle",
    whisper: "Integrating factors & D-operator shortcuts",
  },
  "multiple-integrals-jacobians": {
    id: "percel-box",
    whisper: "Polar, cylindrical, spherical & J",
  },
  "convergence-gamma-beta": {
    id: "turtoise",
    whisper: "Series tests, Gamma & Beta identities",
  },
  "vector-calculus": {
    id: "sailing-ship",
    whisper: "Del identities, Green, Stokes & Gauss",
  },
  "differential-equations-odes": {
    id: "drums",
    whisper: "Exact ODEs, Wronskians & Frobenius",
  },
  "dynamical-systems-pdes": {
    id: "butterfly",
    whisper: "Phase portraits, Heat & Wave PDEs",
  },
  "complex-analysis": {
    id: "fish-in-fish-jar",
    whisper: "Cauchy-Riemann, Laurent & residues",
  },
  "laplace-fourier-transforms": {
    id: "fox-with-headphones",
    whisper: "s-plane pairs & Fourier transforms",
  },
  "probability-distributions": {
    id: "dice",
    whisper: "PDFs, CDFs, hazards & bivariate slices",
  },
  "numerical-analysis": {
    id: "alarm-clock",
    whisper: "Bracketing, Newton, Simpson & RK4",
  },
  "statistics-descriptive-probability": {
    id: "stat",
    whisper: "EDA summaries, Bessel & Bayes",
  },
  "statistics-distributions-transforms": {
    id: "koala-with-a-ballon",
    whisper: "MGFs, reliability & Y = g(X)",
  },
  "statistics-sampling-estimation": {
    id: "dog-with-birthday-cap",
    whisper: "CLT, Cochran, MLE & CIs",
  },
  "statistics-inference-anova": {
    id: "scientist",
    whisper: "Power, Welch t, chi-square & ANOVA",
  },
  "statistics-regression-bayesian": {
    id: "llama",
    whisper: "OLS, Ridge/Lasso & conjugate priors",
  },
};

export function getVolumeMascot(volumeSlug: string): DoodlePlacement {
  return (
    VOLUME_MASCOTS[volumeSlug] ?? {
      id: "books",
      whisper: "Explore every module",
    }
  );
}

export function getVolumeBotanical(volumeSlug: string): DoodleId {
  return VOLUME_BOTANICALS[volumeSlug] ?? "leaf";
}

export function getModuleDoodle(
  volumeSlug: string,
  moduleSlug: string
): DoodlePlacement {
  return (
    MODULE_DOODLES[`${volumeSlug}/${moduleSlug}`] ?? getVolumeMascot(volumeSlug)
  );
}

export function getChapterHeroDoodle(
  volumeSlug: string,
  moduleSlug: string,
  chapterSlug: string,
  chapterIndex: number
): DoodlePlacement {
  const override = CHAPTER_HERO_OVERRIDES[chapterSlug];
  if (override) {
    return override;
  }
  const pool = MODULE_ROTATION_POOLS[`${volumeSlug}/${moduleSlug}`];
  if (pool && pool.length > 0) {
    const id = pool[Math.abs(chapterIndex) % pool.length];
    return { id };
  }
  return getModuleDoodle(volumeSlug, moduleSlug);
}

export function getChapterClosingDoodle(chapterId: string): DoodleId {
  let hash = 0;
  for (let i = 0; i < chapterId.length; i++) {
    hash = (hash * 31 + chapterId.charCodeAt(i)) >>> 0;
  }
  return CHAPTER_CLOSING_POOL[hash % CHAPTER_CLOSING_POOL.length];
}

export function getChapterHeroBadgeDoodle(
  volumeSlug: string,
  moduleSlug: string,
  excludeId: DoodleId
): DoodlePlacement {
  const modDoodle = getModuleDoodle(volumeSlug, moduleSlug);
  if (modDoodle.id !== excludeId) {
    return modDoodle;
  }
  const volDoodle = getVolumeMascot(volumeSlug);
  if (volDoodle.id !== excludeId) {
    return volDoodle;
  }
  const pool = MODULE_ROTATION_POOLS[`${volumeSlug}/${moduleSlug}`] ?? [];
  const alt = pool.find((id) => id !== excludeId);
  return { id: alt ?? (excludeId === "butterfly" ? "compass" : "butterfly") };
}

export function getFormulaSheetDoodle(
  slug: FormulaSheetSlug
): DoodlePlacement {
  return FORMULA_SHEET_DOODLES[slug];
}
