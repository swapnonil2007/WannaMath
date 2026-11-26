import type { FormulaSheetDefinition } from "./types";

export const STATISTICS_DESCRIPTIVE_PROBABILITY_SHEET: FormulaSheetDefinition = {
  slug: "statistics-descriptive-probability",
  volumeId: "vol-s",
  volumeLabel: "Volume S: Interactive Statistics",
  previewLatex:
    "s^2 = \\frac{1}{n-1}\\sum_{i=1}^{n}(x_i - \\bar{x})^2, \\qquad P(H \\mid E) = \\frac{P(E \\mid H)P(H)}{P(E)}, \\qquad \\bar{X}_n \\approx \\mathcal{N}\\!\\left(\\mu,\\;\\frac{\\sigma^2}{n}\\right)",
  title: "Descriptive EDA, Probability Laws, Discrete Distributions & CLT",
  shortTitle: "Descriptive, Probability & CLT",
  subtitle:
    "Histogram density scaling, Mean vs. Median loss optimality, Bessel-corrected variance (n − 1), Kolmogorov axioms, Bayes' theorem, Binomial/Poisson laws, Z-scores, LLN/CLT, and exact t, χ², and F sampling distributions.",
  badge: "FORMULA SHEET • MODULES S.1–S.3",
  accentHex: "#8D9FCE",
  backChapterRoute:
    "/statistics/descriptive-statistics/data-types-histograms-eda",
  backChapterLabel:
    "Back to Ch. S.1.1: Data Types, Histograms, Binning & Empirical Distributions",
  relatedSlugs: [
    "statistics-inference-anova",
    "statistics-regression-bayesian",
    "probability-distributions",
  ],
  accuracyNotes: [
    "Bessel's (n − 1) Degrees-of-Freedom Correction: Because sample mean $\\bar{x}$ minimizes $\\sum(x_i - c)^2$ inside its own sample, dividing by $n$ systematically underestimates true population variance $\\sigma^2$ by $(n-1)/n$; dividing by $n - 1$ makes $\\mathbb{E}[s^2] = \\sigma^2$ unbiased.",
    "Disjoint Is NOT Independent: Whenever $P(A) > 0$ and $P(B) > 0$, mutually exclusive (disjoint) events satisfy $P(A \\cap B) = 0 \\neq P(A)P(B)$, making them maximally dependent rather than independent.",
    "Base-Rate Neglect Trap ($P(H \\mid E) \\neq P(E \\mid H)$): Sensitivity $P(E \\mid H)$ ignores prior prevalence $P(H)$; for rare hypotheses, false positives $P(E \\mid H^c)P(H^c)$ can outnumber true positives inside the conditioned denominator $P(E)$.",
    "CLT Finite-Variance Requirement & $\\sqrt{n}$ Rule: The Central Limit Theorem guarantees Gaussian convergence of $\\bar{X}_n$ only when population variance $\\sigma^2 < \\infty$ (failing for Cauchy/heavy-tailed laws); because $\\operatorname{SE}(\\bar{X}) = \\sigma/\\sqrt{n}$, halving uncertainty requires $4\\times$ the sample size.",
  ],
  sections: [
    {
      id: "descriptive-eda-center-spread",
      title: "1. Descriptive EDA, Center Optimality & Spread",
      accentHex: "#8D9FCE",
      formulas: [
        {
          label: "Histogram Density Normalization & Kernel Density Estimate (KDE)",
          latex:
            "\\text{Density}_j = \\frac{n_j}{n\\,\\Delta x_j}, \\qquad \\sum_{j=1}^{k} \\text{Density}_j\\,\\Delta x_j = 1, \\qquad \\hat{f}_h(x) = \\frac{1}{n h}\\sum_{i=1}^{n} K\\!\\left(\\frac{x - x_i}{h}\\right)",
          condition:
            "Use Density (not raw counts) whenever comparing unequal bin widths or overlaying a continuous PDF.",
        },
        {
          label: "Arithmetic Mean (L₂ Fulcrum) vs. Median (L₁ Minimizer)",
          latex:
            "\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i = \\arg\\min_{c}\\sum_{i=1}^{n}(x_i - c)^2, \\qquad \\text{Med} = \\arg\\min_{c}\\sum_{i=1}^{n}|x_i - c|",
          note: "Mean satisfies $\\sum (x_i - \\bar{x}) = 0$ (torque balance); right-skewed tails typically pull $\\bar{x} > \\text{Med} > \\text{Mode}$.",
        },
        {
          label: "Bessel-Corrected Sample Variance, Standard Deviation & Tukey Outlier Fences",
          latex:
            "s^2 = \\frac{1}{n - 1}\\sum_{i=1}^{n}(x_i - \\bar{x})^2, \\qquad \\text{IQR} = Q_3 - Q_1, \\qquad \\text{Fences} = [Q_1 - 1.5\\,\\text{IQR},\\; Q_3 + 1.5\\,\\text{IQR}]",
        },
      ],
    },
    {
      id: "probability-axioms-bayes",
      title: "2. Kolmogorov Axioms, Conditional Probability & Bayes' Theorem",
      accentHex: "#96B898",
      formulas: [
        {
          label: "Kolmogorov Axioms & Inclusion–Exclusion Law",
          latex:
            "P(A) \\ge 0, \\quad P(\\Omega) = 1, \\quad P(A^c) = 1 - P(A), \\qquad P(A \\cup B) = P(A) + P(B) - P(A \\cap B)",
        },
        {
          label: "Conditional Probability, Multiplication Rule & Independence",
          latex:
            "P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} \\;\\bigl(P(B) > 0\\bigr), \\qquad A \\perp B \\iff P(A \\cap B) = P(A)P(B)",
        },
        {
          label: "Law of Total Probability & Bayes' Posterior Updating",
          latex:
            "P(E) = \\sum_i P(E \\mid H_i)P(H_i), \\qquad P(H \\mid E) = \\frac{P(E \\mid H)P(H)}{P(E \\mid H)P(H) + P(E \\mid H^c)P(H^c)}",
          condition:
            "In odds form: $\\frac{P(H \\mid E)}{P(H^c \\mid E)} = \\frac{P(E \\mid H)}{P(E \\mid H^c)} \\cdot \\frac{P(H)}{P(H^c)}$ (Posterior Odds = Likelihood Ratio × Prior Odds).",
        },
      ],
    },
    {
      id: "discrete-distributions-table",
      title: "3. Core Discrete Distributions & Poisson Limit Law",
      accentHex: "#029091",
      formulas: [
        {
          label: "Poisson Law of Rare Events Limit",
          latex:
            "\\lim_{\\substack{n \\to \\infty,\\; p \\to 0 \\\\ np = \\lambda}} \\binom{n}{k} p^k (1-p)^{n-k} = \\frac{\\lambda^k e^{-\\lambda}}{k!} \\qquad (k = 0, 1, 2, \\dots)",
        },
      ],
      table: {
        title: "Discrete Random Variable Reference Table",
        headers: ["Distribution", "Support k", "PMF P(X = k)", "Mean E[X]", "Variance Var(X)"],
        rows: [
          ["Bernoulli$(p)$", "$\\{0, 1\\}$", "$p^k(1-p)^{1-k}$", "$p$", "$p(1-p)$"],
          ["Binomial$(n, p)$", "$\\{0, 1, \\dots, n\\}$", "$\\binom{n}{k}p^k(1-p)^{n-k}$", "$np$", "$np(1-p)$"],
          ["Geometric$(p)$ (trials to 1st hit)", "$\\{1, 2, 3, \\dots\\}$", "$(1-p)^{k-1}p$", "$1/p$", "$(1-p)/p^2$"],
          ["Poisson$(\\lambda)$", "$\\{0, 1, 2, \\dots\\}$", "$\\lambda^k e^{-\\lambda}/k!$", "$\\lambda$", "$\\lambda$"],
        ],
      },
    },
    {
      id: "normal-clt-sampling",
      title: "4. Normal Standardization, LLN, CLT & Exact t / χ² / F Sampling",
      accentHex: "#D35323",
      formulas: [
        {
          label: "Normal PDF, Z-Score & 68–95–99.7 Empirical Coverage",
          latex:
            "Z = \\frac{X - \\mu}{\\sigma} \\sim \\mathcal{N}(0, 1), \\qquad P(|X - \\mu| \\le k\\sigma) \\approx \\{68.27\\%,\\; 95.45\\%,\\; 99.73\\%\\}_{k=1,2,3}",
        },
        {
          label: "Law of Large Numbers (LLN) & Central Limit Theorem (CLT)",
          latex:
            "\\bar{X}_n \\xrightarrow{p} \\mu, \\qquad \\frac{\\bar{X}_n - \\mu}{\\sigma/\\sqrt{n}} \\xrightarrow{d} \\mathcal{N}(0, 1), \\qquad \\operatorname{SE}(\\bar{X}_n) = \\frac{\\sigma}{\\sqrt{n}}",
          condition:
            "Valid for i.i.d. draws with finite $\\sigma^2 < \\infty$; converges visibly by $n \\approx 30$ unless parent distribution is severely skewed.",
        },
        {
          label: "Exact Normal-Derived Sampling Laws: Chi-Square, Student's t & Fisher's F",
          latex:
            "\\chi^2_k = \\sum_{i=1}^{k} Z_i^2, \\qquad t_\\nu = \\frac{Z}{\\sqrt{\\chi^2_\\nu / \\nu}}, \\qquad F_{d_1, d_2} = \\frac{\\chi^2_{d_1}/d_1}{\\chi^2_{d_2}/d_2}",
          note: "Replacing known $\\sigma$ with sample $s$ puts $\\chi^2_{n-1} = (n-1)s^2/\\sigma^2$ inside the denominator of $t_{n-1} = (\\bar{X}-\\mu)/(s/\\sqrt{n})$.",
        },
      ],
    },
  ],
};
