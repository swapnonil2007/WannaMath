import type { FormulaSheetDefinition } from "./types";

export const PROBABILITY_DISTRIBUTIONS_FORMULA_SHEET: FormulaSheetDefinition = {
  slug: "probability-distributions",
  volumeId: "vol-6",
  volumeLabel: "Volume VI: Probability, Statistics & Numerical Methods",
  previewLatex:
    "P(a \\le X \\le b) = \\int_a^b f_X(x)\\,dx = F_X(b) - F_X(a), \\qquad f_{Y|X}(y\\mid x) = \\frac{f_{X,Y}(x,y)}{f_X(x)}",
  title: "Engineering Probability: Continuous PDFs, Moments, Joint Densities & Covariance",
  shortTitle: "Probability & Joint Laws",
  subtitle:
    "Continuous probability densities, CDF–PDF duality, survival & hazard rates, monotone transformations, expectations/MGFs, canonical continuous laws, marginalization, conditional Gaussian slicing, and Mahalanobis covariance ellipses.",
  badge: "FORMULA SHEET • MODULE 6.1",
  accentHex: "#AAA36D",
  backChapterRoute:
    "/probability-numerical-methods/probability-distributions/continuous-pdfs-cdfs",
  backChapterLabel:
    "Back to Ch. 6.1.1: Continuous PDFs, CDFs & Expectation Integrals",
  relatedSlugs: [
    "statistics-descriptive-probability",
    "statistics-distributions-transforms",
    "numerical-analysis",
    "multiple-integrals-jacobians",
    "convergence-gamma-beta",
  ],
  accuracyNotes: [
    "Density May Exceed $1$: Unlike discrete probability mass $P(X=x) \\le 1$, a continuous density $f_X(x)$ measures probability per unit length and can freely exceed $1$ (for example, $\\operatorname{Uniform}(0, 0.25)$ has $f_X(x) = 4$) provided $f_X(x) \\ge 0$ and $\\int_{-\\infty}^{\\infty} f_X(x)\\,dx = 1$.",
    "Zero Covariance Does Not Imply Independence: Independent random variables always satisfy $\\operatorname{Cov}(X,Y) = 0$, yet the converse fails in general ($X \\sim \\mathcal{N}(0,1),\\; Y = X^2 \\implies \\operatorname{Cov}(X,Y) = \\mathbb{E}[X^3] = 0$ even though $Y$ depends deterministically on $X$). Equivalence holds for jointly Gaussian pairs.",
    "Existence of Moments Caveat: Heavy-tailed laws such as the Cauchy density $f_X(x) = \\frac{1}{\\pi(1+x^2)}$ integrate cleanly to $1$ yet satisfy $\\int_{-\\infty}^{\\infty} |x|f_X(x)\\,dx = \\infty$, so neither mean $\\mathbb{E}[X]$ nor variance $\\operatorname{Var}(X)$ exists.",
    "Conditioning Domain Requirement: The conditional density $f_{Y|X}(y\\mid x_0) = f_{X,Y}(x_0, y)/f_X(x_0)$ is defined only at slice points $x_0$ where the marginal density strictly satisfies $f_X(x_0) > 0$.",
  ],
  sections: [
    {
      id: "pdf-cdf-axioms",
      title: "1. Continuous PDFs, CDF–PDF Duality, Hazard Rates & Transformations",
      accentHex: "#AAA36D",
      formulas: [
        {
          label: "Normalization & Interval Probability Mass",
          latex:
            "f_X(x) \\ge 0, \\quad \\int_{-\\infty}^{\\infty} f_X(x)\\,dx = 1, \\qquad P(a \\le X \\le b) = \\int_a^b f_X(x)\\,dx = F_X(b) - F_X(a)",
          condition:
            "Any single continuous point satisfies $P(X = x_0) = 0$, so open and closed interval endpoints have identical probability.",
        },
        {
          label: "Cumulative Distribution Function (CDF) & FTC Duality",
          latex:
            "F_X(x) = \\int_{-\\infty}^{x} f_X(t)\\,dt \\iff F'_X(x) = f_X(x)",
          condition:
            "Derivative equality holds wherever $f_X$ is continuous; $F_X$ is monotonically non-decreasing with $F_X(-\\infty)=0$ and $F_X(+\\infty)=1$.",
        },
        {
          label: "Reliability Survival Function & Hazard Rate",
          latex:
            "S(x) = P(X > x) = 1 - F_X(x), \\qquad h(x) = \\frac{f_X(x)}{S(x)} = -\\frac{d}{dx}\\ln S(x)",
          note: "Constant hazard $h(x) = \\lambda$ characterizes the memoryless Exponential law; Weibull tunes $h(x) \\propto x^{k-1}$ across $k<1$, $k=1$, and $k>1$.",
        },
        {
          label: "Monotone Transformation Change-of-Variables Rule",
          latex:
            "Y = g(X) \\text{ strictly monotone} \\implies f_Y(y) = f_X\\bigl(g^{-1}(y)\\bigr)\\left|\\frac{d}{dy}g^{-1}(y)\\right|",
          condition:
            "Guaranteed on the image interval where $g$ is differentiable and strictly monotonic ($g'(x) \\neq 0$).",
        },
      ],
    },
    {
      id: "moments-mgf-laws",
      title: "2. Expectation, Variance, MGFs, Inequalities & Canonical Continuous Laws",
      accentHex: "#8D9FCE",
      formulas: [
        {
          label: "Expectation, LOTUS & Variance Identities",
          latex:
            "\\mu = \\mathbb{E}[X] = \\int_{-\\infty}^{\\infty} x\\,f_X(x)\\,dx, \\quad \\mathbb{E}[g(X)] = \\int_{-\\infty}^{\\infty} g(x)\\,f_X(x)\\,dx, \\quad \\sigma^2 = \\mathbb{E}[X^2] - \\mu^2",
          condition:
            "Affine scaling rule: $\\mathbb{E}[aX + b] = a\\mu + b$ and $\\operatorname{Var}(aX + b) = a^2\\operatorname{Var}(X)$ (provided $\\int |x|^2 f_X\\,dx < \\infty$).",
        },
        {
          label: "Moment Generating Function (MGF)",
          latex:
            "M_X(t) = \\mathbb{E}[e^{tX}] = \\int_{-\\infty}^{\\infty} e^{tx} f_X(x)\\,dx, \\qquad \\mathbb{E}[X^k] = M_X^{(k)}(0)",
          condition: "Valid when $M_X(t) < \\infty$ on an open interval $(-\\delta, \\delta)$ containing $t = 0$.",
        },
        {
          label: "Markov & Chebyshev Tail Bounds",
          latex:
            "P(X \\ge c) \\le \\frac{\\mathbb{E}[X]}{c} \\;(X \\ge 0,\\; c>0), \\qquad P(|X - \\mu| \\ge k\\sigma) \\le \\frac{1}{k^2} \\;(k > 0)",
        },
      ],
      table: {
        title: "Canonical Continuous Probability Distributions",
        headers: ["Distribution", "PDF f_X(x) and Support", "Mean E[X]", "Variance Var(X)"],
        rows: [
          [
            "Uniform $\\mathcal{U}(a, b)$",
            "$\\frac{1}{b-a}$ for $a \\le x \\le b$",
            "$\\frac{a + b}{2}$",
            "$\\frac{(b - a)^2}{12}$",
          ],
          [
            "Exponential $\\operatorname{Exp}(\\lambda)$",
            "$\\lambda e^{-\\lambda x}$ for $x \\ge 0$ ($\\lambda > 0$)",
            "$\\frac{1}{\\lambda}$",
            "$\\frac{1}{\\lambda^2}$",
          ],
          [
            "Normal $\\mathcal{N}(\\mu, \\sigma^2)$",
            "$\\frac{1}{\\sigma\\sqrt{2\\pi}}\\exp\\!\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right)$, $x \\in \\mathbb{R}$",
            "$\\mu$",
            "$\\sigma^2$",
          ],
          [
            "Gamma $\\operatorname{Gamma}(\\alpha, \\beta)$ (rate $\\beta$)",
            "$\\frac{\\beta^\\alpha}{\\Gamma(\\alpha)}x^{\\alpha-1}e^{-\\beta x}$ for $x > 0$",
            "$\\frac{\\alpha}{\\beta}$",
            "$\\frac{\\alpha}{\\beta^2}$",
          ],
          [
            "Beta $\\operatorname{Beta}(\\alpha, \\beta)$",
            "$\\frac{1}{\\mathrm{B}(\\alpha,\\beta)}x^{\\alpha-1}(1-x)^{\\beta-1}$ for $0<x<1$",
            "$\\frac{\\alpha}{\\alpha + \\beta}$",
            "$\\frac{\\alpha\\beta}{(\\alpha+\\beta)^2(\\alpha+\\beta+1)}$",
          ],
          [
            "Weibull $(k, \\lambda)$ (shape $k$, scale $\\lambda$)",
            "$\\frac{k}{\\lambda}\\left(\\frac{x}{\\lambda}\\right)^{k-1}e^{-(x/\\lambda)^k}$ for $x \\ge 0$",
            "$\\lambda\\,\\Gamma\\!\\left(1 + \\frac{1}{k}\\right)$",
            "$\\lambda^2\\!\\left[\\Gamma\\!\\left(1+\\frac{2}{k}\\right) - \\Gamma^2\\!\\left(1+\\frac{1}{k}\\right)\\right]$",
          ],
        ],
      },
    },
    {
      id: "joint-marginal-conditional",
      title: "3. Joint Densities, Shadow Marginalization, Conditioning & Independence",
      accentHex: "#96B898",
      formulas: [
        {
          label: "Joint Normalization & 2D Region Probability",
          latex:
            "\\iint_{\\mathbb{R}^2} f_{X,Y}(x,y)\\,dx\\,dy = 1, \\qquad P\\bigl((X,Y)\\in D\\bigr) = \\iint_D f_{X,Y}(x,y)\\,dx\\,dy",
        },
        {
          label: "Shadow-Mass Marginal Densities",
          latex:
            "f_X(x) = \\int_{-\\infty}^{\\infty} f_{X,Y}(x,y)\\,dy, \\qquad f_Y(y) = \\int_{-\\infty}^{\\infty} f_{X,Y}(x,y)\\,dx",
          note: "Integrates out the nuisance variable orthogonally onto each coordinate axis wall.",
        },
        {
          label: "Conditional Density & Statistical Independence",
          latex:
            "f_{Y|X}(y \\mid x_0) = \\frac{f_{X,Y}(x_0, y)}{f_X(x_0)} \\;(f_X(x_0)>0), \\qquad X \\perp Y \\iff f_{X,Y}(x,y) = f_X(x)\\,f_Y(y)",
          condition:
            "Rectangular support $D = [a,b]\\times[c,d]$ is necessary (though not sufficient) whenever joint density factors on all of $\\mathbb{R}^2$.",
        },
        {
          label: "Laws of Total Expectation & Total Variance (Adam & Eve)",
          latex:
            "\\mathbb{E}[Y] = \\mathbb{E}\\bigl[\\mathbb{E}[Y \\mid X]\\bigr], \\qquad \\operatorname{Var}(Y) = \\mathbb{E}\\bigl[\\operatorname{Var}(Y\\mid X)\\bigr] + \\operatorname{Var}\\bigl(\\mathbb{E}[Y\\mid X]\\bigr)",
        },
      ],
    },
    {
      id: "covariance-bivariate-gaussian",
      title: "4. Covariance, Correlation, Bivariate Gaussian Slices & Mahalanobis Ellipses",
      accentHex: "#029091",
      formulas: [
        {
          label: "Covariance, Pearson Correlation & Cauchy–Schwarz Bound",
          latex:
            "\\operatorname{Cov}(X,Y) = \\mathbb{E}\\bigl[(X-\\mu_x)(Y-\\mu_y)\\bigr] = \\mathbb{E}[XY] - \\mu_x\\mu_y, \\qquad \\rho = \\frac{\\operatorname{Cov}(X,Y)}{\\sigma_x\\sigma_y} \\in [-1, 1]",
          condition: "$|\\rho| = 1$ holds if and only if $Y = aX + b$ almost surely.",
        },
        {
          label: "Bivariate Gaussian Covariance Matrix & Determinant",
          latex:
            "\\Sigma = \\begin{bmatrix} \\sigma_x^2 & \\rho\\sigma_x\\sigma_y \\\\ \\rho\\sigma_x\\sigma_y & \\sigma_y^2 \\end{bmatrix}, \\qquad \\det\\Sigma = \\sigma_x^2\\sigma_y^2(1 - \\rho^2) > 0 \\quad (|\\rho| < 1)",
        },
        {
          label: "Exact Conditional Gaussian Slice & Variance Shrinkage",
          latex:
            "Y \\mid (X = x_0) \\sim \\mathcal{N}\\!\\left(\\mu_y + \\rho\\frac{\\sigma_y}{\\sigma_x}(x_0 - \\mu_x),\\; \\sigma_y^2(1 - \\rho^2)\\right)",
          note: "Correlation $\\rho$ tilts the regression mean linearly in $x_0$ while shrinking remaining conditional spread by $\\sqrt{1 - \\rho^2}$ independently of $x_0$.",
        },
        {
          label: "Mahalanobis Confidence Ellipses",
          latex:
            "(\\mathbf{x} - \\boldsymbol{\\mu})^T \\Sigma^{-1}(\\mathbf{x} - \\boldsymbol{\\mu}) = k^2 \\qquad (k = 1, 2, \\dots)",
          note: "Orthogonal eigenvectors of symmetric PSD $\\Sigma$ align ellipse axes; eigenvalues determine squared semi-axis radii.",
        },
      ],
    },
  ],
};
