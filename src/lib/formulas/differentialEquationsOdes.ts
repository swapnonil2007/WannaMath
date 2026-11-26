import type { FormulaSheetDefinition } from "./types";

export const DIFFERENTIAL_EQUATIONS_ODES_SHEET: FormulaSheetDefinition = {
  slug: "differential-equations-odes",
  volumeId: "vol-4",
  volumeLabel: "Volume IV: Differential Equations & Dynamical Systems",
  previewLatex:
    "\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}, \\qquad a x^2 y'' + b x y' + c y = g(x), \\qquad y(x) = \\sum_{n=0}^{\\infty} a_n(x - x_0)^n",
  title:
    "Ordinary Differential Equations: Exact, Constant-Coefficient, Variation, Cauchy–Euler & Series",
  shortTitle: "ODE Methods & Series",
  subtitle:
    "Picard existence and uniqueness, separable, linear, exact ODEs and integrating factors, general n-th order constant-coefficient linear ODEs, Undetermined Coefficients, Variation of Parameters, Cauchy–Euler equations, and Power Series / Frobenius solutions.",
  badge: "FORMULA SHEET • MODULES 4.1–4.2",
  accentHex: "#D35323",
  backChapterRoute:
    "/differential-equations/first-order-odes/direction-fields-integral-curves",
  backChapterLabel:
    "Back to Ch. 4.1.1: Direction Fields, Integral Curves & Picard Existence",
  relatedSlugs: [
    "dynamical-systems-pdes",
    "ode-methods",
    "laplace-fourier-transforms",
  ],
  accuracyNotes: [
    "Monic Normalization Requirement for Variation of Parameters: Before computing $u'_1 = -y_2 g/W$ and $u'_2 = y_1 g/W$, always divide $a_2(x)y'' + a_1(x)y' + a_0(x)y = h(x)$ by $a_2(x)$ so $g(x) = h(x)/a_2(x)$ sits in standard monic form $y'' + p(x)y' + q(x)y = g(x)$.",
    "Cauchy–Euler Domain Restriction ($x > 0$): Substituting $x = e^t \\iff t = \\ln x$ strictly assumes $x > 0$; on $x < 0$ replace $\\ln x$ with $\\ln|x|$, and remember $x = 0$ is a regular singular point where solutions may blow up or lose differentiability.",
    "Exactness Simply Connected Domain Guard: $\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}$ guarantees $M\\,dx + N\\,dy = dF$ globally on any simply connected rectangle; on punctured domains around singularities (e.g., $\\frac{-y\\,dx + x\\,dy}{x^2+y^2}$), local exactness fails to produce a single-valued global potential.",
    "Power Series Radius of Convergence: Around an ordinary point $x_0$ of $y'' + P(x)y' + Q(x)y = 0$, the Taylor series converges at least out to the distance $R$ from $x_0$ to the nearest singularity of $P$ or $Q$ in the complex plane $\\mathbb{C}$ (e.g., $1/(1+x^2)$ has poles at $\\pm i$, capping $R = 1$ even though it is smooth on all of $\\mathbb{R}$).",
  ],
  sections: [
    {
      id: "first-order-exact-odes",
      title: "1. First-Order ODEs, Exactness & Integrating Factors",
      accentHex: "#D35323",
      formulas: [
        {
          label: "Picard–Lindelöf Local Existence & Uniqueness",
          latex:
            "y' = f(t, y), \\quad y(t_0) = y_0 \\qquad \\Bigl(f,\\; \\frac{\\partial f}{\\partial y} \\text{ continuous near } (t_0, y_0) \\implies \\text{unique solution}\\Bigr)",
          condition:
            "If $\\partial f / \\partial y$ blows up (e.g. $y' = |y|^{2/3}$ at $y = 0$), distinct curves can branch cleanly from the same point.",
        },
        {
          label: "Linear First-Order Integrating Factor ($y' + P(t)y = Q(t)$)",
          latex:
            "\\mu(t) = \\exp\\!\\left(\\int P(t)\\,dt\\right), \\qquad \\frac{d}{dt}\\bigl[\\mu(t)y\\bigr] = \\mu(t)Q(t) \\implies y(t) = \\frac{1}{\\mu(t)}\\!\\left(\\int \\mu(t)Q(t)\\,dt + C\\right)",
        },
        {
          label: "Exact Differential Equation & Potential Recovery",
          latex:
            "M(x,y)\\,dx + N(x,y)\\,dy = 0 \\text{ is exact} \\iff \\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}, \\qquad F(x,y) = \\int M(x,y)\\,dx + h(y) = C",
          condition:
            "Differentiate $F$ with respect to $y$ and match $\\frac{\\partial F}{\\partial y} = N(x,y)$ to solve $h'(y)$ (all $x$-terms must cancel!).",
        },
        {
          label: "One-Variable Integrating Factors for Non-Exact Forms ($M_y \\neq N_x$)",
          latex:
            "\\frac{M_y - N_x}{N} = p(x) \\implies \\mu(x) = e^{\\int p(x)\\,dx}, \\qquad \\frac{N_x - M_y}{M} = q(y) \\implies \\mu(y) = e^{\\int q(y)\\,dy}",
          note: "Multiplying $M\\,dx + N\\,dy = 0$ by $\\mu$ makes $(\\mu M)_y = (\\mu N)_x$ exact.",
        },
        {
          label: "Autonomous Phase-Line Equilibrium Stability ($y' = f(y)$)",
          latex:
            "f(y^*) = 0: \\qquad f'(y^*) < 0 \\implies \\text{Sink (Stable)}, \\qquad f'(y^*) > 0 \\implies \\text{Source (Unstable)}",
          condition: "When $f'(y^*) = 0$, the equilibrium is non-hyperbolic (node/bifurcation point).",
        },
      ],
    },
    {
      id: "constant-coeff-linear-odes",
      title: "2. General Linear ODEs with Constant Coefficients & Undetermined Coefficients",
      accentHex: "#8D9FCE",
      formulas: [
        {
          label: "Homogeneous Constant-Coefficient Characteristic Polynomial",
          latex:
            "a_n y^{(n)} + \\dots + a_1 y' + a_0 y = 0 \\quad (y = e^{rx}) \\implies P(r) = a_n r^n + \\dots + a_1 r + a_0 = 0",
          condition: "Real polynomial roots occur either on $\\mathbb{R}$ or in conjugate pairs $\\alpha \\pm i\\beta$.",
        },
        {
          label: "Wronskian Linear Independence Criterion",
          latex:
            "W(y_1, \\dots, y_n)(x) = \\det\\begin{bmatrix} y_1 & y_2 & \\dots & y_n \\\\ y'_1 & y'_2 & \\dots & y'_n \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ y_1^{(n-1)} & y_2^{(n-1)} & \\dots & y_n^{(n-1)} \\end{bmatrix} \\neq 0",
          condition:
            "For solutions of an $n$-th order linear ODE with continuous coefficients, $W(x)$ is either identically zero or never zero on the interval (Abel's identity).",
        },
        {
          label: "Method of Undetermined Coefficients & Resonance Modification Rule",
          latex:
            "y = y_h + y_p, \\qquad y_p(x) = x^s \\cdot \\bigl[\\text{standard polynomial/exp/trig trial}\\bigr]",
          condition:
            "Applies ONLY to constant-coefficient ODEs whose forcing $g(x)$ belongs to polynomials, $e^{kx}$, $\\cos(\\omega x)$, $\\sin(\\omega x)$, or finite sums/products thereof. Multiply trial by $x^s$ where $s$ is the multiplicity of the forcing root inside $P(r) = 0$.",
        },
      ],
      table: {
        title: "Fundamental Solution Basis by Characteristic Root Type & Multiplicity",
        headers: ["Root Structure in P(r) = 0", "Multiplicity m", "Basis Terms Added to y_h(x)"],
        rows: [
          ["Distinct real root $r$", "$m = 1$", "$C_1 e^{rx}$"],
          ["Repeated real root $r$", "$m = k$", "$(C_1 + C_2 x + \\dots + C_k x^{k-1})e^{rx}$"],
          ["Simple complex conjugate pair $\\alpha \\pm i\\beta$", "$m = 1$", "$e^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x)$"],
          ["Repeated complex pair $\\alpha \\pm i\\beta$", "$m = k$", "$e^{\\alpha x}\\sum_{j=0}^{k-1} x^j(A_j\\cos\\beta x + B_j\\sin\\beta x)$"],
        ],
      },
    },
    {
      id: "variation-of-parameters",
      title: "3. Method of Variation of Parameters (General Forcing)",
      accentHex: "#029091",
      formulas: [
        {
          label: "Second-Order Monic Normalization & Amplitude Equations",
          latex:
            "y'' + p(x)y' + q(x)y = g(x), \\qquad y_p(x) = u_1(x)y_1(x) + u_2(x)y_2(x), \\qquad u'_1 y_1 + u'_2 y_2 = 0",
          condition:
            "Works even for non-constant coefficients $p(x), q(x)$ and arbitrary continuous $g(x)$ like $\\sec x$, $\\tan x$, or $e^x/x$ once $y_1, y_2$ are known.",
        },
        {
          label: "Wronskian Parameter Integral Formulas",
          latex:
            "u'_1(x) = -\\frac{y_2(x)\\,g(x)}{W(y_1, y_2)}, \\qquad u'_2(x) = \\frac{y_1(x)\\,g(x)}{W(y_1, y_2)}, \\qquad W = y_1 y'_2 - y_2 y'_1",
          note: "Never omit dividing the original ODE by its leading coefficient $a_2(x)$ before inserting $g(x)$.",
        },
        {
          label: "General $n$-th Order Cramer Formula ($y^{(n)} + \\dots + a_0(x)y = g(x)$)",
          latex:
            "u'_k(x) = \\frac{W_k(x)}{W(y_1, \\dots, y_n)}, \\qquad y_p(x) = \\sum_{k=1}^{n} y_k(x)\\int u'_k(x)\\,dx",
          note: "$W_k$ replaces column $k$ of the Wronskian matrix with $[0, 0, \\dots, 0, g(x)]^T$.",
        },
      ],
      examples: [
        {
          title: "Solving y'' + y = sec(x) where Undetermined Coefficients Fails",
          stepsLatex: [
            "y_1 = \\cos x, \\quad y_2 = \\sin x, \\qquad W = \\cos^2 x + \\sin^2 x = 1, \\qquad g(x) = \\sec x",
            "u'_1 = -\\sin x\\sec x = -\\tan x \\implies u_1 = \\ln|\\cos x|, \\qquad u'_2 = \\cos x\\sec x = 1 \\implies u_2 = x",
            "y_p(x) = (\\cos x)\\ln|\\cos x| + x\\sin x \\qquad (-\\tfrac{\\pi}{2} < x < \\tfrac{\\pi}{2})",
          ],
          takeaway:
            "Unlike Undetermined Coefficients, Variation of Parameters constructs $y_p$ directly by quadrature from any $g(x)$.",
        },
      ],
    },
    {
      id: "cauchy-euler-equations",
      title: "4. Cauchy–Euler (Equidimensional) Differential Equations",
      accentHex: "#96B898",
      formulas: [
        {
          label: "Equidimensional Form & Power-Law Indicial Equation ($x > 0$)",
          latex:
            "a x^2 y'' + b x y' + c y = g(x) \\quad (y = x^m) \\implies a\\,m(m - 1) + b\\,m + c = 0",
          condition: "On $x < 0$, substitute $|x|$ or $x = -e^t$; for nonhomogeneous $g(x)$, reduce via $x = e^t$ or use monic Variation of Parameters with $g(x)/(ax^2)$.",
        },
        {
          label: "Logarithmic Reduction ($x = e^t \\iff t = \\ln x$, $x > 0$)",
          latex:
            "\\theta = x\\frac{d}{dx} = \\frac{d}{dt}: \\quad x y' = \\dot{y}, \\quad x^2 y'' = \\ddot{y} - \\dot{y} \\implies a\\ddot{y} + (b - a)\\dot{y} + cy = g(e^t)",
          note: "Transforms any order Cauchy–Euler equation $x^k y^{(k)} = \\theta(\\theta-1)\\cdots(\\theta-k+1)y$ into a constant-coefficient ODE in $t = \\ln x$.",
        },
      ],
      table: {
        title: "Cauchy–Euler Homogeneous Solution Cases on x > 0",
        headers: ["Roots of a m(m − 1) + b m + c = 0", "Homogeneous Solution y_h(x)", "Qualitative Behavior as x → 0⁺"],
        rows: [
          ["Distinct real $m_1 \\neq m_2$", "$C_1 x^{m_1} + C_2 x^{m_2}$", "Algebraic growth/decay driven by $\\min(m_1, m_2)$"],
          ["Repeated real $m_1 = m_2 = m$", "$(C_1 + C_2 \\ln x)\\,x^m$", "Logarithmic factor $\\ln x$ slows decay or sharpens blowup"],
          ["Complex conjugates $m = \\alpha \\pm i\\beta$", "$x^{\\alpha}\\bigl[C_1\\cos(\\beta\\ln x) + C_2\\sin(\\beta\\ln x)\\bigr]$", "Infinitely fast log-periodic oscillation squeezing into $x = 0$"],
        ],
      },
    },
    {
      id: "power-series-frobenius",
      title: "5. Power Series Solutions Around Ordinary & Regular Singular Points",
      accentHex: "#B95869",
      formulas: [
        {
          label: "Ordinary Point vs. Regular Singular Point Classification ($y'' + P(x)y' + Q(x)y = 0$)",
          latex:
            "x_0 \\text{ Ordinary}: P, Q \\text{ analytic at } x_0; \\qquad x_0 \\text{ Regular Singular}: (x-x_0)P(x),\\; (x-x_0)^2 Q(x) \\text{ analytic at } x_0",
          condition:
            "Always normalize by the leading coefficient $a_2(x)$ first so $P(x) = a_1(x)/a_2(x)$ and $Q(x) = a_0(x)/a_2(x)$.",
        },
        {
          label: "Ordinary Point Power Series Ansatz & Recurrence Relation",
          latex:
            "y(x) = \\sum_{n=0}^{\\infty} a_n (x - x_0)^n, \\qquad y''(x) = \\sum_{n=0}^{\\infty} (n+2)(n+1)a_{n+2}(x - x_0)^n",
          note: "Two linearly independent solutions are uniquely seeded by $a_0 = y(x_0)$ and $a_1 = y'(x_0)$ with guaranteed radius $R \\ge \\operatorname{dist}(x_0, \\text{nearest complex singularity})$.",
        },
        {
          label: "Frobenius Method & Indicial Equation ($x_0$ Regular Singular Point)",
          latex:
            "y(x) = \\sum_{n=0}^{\\infty} a_n (x - x_0)^{n + r}, \\qquad r(r - 1) + p_0 r + q_0 = 0 \\quad \\Bigl(p_0 = \\lim_{x\\to x_0}(x-x_0)P,\\; q_0 = \\lim_{x\\to x_0}(x-x_0)^2 Q\\Bigr)",
          condition:
            "Let $r_1 \\ge r_2$ be real indicial roots: $r_1$ always generates $y_1 = |x-x_0|^{r_1}\\sum a_n(x-x_0)^n$; if $r_1 - r_2 \\notin \\mathbb{Z}$, $r_2$ gives $y_2$ directly, while equal/integer differences may introduce a $\\ln|x-x_0|$ term.",
        },
      ],
      table: {
        title: "Canonical Physics & Engineering Series ODEs",
        headers: ["Equation Name", "Standard Form", "Singularity at x = 0 & Key Phenomenon"],
        rows: [
          ["Airy Equation", "$y'' - xy = 0$", "Ordinary ($R = \\infty$); two-term recurrence $a_{n+3} = \\frac{a_n}{(n+3)(n+2)}$"],
          ["Legendre Equation", "$(1-x^2)y'' - 2xy' + \\ell(\\ell+1)y = 0$", "Ordinary at $0$ with singular poles at $\\pm 1$ ($R = 1$); truncates to polynomial $P_\\ell(x)$ when $\\ell \\in \\mathbb{Z}_{\\ge 0}$"],
          ["Hermite Equation", "$y'' - 2xy' + 2ny = 0$", "Ordinary ($R = \\infty$); truncates to Hermite polynomials $H_n(x)$ for integer $n \\ge 0$"],
          ["Bessel Equation", "$x^2 y'' + x y' + (x^2 - \\nu^2)y = 0$", "Regular singular at $0$; indicial equation $r^2 - \\nu^2 = 0$ yields $J_\\nu(x)$ and $Y_\\nu(x)$"],
        ],
      },
    },
  ],
};
