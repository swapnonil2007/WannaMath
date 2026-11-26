import type { FormulaSheetDefinition } from "./types";

export const STATISTICS_INFERENCE_ANOVA_SHEET: FormulaSheetDefinition = {
  slug: "statistics-inference-anova",
  volumeId: "vol-s",
  volumeLabel: "Volume S: Interactive Statistics",
  previewLatex:
    "\\bar{x} \\pm t_{\\alpha/2,\\,n-1}\\frac{s}{\\sqrt{n}}, \\qquad \\chi^2 = \\sum\\frac{(O - E)^2}{E}, \\qquad F = \\frac{\\text{SSB}/(k-1)}{\\text{SSW}/(N-k)}",
  title: "Statistical Inference, Hypothesis Testing, Chi-Square & ANOVA",
  shortTitle: "Inference, Testing & ANOVA",
  subtitle:
    "Maximum Likelihood Estimation (MLE), Bias–Variance MSE decomposition, Z vs. Student's t confidence intervals, p-values and Statistical Power, Paired vs. Welch's two-sample t-tests, Chi-Square tables, and One-Way ANOVA.",
  badge: "FORMULA SHEET • MODULES S.4–S.5",
  accentHex: "#D35323",
  backChapterRoute:
    "/statistics/statistical-inference/point-estimation-mle-bias-variance",
  backChapterLabel:
    "Back to Ch. S.4.1: Point Estimation, MLE & Bias–Variance Tradeoff",
  relatedSlugs: [
    "statistics-descriptive-probability",
    "statistics-regression-bayesian",
    "probability-distributions",
  ],
  accuracyNotes: [
    "Frequentist Confidence Interval Meaning: Fixed $\\mu$ is NOT random—a $95\\%$ confidence interval means $95\\%$ of independently generated random intervals $\\bar{X} \\pm \\text{ME}$ trap $\\mu$ under repeated sampling.",
    "The #1 p-Value Misconception: $p = P(\\text{data at least as extreme} \\mid H_0)$ measures compatibility with the null model, NEVER the posterior probability $P(H_0 \\mid \\text{data})$ that $H_0$ is true.",
    "Welch's Unpooled t-Test Default: Student's pooled two-sample $t$-test breaks badly when sample sizes and variances both differ; Welch's Satterthwaite approximation controls Type I error without equal-variance assumptions.",
    "Simpson's Paradox & Multiple Testing Inflation: Running $m$ tests at $\\alpha = 0.05$ raises family-wise false positives to $1 - (1-\\alpha)^m$ (e.g., $40\\%$ at $m = 10$), while pooled counts can reverse subgroup rates under hidden confounders.",
  ],
  sections: [
    {
      id: "mle-bias-variance",
      title: "1. Point Estimation, MLE, Fisher Information & MSE",
      accentHex: "#8D9FCE",
      formulas: [
        {
          label: "Likelihood & Log-Likelihood Score Equation",
          latex:
            "\\ell(\\theta) = \\sum_{i=1}^{n} \\ln f(x_i \\mid \\theta), \\qquad \\hat{\\theta}_{\\text{MLE}} = \\arg\\max_{\\theta} \\ell(\\theta), \\qquad \\frac{\\partial \\ell}{\\partial \\theta}\\Big|_{\\hat{\\theta}} = 0",
          condition:
            "Maximizing $\\ell(\\theta)$ matches minimizing empirical cross-entropy / KL divergence between sample and model.",
        },
        {
          label: "Fisher Information & Cramér–Rao Variance Lower Bound",
          latex:
            "I(\\theta) = -\\mathbb{E}\\!\\left[\\frac{\\partial^2 \\ell}{\\partial \\theta^2}\\right], \\qquad \\operatorname{Var}(\\hat{\\theta}) \\ge \\frac{1}{n\\,I_1(\\theta)} \\quad (\\text{unbiased } \\hat{\\theta})",
        },
        {
          label: "Bias–Variance Decomposition of Mean Squared Error",
          latex:
            "\\operatorname{MSE}(\\hat{\\theta}) = \\mathbb{E}\\bigl[(\\hat{\\theta} - \\theta)^2\\bigr] = \\bigl(\\mathbb{E}[\\hat{\\theta}] - \\theta\\bigr)^2 + \\operatorname{Var}(\\hat{\\theta}) = \\operatorname{Bias}^2 + \\operatorname{Var}",
        },
      ],
    },
    {
      id: "confidence-intervals-power",
      title: "2. Confidence Intervals, p-Values & Statistical Power",
      accentHex: "#D35323",
      formulas: [
        {
          label: "One-Sample Confidence Intervals (Normal Mean & Proportion)",
          latex:
            "\\bar{x} \\pm t_{\\alpha/2,\\, n-1}\\frac{s}{\\sqrt{n}}, \\qquad \\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}",
          condition:
            "Use $z_{\\alpha/2}$ only when population $\\sigma$ is known; use Student's $t_{\\alpha/2,\\,n-1}$ whenever $\\sigma$ is estimated from sample $s$.",
        },
        {
          label: "Two-Tailed p-Value & Statistical Power Separation",
          latex:
            "p = P\\bigl(|T| \\ge |t_{\\text{obs}}| \\mid H_0\\bigr), \\qquad \\text{Power} = 1 - \\beta = P(\\text{Reject } H_0 \\mid H_1)",
          note: "Increasing sample size $n$ narrows standard error $\\sigma/\\sqrt{n}$, boosting Power cleanly for a fixed $\\alpha$.",
        },
      ],
      table: {
        title: "Hypothesis Testing Decision Matrix (H₀ True vs. H₁ True)",
        headers: ["Decision / Reality", "H₀ Actually True", "H₁ Actually True"],
        rows: [
          ["Reject $H_0$", "Type I Error (False Positive, prob $\\alpha$)", "Correct Discovery (Power $= 1 - \\beta$)"],
          ["Fail to Reject $H_0$", "Correct Retention (Confidence $1 - \\alpha$)", "Type II Error (False Negative, prob $\\beta$)"],
        ],
      },
    },
    {
      id: "two-sample-chi-square",
      title: "3. Paired & Welch's Two-Sample t-Tests, Cohen's d & Chi-Square",
      accentHex: "#D5658B",
      formulas: [
        {
          label: "Paired Difference t-Test ($d_i = y_i - x_i$)",
          latex:
            "t_{\\text{paired}} = \\frac{\\bar{d} - \\mu_{d,0}}{s_d / \\sqrt{n}} \\sim t_{n-1}, \\qquad \\operatorname{Var}(Y - X) = \\sigma_X^2 + \\sigma_Y^2 - 2\\operatorname{Cov}(X, Y)",
        },
        {
          label: "Independent Welch's t-Statistic & Cohen's d Effect Size",
          latex:
            "t_{\\text{Welch}} = \\frac{\\bar{X}_1 - \\bar{X}_2}{\\sqrt{s_1^2/n_1 + s_2^2/n_2}}, \\qquad \\nu \\approx \\frac{\\left(\\frac{s_1^2}{n_1} + \\frac{s_2^2}{n_2}\\right)^2}{\\frac{(s_1^2/n_1)^2}{n_1-1} + \\frac{(s_2^2/n_2)^2}{n_2-1}}, \\qquad d = \\frac{\\bar{X}_1 - \\bar{X}_2}{s_{\\text{pooled}}}",
        },
        {
          label: "Pearson Chi-Square Contingency & Goodness-of-Fit",
          latex:
            "\\chi^2 = \\sum_{i,j} \\frac{(O_{ij} - E_{ij})^2}{E_{ij}}, \\qquad E_{ij} = \\frac{R_i C_j}{N}, \\qquad \\text{df} = (r - 1)(c - 1)",
          condition:
            "Asymptotic $\\chi^2$ calibration generally requires expected cell counts $E_{ij} \\ge 5$.",
        },
      ],
    },
    {
      id: "one-way-anova-f-test",
      title: "4. One-Way ANOVA Variance Decomposition & Multiple Testing",
      accentHex: "#96B898",
      formulas: [
        {
          label: "Pythagorean Sum-of-Squares Partition & Family-Wise Error Rate",
          latex:
            "\\underbrace{\\sum_{i=1}^{k}\\sum_{j=1}^{n_i}(y_{ij}-\\bar{y})^2}_{\\text{SST}} = \\underbrace{\\sum_{i=1}^{k} n_i(\\bar{y}_i - \\bar{y})^2}_{\\text{SSB}} + \\underbrace{\\sum_{i=1}^{k}\\sum_{j=1}^{n_i}(y_{ij} - \\bar{y}_i)^2}_{\\text{SSW}}, \\qquad \\text{FWER} = 1 - (1-\\alpha)^m",
          note: "Bonferroni guards $m$ pairwise comparisons by testing each at significance threshold $\\alpha_{\\text{adj}} = \\alpha/m$.",
        },
      ],
      table: {
        title: "One-Way ANOVA Decomposition Summary Table (k Groups, Total N)",
        headers: ["Source", "Sum of Squares (SS)", "df", "Mean Square (MS)", "F-Ratio"],
        rows: [
          ["Between Groups (Signal)", "$\\text{SSB} = \\sum_i n_i(\\bar{y}_i - \\bar{y})^2$", "$k - 1$", "$\\text{MSB} = \\text{SSB}/(k - 1)$", "$F = \\text{MSB}/\\text{MSW} \\sim F_{k-1,\\,N-k}$"],
          ["Within Groups (Noise)", "$\\text{SSW} = \\sum_{i,j}(y_{ij} - \\bar{y}_i)^2$", "$N - k$", "$\\text{MSW} = \\text{SSW}/(N - k)$", "—"],
          ["Total", "$\\text{SST} = \\text{SSB} + \\text{SSW}$", "$N - 1$", "—", "—"],
        ],
      },
    },
  ],
};
