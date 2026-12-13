export type FormulaVolumeId =
  | "vol-1"
  | "vol-2"
  | "vol-3"
  | "vol-4"
  | "vol-5"
  | "vol-6"
  | "vol-s";

export type FormulaSheetSlug =
  | "limits"
  | "derivatives"
  | "taylor-expansions"
  | "integrals"
  | "linear-algebra-spaces-systems"
  | "linear-algebra-eigen-decompositions"
  | "multivariable-derivatives"
  | "ode-methods"
  | "multiple-integrals-jacobians"
  | "convergence-gamma-beta"
  | "vector-calculus"
  | "differential-equations-odes"
  | "dynamical-systems-pdes"
  | "complex-analysis"
  | "laplace-fourier-transforms"
  | "probability-distributions"
  | "numerical-analysis"
  | "statistics-descriptive-probability"
  | "statistics-distributions-transforms"
  | "statistics-sampling-estimation"
  | "statistics-inference-anova"
  | "statistics-regression-bayesian";

export interface FormulaEntry {
  label?: string;
  latex: string;
  /** Explicit domain, parameter, or rigor condition (supports inline $...$ via MathRichText) */
  condition?: string;
  /** Optional concise conceptual or accuracy note (supports inline $...$ via MathRichText) */
  note?: string;
}

export interface FormulaWorkedExample {
  title: string;
  stepsLatex: string[];
  takeaway?: string;
}

export interface FormulaTable {
  title: string;
  headers: string[];
  /** Each row contains cell strings; cells using $...$ render KaTeX via MathRichText */
  rows: string[][];
}

export interface FormulaSection {
  id: string;
  title: string;
  accentHex: string;
  intro?: string;
  formulas?: FormulaEntry[];
  examples?: FormulaWorkedExample[];
  table?: FormulaTable;
  bulletNotes?: string[];
}

export interface FormulaSheetDefinition {
  slug: FormulaSheetSlug;
  volumeId: FormulaVolumeId;
  volumeLabel: string;
  previewLatex: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  badge: string;
  accentHex: string;
  backChapterRoute: string;
  backChapterLabel: string;
  relatedSlugs: FormulaSheetSlug[];
  sections: FormulaSection[];
  accuracyNotes?: string[];
}
