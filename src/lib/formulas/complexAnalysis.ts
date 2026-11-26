import type { FormulaSheetDefinition } from "./types";

export const COMPLEX_ANALYSIS_FORMULA_SHEET: FormulaSheetDefinition = {
  slug: "complex-analysis",
  volumeId: "vol-5",
  volumeLabel: "Volume V: Transforms & Complex Analysis",
  previewLatex:
    "\\frac{\\partial u}{\\partial x} = \\frac{\\partial v}{\\partial y}, \\quad \\frac{\\partial u}{\\partial y} = -\\frac{\\partial v}{\\partial x}, \\qquad f^{(n)}(z_0) = \\frac{n!}{2\\pi i}\\oint_C \\frac{f(z)}{(z-z_0)^{n+1}}\\,dz",
  title: "Complex Analysis: Analyticity, Cauchy Integral Formulas, Laurent Series & Residues",
  shortTitle: "Complex Analysis",
  subtitle:
    "Complex limits, differentiability vs. analyticity, Cartesian and polar Cauchy–Riemann equations, harmonic conjugates & Milne–Thomson, line integrals & path independence, Cauchy–Goursat, Cauchy's Integral Formula and n-th derivatives, singularities, Taylor/Laurent expansions, and Residue Calculus for real integrals.",
  badge: "FORMULA SHEET • MODULES 5.1–5.2",
  accentHex: "#D5658B",
  backChapterRoute:
    "/transforms-complex-analysis/complex-functions-conformal/cauchy-riemann-conformal",
  backChapterLabel:
    "Back to Ch. 5.1.2: Complex Limits, Analyticity, Cauchy–Riemann & Harmonic Conjugates",
  relatedSlugs: ["laplace-fourier-transforms", "vector-calculus", "taylor-expansions"],
  accuracyNotes: [
    "Point Differentiability vs. Analyticity Caveat: A function $f(z)$ is analytic (holomorphic) at $z_0$ only if $f'(z)$ exists at $z_0$ AND throughout some open neighborhood disk $|z - z_0| < \\varepsilon$. Counterexample: $f(z) = |z|^2 = x^2 + y^2$ satisfies the Cauchy–Riemann equations at $(0,0)$ yet is differentiable ONLY at the origin — it is nowhere analytic!",
    "Cauchy–Riemann Continuity Hypothesis: Satisfaction of $u_x = v_y$ and $u_y = -v_x$ at $(x_0, y_0)$ is necessary for differentiability, and becomes sufficient once all four first partials $u_x, u_y, v_x, v_y$ are continuous in a neighborhood of $(x_0, y_0)$.",
    "Simply Connected Domain Caveat for Cauchy–Goursat & Path Independence: $\\oint_C f(z)\\,dz = 0$ holds for analytic $f$ only when the closed curve $C$ encloses NO singularities (the interior domain must be simply connected). Around a pole like $1/(z - z_0)$ in $\\mathbb{C} \\setminus \\{z_0\\}$, $\\oint_C \\frac{dz}{z-z_0} = 2\\pi i \\neq 0$.",
    "Laurent Annular Sensitivity: The same rational function (e.g. $\\frac{1}{(z-1)(z-2)}$) possesses completely different Taylor/Laurent coefficients in each concentric annulus centered at $z_0$ ($|z|<1$ vs. $1<|z|<2$ vs. $|z|>2$); always match your geometric series ratio $|z/a|<1$ vs. $|a/z|<1$ to the specified annulus.",
  ],
  sections: [
    {
      id: "complex-limits-cr-harmonic",
      title: "1. Limits, Differentiability, Cauchy–Riemann & Harmonic Conjugates",
      accentHex: "#D5658B",
      formulas: [
        {
          label: "Complex Limit & Derivative Along Arbitrary Approach Paths",
          latex:
            "f'(z_0) = \\lim_{\\Delta z \\to 0} \\frac{f(z_0 + \\Delta z) - f(z_0)}{\\Delta z} \\qquad (\\Delta z = r e^{i\\theta} \\to 0 \\text{ independently of } \\theta)",
          condition:
            "Limit must return the identical complex number from EVERY curve in $\\mathbb{C}$; path-dependent functions (e.g. $\\bar{z}/z$ at $0$) fail.",
        },
        {
          label: "Cartesian Cauchy–Riemann Equations",
          latex:
            "f(x + iy) = u(x,y) + i\\,v(x,y) \\implies \\frac{\\partial u}{\\partial x} = \\frac{\\partial v}{\\partial y}, \\quad \\frac{\\partial u}{\\partial y} = -\\frac{\\partial v}{\\partial x}, \\qquad f'(z) = u_x + i v_x = v_y - i u_y",
          condition: "Sufficient for $f$ analytic when $u, v \\in C^1$ on domain $D$.",
        },
        {
          label: "Polar Cauchy–Riemann Equations",
          latex:
            "u_r = \\frac{1}{r}v_\\theta, \\qquad v_r = -\\frac{1}{r}u_\\theta, \\qquad f'(re^{i\\theta}) = e^{-i\\theta}(u_r + i v_r)",
          condition: "Applies cleanly for $r > 0$ (e.g. $\\operatorname{Log} z = \\ln r + i\\theta$ away from branch cut).",
        },
        {
          label: "Harmonic Conjugate & Milne–Thomson Reconstruction",
          latex:
            "\\nabla^2 u = u_{xx} + u_{yy} = 0, \\quad \\nabla^2 v = 0, \\qquad f'(z) = \\phi_1(z, 0) - i\\,\\phi_2(z, 0)",
          note: "Here $\\phi_1(x,y) = u_x(x,y)$ and $\\phi_2(x,y) = u_y(x,y)$; integrating $f'(z)$ recovers $f(z) = u + iv$ up to a pure imaginary constant $iC$.",
        },
      ],
    },
    {
      id: "complex-line-integrals",
      title: "2. Complex Line Integrals, ML-Inequality & Path Independence",
      accentHex: "#8D9FCE",
      formulas: [
        {
          label: "Parametric Evaluation of Complex Line Integral",
          latex:
            "\\int_\\gamma f(z)\\,dz = \\int_a^b f\\bigl(z(t)\\bigr)\\,z'(t)\\,dt = \\int_\\gamma (u\\,dx - v\\,dy) + i\\int_\\gamma (v\\,dx + u\\,dy)",
          condition: "Piecewise smooth curve $\\gamma: [a,b] \\to \\mathbb{C}$ inside the domain of continuous $f$.",
        },
        {
          label: "ML-Inequality (Darboux Upper Bound)",
          latex:
            "\\left|\\int_\\gamma f(z)\\,dz\\right| \\le M\\,L, \\qquad M = \\max_{z\\in\\gamma}|f(z)|, \\quad L = \\int_a^b |z'(t)|\\,dt",
          note: "Foundational tool for proving large semicircular contour arcs vanish as radius $R \\to \\infty$.",
        },
        {
          label: "Path Independence & Complex Fundamental Theorem",
          latex:
            "\\int_{z_A}^{z_B} f(z)\\,dz = F(z_B) - F(z_A) \\iff F'(z) = f(z) \\iff \\oint_C f(z)\\,dz = 0 \\;(\\forall\\text{ closed }C \\subset D)",
          condition: "Guaranteed on any simply connected domain $D$ where $f$ is analytic; fails for non-analytic integrands like $\\bar{z}$.",
        },
      ],
    },
    {
      id: "cauchy-theorems-derivatives",
      title: "3. Cauchy's Integral Theorem, Integral Formula & n-th Derivatives",
      accentHex: "#B95869",
      formulas: [
        {
          label: "Cauchy–Goursat Integral Theorem",
          latex:
            "\\oint_C f(z)\\,dz = 0",
          condition: "$f$ analytic inside and on simple closed piecewise-smooth loop $C$ in a simply connected region (no derivative continuity extra assumption required).",
        },
        {
          label: "Cauchy's Integral Formula (Interior Value from Boundary)",
          latex:
            "f(z_0) = \\frac{1}{2\\pi i}\\oint_C \\frac{f(z)}{z - z_0}\\,dz",
          condition: "$f$ analytic inside and on positively oriented simple closed curve $C$, with $z_0$ strictly inside $C$.",
        },
        {
          label: "Cauchy's Generalized Integral Formula (n-th Derivatives)",
          latex:
            "f^{(n)}(z_0) = \\frac{n!}{2\\pi i}\\oint_C \\frac{f(z)}{(z - z_0)^{n+1}}\\,dz \\qquad (n = 0, 1, 2, \\dots)",
          note: "Proves complex differentiability once implies infinite differentiability ($C^\\infty$ and analytic power series!).",
        },
        {
          label: "Cauchy's Inequality & Liouville's Theorem",
          latex:
            "|f^{(n)}(z_0)| \\le \\frac{n!\\,M_R}{R^n}, \\qquad f \\text{ entire and bounded } (|f(z)|\\le M) \\implies f(z) \\equiv \\text{const}",
          note: "Every non-constant entire function (e.g. $e^z, \\sin z, z^n$) must be unbounded across $\\mathbb{C}$ (supporting the Fundamental Theorem of Algebra).",
        },
      ],
    },
    {
      id: "singularities-taylor-laurent",
      title: "4. Isolated Singularities, Complex Taylor Disks & Laurent Annuli",
      accentHex: "#029091",
      formulas: [
        {
          label: "Complex Taylor Series (Disk of Analyticity)",
          latex:
            "f(z) = \\sum_{n=0}^{\\infty} a_n (z - z_0)^n, \\qquad a_n = \\frac{f^{(n)}(z_0)}{n!} = \\frac{1}{2\\pi i}\\oint_C \\frac{f(\\zeta)}{(\\zeta - z_0)^{n+1}}\\,d\\zeta",
          condition: "Converges on the largest open disk $|z - z_0| < R$ free of singularities of $f$.",
        },
        {
          label: "Complex Laurent Series (Concentric Annulus r < |z − z₀| < R)",
          latex:
            "f(z) = \\underbrace{\\sum_{n=0}^{\\infty} a_n(z-z_0)^n}_{\\text{Analytic part}} + \\underbrace{\\sum_{n=1}^{\\infty} \\frac{b_n}{(z-z_0)^n}}_{\\text{Principal part}}, \\qquad c_k = \\frac{1}{2\\pi i}\\oint_C \\frac{f(\\zeta)}{(\\zeta-z_0)^{k+1}}\\,d\\zeta",
          note: "Coefficient $b_1 = c_{-1} = a_{-1}$ of $(z-z_0)^{-1}$ is the Residue $\\operatorname{Res}(f, z_0)$.",
        },
      ],
      table: {
        title: "Classification of Isolated Singularities at z₀ via Laurent Principal Part",
        headers: ["Singularity Type", "Principal Part Terms", "Limit Behavior as z → z₀", "Prototypical Example"],
        rows: [
          [
            "Removable Singularity",
            "$0$ negative-power terms ($b_n = 0$ for all $n \\ge 1$)",
            "Finite limit $\\lim_{z\\to z_0} f(z)$ exists; bounded near $z_0$",
            "$\\frac{\\sin z}{z}$ or $\\frac{1-\\cos z}{z^2}$ at $z_0 = 0$",
          ],
          [
            "Pole of Order $m \\ge 1$",
            "Finite: $b_m \\neq 0$ and $b_n = 0$ for all $n > m$",
            "$\\lim_{z\\to z_0} |f(z)| = +\\infty$ along every approach path",
            "$\\frac{1}{z^2}$ (order $2$), $\\frac{e^z}{(z-1)^3}$ (order $3$)",
          ],
          [
            "Essential Singularity",
            "Infinitely many nonzero $b_n$ ($n = 1, 2, 3, \\dots$)",
            "Limit does not exist; takes every value in $\\mathbb{C}$ (except at most $1$) arbitrarily near $z_0$ (Picard)",
            "$e^{1/z} = \\sum_{n=0}^{\\infty} \\frac{1}{n!\\,z^n}$ at $z_0 = 0$",
          ],
        ],
      },
      examples: [
        {
          title: "Expanding f(z) = 1 / ((z − 1)(z − 2)) Across Three Distinct Regions Around z₀ = 0",
          stepsLatex: [
            "f(z) = \\frac{1}{(z-1)(z-2)} = \\frac{1}{z-2} - \\frac{1}{z-1}",
            "\\text{Region I (}|z| < 1\\text{ Taylor Disk): } f(z) = -\\frac{1}{2}\\sum_{n=0}^\\infty \\left(\\frac{z}{2}\\right)^n + \\sum_{n=0}^\\infty z^n = \\sum_{n=0}^\\infty \\left(1 - \\frac{1}{2^{n+1}}\\right)z^n",
            "\\text{Region II (}1 < |z| < 2\\text{ Laurent Annulus): } f(z) = -\\frac{1}{2}\\sum_{n=0}^\\infty \\left(\\frac{z}{2}\\right)^n - \\sum_{n=1}^\\infty \\frac{1}{z^n}",
            "\\text{Region III (}|z| > 2\\text{ Outer Annulus): } f(z) = \\sum_{n=1}^\\infty \\frac{2^{n-1} - 1}{z^n}",
          ],
          takeaway:
            "Notice that ONLY the specified annulus dictates whether to pull out the constant ($|z/a|<1$) or factor out $z$ ($|a/z|<1$) in geometric expansion.",
        },
      ],
    },
    {
      id: "residue-real-integrals",
      title: "5. Residue Theorem & Evaluation of Real Definite/Improper Integrals",
      accentHex: "#96B898",
      formulas: [
        {
          label: "Cauchy's Residue Theorem",
          latex:
            "\\oint_C f(z)\\,dz = 2\\pi i \\sum_{z_k \\in \\operatorname{int}(C)} \\operatorname{Res}(f, z_k)",
          condition: "$f$ analytic inside and on positively oriented loop $C$ except for finitely many isolated singularities $z_k$ inside $C$.",
        },
        {
          label: "Residue at a Pole of Order m (Simple Pole m = 1)",
          latex:
            "\\operatorname{Res}(f, z_0) = \\frac{1}{(m-1)!}\\lim_{z \\to z_0}\\frac{d^{m-1}}{dz^{m-1}}\\Bigl[(z - z_0)^m f(z)\\Bigr], \\qquad \\operatorname{Res}\\!\\left(\\frac{P}{Q}, z_0\\right) = \\frac{P(z_0)}{Q'(z_0)}",
          condition: "Quotient rule $\\frac{P(z_0)}{Q'(z_0)}$ holds whenever $Q$ has a simple zero ($Q(z_0)=0,\\; Q'(z_0)\\neq 0$) and $P(z_0)\\neq 0$.",
        },
      ],
      table: {
        title: "Three Standard Contour Recipes for Evaluating Real Integrals via Residues",
        headers: ["Integral Type", "Contour Substitution & Path", "Vanishing Arc Condition", "Closed Result"],
        rows: [
          [
            "Type I: $\\int_0^{2\\pi} R(\\cos\\theta, \\sin\\theta)\\,d\\theta$",
            "$z = e^{i\\theta}$, $\\cos\\theta = \\tfrac{z+z^{-1}}{2}$, $\\sin\\theta = \\tfrac{z-z^{-1}}{2i}$, $d\\theta = \\tfrac{dz}{iz}$ along $|z|=1$",
            "Closed loop already (no arc limit needed!)",
            "$2\\pi i \\sum_{|z_k|<1} \\operatorname{Res}\\!\\left(\\tfrac{f(z)}{iz}, z_k\\right)$",
          ],
          [
            "Type II: $\\int_{-\\infty}^{\\infty} \\frac{P(x)}{Q(x)}\\,dx$ (no real poles)",
            "Close $[-R, R]$ with upper semicircle $\\Gamma_R$ ($\\operatorname{Im} z \\ge 0$)",
            "$\\deg Q \\ge \\deg P + 2 \\implies \\int_{\\Gamma_R} \\to 0$ as $R \\to \\infty$",
            "$2\\pi i \\sum_{\\operatorname{Im} z_k > 0} \\operatorname{Res}\\!\\left(\\tfrac{P}{Q}, z_k\\right)$",
          ],
          [
            "Type III: $\\int_{-\\infty}^{\\infty} \\frac{P(x)}{Q(x)} e^{i a x}\\,dx$ ($a > 0$)",
            "Upper semicircle $\\Gamma_R$ (with $e^{iaz}$ replacing $\\cos ax$ / $\\sin ax$)",
            "Jordan's Lemma: $\\frac{P(z)}{Q(z)} \\to 0$ ($\\deg Q \\ge \\deg P + 1$) suffices",
            "Take $\\operatorname{Re}$ or $\\operatorname{Im}$ of $2\\pi i \\sum_{\\operatorname{Im} z_k > 0} \\operatorname{Res}$",
          ],
        ],
      },
    },
  ],
};
