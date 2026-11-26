import type { FormulaSheetDefinition } from "./types";

export const NUMERICAL_ANALYSIS_FORMULA_SHEET: FormulaSheetDefinition = {
  slug: "numerical-analysis",
  volumeId: "vol-6",
  volumeLabel: "Volume VI: Probability, Statistics & Numerical Methods",
  previewLatex:
    "x_{k+1} = x_k - \\frac{f(x_k)}{f'(x_k)}, \\qquad \\int_a^b f(x)\\,dx \\approx \\frac{h}{3}\\Bigl[y_0 + y_n + 4\\!\\sum_{\\text{odd}}y_i + 2\\!\\sum_{\\text{even}}y_i\\Bigr]",
  title: "Numerical Analysis: Iterative Linear Solvers, Roots, Interpolation & Quadrature",
  shortTitle: "Numerical Analysis",
  subtitle:
    "Jacobi and Gauss–Seidel linear iterations, Bisection, Regula Falsi, Fixed-Point and Newton–Raphson root finding, finite differences, Newton forward/backward & Lagrange interpolation with error bounds, Trapezoidal, Simpson's 1/3, Gauss–Legendre quadrature, and RK4.",
  badge: "FORMULA SHEET • MODULE 6.2",
  accentHex: "#D35323",
  backChapterRoute:
    "/probability-numerical-methods/numerical-methods/iterative-linear-solvers",
  backChapterLabel: "Back to Ch. 6.2.1: Jacobi & Gauss–Seidel Linear Solvers",
  relatedSlugs: [
    "probability-distributions",
    "linear-algebra-spaces-systems",
    "taylor-expansions",
    "integrals",
  ],
  accuracyNotes: [
    "Strict Diagonal Dominance Guard (Jacobi & Gauss–Seidel): Requiring $|a_{ii}| > \\sum_{j\\neq i}|a_{ij}|$ for every row guarantees convergence of both Jacobi and Gauss–Seidel from ANY initial guess $\\mathbf{x}^{(0)}$. If violated, first try swapping equations (pivoting) to place largest magnitudes on the diagonal before rejecting iterative solvers.",
    "Fixed-Point Contraction vs. Newton Tangents: Fixed-point iteration $x_{n+1} = g(x_n)$ converges locally if $|g'(r)| < 1$ and diverges whenever $|g'(r)| > 1$. Newton–Raphson achieves quadratic convergence ($O(e_n^2)$) only at simple roots where $f'(r) \\neq 0$; near multiple roots or horizontal tangents ($f'(x_n) \\approx 0$), steps collapse or shoot far away.",
    "Even-Interval Requirement for Simpson's 1/3 Rule: Composite Simpson's $1/3$ applies parabolic arcs over consecutive pairs of subintervals, so the subinterval count $n$ MUST be even (meaning $n+1$ equally spaced sample points). Use Trapezoidal or Simpson's $3/8$ on an odd final triplet if $n$ is odd.",
    "High-Degree Equispaced Interpolation Caveat (Runge Phenomenon): Raising polynomial degree $n$ over uniform grid nodes can trigger violent endpoint oscillation ($\\max |R_n(x)|$ diverges even for smooth curves like $1/(1+25x^2)$); prefer piecewise splines or Chebyshev nodes at high $n$.",
  ],
  sections: [
    {
      id: "iterative-linear-solvers",
      title: "1. Iterative Linear Solvers: Jacobi & Gauss–Seidel",
      accentHex: "#D35323",
      intro:
        "Splitting $A = D + L + U$ into diagonal $D$, strictly lower $L$, and strictly upper $U$ parts replaces $O(n^3)$ direct elimination with rapidly converging fixed-point updates on sparse, diagonally dominant systems.",
      formulas: [
        {
          label: "Jacobi Iteration (Simultaneous Update)",
          latex:
            "x_i^{(k+1)} = \\frac{1}{a_{ii}}\\left(b_i - \\sum_{j \\neq i} a_{ij}x_j^{(k)}\\right), \\qquad \\mathbf{x}^{(k+1)} = -D^{-1}(L + U)\\mathbf{x}^{(k)} + D^{-1}\\mathbf{b}",
          condition: "Requires $a_{ii} \\neq 0$ for all $i$; every coordinate uses only previous iteration $(k)$.",
        },
        {
          label: "Gauss–Seidel Iteration (Sequential In-Place Update)",
          latex:
            "x_i^{(k+1)} = \\frac{1}{a_{ii}}\\left(b_i - \\sum_{j < i} a_{ij}x_j^{(k+1)} - \\sum_{j > i} a_{ij}x_j^{(k)}\\right), \\qquad \\mathbf{x}^{(k+1)} = -(D + L)^{-1}U\\mathbf{x}^{(k)} + (D + L)^{-1}\\mathbf{b}",
          note: "Uses newly updated $x_j^{(k+1)}$ immediately within sweep $k+1$ — typically converging in roughly half the iterations of Jacobi.",
        },
        {
          label: "Sufficient Strict Diagonal Dominance Criterion",
          latex:
            "|a_{ii}| > \\sum_{\\substack{j=1 \\\\ j\\neq i}}^{n} |a_{ij}| \\quad (i = 1,\\dots,n) \\;\\Longrightarrow\\; \\rho(T_{\\text{J}}),\\,\\rho(T_{\\text{GS}}) < 1",
          condition: "Necessary and sufficient for any initial $\\mathbf{x}^{(0)}$: spectral radius $\\rho(T) < 1$ of iteration matrix $T$.",
        },
      ],
      examples: [
        {
          title: "One Iteration of Jacobi vs. Gauss–Seidel on a Diagonally Dominant 3×3 System",
          stepsLatex: [
            "4x_1 - x_2 + x_3 = 1, \\quad -x_1 + 5x_2 - x_3 = 10, \\quad x_1 - x_2 + 4x_3 = -5 \\qquad (|a_{ii}| > \\text{row sum}:\\; 4>2,\\; 5>2,\\; 4>2)",
            "\\mathbf{x}^{(0)} = (0,0,0)^T \\implies \\text{Jacobi: } x_1^{(1)} = \\tfrac{1}{4}(1) = 0.25,\\; x_2^{(1)} = \\tfrac{1}{5}(10) = 2,\\; x_3^{(1)} = \\tfrac{1}{4}(-5) = -1.25",
            "\\text{Gauss–Seidel: } x_1^{(1)} = 0.25, \\; x_2^{(1)} = \\tfrac{1}{5}(10 + 0.25 + 0) = 2.05, \\; x_3^{(1)} = \\tfrac{1}{4}(-5 - 0.25 + 2.05) = -0.80",
          ],
          takeaway:
            "Exact solution is $(1, 2, -1)$: notice Gauss–Seidel's $x_3^{(1)} = -0.80$ is immediately closer to $-1$ than Jacobi's $-1.25$ after just one sweep.",
        },
      ],
    },
    {
      id: "transcendental-roots",
      title: "2. Transcendental Root-Finding: Bisection, Regula Falsi, Fixed-Point & Newton–Raphson",
      accentHex: "#8D9FCE",
      formulas: [
        {
          label: "Bisection Method & Guaranteed Error Bound",
          latex:
            "m_k = \\frac{a_k + b_k}{2}, \\qquad |r - m_k| \\le \\frac{b_0 - a_0}{2^k}",
          condition: "Requires $f$ continuous on $[a_0, b_0]$ with opposite endpoint signs $f(a_0)f(b_0) < 0$.",
        },
        {
          label: "Regula Falsi (False Position Chord Intersection)",
          latex:
            "c_k = \\frac{a_k f(b_k) - b_k f(a_k)}{f(b_k) - f(a_k)} = b_k - f(b_k)\\frac{b_k - a_k}{f(b_k) - f(a_k)}",
          note: "Maintains sign bracket $f(a_k)f(b_k) < 0$ like Bisection, though one endpoint can stagnate on strictly convex/concave curves.",
        },
        {
          label: "Fixed-Point Iteration & Contraction Test",
          latex:
            "f(x) = 0 \\iff x = g(x), \\qquad x_{n+1} = g(x_n), \\qquad |e_{n+1}| \\approx |g'(r)|\\,|e_n| \\;(|g'(r)| < 1)",
          condition: "Converges linearly if $g \\in C^1$ and $|g'(x)| \\le L < 1$ near root $r$; diverges whenever $|g'(r)| > 1$.",
        },
        {
          label: "Newton–Raphson Method (Quadratic Order)",
          latex:
            "x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}, \\qquad \\lim_{n\\to\\infty}\\frac{|e_{n+1}|}{|e_n|^2} = \\left|\\frac{f''(r)}{2f'(r)}\\right|",
          condition: "Requires $f'(r) \\neq 0$ (simple root) and $x_0$ inside the local basin of attraction.",
        },
      ],
      table: {
        title: "Comparison of Transcendental Equation Solvers for f(x) = 0",
        headers: ["Method", "Update Formula", "Order of Convergence", "Bracketing & Main Failure Trap"],
        rows: [
          [
            "Bisection",
            "$m_k = \\frac{1}{2}(a_k + b_k)$",
            "Linear (rate $1/2$)",
            "Guaranteed bracket; slow; misses even-order tangent roots ($x^2=0$)",
          ],
          [
            "Regula Falsi",
            "Secant $x$-intercept keeping $f(a)f(b)<0$",
            "Linear (superlinear only when modified)",
            "Guaranteed bracket; one endpoint stalls if $f''$ keeps fixed sign",
          ],
          [
            "Fixed-Point",
            "$x_{n+1} = g(x_n)$",
            "Linear with ratio $|g'(r)|$",
            "Open (no bracket); diverges immediately if $|g'(r)| > 1$",
          ],
          [
            "Newton–Raphson",
            "$x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$",
            "Quadratic ($p=2$, simple roots)",
            "Open (needs $f'(x)$); breaks if $f'(x_n)\\approx 0$ or degrades to linear at multiple roots",
          ],
        ],
      },
    },
    {
      id: "finite-differences-interpolation",
      title: "3. Finite Differences, Interpolation Formulas & Remainder Error",
      accentHex: "#029091",
      formulas: [
        {
          label: "Forward (Δ), Backward (∇) & Shift (E) Operators",
          latex:
            "\\Delta y_k = y_{k+1} - y_k, \\qquad \\nabla y_k = y_k - y_{k-1}, \\qquad E y_k = y_{k+1} = (1 + \\Delta)y_k = (1 - \\nabla)^{-1}y_k",
          condition: "Equally spaced nodes $x_k = x_0 + k h$; higher differences recurse via $\\Delta^{m} y_k = \\Delta^{m-1} y_{k+1} - \\Delta^{m-1} y_k$.",
        },
        {
          label: "Newton's Forward Interpolation Formula (Near x₀)",
          latex:
            "P_n(x_0 + u h) = y_0 + u\\,\\Delta y_0 + \\frac{u(u-1)}{2!}\\Delta^2 y_0 + \\cdots + \\frac{u(u-1)\\cdots(u-n+1)}{n!}\\Delta^n y_0",
          condition: "Dimensionless offset $u = \\frac{x - x_0}{h}$; best accuracy near the top of the table ($0 \\le u \\le 1$).",
        },
        {
          label: "Newton's Backward Interpolation Formula (Near xₙ)",
          latex:
            "P_n(x_n + v h) = y_n + v\\,\\nabla y_n + \\frac{v(v+1)}{2!}\\nabla^2 y_n + \\cdots + \\frac{v(v+1)\\cdots(v+n-1)}{n!}\\nabla^n y_n",
          condition: "Dimensionless offset $v = \\frac{x - x_n}{h}$; best accuracy near the bottom of the table ($-1 \\le v \\le 0$).",
        },
        {
          label: "Lagrange Interpolation & Remainder Error Formula",
          latex:
            "P_n(x) = \\sum_{k=0}^{n} y_k L_k(x), \\quad L_k(x) = \\prod_{\\substack{j=0 \\\\ j\\neq k}}^{n} \\frac{x - x_j}{x_k - x_j}, \\qquad R_n(x) = f(x) - P_n(x) = \\frac{f^{(n+1)}(\\xi)}{(n+1)!}\\prod_{i=0}^{n}(x - x_i)",
          note: "Works for arbitrary non-uniform nodes $x_0, \\dots, x_n$; error $R_n(x) = 0$ identically whenever $f$ is a polynomial of degree $\\le n$.",
        },
      ],
    },
    {
      id: "numerical-integration",
      title: "4. Numerical Integration: Trapezoidal, Simpson's 1/3 & Gauss–Legendre",
      accentHex: "#96B898",
      formulas: [
        {
          label: "Composite Trapezoidal Rule & O(h²) Error",
          latex:
            "\\int_a^b f(x)\\,dx \\approx \\frac{h}{2}\\Bigl[y_0 + 2(y_1 + \\cdots + y_{n-1}) + y_n\\Bigr], \\qquad E_T = -\\frac{b-a}{12}h^2 f''(\\xi)",
          condition: "$h = (b-a)/n$; exact for degree $\\le 1$ linear functions.",
        },
        {
          label: "Composite Simpson's 1/3 Rule & O(h⁴) Error",
          latex:
            "\\int_a^b f(x)\\,dx \\approx \\frac{h}{3}\\Bigl[y_0 + 4(y_1 + y_3 + \\cdots + y_{n-1}) + 2(y_2 + y_4 + \\cdots + y_{n-2}) + y_n\\Bigr], \\qquad E_S = -\\frac{b-a}{180}h^4 f^{(4)}(\\xi)",
          condition: "Subinterval count $n$ MUST be even; integrates every cubic polynomial ($f^{(4)} \\equiv 0$) exactly.",
        },
        {
          label: "Gauss–Legendre Quadrature (Degree 2n − 1 Exactness)",
          latex:
            "\\int_{-1}^{1} f(x)\\,dx \\approx \\sum_{i=1}^{n} w_i\\,f(x_i) \\qquad \\bigl(P_n(x_i) = 0\\bigr)",
          note: "Transforms any $[a,b]$ via $x = \\tfrac{b-a}{2}t + \\tfrac{a+b}{2}$, $dx = \\tfrac{b-a}{2}dt$.",
        },
      ],
    },
    {
      id: "numerical-ode-solvers",
      title: "5. Initial-Value ODE Stepping: Euler, Heun & RK4",
      accentHex: "#AAA36D",
      formulas: [
        {
          label: "Forward Euler vs. Heun Predictor–Corrector",
          latex:
            "y_{n+1}^{\\text{Euler}} = y_n + h f(t_n, y_n) \\;[O(h)], \\qquad y_{n+1}^{\\text{Heun}} = y_n + \\frac{h}{2}\\bigl(f(t_n,y_n) + f(t_{n+1}, y_n + h f(t_n,y_n))\\bigr) \\;[O(h^2)]",
        },
        {
          label: "Classical Fourth-Order Runge–Kutta (RK4)",
          latex:
            "y_{n+1} = y_n + \\frac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4) \\qquad \\bigl(O(h^4) \\text{ global error}\\bigr)",
          note: "Uses $k_1 = f(t_n,y_n)$, $k_2 = f(t_n+\\tfrac{h}{2}, y_n+\\tfrac{h}{2}k_1)$, $k_3 = f(t_n+\\tfrac{h}{2}, y_n+\\tfrac{h}{2}k_2)$, $k_4 = f(t_n+h, y_n+h k_3)$.",
        },
      ],
    },
  ],
};
