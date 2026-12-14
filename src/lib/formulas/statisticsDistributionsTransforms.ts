import type { FormulaSheetDefinition } from "./types";

export const STATISTICS_DISTRIBUTIONS_TRANSFORMS_SHEET: FormulaSheetDefinition = {
  slug: "statistics-distributions-transforms",
  volumeId: "vol-s",
  volumeLabel: "Volume S: Interactive Statistics",
  previewLatex:
    "f_Y(y) = \\sum_{g(x_i)=y} \\frac{f_X(x_i)}{|g'(x_i)|}, \\qquad f_{U,V}(u,v) = f_{X,Y}(x,y)\\left|\\det\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|, \\qquad M_{X+Y}(t) = M_X(t)\\,M_Y(t)",
  title: "Special Distributions, Reliability, Transformations & Joint Laws",
  shortTitle: "Distributions, Joint & Transforms",
  subtitle:
    "All six discrete laws (Geometric k ≥ 1 vs. Negative Binomial k ≥ 0, Hypergeometric, Poisson), eight continuous laws (Exponential, Gamma, Weibull, Pareto, Beta, Cauchy, Normal), series/parallel/k-out-of-n reliability, Y = g(X) & PIT, joint non-rectangular supports, Bivariate Normal, 2D Jacobians, and Convolution/MGF sums.",
  badge: "FORMULA SHEET • MODULES S.4–S.7",
  accentHex: "#D35323",
  backChapterRoute:
    "/statistics/special-distributions-reliability/special-discrete-distributions",
  backChapterLabel:
    "Back to Ch. S.4.1: Special Discrete Laws & Poisson Limits",
  relatedSlugs: [
    "statistics-descriptive-probability",
    "statistics-sampling-estimation",
    "probability-distributions",
    "multiple-integrals-jacobians",
  ],
  accuracyNotes: [
    "Geometric ($k \\ge 1$) vs. Negative Binomial ($k \\ge 0$) Indexing Convention: Geometric$(p)$ here counts total trials $k \\in \\{1, 2, \\dots\\}$ until the first success ($\\mathbb{E}[X] = 1/p$), whereas Negative Binomial$(r, p)$ counts failures $k \\in \\{0, 1, 2, \\dots\\}$ before the $r$-th success ($\\mathbb{E}[X] = r(1-p)/p$, variance $r(1-p)/p^2$).",
    "Heavy-Tail Moment Failures (Cauchy & Pareto): $\\operatorname{Cauchy}(x_0, \\gamma)$ has finite Median $= x_0$ yet undefined $\\mathbb{E}[X]$, $\\operatorname{Var}(X)$, and $M_X(t) = \\infty$ ($t \\neq 0$). $\\operatorname{Pareto}(\\alpha, x_m)$ loses its mean for $\\alpha \\le 1$ and loses finite variance for $\\alpha \\le 2$.",
    "Non-Rectangular Support Forces Dependence: Even if $f_{X,Y}(x,y) = c$ factors algebraically on its positive domain, a non-rectangular support (such as the simplex $0 < x < y < 1$ or unit disk $x^2 + y^2 \\le 1$) violates $f_{X,Y}(x,y) = f_X(x)f_Y(y)$ on $\\mathbb{R}^2$, making $X$ and $Y$ strictly dependent.",
    "Covariance Zero Does Not Imply Independence: $\\operatorname{Cov}(X,Y) = 0$ tests only linear alignment ($Y = X^2$ or $(\\cos\\Theta, \\sin\\Theta)$ have $\\rho = 0$ despite deterministic dependence). Equivalence holds for jointly Bivariate Normal pairs.",
    "Jacobian Absolute Determinant & Support Tracking: When transforming $(U,V) = g(X,Y)$, always take $|\\det \\partial(x,y)/\\partial(u,v)|$ (never drop the absolute value!) and map inequality boundaries from $(x,y)$ directly into the $(u,v)$ support.",
  ],
  sections: [
    {
      id: "special-discrete-distributions",
      title: "1. Special Discrete Distributions (S.4.1)",
      accentHex: "#029091",
      formulas: [
        {
          label: "Poisson Law of Rare Events & Hypergeometric-to-Binomial Limit",
          latex:
            "\\lim_{\\substack{n \\to \\infty,\\; p \\to 0 \\\\ np = \\lambda}} \\binom{n}{k} p^k (1-p)^{n-k} = \\frac{\\lambda^k e^{-\\lambda}}{k!}, \\qquad \\lim_{\\substack{N \\to \\infty \\\\ K/N = p}} \\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}} = \\binom{n}{k}p^k(1-p)^{n-k}",
        },
        {
          label: "Geometric Memorylessness",
          latex:
            "P(X > m + k \\mid X > m) = P(X > k) = (1 - p)^k \\qquad (m, k \\in \\mathbb{Z}_{\\ge 0})",
        },
      ],
      table: {
        title: "Six Core Discrete Distributions Reference Table",
        headers: ["Distribution", "Support k", "PMF P(X = k)", "Mean E[X]", "Variance Var(X)"],
        rows: [
          ["Discrete Uniform$\\{a, \\dots, b\\}$ ($m = b - a + 1$)", "$\\{a, a+1, \\dots, b\\}$", "$\\frac{1}{m}$", "$\\frac{a+b}{2}$", "$\\frac{m^2 - 1}{12}$"],
          ["Binomial$(n, p)$", "$\\{0, 1, \\dots, n\\}$", "$\\binom{n}{k}p^k(1-p)^{n-k}$", "$np$", "$np(1-p)$"],
          ["Geometric$(p)$ (trials to 1st hit)", "$\\{1, 2, 3, \\dots\\}$", "$(1-p)^{k-1}p$", "$\\frac{1}{p}$", "$\\frac{1-p}{p^2}$"],
          ["Negative Binomial$(r, p)$ (failures before $r$-th hit)", "$\\{0, 1, 2, \\dots\\}$", "$\\binom{k+r-1}{k}p^r(1-p)^k$", "$\\frac{r(1-p)}{p}$", "$\\frac{r(1-p)}{p^2}$"],
          ["Hypergeometric$(N, K, n)$ (without replacement)", "$\\max(0, n+K-N) \\le k \\le \\min(n, K)$", "$\\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}$", "$n\\frac{K}{N}$", "$n\\frac{K}{N}\\left(1-\\frac{K}{N}\\right)\\frac{N-n}{N-1}$"],
          ["Poisson$(\\lambda)$", "$\\{0, 1, 2, \\dots\\}$", "$\\frac{\\lambda^k e^{-\\lambda}}{k!}$", "$\\lambda$", "$\\lambda$"],
        ],
      },
    },
    {
      id: "special-continuous-distributions",
      title: "2. Special Continuous Distributions & Moment Caveats (S.4.2–S.4.3)",
      accentHex: "#D35323",
      formulas: [
        {
          label: "Normal Standardization & Empirical 68–95–99.7 Coverage",
          latex:
            "Z = \\frac{X - \\mu}{\\sigma} \\sim \\mathcal{N}(0, 1), \\qquad P(|X - \\mu| \\le k\\sigma) \\approx \\{68.27\\%,\\; 95.45\\%,\\; 99.73\\%\\}_{k=1,2,3}",
        },
        {
          label: "Exponential Memorylessness & Gamma/Beta Integral Kernels",
          latex:
            "P(T > s + t \\mid T > s) = P(T > t) = e^{-\\lambda t}, \\qquad \\Gamma(\\alpha) = \\int_0^\\infty x^{\\alpha-1}e^{-x}\\,dx, \\qquad B(\\alpha, \\beta) = \\frac{\\Gamma(\\alpha)\\Gamma(\\beta)}{\\Gamma(\\alpha + \\beta)}",
        },
      ],
      table: {
        title: "Eight Canonical Continuous Distributions",
        headers: ["Distribution", "PDF f_X(x) & Support", "Mean E[X]", "Variance Var(X)"],
        rows: [
          ["Uniform $\\mathcal{U}(a, b)$", "$\\frac{1}{b-a}$, $a \\le x \\le b$", "$\\frac{a+b}{2}$", "$\\frac{(b-a)^2}{12}$"],
          ["Exponential $\\operatorname{Exp}(\\lambda)$", "$\\lambda e^{-\\lambda x}$, $x \\ge 0$", "$\\frac{1}{\\lambda}$", "$\\frac{1}{\\lambda^2}$"],
          ["Gamma $(\\alpha, \\beta)$ (rate $\\beta$)", "$\\frac{\\beta^\\alpha}{\\Gamma(\\alpha)}x^{\\alpha-1}e^{-\\beta x}$, $x > 0$", "$\\frac{\\alpha}{\\beta}$", "$\\frac{\\alpha}{\\beta^2}$"],
          ["Weibull $(k, \\lambda)$ (shape $k$, scale $\\lambda$)", "$\\frac{k}{\\lambda}\\left(\\frac{x}{\\lambda}\\right)^{k-1}e^{-(x/\\lambda)^k}$, $x \\ge 0$", "$\\lambda\\,\\Gamma\\!\\left(1 + \\frac{1}{k}\\right)$", "$\\lambda^2\\!\\left[\\Gamma\\!\\left(1+\\frac{2}{k}\\right) - \\Gamma^2\\!\\left(1+\\frac{1}{k}\\right)\\right]$"],
          ["Pareto $(\\alpha, x_m)$ ($\\alpha > 0, x \\ge x_m$)", "$\\frac{\\alpha x_m^\\alpha}{x^{\\alpha + 1}}$, $x \\ge x_m$", "$\\frac{\\alpha x_m}{\\alpha - 1}$ ($\\alpha > 1$)", "$\\frac{\\alpha x_m^2}{(\\alpha-1)^2(\\alpha-2)}$ ($\\alpha > 2$)"],
          ["Beta $(\\alpha, \\beta)$ ($0 < x < 1$)", "$\\frac{x^{\\alpha-1}(1-x)^{\\beta-1}}{B(\\alpha, \\beta)}$", "$\\frac{\\alpha}{\\alpha+\\beta}$", "$\\frac{\\alpha\\beta}{(\\alpha+\\beta)^2(\\alpha+\\beta+1)}$"],
          ["Cauchy $(x_0, \\gamma)$ ($x \\in \\mathbb{R}$)", "$\\frac{1}{\\pi\\gamma\\,[1 + ((x-x_0)/\\gamma)^2]}$", "Undefined ($\\int |x|f = \\infty$)", "Undefined (no moments exist)"],
          ["Normal $\\mathcal{N}(\\mu, \\sigma^2)$ ($x \\in \\mathbb{R}$)", "$\\frac{1}{\\sigma\\sqrt{2\\pi}}e^{-\\frac{1}{2}((x-\\mu)/\\sigma)^2}$", "$\\mu$", "$\\sigma^2$"],
        ],
      },
    },
    {
      id: "system-reliability",
      title: "3. Reliability Engineering: Survival, Hazard & Topologies (S.4.4)",
      accentHex: "#B95869",
      formulas: [
        {
          label: "Survival Function, Hazard Rate & MTTF",
          latex:
            "R(t) = P(T > t) = 1 - F(t), \\qquad h(t) = \\frac{f(t)}{R(t)} = -\\frac{d}{dt}\\ln R(t), \\qquad \\text{MTTF} = \\int_0^{\\infty} R_{\\text{sys}}(t)\\,dt",
          note: "Integrating $h(t)$ recovers survival cleanly: $R(t) = \\exp\\!\\left(-\\int_0^t h(u)\\,du\\right)$.",
        },
        {
          label: "Independent Series & Parallel Systems",
          latex:
            "R_{\\text{series}}(t) = \\prod_{i=1}^{m} R_i(t), \\quad h_{\\text{series}}(t) = \\sum_{i=1}^{m} h_i(t), \\qquad R_{\\text{par}}(t) = 1 - \\prod_{i=1}^{m} \\bigl(1 - R_i(t)\\bigr)",
          note: "For $m$ identical $\\operatorname{Exp}(\\lambda)$ units in parallel, $\\text{MTTF} = \\frac{1}{\\lambda}\\sum_{j=1}^{m}\\frac{1}{j}$ (grows logarithmically, not linearly!).",
        },
        {
          label: "Identical Independent k-out-of-n Voting Reliability",
          latex:
            "R_{k\\text{-of-}n}(t) = \\sum_{j=k}^{n} \\binom{n}{j} R(t)^j \\bigl(1 - R(t)\\bigr)^{n-j}",
          condition: "Reduces to series when $k = n$ and parallel when $k = 1$.",
        },
      ],
    },
    {
      id: "functions-of-random-variable",
      title: "4. Functions Y = g(X) & Probability Integral Transform (S.5.1–S.5.2)",
      accentHex: "#D5658B",
      formulas: [
        {
          label: "General CDF Method & Many-to-One Branch Jacobian Formula",
          latex:
            "F_Y(y) = P\\bigl(g(X) \\le y\\bigr), \\qquad f_Y(y) = \\sum_{x_i:\\, g(x_i) = y} \\frac{f_X(x_i)}{|g'(x_i)|}",
          condition:
            "Sum extends over every smooth branch root $x_i$ solving $g(x_i) = y$ where $g'(x_i) \\neq 0$ (e.g., $Y = X^2 \\implies f_Y(y) = \\frac{f_X(\\sqrt{y}) + f_X(-\\sqrt{y})}{2\\sqrt{y}}$ for $y > 0$).",
        },
        {
          label: "Probability Integral Transform (PIT) & Generalized Inverse-CDF Simulation",
          latex:
            "U = F_X(X) \\sim \\mathcal{U}(0, 1) \\;(\\text{continuous } F_X), \\qquad F_X^{-1}(u) = \\inf\\{x \\in \\mathbb{R} : F_X(x) \\ge u\\} \\implies F_X^{-1}(U) \\sim F_X",
          note: "The infimum handles flat plateaus and step jumps cleanly across continuous, discrete, and mixed random variables.",
        },
      ],
    },
    {
      id: "joint-distributions-bivariate-normal",
      title: "5. Joint Laws, Zero-Covariance Traps & Bivariate Normal (S.6.1–S.6.3)",
      accentHex: "#AAA36D",
      formulas: [
        {
          label: "Marginalization, Conditioning & Rectangular Independence Criterion",
          latex:
            "f_X(x) = \\int_{y_1(x)}^{y_2(x)} f_{X,Y}(x,y)\\,dy, \\qquad f_{Y|X}(y \\mid x_0) = \\frac{f_{X,Y}(x_0, y)}{f_X(x_0)}, \\qquad X \\perp Y \\iff f_{X,Y}(x,y) = f_X(x)f_Y(y)\\;\\forall (x,y)\\in\\mathbb{R}^2",
          condition:
            "Non-rectangular positive support $D$ (triangle $0<x<y<1$, disk $x^2+y^2\\le 1$) guarantees dependence even if $f$ is constant on $D$.",
        },
        {
          label: "Covariance, Correlation & Laws of Total Expectation / Variance",
          latex:
            "\\operatorname{Cov}(X,Y) = \\mathbb{E}[XY] - \\mathbb{E}[X]\\mathbb{E}[Y], \\quad \\rho = \\frac{\\operatorname{Cov}(X,Y)}{\\sigma_X\\sigma_Y} \\in [-1,1], \\qquad \\operatorname{Var}(Y) = \\mathbb{E}[\\operatorname{Var}(Y\\mid X)] + \\operatorname{Var}(\\mathbb{E}[Y\\mid X])",
          condition: "$X \\perp Y \\implies \\operatorname{Cov}(X,Y) = 0$, NEVER the converse in general (e.g., $Y = X^2$ for symmetric $X$).",
        },
        {
          label: "Bivariate Normal Conditional Distribution & Mahalanobis Ellipses",
          latex:
            "Y \\mid (X = x_0) \\sim \\mathcal{N}\\!\\left(\\mu_Y + \\rho\\frac{\\sigma_Y}{\\sigma_X}(x_0 - \\mu_X),\\; \\sigma_Y^2(1 - \\rho^2)\\right), \\qquad (\\mathbf{x} - \\boldsymbol{\\mu})^T \\Sigma^{-1}(\\mathbf{x} - \\boldsymbol{\\mu}) = \\chi^2_{2,\\,\\alpha}",
          note: "In the Bivariate Normal family alone, $\\rho = 0 \\iff X \\perp Y$ because the cross-term vanishes identically.",
        },
      ],
    },
    {
      id: "transformations-sums-convolution",
      title: "6. 2D Jacobians, Sums, Convolution & MGF Factorization (S.7.1–S.7.2)",
      accentHex: "#8D9FCE",
      formulas: [
        {
          label: "2D Random-Vector Change of Variables (Absolute Jacobian Determinant)",
          latex:
            "f_{U,V}(u,v) = f_{X,Y}\\bigl(x(u,v),\\,y(u,v)\\bigr)\\,\\left|\\det\\begin{bmatrix} \\frac{\\partial x}{\\partial u} & \\frac{\\partial x}{\\partial v} \\\\ \\frac{\\partial y}{\\partial u} & \\frac{\\partial y}{\\partial v} \\end{bmatrix}\\right|",
          condition:
            "For multi-to-one maps, sum $|J_i|$ over every smooth preimage branch mapping onto $(u,v)$.",
        },
        {
          label: "Flip-and-Slide Convolution for Independent Sums S = X + Y",
          latex:
            "f_{X+Y}(s) = \\int_{-\\infty}^{\\infty} f_X(x)\\,f_Y(s - x)\\,dx \\;(\\text{continuous}), \\qquad p_{X+Y}(s) = \\sum_{k} p_X(k)\\,p_Y(s - k) \\;(\\text{discrete})",
        },
        {
          label: "MGF Multiplication & Reproductive Family Closures ($X \\perp Y$)",
          latex:
            "M_{X+Y}(t) = \\mathbb{E}[e^{tX}e^{tY}] = M_X(t)\\,M_Y(t), \\qquad \\mathcal{N}(\\mu_1,\\sigma_1^2) + \\mathcal{N}(\\mu_2,\\sigma_2^2) = \\mathcal{N}(\\mu_1+\\mu_2,\\;\\sigma_1^2+\\sigma_2^2)",
          note: "Same factorization proves $\\operatorname{Pois}(\\lambda_1)+\\operatorname{Pois}(\\lambda_2)=\\operatorname{Pois}(\\lambda_1+\\lambda_2)$, $\\operatorname{Bin}(n_1,p)+\\operatorname{Bin}(n_2,p)=\\operatorname{Bin}(n_1+n_2,p)$ (same $p$!), and $\\operatorname{Gamma}(\\alpha_1,\\beta)+\\operatorname{Gamma}(\\alpha_2,\\beta)=\\operatorname{Gamma}(\\alpha_1+\\alpha_2,\\beta)$ (same rate $\\beta$!).",
        },
      ],
    },
  ],
};
