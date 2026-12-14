import type { FormulaSheetDefinition } from "./types";

export const STATISTICS_DESCRIPTIVE_PROBABILITY_SHEET: FormulaSheetDefinition = {
  slug: "statistics-descriptive-probability",
  volumeId: "vol-s",
  volumeLabel: "Volume S: Interactive Statistics",
  previewLatex:
    "s^2 = \\frac{1}{n-1}\\sum_{i=1}^{n}(x_i - \\bar{x})^2, \\qquad P(H \\mid E) = \\frac{P(E \\mid H)P(H)}{P(E)}, \\qquad M_X(t) = \\mathbb{E}[e^{tX}]",
  title: "EDA, Probability Axioms, Random Variables, Moments & MGFs",
  shortTitle: "EDA, Axioms, RVs & MGFs",
  subtitle:
    "Histogram density scaling, Mean vs. Median loss optimality, Bessel-corrected variance (n − 1), Classical/Frequentist/Kolmogorov axioms, Multiplication Rule & Bayes' theorem, discrete/continuous/mixed CDF jumps, higher moments, Moment Generating Functions, quantiles, and Chebyshev's inequality.",
  badge: "FORMULA SHEET • MODULES S.1–S.3",
  accentHex: "#8D9FCE",
  backChapterRoute:
    "/statistics/exploratory-data-analysis/data-types-histograms-eda",
  backChapterLabel:
    "Back to Ch. S.1.1: Data Types, Histograms, Binning & Empirical Distributions",
  relatedSlugs: [
    "statistics-distributions-transforms",
    "statistics-sampling-estimation",
    "probability-distributions",
  ],
  accuracyNotes: [
    "Bessel's (n − 1) Degrees-of-Freedom Correction: Because sample mean $\\bar{x}$ minimizes $\\sum(x_i - c)^2$ inside its own sample, dividing by $n$ systematically underestimates true population variance $\\sigma^2$ by $(n-1)/n$; dividing by $n - 1$ makes $\\mathbb{E}[s^2] = \\sigma^2$ unbiased.",
    "Disjoint Is NOT Independent: Whenever $P(A) > 0$ and $P(B) > 0$, mutually exclusive (disjoint) events satisfy $P(A \\cap B) = 0 \\neq P(A)P(B)$, making them maximally dependent rather than independent.",
    "Base-Rate Neglect Trap ($P(H \\mid E) \\neq P(E \\mid H)$): Sensitivity $P(E \\mid H)$ ignores prior prevalence $P(H)$; for rare hypotheses, false positives $P(E \\mid H^c)P(H^c)$ can outnumber true positives inside the conditioned denominator $P(E)$.",
    "Right-Continuous CDF Jumps & Mixed RVs: $F_X(x) = P(X \\le x)$ is always right-continuous; at a point mass $x_0$, $P(X = x_0) = F_X(x_0) - F_X(x_0^-)$ so $P(a \\le X \\le b) = F_X(b) - F_X(a^-)$ differs from $P(a < X \\le b) = F_X(b) - F_X(a)$.",
    "MGF Existence & Cauchy Warning: Differentiating $M_X^{(r)}(0) = \\mathbb{E}[X^r]$ requires $M_X(t) < \\infty$ on an open interval $(-h, h)$ around $t = 0$. Heavy-tailed laws like $\\operatorname{Cauchy}(0, 1)$ have finite quantiles (Median $= 0$) yet undefined $\\mathbb{E}[X]$, $\\sigma^2$, and $M_X(t) = \\infty$ for all $t \\neq 0$.",
  ],
  sections: [
    {
      id: "descriptive-eda-center-spread",
      title: "1. Descriptive EDA, Center Optimality & Spread",
      accentHex: "#8D9FCE",
      formulas: [
        {
          label: "Histogram Density Normalization & Freedman–Diaconis Bin Width",
          latex:
            "\\text{Density}_j = \\frac{n_j}{n\\,\\Delta x_j}, \\qquad \\sum_{j=1}^{k} \\text{Density}_j\\,\\Delta x_j = 1, \\qquad \\Delta x_{\\text{FD}} = 2\\,\\frac{\\text{IQR}}{n^{1/3}}",
          condition:
            "Use Density (not raw counts) whenever comparing unequal bin widths or overlaying a continuous PDF.",
        },
        {
          label: "Gaussian Kernel Density Estimate (KDE)",
          latex:
            "\\hat{f}_h(x) = \\frac{1}{n h}\\sum_{i=1}^{n} K\\!\\left(\\frac{x - x_i}{h}\\right), \\qquad h_{\\text{Silverman}} \\approx 1.06\\,\\hat{\\sigma}\\,n^{-1/5}",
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
      title: "2. Three Probability Definitions, Axioms, Conditioning & Bayes' Theorem",
      accentHex: "#96B898",
      formulas: [
        {
          label: "Classical Symmetry, Relative Frequency & Kolmogorov Axioms",
          latex:
            "P_{\\text{class}}(A) = \\frac{|A|}{|\\Omega|}, \\quad P_{\\text{freq}}(A) = \\lim_{N\\to\\infty}\\frac{n_A}{N}, \\qquad P(A)\\ge 0,\\; P(\\Omega)=1,\\; P\\!\\left(\\bigsqcup_{i=1}^\\infty A_i\\right) = \\sum_{i=1}^\\infty P(A_i)",
        },
        {
          label: "Inclusion–Exclusion & De Morgan Complement Laws",
          latex:
            "P(A \\cup B) = P(A) + P(B) - P(A \\cap B), \\qquad P(A^c) = 1 - P(A), \\qquad (A \\cup B)^c = A^c \\cap B^c",
        },
        {
          label: "Conditional Probability, Multiplication Rule & Independence",
          latex:
            "P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} \\;\\bigl(P(B) > 0\\bigr), \\qquad P(A \\cap B) = P(A)\\,P(B\\mid A), \\qquad A \\perp B \\iff P(A \\cap B) = P(A)P(B)",
        },
        {
          label: "Law of Total Probability & Multi-Partition Bayes' Theorem",
          latex:
            "P(E) = \\sum_{i=1}^{k} P(H_i)\\,P(E \\mid H_i), \\qquad P(H_j \\mid E) = \\frac{P(H_j)\\,P(E \\mid H_j)}{\\sum_{i=1}^{k} P(H_i)\\,P(E \\mid H_i)}",
          condition:
            "Valid whenever $\\{H_1, \\dots, H_k\\}$ partitions $\\Omega$ into mutually exclusive, exhaustive hypotheses with $P(E) > 0$. In 2-event odds form: $\\text{Posterior Odds} = \\text{Bayes Factor} \\times \\text{Prior Odds}$.",
        },
      ],
    },
    {
      id: "random-variables-cdf",
      title: "3. Discrete, Continuous & Mixed Random Variables: PMF, PDF & CDF Jumps",
      accentHex: "#029091",
      formulas: [
        {
          label: "Right-Continuous CDF & Point-Mass Jump Formula",
          latex:
            "F_X(x) = P(X \\le x), \\qquad P(X = x_0) = F_X(x_0) - \\lim_{x \\to x_0^-} F_X(x) = F_X(x_0) - F_X(x_0^-)",
          condition:
            "$F_X$ is non-decreasing, right-continuous, with $\\lim_{x\\to -\\infty} F_X(x)=0$ and $\\lim_{x\\to +\\infty} F_X(x)=1$.",
        },
        {
          label: "Open vs. Closed Interval Probabilities",
          latex:
            "P(a < X \\le b) = F_X(b) - F_X(a), \\qquad P(a \\le X \\le b) = F_X(b) - F_X(a^-), \\qquad P(a < X < b) = F_X(b^-) - F_X(a)",
          note: "For continuous RVs ($F_X(x_0) = F_X(x_0^-)$ everywhere), all four endpoint combinations agree; at discrete jumps they differ!",
        },
        {
          label: "PMF, PDF & Mixed Convex Decomposition",
          latex:
            "\\sum_{x} p_X(x) = 1, \\qquad \\int_{-\\infty}^{\\infty} f_X(x)\\,dx = 1 \\;(f_X = F'_X), \\qquad F_{\\text{mix}}(x) = p\\,F_d(x) + (1 - p)\\,F_c(x)",
        },
      ],
    },
    {
      id: "moments-mgf-chebyshev",
      title: "4. Expectation, Moments, MGFs, Quantiles & Chebyshev's Inequality",
      accentHex: "#8D9FCE",
      formulas: [
        {
          label: "Expectation, LOTUS & Variance Identities",
          latex:
            "\\mu = \\mathbb{E}[X], \\qquad \\mathbb{E}[g(X)] = \\begin{cases} \\sum_x g(x)p_X(x) & \\text{(discrete)} \\\\ \\int_{-\\infty}^{\\infty} g(x)f_X(x)\\,dx & \\text{(continuous)} \\end{cases}, \\qquad \\operatorname{Var}(X) = \\mathbb{E}[X^2] - (\\mathbb{E}[X])^2",
          condition: "Existence requires absolute convergence $\\mathbb{E}[|X|] < \\infty$ (fails for Cauchy!).",
        },
        {
          label: "Raw, Central & Standardized Moments (Skewness & Excess Kurtosis)",
          latex:
            "\\mu'_r = \\mathbb{E}[X^r], \\qquad \\mu_r = \\mathbb{E}[(X - \\mu)^r], \\qquad \\gamma_1 = \\frac{\\mu_3}{\\sigma^3}, \\qquad \\gamma_2 = \\frac{\\mu_4}{\\sigma^4} - 3",
        },
        {
          label: "Moment Generating Function (MGF) & Derivative Recovery",
          latex:
            "M_X(t) = \\mathbb{E}[e^{tX}] = \\sum_{r=0}^{\\infty} \\frac{\\mathbb{E}[X^r]}{r!}t^r, \\qquad \\mathbb{E}[X^r] = M_X^{(r)}(0), \\qquad M_{aX+b}(t) = e^{bt}M_X(at)",
          condition:
            "Requires $M_X(t) < \\infty$ on an open neighborhood $(-h, h)$ of $t = 0$ (e.g., $\\operatorname{Exp}(\\lambda)$ requires $t < \\lambda$; Cauchy has $M_X(t) = \\infty$ for $t \\neq 0$).",
        },
        {
          label: "Generalized Quantile Function, Markov & Chebyshev Inequalities",
          latex:
            "q_p = \\inf\\{x : F_X(x) \\ge p\\}, \\qquad P(X \\ge c) \\le \\frac{\\mathbb{E}[X]}{c} \\;(X\\ge 0), \\qquad P(|X - \\mu| \\ge k\\sigma) \\le \\frac{1}{k^2} \\;(k > 0)",
        },
      ],
    },
  ],
};
