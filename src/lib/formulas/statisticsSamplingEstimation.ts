import type { FormulaSheetDefinition } from "./types";

export const STATISTICS_SAMPLING_ESTIMATION_SHEET: FormulaSheetDefinition = {
  slug: "statistics-sampling-estimation",
  volumeId: "vol-s",
  volumeLabel: "Volume S: Interactive Statistics",
  previewLatex:
    "\\frac{\\bar{X}_n - \\mu}{\\sigma/\\sqrt{n}} \\xrightarrow{d} \\mathcal{N}(0,1), \\qquad \\bar{X} \\perp S^2, \\qquad \\text{CI}_{\\sigma^2} = \\left[\\frac{(n-1)s^2}{\\chi^2_{\\alpha/2}},\\; \\frac{(n-1)s^2}{\\chi^2_{1-\\alpha/2}}\\right]",
  title: "LLN, Central Limit Theorem, Sampling Laws, Estimation & Confidence Intervals",
  shortTitle: "CLT, Sampling & CIs",
  subtitle:
    "Law of Large Numbers & Central Limit Theorem, Cochran's independence of X̄ and S² under Normality, Student's t, χ², and Fisher's F sampling laws, Method of Moments vs. MLE, consistency & MSE, and 1-/2-sample Normal, Variance, and Wilson Score Confidence Intervals.",
  badge: "FORMULA SHEET • MODULES S.8–S.9",
  accentHex: "#029091",
  backChapterRoute:
    "/statistics/sampling-distributions-clt/law-of-large-numbers-central-limit-theorem",
  backChapterLabel:
    "Back to Ch. S.8.1: Law of Large Numbers & Central Limit Theorem",
  relatedSlugs: [
    "statistics-distributions-transforms",
    "statistics-inference-anova",
    "probability-distributions",
  ],
  accuracyNotes: [
    "Cochran's Theorem Normality Requirement: $\\bar{X} \\perp S^2$ and $(n-1)S^2/\\sigma^2 \\sim \\chi^2_{n-1}$ hold strictly for i.i.d. $\\mathcal{N}(\\mu, \\sigma^2)$ draws; skewed populations (e.g., Exponential) violate $\\bar{X} \\perp S^2$ immediately.",
    "Upper Quantile Goes in the LOWER Denominator for $\\chi^2$ and $F$ CIs: Because $\\chi^2_{\\alpha/2} > \\chi^2_{1-\\alpha/2}$ (using right-tail probability $\\alpha/2$ notation), inverting $\\chi^2_{1-\\alpha/2} \\le \\frac{(n-1)S^2}{\\sigma^2} \\le \\chi^2_{\\alpha/2}$ puts $\\chi^2_{\\alpha/2}$ in the LOWER bound denominator and $\\chi^2_{1-\\alpha/2}$ in the UPPER bound denominator!",
    "Frequentist Confidence Interval Meaning: Fixed $\\theta$ is NOT random—a $1-\\alpha$ confidence interval procedure guarantees that $(1-\\alpha)$ of randomly drawn intervals trap fixed $\\theta$ under repeated sampling.",
    "Wald Proportion Collapse Near $p = 0$ or $1$: Plugging noisy $\\hat{p}$ into $\\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\hat{p}(1-\\hat{p})/n}$ collapses to width zero whenever $\\hat{p} = 0$ or $1$; Wilson Score and Newcombe–Wilson invert the true score pivot to maintain coverage across $[0, 1]$.",
  ],
  sections: [
    {
      id: "lln-clt-asymptotics",
      title: "1. Law of Large Numbers & The Central Limit Theorem (S.8.1)",
      accentHex: "#029091",
      formulas: [
        {
          label: "Weak Law of Large Numbers (LLN via Chebyshev)",
          latex:
            "\\bar{X}_n = \\frac{1}{n}\\sum_{i=1}^{n} X_i \\xrightarrow{p} \\mu \\qquad \\left(P(|\\bar{X}_n - \\mu| \\ge \\varepsilon) \\le \\frac{\\sigma^2}{n\\,\\varepsilon^2} \\xrightarrow{n\\to\\infty} 0\\right)",
          condition:
            "Requires finite mean and variance (fails for Cauchy and heavy-tailed Pareto $\\alpha \\le 1$).",
        },
        {
          label: "Central Limit Theorem (CLT) & Standard Error √n Rule",
          latex:
            "\\frac{\\bar{X}_n - \\mu}{\\sigma / \\sqrt{n}} \\xrightarrow{d} \\mathcal{N}(0, 1), \\qquad \\operatorname{SE}(\\bar{X}_n) = \\frac{\\sigma}{\\sqrt{n}}, \\qquad \\bar{X}_n \\approx \\mathcal{N}\\!\\left(\\mu,\\;\\frac{\\sigma^2}{n}\\right)",
          note: "Halving standard error requires $4\\times$ the sample size ($n \\mapsto 4n$).",
        },
      ],
    },
    {
      id: "normal-sampling-distributions",
      title: "2. Cochran's Theorem & Exact χ², Student's t, and Fisher's F Laws (S.8.2)",
      accentHex: "#D35323",
      formulas: [
        {
          label: "Cochran's Theorem (Normal Sample Independence)",
          latex:
            "X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} \\mathcal{N}(\\mu, \\sigma^2) \\implies \\bar{X} \\perp S^2 \\quad \\text{and} \\quad \\frac{(n - 1)S^2}{\\sigma^2} \\sim \\chi^2_{n - 1}",
          condition: "Orthogonal projection decomposes $\\sum (X_i - \\mu)^2 = n(\\bar{X} - \\mu)^2 + (n-1)S^2$.",
        },
        {
          label: "Chi-Square, Student's t & Fisher's F Pivotal Definitions",
          latex:
            "\\chi^2_k = \\sum_{i=1}^{k} Z_i^2, \\qquad t_{n-1} = \\frac{\\bar{X} - \\mu}{S/\\sqrt{n}} = \\frac{Z}{\\sqrt{\\chi^2_{n-1}/(n-1)}}, \\qquad F_{d_1, d_2} = \\frac{\\chi^2_{d_1}/d_1}{\\chi^2_{d_2}/d_2} = \\frac{S_1^2/\\sigma_1^2}{S_2^2/\\sigma_2^2}",
          note: "As $\\nu \\to \\infty$, $t_\\nu \\to \\mathcal{N}(0, 1)$; also $t_\\nu^2 \\stackrel{d}{=} F_{1,\\,\\nu}$.",
        },
      ],
    },
    {
      id: "point-estimation-mom-mle",
      title: "3. Point Estimation: Unbiasedness, Consistency, MoM vs. MLE & MSE (S.9.1)",
      accentHex: "#8D9FCE",
      formulas: [
        {
          label: "Unbiasedness, Consistency & Bias–Variance MSE Decomposition",
          latex:
            "\\operatorname{Bias}(\\hat{\\theta}) = \\mathbb{E}[\\hat{\\theta}] - \\theta, \\qquad \\hat{\\theta}_n \\xrightarrow{p} \\theta \\;(\\text{consistent}), \\qquad \\operatorname{MSE}(\\hat{\\theta}) = \\operatorname{Bias}(\\hat{\\theta})^2 + \\operatorname{Var}(\\hat{\\theta})",
        },
        {
          label: "Method of Moments (MoM) vs. Maximum Likelihood (MLE)",
          latex:
            "\\text{MoM}:\\; \\mathbb{E}[X^k \\mid \\theta] = \\frac{1}{n}\\sum_{i=1}^{n} X_i^k, \\qquad \\text{MLE}:\\; \\hat{\\theta}_{\\text{MLE}} = \\arg\\max_{\\theta} \\sum_{i=1}^{n} \\ln f(x_i \\mid \\theta)",
          note: "Example for $\\mathcal{U}(0, \\theta)$: $\\hat{\\theta}_{\\text{MoM}} = 2\\bar{X}$ is unbiased with variance $\\theta^2/(3n)$, whereas biased $\\hat{\\theta}_{\\text{MLE}} = X_{(n)}$ achieves far smaller $\\operatorname{MSE} = \\frac{2\\theta^2}{(n+1)(n+2)}$.",
        },
        {
          label: "Fisher Information & Cramér–Rao Variance Lower Bound",
          latex:
            "I(\\theta) = -\\mathbb{E}\\!\\left[\\frac{\\partial^2 \\ell}{\\partial \\theta^2}\\right], \\qquad \\operatorname{Var}(\\hat{\\theta}) \\ge \\frac{1}{n\\,I_1(\\theta)} \\quad (\\text{unbiased } \\hat{\\theta})",
        },
      ],
    },
    {
      id: "confidence-intervals-normal-proportions",
      title: "4. 1- & 2-Sample Confidence Intervals: Means, Variances & Proportions (S.9.2–S.9.3)",
      accentHex: "#FBEAA4",
      formulas: [
        {
          label: "1-Sample & 2-Sample Known-σ Z Confidence Intervals",
          latex:
            "\\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}, \\qquad (\\bar{x}_1 - \\bar{x}_2) \\pm z_{\\alpha/2}\\sqrt{\\frac{\\sigma_1^2}{n_1} + \\frac{\\sigma_2^2}{n_2}}",
          condition: "Valid when population $\\sigma$ (or $\\sigma_1, \\sigma_2$) are known under Normality or large $n$ CLT.",
        },
        {
          label: "1-Sample & 2-Sample Unknown-σ Student's t Intervals (Pooled vs. Welch)",
          latex:
            "\\bar{x} \\pm t_{\\alpha/2,\\,n-1}\\frac{s}{\\sqrt{n}}, \\qquad (\\bar{x}_1 - \\bar{x}_2) \\pm t_{\\alpha/2,\\,\\nu}\\sqrt{\\frac{s_1^2}{n_1} + \\frac{s_2^2}{n_2}} \\;(\\text{Welch}), \\qquad s_p^2 = \\frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2}",
        },
        {
          label: "Asymmetric χ² & F Confidence Intervals for Variances (Upper Quantile in Lower Denominator!)",
          latex:
            "\\text{CI}_{\\sigma^2} = \\left[\\frac{(n-1)s^2}{\\chi^2_{\\alpha/2,\\,n-1}},\\; \\frac{(n-1)s^2}{\\chi^2_{1-\\alpha/2,\\,n-1}}\\right], \\qquad \\text{CI}_{\\sigma_1^2/\\sigma_2^2} = \\left[\\frac{s_1^2/s_2^2}{F_{\\alpha/2,\\,n_1-1,\\,n_2-1}},\\; \\frac{s_1^2/s_2^2}{F_{1-\\alpha/2,\\,n_1-1,\\,n_2-1}}\\right]",
          condition: "Here $\\chi^2_{\\alpha/2}$ denotes the upper tail quantile $P(\\chi^2 \\ge \\chi^2_{\\alpha/2}) = \\alpha/2$ (similarly for $F_{\\alpha/2}$).",
        },
        {
          label: "1-Sample Proportion CI: Wald vs. Wilson Score",
          latex:
            "\\text{Wald}:\\; \\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}, \\qquad \\text{Wilson}:\\; [l, u] = \\frac{\\hat{p} + \\frac{z^2}{2n} \\pm z\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n} + \\frac{z^2}{4n^2}}}{1 + \\frac{z^2}{n}}",
        },
        {
          label: "2-Sample Proportion Difference CI: Wald vs. Newcombe–Wilson",
          latex:
            "\\text{Newcombe}:\\; \\left[(\\hat{p}_1 - \\hat{p}_2) - \\sqrt{(\\hat{p}_1 - l_1)^2 + (u_2 - \\hat{p}_2)^2},\\; (\\hat{p}_1 - \\hat{p}_2) + \\sqrt{(u_1 - \\hat{p}_1)^2 + (\\hat{p}_2 - l_2)^2}\\right]",
          note: "Here $[l_i, u_i]$ are the individual 1-sample Wilson Score bounds for groups $i = 1, 2$.",
        },
      ],
    },
  ],
};
