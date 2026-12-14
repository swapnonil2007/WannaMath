import type {
  FormulaSheetDefinition,
  FormulaSheetSlug,
  FormulaVolumeId,
} from "./types";
import { LIMITS_FORMULA_SHEET } from "./limits";
import { DERIVATIVES_FORMULA_SHEET } from "./derivatives";
import { TAYLOR_FORMULA_SHEET } from "./taylorExpansions";
import { INTEGRALS_FORMULA_SHEET } from "./integrals";
import { LINEAR_ALGEBRA_SPACES_SYSTEMS_SHEET } from "./linearAlgebraSpacesSystems";
import { LINEAR_ALGEBRA_EIGEN_DECOMPOSITIONS_SHEET } from "./linearAlgebraEigenDecompositions";
import { MULTIVARIABLE_DERIVATIVES_FORMULA_SHEET } from "./multivariableDerivatives";
import { ODE_METHODS_FORMULA_SHEET } from "./odeMethods";
import { MULTIPLE_INTEGRALS_FORMULA_SHEET } from "./multipleIntegralsJacobians";
import { CONVERGENCE_GAMMA_BETA_FORMULA_SHEET } from "./convergenceGammaBeta";
import { VECTOR_CALCULUS_FORMULA_SHEET } from "./vectorCalculus";
import { DIFFERENTIAL_EQUATIONS_ODES_SHEET } from "./differentialEquationsOdes";
import { DYNAMICAL_SYSTEMS_PDES_SHEET } from "./dynamicalSystemsPdes";
import { COMPLEX_ANALYSIS_FORMULA_SHEET } from "./complexAnalysis";
import { LAPLACE_FOURIER_FORMULA_SHEET } from "./laplaceFourierTransforms";
import { PROBABILITY_DISTRIBUTIONS_FORMULA_SHEET } from "./probabilityDistributions";
import { NUMERICAL_ANALYSIS_FORMULA_SHEET } from "./numericalAnalysis";
import { STATISTICS_DESCRIPTIVE_PROBABILITY_SHEET } from "./statisticsDescriptiveProbability";
import { STATISTICS_DISTRIBUTIONS_TRANSFORMS_SHEET } from "./statisticsDistributionsTransforms";
import { STATISTICS_SAMPLING_ESTIMATION_SHEET } from "./statisticsSamplingEstimation";
import { STATISTICS_INFERENCE_ANOVA_SHEET } from "./statisticsInferenceAnova";
import { STATISTICS_REGRESSION_BAYESIAN_SHEET } from "./statisticsRegressionBayesian";

export type {
  FormulaVolumeId,
  FormulaSheetSlug,
  FormulaEntry,
  FormulaWorkedExample,
  FormulaTable,
  FormulaSection,
  FormulaSheetDefinition,
} from "./types";

export const ALL_FORMULA_SHEETS: FormulaSheetDefinition[] = [
  LIMITS_FORMULA_SHEET,
  DERIVATIVES_FORMULA_SHEET,
  TAYLOR_FORMULA_SHEET,
  INTEGRALS_FORMULA_SHEET,
  LINEAR_ALGEBRA_SPACES_SYSTEMS_SHEET,
  LINEAR_ALGEBRA_EIGEN_DECOMPOSITIONS_SHEET,
  MULTIVARIABLE_DERIVATIVES_FORMULA_SHEET,
  ODE_METHODS_FORMULA_SHEET,
  MULTIPLE_INTEGRALS_FORMULA_SHEET,
  CONVERGENCE_GAMMA_BETA_FORMULA_SHEET,
  VECTOR_CALCULUS_FORMULA_SHEET,
  DIFFERENTIAL_EQUATIONS_ODES_SHEET,
  DYNAMICAL_SYSTEMS_PDES_SHEET,
  COMPLEX_ANALYSIS_FORMULA_SHEET,
  LAPLACE_FOURIER_FORMULA_SHEET,
  PROBABILITY_DISTRIBUTIONS_FORMULA_SHEET,
  NUMERICAL_ANALYSIS_FORMULA_SHEET,
  STATISTICS_DESCRIPTIVE_PROBABILITY_SHEET,
  STATISTICS_DISTRIBUTIONS_TRANSFORMS_SHEET,
  STATISTICS_SAMPLING_ESTIMATION_SHEET,
  STATISTICS_INFERENCE_ANOVA_SHEET,
  STATISTICS_REGRESSION_BAYESIAN_SHEET,
];

export function getAllFormulaSheets(): FormulaSheetDefinition[] {
  return ALL_FORMULA_SHEETS;
}

export function getFormulaSheetsByVolume(
  volumeId: FormulaVolumeId
): FormulaSheetDefinition[] {
  return ALL_FORMULA_SHEETS.filter((sheet) => sheet.volumeId === volumeId);
}

export function getFormulaSheetBySlug(
  slug: string
): FormulaSheetDefinition | undefined {
  return ALL_FORMULA_SHEETS.find((sheet) => sheet.slug === slug);
}

export function isValidFormulaSheetSlug(
  slug: string
): slug is FormulaSheetSlug {
  return ALL_FORMULA_SHEETS.some((sheet) => sheet.slug === slug);
}
