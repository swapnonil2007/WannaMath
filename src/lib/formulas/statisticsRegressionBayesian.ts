import type { FormulaSheetDefinition } from "./types";

export const STATISTICS_REGRESSION_BAYESIAN_SHEET: FormulaSheetDefinition = {
  slug: "statistics-regression-bayesian",
  volumeId: "vol-s",
  volumeLabel: "Volume S: Interactive Statistics",
  previewLatex:
    "\\hat{\\boldsymbol{\\beta}} = (X^T X)^{-1} X^T \\mathbf{y}, \\qquad \\min_{\\boldsymbol{\\beta}}\\|\\mathbf{y}-X\\boldsymbol{\\beta}\\|_2^2 + \\lambda\\|\\boldsymbol{\\beta}\\|_p^p, \\qquad p(\\theta\\mid D) \\propto L(\\theta; D)\\,p(\\theta)",
  title: "OLS Regression, Regularization (Ridge/Lasso), Bayesian Updating & Bootstrap",
  shortTitle: "Regression, Regularization & Bayes",
  subtitle:
    "Pearson correlation, Simple OLS normal equations and R², Confidence vs. Prediction bands, Multiple Linear Regression (XᵀX)⁻¹Xᵀy, Ridge (L₂) vs. Lasso (L₁) shrinkage geometry, Beta–Binomial conjugate updating, and Nonparametric Bootstrap.",
  badge: "FORMULA SHEET • MODULE S.6",
  accentHex: "#029091",
  backChapterRoute:
    "/statistics/regression-bayesian-advanced/correlation-ols-linear-regression",
  backChapterLabel:
    "Back to Ch. S.6.1: Correlation (r), OLS Linear Regression & Anscombe's Quartet",
  relatedSlugs: [
    "statistics-inference-anova",
    "statistics-descriptive-probability",
    "linear-algebra-spaces-systems",
  ],
  accuracyNotes: [
    "Anscombe's Quartet Warning: Correlation $r$ and $R^2$ measure ONLY linear association; nonlinear curves, single high-leverage outliers, and bimodal clusters can match identical $r$ and OLS slopes, making residual plots non-negotiable.",
    "Standardize Before Applying Ridge or Lasso: Penalizing $\\lambda \\|\\boldsymbol{\\beta}\\|_p^p$ depends on feature scale (e.g., meters vs. millimeters), so always center and standardize predictors to unit variance before tuning $\\lambda$.",
    "Credible Intervals vs. Confidence Intervals: A Bayesian $95\\%$ credible interval literally satisfies $P(\\theta \\in [a,b] \\mid D) = 0.95$ conditional on prior + data, whereas frequentist confidence intervals refer to repeated sampling coverage.",
    "Bootstrap Resampling Assumptions: Efron's nonparametric bootstrap assumes the sample is representative and independent; it cannot repair biased sampling or capture extreme heavy tails in tiny samples ($n < 10$).",
  ],
  sections: [
    {
      id: "correlation-ols-simple",
      title: "1. Pearson Correlation, Simple OLS & Uncertainty Bands",
      accentHex: "#029091",
      formulas: [
        {
          label: "Pearson Correlation r & OLS Slope / Intercept",
          latex:
            "r = \\frac{\\sum (x_i-\\bar{x})(y_i-\\bar{y})}{\\sqrt{\\sum(x_i-\\bar{x})^2\\sum(y_i-\\bar{y})^2}}, \\qquad b_1 = \\frac{S_{xy}}{S_{xx}} = r\\frac{s_y}{s_x}, \\qquad b_0 = \\bar{y} - b_1\\bar{x}",
        },
        {
          label: "Coefficient of Determination R² & Sum-of-Squares Partition",
          latex:
            "\\text{SST} = \\text{SSR} + \\text{SSE}, \\qquad R^2 = 1 - \\frac{\\text{SSE}}{\\text{SST}} = \\frac{\\text{SSR}}{\\text{SST}} = r^2 \\quad (\\text{for simple OLS})",
        },
        {
          label: "Mean-Response Confidence Band vs. Individual Prediction Interval",
          latex:
            "\\hat{y}_0 \\pm t_{\\alpha/2,\\, n-2}\\, s_e\\sqrt{\\frac{1}{n} + \\frac{(x_0 - \\bar{x})^2}{S_{xx}}} \\quad (\\text{CI}), \\qquad \\hat{y}_0 \\pm t_{\\alpha/2,\\, n-2}\\, s_e\\sqrt{1 + \\frac{1}{n} + \\frac{(x_0 - \\bar{x})^2}{S_{xx}}} \\quad (\\text{PI})",
          note: "Here $s_e = \\sqrt{\\text{SSE}/(n-2)}$; the extra $+1$ accounts for fresh observation noise $\\varepsilon_{\\text{new}}$, making Prediction Intervals permanently wider than mean bands.",
        },
      ],
    },
    {
      id: "multiple-regression-regularization",
      title: "2. Multiple Linear Regression, Diagnostics & Ridge / Lasso Geometry",
      accentHex: "#D35323",
      formulas: [
        {
          label: "Matrix Normal Equations & Orthogonal Hat Projection",
          latex:
            "\\hat{\\boldsymbol{\\beta}}_{\\text{OLS}} = (X^T X)^{-1} X^T \\mathbf{y}, \\qquad \\hat{\\mathbf{y}} = H\\mathbf{y}, \\qquad H = X(X^T X)^{-1} X^T",
          condition:
            "Each column residual vector $\\mathbf{e} = (I - H)\\mathbf{y}$ sits strictly orthogonal to $\\operatorname{Col}(X)$: $X^T\\mathbf{e} = \\mathbf{0}$.",
        },
        {
          label: "Adjusted R² & Variance Inflation Factor (Multicollinearity)",
          latex:
            "R^2_{\\text{adj}} = 1 - \\frac{\\text{SSE}/(n - p - 1)}{\\text{SST}/(n - 1)}, \\qquad \\text{VIF}_j = \\frac{1}{1 - R_j^2}",
        },
      ],
      table: {
        title: "Comparison of OLS, Ridge (L₂) & Lasso (L₁) Regression",
        headers: ["Method", "Objective Function", "Constraint Geometry", "Key Property"],
        rows: [
          ["OLS ($\\lambda = 0$)", "$\\min_{\\boldsymbol{\\beta}}\\|\\mathbf{y} - X\\boldsymbol{\\beta}\\|_2^2$", "Unconstrained projection", "Unbiased if full rank; explodes under collinearity"],
          ["Ridge ($L_2$)", "$\\|\\mathbf{y} - X\\boldsymbol{\\beta}\\|_2^2 + \\lambda\\|\\boldsymbol{\\beta}\\|_2^2$", "Smooth ball / circle $\\sum \\beta_j^2 \\le t$", "Closed form $(X^T X + \\lambda I)^{-1}X^T\\mathbf{y}$; shrinks all weights smoothly"],
          ["Lasso ($L_1$)", "$\\|\\mathbf{y} - X\\boldsymbol{\\beta}\\|_2^2 + \\lambda\\|\\boldsymbol{\\beta}\\|_1$", "Sharp diamond $\\sum |\\beta_j| \\le t$", "RSS ellipses hit corners on axes $\\implies$ exact sparse zeros $\\beta_j = 0$"],
        ],
      },
    },
    {
      id: "bayesian-conjugate-bootstrap",
      title: "3. Bayesian Conjugate Updating & Nonparametric Bootstrap",
      accentHex: "#96B898",
      formulas: [
        {
          label: "Continuous Bayes' Rule & Posterior Proportionality",
          latex:
            "p(\\theta \\mid D) = \\frac{p(D \\mid \\theta)\\,p(\\theta)}{\\int p(D \\mid \\vartheta)\\,p(\\vartheta)\\,d\\vartheta} \\propto L(\\theta; D)\\,p(\\theta)",
        },
        {
          label: "Beta–Binomial Conjugate Updating & Precision Shrinkage",
          latex:
            "\\theta \\sim \\operatorname{Beta}(\\alpha_0, \\beta_0),\\; k \\text{ hits in } n \\implies \\theta \\mid D \\sim \\operatorname{Beta}(\\alpha_0 + k,\\; \\beta_0 + n - k), \\qquad \\mathbb{E}[\\theta \\mid D] = \\frac{\\alpha_0 + k}{\\alpha_0 + \\beta_0 + n}",
          note: "Posterior mean is a convex weighted blend of prior mean $\\alpha_0/(\\alpha_0+\\beta_0)$ and MLE $k/n$; as $n \\to \\infty$, the data dominates.",
        },
        {
          label: "Normal–Normal Updating & Nonparametric Bootstrap Resampling",
          latex:
            "\\mu_{\\text{post}} = \\frac{\\mu_0/\\tau_0^2 + n\\bar{x}/\\sigma^2}{1/\\tau_0^2 + n/\\sigma^2}, \\qquad \\text{SE}_{\\text{boot}} = \\sqrt{\\frac{1}{B-1}\\sum_{b=1}^{B}(\\hat{\\theta}^*_b - \\bar{\\theta}^*)^2}, \\qquad \\text{CI}_{\\text{pct}} = \\bigl[\\hat{\\theta}^*_{(\\alpha/2)},\\; \\hat{\\theta}^*_{(1-\\alpha/2)}\\bigr]",
        },
      ],
    },
  ],
};
