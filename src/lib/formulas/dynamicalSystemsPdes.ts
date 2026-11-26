import type { FormulaSheetDefinition } from "./types";

export const DYNAMICAL_SYSTEMS_PDES_SHEET: FormulaSheetDefinition = {
  slug: "dynamical-systems-pdes",
  volumeId: "vol-4",
  volumeLabel: "Volume IV: Differential Equations & Dynamical Systems",
  previewLatex:
    "\\lambda^2 - \\tau\\lambda + \\Delta = 0, \\qquad \\frac{\\partial u}{\\partial t} = \\alpha\\nabla^2 u, \\qquad \\frac{\\partial^2 u}{\\partial t^2} = c^2\\nabla^2 u",
  title: "Oscillations, Phase-Plane Dynamical Systems & Heat/Wave PDEs",
  shortTitle: "Oscillations, Phase & PDEs",
  subtitle:
    "Damped and forced harmonic oscillators, resonance gain/phase, 2D Poincaré trace–determinant phase portraits, nonlinear Jacobians & limit cycles, and 1D/2D Heat & Wave partial differential equations.",
  badge: "FORMULA SHEET • MODULES 4.2–4.4",
  accentHex: "#029091",
  backChapterRoute:
    "/differential-equations/phase-plane-systems/linear-phase-portraits",
  backChapterLabel:
    "Back to Ch. 4.3.1: 2D Linear Phase Portraits (Trace–Determinant)",
  relatedSlugs: [
    "differential-equations-odes",
    "laplace-fourier-transforms",
    "linear-algebra-eigen-decompositions",
  ],
  accuracyNotes: [
    "Forced Resonance Cutoff ($\\zeta \\ge 1/\\sqrt{2}$): Because $\\omega_{\\text{res}} = \\omega_n\\sqrt{1 - 2\\zeta^2}$, viscous damping with $\\zeta \\ge 1/\\sqrt{2} \\approx 0.7071$ eliminates the steady-state frequency peak completely—amplitude decreases monotonically with frequency.",
    "Hartman–Grobman Non-Hyperbolic Caveat: Local linearization $\\dot{\\mathbf{x}} \\approx J(\\mathbf{x}^*)(\\mathbf{x}-\\mathbf{x}^*)$ matches true nonlinear portrait topology ONLY when $\\operatorname{Re}(\\lambda_k) \\neq 0$ (hyperbolic equilibria). Linear centers ($\\tau = 0, \\Delta > 0$) can deform into faint spirals or foci once nonlinear terms act.",
    "Poincaré–Bendixson Planar Constraint: Smooth 2D autonomous planar flows cannot exhibit chaos; bounded forward orbits without equilibria must approach a closed periodic limit cycle.",
    "Heat Equation Neumann Energy Conservation: Under insulated Neumann boundaries $u_x(0,t)=u_x(L,t)=0$, total thermal energy is conserved and every profile relaxes to its nonzero spatial average $a_0/2$ rather than decaying to zero.",
  ],
  sections: [
    {
      id: "harmonic-oscillators-resonance",
      title: "1. Damped & Forced Harmonic Oscillators, Beats & Resonance",
      accentHex: "#8D9FCE",
      formulas: [
        {
          label: "Natural Frequency & Dimensionless Damping Ratio ($m\\ddot{x} + c\\dot{x} + kx = 0$)",
          latex:
            "\\omega_n = \\sqrt{\\frac{k}{m}}, \\qquad \\zeta = \\frac{c}{2\\sqrt{mk}}, \\qquad s^2 + 2\\zeta\\omega_n s + \\omega_n^2 = 0 \\implies s_{1,2} = -\\zeta\\omega_n \\pm \\omega_n\\sqrt{\\zeta^2 - 1}",
          condition:
            "Three damping regimes: Underdamped ($0 \\le \\zeta < 1$, complex ring at $\\omega_d = \\omega_n\\sqrt{1-\\zeta^2}$), Critically Damped ($\\zeta = 1$, fastest return $(c_1+c_2 t)e^{-\\omega_n t}$), Overdamped ($\\zeta > 1$, slow real decay).",
        },
        {
          label: "Steady-State Forced Frequency Response ($m\\ddot{x} + c\\dot{x} + kx = F_0\\cos\\omega t$)",
          latex:
            "|H(i\\omega)| = \\frac{1/k}{\\sqrt{(1 - r^2)^2 + (2\\zeta r)^2}}, \\qquad \\phi(\\omega) = \\operatorname{atan2}\\bigl(2\\zeta r,\\; 1 - r^2\\bigr) \\qquad \\Bigl(r = \\frac{\\omega}{\\omega_n}\\Bigr)",
          note: "Phase lag crosses exactly $90^\\circ$ at $\\omega = \\omega_n$ regardless of damping.",
        },
        {
          label: "Resonant Peak Frequency & Undamped Beats",
          latex:
            "\\omega_{\\text{res}} = \\omega_n\\sqrt{1 - 2\\zeta^2} \\quad (\\zeta < 1/\\sqrt{2}), \\qquad x_p(t)\\big|_{\\zeta=0,\\,\\omega\\to\\omega_n} = \\frac{F_0}{2m\\omega_n}\\,t\\sin(\\omega_n t)",
        },
      ],
    },
    {
      id: "linear-phase-portraits-poincare",
      title: "2. 2D Linear Systems & Poincaré Trace–Determinant Plane",
      accentHex: "#029091",
      formulas: [
        {
          label: "Trace–Determinant Characteristic Law ($\\dot{\\mathbf{x}} = A\\mathbf{x}$)",
          latex:
            "\\tau = \\operatorname{tr}(A) = \\lambda_1 + \\lambda_2, \\qquad \\Delta = \\det(A) = \\lambda_1\\lambda_2, \\qquad \\lambda_{1,2} = \\frac{\\tau \\pm \\sqrt{\\tau^2 - 4\\Delta}}{2}",
          condition:
            "Asymptotic stability holds if and only if both $\\tau < 0$ and $\\Delta > 0$ (strict left-half-plane eigenvalues).",
        },
      ],
      table: {
        title: "Poincaré Trace–Determinant (τ, Δ) Classification Table",
        headers: ["Phase Portrait Type", "Trace / Det Condition", "Eigenvalue Geometry λ₁,₂", "Stability"],
        rows: [
          ["Saddle Point", "$\\Delta < 0$", "Real opposite signs $\\lambda_1 > 0 > \\lambda_2$", "Unstable (hyperbolic)"],
          ["Stable Node / Star / Degenerate", "$\\tau < 0,\\; 0 < \\Delta \\le \\tau^2/4$", "Both negative real ($\\lambda_1, \\lambda_2 < 0$)", "Asymptotically stable"],
          ["Unstable Node / Star / Degenerate", "$\\tau > 0,\\; 0 < \\Delta \\le \\tau^2/4$", "Both positive real ($\\lambda_1, \\lambda_2 > 0$)", "Unstable"],
          ["Stable Spiral (Focus)", "$\\tau < 0,\\; \\Delta > \\tau^2/4$", "Complex conjugate $\\alpha \\pm i\\beta$ with $\\alpha = \\tau/2 < 0$", "Asymptotically stable"],
          ["Unstable Spiral (Focus)", "$\\tau > 0,\\; \\Delta > \\tau^2/4$", "Complex conjugate $\\alpha \\pm i\\beta$ with $\\alpha = \\tau/2 > 0$", "Unstable"],
          ["Linear Center", "$\\tau = 0,\\; \\Delta > 0$", "Pure imaginary $\\pm i\\sqrt{\\Delta}$", "Neutrally stable (ellipses)"],
        ],
      },
    },
    {
      id: "nonlinear-stability-limit-cycles",
      title: "3. Nonlinear Phase Planes, Nullclines & Limit Cycles",
      accentHex: "#B95869",
      formulas: [
        {
          label: "Nullclines & Local Jacobian Linearization",
          latex:
            "\\dot{x} = f(x,y) = 0 \\;\\land\\; \\dot{y} = g(x,y) = 0 \\implies J(x^*, y^*) = \\begin{bmatrix} f_x & f_y \\\\ g_x & g_y \\end{bmatrix}_{(x^*,y^*)}",
          condition: "Equilibria occur strictly where an $x$-nullcline intersects a $y$-nullcline.",
        },
        {
          label: "Van der Pol Self-Sustained Oscillator & Poincaré–Bendixson",
          latex:
            "\\ddot{x} - \\mu(1 - x^2)\\dot{x} + x = 0 \\qquad (\\mu > 0)",
          note: "Negative damping inside $|x|<1$ pumps energy outward while positive damping for $|x|>1$ pulls orbits inward onto one unique attracting limit cycle.",
        },
      ],
    },
    {
      id: "heat-wave-pdes",
      title: "4. Separation of Variables: Heat Diffusion & Wave Propagation PDEs",
      accentHex: "#AAA36D",
      formulas: [
        {
          label: "1D Heat Equation & Exponential Modal Smoothing ($u_t = \\alpha u_{xx}$)",
          latex:
            "u(x,t) = \\sum_{n=1}^{\\infty} b_n\\,e^{-\\alpha(n\\pi/L)^2 t}\\sin\\!\\left(\\frac{n\\pi x}{L}\\right) \\quad (u(0,t)=u(L,t)=0)",
          condition:
            "High spatial harmonics decay at rate $(n\\pi/L)^2$, instantly smoothing sharp discontinuities. Insulated Neumann ends ($u_x=0$) use cosine modes $\\cos(n\\pi x/L)$ plus steady mean $a_0/2$.",
        },
        {
          label: "1D Wave Equation & D'Alembert Traveling-Wave Formula ($u_{tt} = c^2 u_{xx}$)",
          latex:
            "u(x,t) = \\frac{1}{2}\\bigl[f(x - ct) + f(x + ct)\\bigr] + \\frac{1}{2c}\\int_{x-ct}^{x+ct} g(s)\\,ds",
          condition: "Valid on $\\mathbb{R}$ (and on $[0, L]$ via odd periodic extension for fixed endpoints, flipping reflected waves upside down).",
        },
        {
          label: "2D Rectangular Drumhead Normal Modes ($u_{tt} = c^2 \\nabla^2 u$)",
          latex:
            "u_{mn}(x,y,t) = \\sin\\!\\left(\\frac{m\\pi x}{L_x}\\right)\\sin\\!\\left(\\frac{n\\pi y}{L_y}\\right)\\cos(\\omega_{mn} t), \\qquad \\omega_{mn} = c\\pi\\sqrt{\\frac{m^2}{L_x^2} + \\frac{n^2}{L_y^2}}",
          note: "On a square drum ($L_x=L_y$), degenerate pairs $(m,n)$ and $(n,m)$ share identical frequencies $\\omega_{mn}$, superposing into Chladni nodal patterns.",
        },
      ],
    },
  ],
};
