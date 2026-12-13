import type { FormulaSheetDefinition } from "./types";

export const STATISTICS_INFERENCE_ANOVA_SHEET: FormulaSheetDefinition = {
  slug: "statistics-inference-anova",
  volumeId: "vol-s",
  volumeLabel: "Volume S: Interactive Statistics",
  previewLatex:
    "\\Lambda(x) = \\frac{f(x\\mid H_1)}{f(x\\mid H_0)} \\ge k, \\qquad \\chi^2 = \\sum\\frac{(O - E)^2}{E}, \\qquad F = \\frac{\\text{SSB}/(k-1)}{\\text{SSW}/(N-k)}",
  title: "Hypothesis Testing, Neyman–Pearson Power, Variance/Proportion/Chi-Square Tests & ANOVA",
  shortTitle: "Hypothesis Testing & ANOVA",
  subtitle:
    "Critical vs. Acceptance regions, Type I/II errors, Statistical Power & Neyman–Pearson Lemma, 1-/2-sample Normal mean (Z, t, Paired, Welch), variance (χ², F) and proportion Z-tests, Chi-Square Goodness-of-Fit (k − 1 − m) & Contingency Tables, Simpson's Paradox, and One-Way ANOVA.",
  badge: "FORMULA SHEET • MODULE S.10",
  accentHex: "#B95869",
  backChapterRoute:
    "/statistics/hypothesis-testing-anova/hypothesis-testing-power-neyman-pearson",
  backChapterLabel:
    "Back to Ch. S.10.1: Hypothesis Testing, Critical Regions & Neyman–Pearson Lemma",
  relatedSlugs: [
    "statistics-sampling-estimation",
    "statistics-regression-bayesian",
    "probability-distributions",
  ],
  accuracyNotes: [
    "The #1 p-Value Misconception: $p = P(\\text{data at least as extreme} \\mid H_0)$ measures compatibility with the null model, NEVER the posterior probability $P(H_0 \\mid \\text{data})$ that $H_0$ is true.",
    "Neyman–Pearson Simple-vs-Simple Optimality: Among all tests of size $\\le \\alpha$, rejecting when the likelihood ratio $L(\\theta_1; x)/L(\\theta_0; x) \\ge k$ maximizes Power $1 - \\beta$ uniquely.",
    "Two-Tailed Skewed $\\chi^2$ & $F$ p-Values: Unlike symmetric $Z$ and $t$ curves, $\\chi^2$ and $F$ are right-skewed; the two-tailed $p$-value doubles the smaller tail: $p = \\min\\bigl(1,\\; 2\\min(P(T \\le t_{\\text{obs}}), P(T \\ge t_{\\text{obs}}))\\bigr)$.",
    "Welch's Unpooled t-Test & Pooled Proportion Z-Test: For two means with unknown spreads, default to Welch's unpooled $t$-test; for two proportions under $H_0: p_1 = p_2$, use the pooled rate $\\hat{p}_{\\text{pool}} = (x_1 + x_2)/(n_1 + n_2)$ inside the null standard error.",
    "Chi-Square Goodness-of-Fit Degrees of Freedom & Sparse Bins: Estimating $m$ model parameters from data reduces GoF degrees of freedom to $\\text{df} = k - 1 - m$, and categories with expected count $E_i < 5$ must be pooled before applying $\\chi^2$ critical values.",
  ],
  sections: [
    {
      id: "hypothesis-power-neyman-pearson",
      title: "1. Critical vs. Acceptance Regions, Errors, Power & Neyman–Pearson Lemma (S.10.1)",
      accentHex: "#B95869",
      formulas: [
        {
          label: "Rejection (Critical) Region C, Size α, Type II Error β & Power",
          latex:
            "\\alpha = P(X \\in C \\mid H_0), \\qquad \\beta = P(X \\in C^c \\mid H_1), \\qquad \\text{Power} = 1 - \\beta = P(X \\in C \\mid H_1)",
          condition: "Statistical significance ($p \\le \\alpha$) does not imply practical importance when $n$ is huge; always report effect size alongside $p$.",
        },
        {
          label: "Neyman–Pearson Fundamental Lemma (Optimal Likelihood-Ratio Region)",
          latex:
            "\\Lambda(x) = \\frac{L(\\theta_1; x)}{L(\\theta_0; x)} = \\frac{f(x \\mid H_1)}{f(x \\mid H_0)} \\ge k \\qquad \\text{with } P(\\Lambda(X) \\ge k \\mid H_0) = \\alpha",
          note: "Putting highest-likelihood-ratio outcomes into $C$ maximizes Power $1 - \\beta$ over every competing level-$\\alpha$ critical region.",
        },
      ],
      table: {
        title: "Hypothesis Testing Decision Matrix (H₀ True vs. H₁ True)",
        headers: ["Decision / Reality", "H₀ Actually True", "H₁ Actually True"],
        rows: [
          ["Reject $H_0$ ($X \\in C$)", "Type I Error (False Positive, prob $\\alpha$)", "Correct Discovery (Power $= 1 - \\beta$)"],
          ["Fail to Reject $H_0$ ($X \\in C^c$)", "Correct Retention (Confidence $1 - \\alpha$)", "Type II Error (False Negative, prob $\\beta$)"],
        ],
      },
    },
    {
      id: "normal-mean-variance-proportion-tests",
      title: "2. 1- & 2-Sample Normal Mean, Variance (χ², F) & Proportion Z-Tests (S.10.2–S.10.3)",
      accentHex: "#8D9FCE",
      formulas: [
        {
          label: "1-Sample Normal Mean Tests (Known σ Z vs. Unknown σ Student's t)",
          latex:
            "Z_0 = \\frac{\\bar{x} - \\mu_0}{\\sigma/\\sqrt{n}} \\sim \\mathcal{N}(0, 1), \\qquad t_0 = \\frac{\\bar{x} - \\mu_0}{s/\\sqrt{n}} \\sim t_{n-1}",
        },
        {
          label: "Paired Difference t-Test vs. Independent Welch's t-Test & Cohen's d",
          latex:
            "t_{\\text{paired}} = \\frac{\\bar{d} - \\mu_{d,0}}{s_d / \\sqrt{n}} \\sim t_{n-1}, \\qquad t_{\\text{Welch}} = \\frac{\\bar{X}_1 - \\bar{X}_2}{\\sqrt{s_1^2/n_1 + s_2^2/n_2}}, \\qquad d = \\frac{\\bar{X}_1 - \\bar{X}_2}{s_{\\text{pooled}}}",
          condition:
            "Welch–Satterthwaite degrees of freedom: $\\nu \\approx \\frac{(s_1^2/n_1 + s_2^2/n_2)^2}{(s_1^2/n_1)^2/(n_1-1) + (s_2^2/n_2)^2/(n_2-1)}$.",
        },
        {
          label: "1- & 2-Sample Variance Tests (χ² and Fisher's F)",
          latex:
            "\\chi^2_0 = \\frac{(n-1)s^2}{\\sigma_0^2} \\sim \\chi^2_{n-1}, \\qquad F_0 = \\frac{s_1^2}{s_2^2} \\sim F_{n_1-1,\\,n_2-1} \\quad (H_0: \\sigma_1^2 = \\sigma_2^2)",
          condition: "Assumes underlying Gaussian populations; sensitive to heavy tails.",
        },
        {
          label: "1- & 2-Sample Proportion Z-Tests (Null Variance vs. Pooled Rate)",
          latex:
            "Z_1 = \\frac{\\hat{p} - p_0}{\\sqrt{p_0(1-p_0)/n}}, \\qquad Z_2 = \\frac{\\hat{p}_1 - \\hat{p}_2}{\\sqrt{\\hat{p}_{\\text{pool}}(1-\\hat{p}_{\\text{pool}})\\!\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}}, \\qquad \\hat{p}_{\\text{pool}} = \\frac{x_1 + x_2}{n_1 + n_2}",
          note: "Notice 1-sample proportion hypothesis testing uses null $p_0(1-p_0)$ rather than $\\hat{p}(1-\\hat{p})$.",
        },
      ],
    },
    {
      id: "chi-square-gof-contingency",
      title: "3. Chi-Square Goodness-of-Fit, Contingency Tables & Simpson's Paradox (S.10.4)",
      accentHex: "#D5658B",
      formulas: [
        {
          label: "Pearson Chi-Square Goodness-of-Fit (Estimated Parameters m)",
          latex:
            "\\chi^2 = \\sum_{i=1}^{k} \\frac{(O_i - E_i)^2}{E_i} \\sim \\chi^2_{k - 1 - m}, \\qquad E_i = N\\,p_i(\\hat{\\theta})",
          condition:
            "Subtract $m$ estimated parameters (e.g., $m = 1$ when fitting Poisson $\\hat{\\lambda} = \\bar{x}$); pool bins so $E_i \\ge 5$.",
        },
        {
          label: "Contingency Table Independence & Simpson's Reversal Condition",
          latex:
            "\\chi^2 = \\sum_{i=1}^{r}\\sum_{j=1}^{c} \\frac{(O_{ij} - E_{ij})^2}{E_{ij}}, \\qquad E_{ij} = \\frac{R_i C_j}{N}, \\qquad \\text{df} = (r - 1)(c - 1)",
          note: "Simpson's Paradox: $\\frac{a_1}{b_1} > \\frac{c_1}{d_1}$ and $\\frac{a_2}{b_2} > \\frac{c_2}{d_2}$ can still reverse to $\\frac{a_1+a_2}{b_1+b_2} < \\frac{c_1+c_2}{d_1+d_2}$ under unequal confounding weights.",
        },
      ],
    },
    {
      id: "one-way-anova-f-test",
      title: "4. One-Way ANOVA Variance Decomposition & Multiple Testing (S.10.5)",
      accentHex: "#96B898",
      formulas: [
        {
          label: "Pythagorean Sum-of-Squares Partition & Family-Wise Error Rate",
          latex:
            "\\underbrace{\\sum_{i=1}^{k}\\sum_{j=1}^{n_i}(y_{ij}-\\bar{y})^2}_{\\text{SST}} = \\underbrace{\\sum_{i=1}^{k} n_i(\\bar{y}_i - \\bar{y})^2}_{\\text{SSB}} + \\underbrace{\\sum_{i=1}^{k}\\sum_{j=1}^{n_i}(y_{ij} - \\bar{y}_i)^2}_{\\text{SSW}}, \\qquad \\text{FWER} = 1 - (1-\\alpha)^m",
          note: "Bonferroni guards $m$ pairwise comparisons by testing each at significance threshold $\\alpha_{\\text{adj}} = \\alpha/m$; $\\eta^2 = \\text{SSB}/\\text{SST}$ measures proportion of variance explained.",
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
