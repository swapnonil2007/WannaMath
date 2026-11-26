import type { FormulaSheetDefinition } from "./types";

export const LAPLACE_FOURIER_FORMULA_SHEET: FormulaSheetDefinition = {
  slug: "laplace-fourier-transforms",
  volumeId: "vol-5",
  volumeLabel: "Volume V: Transforms & Complex Analysis",
  previewLatex:
    "F(s) = \\int_0^{\\infty} f(t)e^{-st}\\,dt, \\qquad \\hat{f}(\\omega) = \\int_{-\\infty}^{\\infty} f(t)e^{-i\\omega t}\\,dt",
  title: "Laplace Transforms, Convolution, Fourier Series & Fourier Transforms",
  shortTitle: "Laplace & Fourier",
  subtitle:
    "Unilateral Laplace integrals, s-plane Regions of Convergence (ROC) and BIBO stability, operational properties and convolution, orthogonal Fourier series, Parseval's identity, Gibbs overshoot, continuous Fourier pairs, and Heisenberg–Gabor uncertainty.",
  badge: "FORMULA SHEET • MODULES 5.3–5.4",
  accentHex: "#029091",
  backChapterRoute:
    "/transforms-complex-analysis/laplace-transforms/s-plane-poles-zeros",
  backChapterLabel:
    "Back to Ch. 5.3.1: The s-Plane Surface, Poles/Zeros & ROC",
  relatedSlugs: ["complex-analysis", "ode-methods", "integrals"],
  accuracyNotes: [
    "Final Value Theorem (FVT) Instability Caveat: $\\lim_{t\\to\\infty} f(t) = \\lim_{s\\to 0} sF(s)$ holds ONLY if every pole of $sF(s)$ lies strictly in the open left half-plane ($\\operatorname{Re}(p_k) < 0$). Applying FVT blindly to $F(s) = \\frac{\\omega}{s^2+\\omega^2}$ ($\\sin\\omega t$, poles on the imaginary axis at $\\pm i\\omega$) falsely predicts $0$ even though $\\sin\\omega t$ oscillates forever!",
    "Unilateral $0^-$ vs. $0^+$ Convention: Evaluating the unilateral Laplace integral from $t = 0^-$ captures any Dirac impulse $\\delta(t)$ located at the origin so $\\mathcal{L}\\{\\delta(t)\\} = 1$ and $\\mathcal{L}\\{f'(t)\\} = sF(s) - f(0^-)$.",
    "Fourier Normalization Conventions: This reference sheet uses the angular-frequency engineering convention $\\hat{f}(\\omega) = \\int_{-\\infty}^{\\infty} f(t)e^{-i\\omega t}\\,dt$ with $\\frac{1}{2\\pi}$ on the inverse integral; unitary ($\\frac{1}{\\sqrt{2\\pi}}$) and Hertz ($f = \\omega/(2\\pi)$) conventions simply redistribute the $2\\pi$ scaling.",
    "Gibbs $L^2$ vs. Uniform Convergence: At any jump discontinuity, Fourier partial sums converge in mean-square ($L^2$) and pointwise to the midpoint $\\tfrac{1}{2}[f(t^+)+f(t^-)]$, never uniformly—peak ringing locks at $\\approx 8.95\\%$ of the jump size as $N \\to \\infty$.",
  ],
  sections: [
    {
      id: "laplace-definitions-roc",
      title: "1. Laplace Transform, s-Plane ROC, Stability & Value Theorems",
      accentHex: "#029091",
      formulas: [
        {
          label: "Unilateral & Bilateral Laplace Transform ($s = \\sigma + i\\omega$)",
          latex:
            "F(s) = \\mathcal{L}\\{f(t)\\} = \\int_{0^-}^{\\infty} f(t)\\,e^{-\\sigma t}e^{-i\\omega t}\\,dt, \\qquad F_B(s) = \\int_{-\\infty}^{\\infty} f(t)e^{-st}\\,dt",
          condition:
            "Converges wherever $\\int_{0^-}^{\\infty} |f(t)|e^{-\\sigma t}\\,dt < \\infty$; the real damping factor $e^{-\\sigma t}$ tames exponentially growing causal signals.",
        },
        {
          label: "Causal Region of Convergence (ROC) & BIBO Stability",
          latex:
            "\\text{Causal ROC: } \\operatorname{Re}(s) > \\max_k \\operatorname{Re}(p_k), \\qquad \\text{BIBO Stable} \\iff \\text{ROC} \\supset \\{s = i\\omega\\}",
          condition:
            "A causal LTI system is BIBO stable if and only if all transfer-function poles satisfy $\\operatorname{Re}(p_k) < 0$, placing the imaginary axis $\\sigma = 0$ inside the ROC.",
        },
        {
          label: "Bode Frequency-Response Slice ($s = i\\omega$) & Pole–Zero Geometry",
          latex:
            "|H(i\\omega)| = |K|\\,\\frac{\\prod_i |i\\omega - z_i|}{\\prod_j |i\\omega - p_j|}",
          note: "Evaluating $|H(s)|$ along $\\sigma = 0$ divides geometric vector distances from $i\\omega$ to zeros $z_i$ by distances to poles $p_j$.",
        },
        {
          label: "Initial Value Theorem (IVT) & Final Value Theorem (FVT)",
          latex:
            "f(0^+) = \\lim_{s\\to\\infty} sF(s), \\qquad \\lim_{t\\to\\infty} f(t) = \\lim_{s\\to 0} sF(s)",
          condition:
            "IVT assumes $f$ has no impulses at $0$ ($F(s)$ strictly proper). FVT holds ONLY when all poles of $sF(s)$ lie strictly in the open left half-plane $\\operatorname{Re}(s) < 0$.",
        },
      ],
    },
    {
      id: "laplace-pairs-properties",
      title: "2. Standard Laplace Pairs, Operational Rules & Convolution",
      accentHex: "#8D9FCE",
      formulas: [
        {
          label: "Time-Derivative Rules (Unilateral $0^-$ Initial Conditions)",
          latex:
            "\\mathcal{L}\\{f'(t)\\} = sF(s) - f(0^-), \\qquad \\mathcal{L}\\{f''(t)\\} = s^2F(s) - s\\,f(0^-) - f'(0^-)",
          condition: "Turns constant-coefficient linear ODEs into rational algebra in $s$.",
        },
        {
          label: "First Shift ($s$-Shift) & Second Shift (Time Delay $a > 0$)",
          latex:
            "\\mathcal{L}\\{e^{at}f(t)\\} = F(s - a), \\qquad \\mathcal{L}\\{u(t-a)f(t-a)\\} = e^{-as}F(s)",
          condition: "$s$-shift moves ROC right by $\\operatorname{Re}(a)$; $u(t-a)$ is the causal Heaviside unit step.",
        },
        {
          label: "Frequency Differentiation",
          latex: "\\mathcal{L}\\{t^n f(t)\\} = (-1)^n \\frac{d^n}{ds^n}F(s) \\qquad (n \\in \\mathbb{N})",
        },
        {
          label: "Causal Convolution Theorem",
          latex:
            "(x * h)(t) = \\int_0^t x(\\tau)\\,h(t - \\tau)\\,d\\tau \\;\\longleftrightarrow\\; Y(s) = X(s)\\,H(s)",
          condition:
            "Valid when $x(t), h(t) = 0$ for $t < 0$; the output ROC contains $\\text{ROC}_X \\cap \\text{ROC}_H$.",
        },
      ],
      table: {
        title: "Canonical Unilateral Laplace Transform Pairs",
        headers: ["Time Signal f(t) (t ≥ 0)", "Transform F(s)", "Region of Convergence (ROC)"],
        rows: [
          ["$\\delta(t)$", "$1$", "All $s \\in \\mathbb{C}$"],
          ["$\\delta(t - a)$ ($a \\ge 0$)", "$e^{-as}$", "All $s \\in \\mathbb{C}$"],
          ["$u(t)$ (Unit step)", "$\\frac{1}{s}$", "$\\operatorname{Re}(s) > 0$"],
          ["$t^n$ ($n = 0,1,2,\\dots$)", "$\\frac{n!}{s^{n+1}}$", "$\\operatorname{Re}(s) > 0$"],
          ["$e^{at}$", "$\\frac{1}{s - a}$", "$\\operatorname{Re}(s) > \\operatorname{Re}(a)$"],
          ["$\\sin(\\omega t)$", "$\\frac{\\omega}{s^2 + \\omega^2}$", "$\\operatorname{Re}(s) > 0$"],
          ["$\\cos(\\omega t)$", "$\\frac{s}{s^2 + \\omega^2}$", "$\\operatorname{Re}(s) > 0$"],
          ["$e^{at}\\sin(\\omega t)$", "$\\frac{\\omega}{(s - a)^2 + \\omega^2}$", "$\\operatorname{Re}(s) > \\operatorname{Re}(a)$"],
        ],
      },
      examples: [
        {
          title: "Solving an Initial Value Problem Algebraicly via Partial Fractions",
          stepsLatex: [
            "y'' + 3y' + 2y = 0, \\qquad y(0^-) = 1, \\quad y'(0^-) = 0",
            "\\bigl(s^2 Y(s) - s\\bigr) + 3\\bigl(sY(s) - 1\\bigr) + 2Y(s) = 0 \\implies Y(s) = \\frac{s + 3}{(s + 1)(s + 2)}",
            "Y(s) = \\frac{2}{s + 1} - \\frac{1}{s + 2} \\implies y(t) = \\bigl(2e^{-t} - e^{-2t}\\bigr)u(t)",
          ],
          takeaway:
            "Both poles $s = -1, -2$ sit in the left half-plane, so the response decays smoothly back to zero.",
        },
      ],
    },
    {
      id: "fourier-series-gibbs",
      title: "3. Orthogonal Fourier Series, Parseval Energy & Gibbs Overshoot",
      accentHex: "#96B898",
      formulas: [
        {
          label: "Real Trigonometric Fourier Series on $[-L, L]$ ($\\omega_0 = \\pi/L$, $T = 2L$)",
          latex:
            "f(t) \\sim \\frac{a_0}{2} + \\sum_{n=1}^{\\infty} \\bigl(a_n\\cos(n\\omega_0 t) + b_n\\sin(n\\omega_0 t)\\bigr), \\qquad a_n = \\frac{1}{L}\\int_{-L}^{L} f(t)\\cos(n\\omega_0 t)\\,dt, \\quad b_n = \\frac{1}{L}\\int_{-L}^{L} f(t)\\sin(n\\omega_0 t)\\,dt",
          condition:
            "Even functions have $b_n = 0$ (cosine series); odd functions have $a_0 = a_n = 0$ (sine series).",
        },
        {
          label: "Complex Exponential Fourier Series ($T$-Periodic)",
          latex:
            "f(t) \\sim \\sum_{n=-\\infty}^{\\infty} c_n e^{in\\omega_0 t}, \\qquad c_n = \\frac{1}{T}\\int_0^T f(t)e^{-in\\omega_0 t}\\,dt \\qquad (\\omega_0 = \\frac{2\\pi}{T})",
          note: "For real signals $f(t)$, Hermitian symmetry holds: $c_{-n} = \\overline{c_n}$ and $c_0 = a_0/2$.",
        },
        {
          label: "Harmonic Orthogonality & Parseval's Power Identity",
          latex:
            "\\int_{-\\pi}^{\\pi} \\sin(nt)\\sin(mt)\\,dt = \\pi\\,\\delta_{nm}, \\qquad \\frac{1}{T}\\int_0^T |f(t)|^2\\,dt = \\sum_{n=-\\infty}^{\\infty} |c_n|^2 = \\frac{a_0^2}{4} + \\frac{1}{2}\\sum_{n=1}^{\\infty}(a_n^2 + b_n^2)",
        },
        {
          label: "Dirichlet Midpoint Convergence & Wilbraham–Gibbs Overshoot",
          latex:
            "S_N(t_0) \\to \\frac{f(t_0^+) + f(t_0^-)}{2}, \\qquad \\text{Gibbs Peak} = \\frac{1}{\\pi}\\int_0^{\\pi} \\frac{\\sin u}{u}\\,du - \\frac{1}{2} \\approx 8.949\\%",
          condition:
            "Piecewise smooth functions with jump discontinuities exhibit $O(1/n)$ coefficient decay and persistent $\\approx 8.95\\%$ overshoot near jumps; continuous piecewise-smooth waves decay faster at $O(1/n^2)$ with zero Gibbs spike.",
        },
      ],
    },
    {
      id: "fourier-transform-duality",
      title: "4. Continuous Fourier Transform, Duality & Heisenberg–Gabor Uncertainty",
      accentHex: "#D5658B",
      formulas: [
        {
          label: "Continuous Fourier Analysis & Inverse Synthesis Pair",
          latex:
            "\\hat{f}(\\omega) = \\int_{-\\infty}^{\\infty} f(t)e^{-i\\omega t}\\,dt, \\qquad f(t) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} \\hat{f}(\\omega)e^{i\\omega t}\\,d\\omega",
          condition:
            "Exists cleanly for $f \\in L^1(\\mathbb{R}) \\cap L^2(\\mathbb{R})$ (and extends via tempered distributions to constants and sinusoids).",
        },
        {
          label: "Time–Frequency Scaling, Shift & Derivative Properties",
          latex:
            "\\mathcal{F}\\{f(at)\\} = \\frac{1}{|a|}\\hat{f}\\!\\left(\\frac{\\omega}{a}\\right), \\quad \\mathcal{F}\\{f(t-t_0)\\} = e^{-i\\omega t_0}\\hat{f}(\\omega), \\quad \\mathcal{F}\\{f'(t)\\} = i\\omega\\,\\hat{f}(\\omega)",
          note: "Time compression ($|a|>1$) stretches frequency bandwidth proportionally wider.",
        },
        {
          label: "Continuous Convolution & Plancherel Energy Identity",
          latex:
            "\\mathcal{F}\\{(x * h)(t)\\} = \\hat{x}(\\omega)\\,\\hat{h}(\\omega), \\qquad \\int_{-\\infty}^{\\infty} |f(t)|^2\\,dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} |\\hat{f}(\\omega)|^2\\,d\\omega",
        },
        {
          label: "Heisenberg–Gabor Time–Bandwidth Uncertainty Principle",
          latex:
            "\\Delta t \\cdot \\Delta\\omega \\ge \\frac{1}{2} \\qquad \\Bigl(\\text{equality uniquely for Gaussian packets } f(t) = A e^{-a t^2}\\Bigr)",
          condition:
            "Measured using normalized $L^2$ RMS spreads $\\Delta t$ in time and $\\Delta\\omega$ in angular frequency.",
        },
      ],
      table: {
        title: "Canonical Continuous Fourier Transform Pairs (Angular Frequency ω)",
        headers: ["Signal f(t)", "Spectrum f̂(ω)", "Key Structural Feature"],
        rows: [
          ["$e^{-a t^2}$ ($a > 0$)", "$\\sqrt{\\frac{\\pi}{a}}\\,e^{-\\omega^2/(4a)}$", "Minimum-uncertainty Gaussian dual"],
          ["$\\operatorname{rect}(t/T)$ ($|t| \\le T/2$)", "$T\\,\\operatorname{sinc}\\!\\left(\\frac{\\omega T}{2\\pi}\\right) = \\frac{2\\sin(\\omega T/2)}{\\omega}$", "Sharp box edges produce slow $1/\\omega$ tails"],
          ["$e^{-a|t|}$ ($a > 0$)", "$\\frac{2a}{a^2 + \\omega^2}$", "Two-sided exponential $\\leftrightarrow$ Lorentzian"],
          ["$\\delta(t)$", "$1$", "Flat white spectrum across all $\\omega$"],
          ["$1$ (DC constant)", "$2\\pi\\,\\delta(\\omega)$", "Pure zero-frequency impulse"],
          ["$\\cos(\\omega_0 t)$", "$\\pi\\bigl[\\delta(\\omega - \\omega_0) + \\delta(\\omega + \\omega_0)\\bigr]$", "Symmetric conjugate line pair at $\\pm\\omega_0$"],
        ],
      },
    },
  ],
};
