import { VolumeMetadata } from "./types";

export const VOL6_PROBABILITY_NUMERICAL: VolumeMetadata = {
  id: "vol-6",
  volumeNumber: "VI",
  slug: "probability-numerical-methods",
  title: "Probability, Statistics & Numerical Methods",
  shortTitle: "Probability & Numerical",
  accentToken: "--math-grid-accent",
  accentHex: "#AAA36D",
  description:
    "Stochastic modeling and computational engineering mathematics: continuous probability densities, bivariate joint distributions, covariance ellipses, Jacobi/Gauss–Seidel linear solvers, transcendental root finding, finite-difference/Lagrange interpolation, Gauss–Legendre quadrature, and Runge–Kutta ODE solvers.",
  engineeringApplications: [
    "Reliability Engineering, Sensor Noise & Kalman Filtering",
    "Monte Carlo Simulation & Uncertainty Quantification",
    "Gauss-Legendre Quadrature in Finite Element Stiffness Integration",
    "Runge-Kutta (RK4) Trajectory Simulation & Stability",
  ],
  modules: [
    {
      id: "mod-6-1",
      slug: "probability-distributions",
      numberLabel: "6.1",
      title: "Engineering Probability & Joint Distributions",
      description:
        "Continuous PDFs and CDFs as definite integrals, bivariate joint density surfaces f(x,y), marginal projections, and covariance ellipses.",
      accentHex: "#AAA36D",
      chapters: [
        {
          id: "6.1.1",
          slug: "continuous-pdfs-cdfs",
          title: "Continuous PDFs, CDFs & Expectation Integrals",
          subtitle:
            "Connect probability $P(a \\le X \\le b)$ directly to the area under density $f_X(x)$ and the height difference of $F_X(x)$.",
          status: "published",
          estimatedMinutes: 25,
          prerequisites: ["1.3.2"],
          relatedChapters: ["S.3.1", "S.4.2", "S.4.3", "S.5.1"],
          dimensionBadge: "2D",
          accentHex: "#AAA36D",
          heroIntro: {
            questionToAsk:
              "When outcomes vary smoothly across a continuum instead of discrete integer counts, how do area and cumulative slope measure probability?",
            briefExplanation: [
              "For any continuous random variable $X$, individual points carry zero probability mass; instead, probability density $f_X(x) \\ge 0$ assigns likelihood to intervals through integration $P(a \\le X \\le b) = \\int_a^b f_X(x)\\,dx$.",
              "The Cumulative Distribution Function $F_X(x) = \\int_{-\\infty}^x f_X(t)\\,dt$ converts integration into simple subtraction $F_X(b) - F_X(a)$ while linking density directly back to slope via the Fundamental Theorem of Calculus ($F'_X = f_X$).",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Probability & Joint Law Formulas",
              href: "/formulas/probability-distributions",
            },
          ],
          engineeringContext:
            "Component MTBF reliability lifetimes (Weibull/Exponential), Gaussian thermal sensor noise bounds, and Bayesian Beta prior updating.",
          pedagogicalRhythm: {
            question:
              "If a single continuous outcome $x$ has zero probability $P(X = x) = 0$, how does density $f_X(x)$ determine interval probabilities—and why does $F_X(b) - F_X(a)$ match the shaded area?",
            labInteraction:
              "Switch across Gaussian, Exponential, Weibull, and Beta distributions, slide $[a, b]$ bounds or click quantiles, and track the $\\mathbb{E}[X]$ balance fulcrum alongside $F_X(x)$.",
            symbolicFormalizationLatex:
              "P(a \\le X \\le b) = \\int_{a}^{b} f_X(x)\\,dx = F_X(b) - F_X(a), \\qquad F'_X(x) = f_X(x)",
            edgeCasesAndBridge:
              "Skewed right-tail laws (Exponential & Weibull with k ≤ 1) pull E[X] above the peak mode; for joint multivariate noise, single curves expand into 3D surfaces in Chapter 6.1.2.",
          },
          keyEquationsLatex: [
            "P(a \\le X \\le b) = \\int_{a}^{b} f_X(x)\\,dx = F_X(b) - F_X(a)",
            "\\mathbb{E}[X] = \\int_{-\\infty}^{\\infty} x\\,f_X(x)\\,dx",
          ],
          labs: [
            {
              id: "lab-6-1-1a",
              slug: "pdf-cdf-quantile-sweeper",
              title: "Synchronized PDF Area, CDF Curve & Moment Inspector",
              componentKey: "PDFCDFMomentLab",
              summary:
                "Explore Gaussian, Weibull, and Exponential distributions with live mean μ and variance σ².",
              formulaLatex: "F'_X(x) = f_X(x)",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "6.1.2",
          slug: "joint-bivariate-distributions",
          title: "Joint Bivariate Distributions, Marginalization & Covariance",
          subtitle:
            "Integrate 3D joint density surface f(x,y) along x or y to project marginal distributions onto coordinate walls and slice conditional densities.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["2.3.2", "3.2.1", "6.1.1"],
          relatedChapters: ["S.6.1", "S.6.2", "S.6.3"],
          dimensionBadge: "2D + 3D",
          accentHex: "#96B898",
          heroIntro: {
            questionToAsk:
              "How do two noisy variables co-vary in 3D space—and what happens to our uncertainty in $Y$ once we observe a specific slice $X = x_0$?",
            briefExplanation: [
              "A joint probability density $f_{X,Y}(x,y)$ spreads unit total volume across the $(x,y)$ plane; integrating out $y$ projects the marginal curve $f_X(x)$ perpendicularly onto the coordinate wall, just like shadow mass in double integration.",
              "Freezing $X = x_0$ slices the 3D density bell vertically: correlation $\\rho \\neq 0$ tilts the conditional mean toward $\\rho(\\sigma_y/\\sigma_x)x_0$ while shrinking conditional variance cleanly to $\\sigma_y^2(1 - \\rho^2)$.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Probability & Joint Law Formulas",
              href: "/formulas/probability-distributions",
            },
          ],
          engineeringContext:
            "Kalman filter covariance prediction ellipsoids, radar (range, azimuth) correlated measurement fusion, and Gaussian Mixture anomaly detection.",
          pedagogicalRhythm: {
            question:
              "How does correlation ρ tilt a 3D joint probability bell—and why does observing X = x₀ both shift E[Y | x₀] and shrink remaining uncertainty σ_y²(1 − ρ²)?",
            labInteraction:
              "Adjust correlation $\\rho \\in (-0.92, 0.92)$ and spreads $\\sigma_x, \\sigma_y$ while clicking slice $x_0$ to compare the 3D bell, back-wall marginals $f_X, f_Y$, $1\\sigma/2\\sigma$ ellipses, and conditional slice $f_{Y|X}(y \\mid x_0)$.",
            symbolicFormalizationLatex:
              "f_X(x) = \\int_{-\\infty}^{\\infty} f_{X,Y}(x,y)\\,dy, \\qquad f_{Y|X}(y\\mid x_0) = \\frac{f_{X,Y}(x_0,y)}{f_X(x_0)}",
            edgeCasesAndBridge:
              "Notice that rotating $\\rho$ tilts the conditional mean $\\mathbb{E}[Y \\mid x_0] = \\rho(\\sigma_y/\\sigma_x)x_0$ without altering either marginal bell $f_X$ or $f_Y$! Next, Module 6.2 computes linear systems, roots, interpolants, integrals, and ODE flows numerically.",
          },
          keyEquationsLatex: [
            "f_X(x) = \\int_{-\\infty}^{\\infty} f_{X,Y}(x,y)\\,dy, \\qquad f_{Y|X}(y|x) = \\frac{f_{X,Y}(x,y)}{f_X(x)}",
          ],
          labs: [
            {
              id: "lab-6-1-2a",
              slug: "bivariate-gaussian-marginal-3d",
              title: "3D Bivariate Gaussian Bell, Marginal Wall & Covariance Ellipse Lab",
              componentKey: "BivariateGaussianLab",
              summary:
                "Scrub correlation coefficient ρ ∈ (-1, 1) and slice conditional cross-sections.",
              formulaLatex: "\\Sigma = \\begin{bmatrix} \\sigma_x^2 & \\rho\\sigma_x\\sigma_y \\\\ \\rho\\sigma_x\\sigma_y & \\sigma_y^2 \\end{bmatrix}",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
      ],
    },
    {
      id: "mod-6-2",
      slug: "numerical-methods",
      numberLabel: "6.2",
      title: "Numerical Linear Solvers, Root-Finding, Interpolation & Quadrature",
      description:
        "Jacobi and Gauss–Seidel linear iterations, Bisection, Regula Falsi, Fixed-Point & Newton–Raphson root solvers, finite-difference/Lagrange interpolation, Trapezoidal, Simpson's 1/3, Gauss–Legendre quadrature, and RK4 ODE stepping.",
      accentHex: "#D35323",
      chapters: [
        {
          id: "6.2.1",
          slug: "iterative-linear-solvers",
          title: "Iterative Linear Solvers: Jacobi & Gauss–Seidel",
          subtitle:
            "Compare simultaneous Jacobi updates against sequential Gauss–Seidel sweeps and test strict diagonal dominance.",
          status: "published",
          estimatedMinutes: 25,
          prerequisites: ["2.1.4"],
          relatedChapters: ["2.1.4"],
          dimensionBadge: "2D",
          accentHex: "#D35323",
          heroIntro: {
            questionToAsk:
              "When a large linear system $A\\mathbf{x} = \\mathbf{b}$ is sparse, why can repeating simple coordinate updates converge rapidly without ever inverting $A$?",
            briefExplanation: [
              "Solving equation $i$ for $x_i$ yields two fixed-point loops: Jacobi updates every coordinate from the previous sweep $\\mathbf{x}^{(k)}$, while Gauss–Seidel injects newly computed values $x_j^{(k+1)}$ immediately in the same pass.",
              "Row-by-row strict diagonal dominance ($|a_{ii}| > \\sum_{j\\neq i}|a_{ij}|$) guarantees rapid convergence from any starting guess—and swapping two rows can sometimes rescue an otherwise diverging matrix!",
            ],
          },
          heroActionLinks: [
            {
              label: "Numerical Analysis Formula Sheet",
              href: "/formulas/numerical-analysis",
            },
          ],
          engineeringContext:
            "Large sparse finite-difference Poisson grids, power-grid load-flow iterative solvers, structural relaxation sweeps, and circuit nodal analysis.",
          pedagogicalRhythm: {
            question:
              "Why does using fresh Gauss–Seidel coordinates cut error roughly twice as fast as Jacobi—and what happens when diagonal dominance fails?",
            labInteraction:
              "Switch among diagonally dominant, row-swap fixable, and divergent systems, test row swaps R₁ ↔ R₂, and scrub iteration k = 1..12 to track residual decay.",
            symbolicFormalizationLatex:
              "x_i^{(k+1)} = \\frac{1}{a_{ii}}\\Bigl(b_i - \\sum_{j<i}a_{ij}x_j^{(k+1)} - \\sum_{j>i}a_{ij}x_j^{(k)}\\Bigr)",
            edgeCasesAndBridge:
              "Just as matrix splitting turns Ax = b into a contracting fixed point, Chapter 6.2.2 applies fixed-point iteration, bracketing, and tangent drops to nonlinear equations f(x) = 0.",
          },
          keyEquationsLatex: [
            "x_i^{(k+1)} = \\frac{1}{a_{ii}}\\left(b_i - \\sum_{j\\neq i}a_{ij}x_j^{(k)}\\right)",
            "|a_{ii}| > \\sum_{j\\neq i}|a_{ij}|",
          ],
          labs: [
            {
              id: "lab-6-2-1a",
              slug: "jacobi-gauss-seidel-lab",
              title: "Jacobi vs. Gauss–Seidel Convergence & Diagonal Dominance Lab",
              componentKey: "JacobiGaussSeidelLab",
              summary:
                "Compare Jacobi and Gauss–Seidel trajectories, check row diagonal dominance, and track log₁₀ residual decay.",
              formulaLatex: "\\mathbf{x}^{(k+1)} = T\\mathbf{x}^{(k)} + \\mathbf{c}",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "6.2.2",
          slug: "transcendental-root-finding",
          title: "Transcendental Equations: Bisection, Regula Falsi, Fixed-Point & Newton–Raphson",
          subtitle:
            "Compare guaranteed bracketing methods against fixed-point cobwebs and quadratic Newton–Raphson tangent drops.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["1.1.3", "1.2.2"],
          relatedChapters: ["1.2.2"],
          dimensionBadge: "2D",
          accentHex: "#8D9FCE",
          heroIntro: {
            questionToAsk:
              "How do we solve nonlinear equations like $\\cos x = x$ or $e^{-x} = x$ with zero closed-form algebra—and why does speed trade off against safety?",
            briefExplanation: [
              "Bracketing algorithms trap a sign-change root inside $[a, b]$ so Bisection halves error unconditionally every step while Regula Falsi fires secant chords across the endpoints (though convex curves can stall one endpoint).",
              "Open solvers sacrifice the safety net for speed: Fixed-Point Iteration $x_{n+1}=g(x_n)$ converges linearly whenever $|g'(r)|<1$, while Newton–Raphson drops tangents to achieve explosive quadratic convergence $O(e_n^2)$ wherever $f'(r) \\neq 0$.",
            ],
          },
          heroActionLinks: [
            {
              label: "Numerical Analysis Formula Sheet",
              href: "/formulas/numerical-analysis",
            },
          ],
          engineeringContext:
            "Kepler orbital anomaly equations, Colebrook pipe friction roots, diode I–V nonlinear circuit operating points, and thermodynamic equations of state.",
          pedagogicalRhythm: {
            question:
              "When can secant chords stall in Regula Falsi, why does rewriting x³ − x − 2 = 0 converge one way and diverge another, and how fast does Newton–Raphson lock on?",
            labInteraction:
              "Compare Bisection vs. Regula Falsi brackets above, then switch between Fixed-Point cobwebs and live custom f(x) Newton–Raphson tangents below.",
            symbolicFormalizationLatex:
              "c_k = \\frac{a_k f(b_k) - b_k f(a_k)}{f(b_k) - f(a_k)}, \\qquad x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}",
            edgeCasesAndBridge:
              "Once discrete roots and function values are tabulated, Chapter 6.2.3 builds polynomial interpolants through finite differences and Lagrange basis curves.",
          },
          keyEquationsLatex: [
            "|r - m_k| \\le \\frac{b_0 - a_0}{2^k}, \\qquad x_{n+1} = g(x_n) \\;(|g'(r)| < 1)",
            "x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}",
          ],
          labs: [
            {
              id: "lab-6-2-2a",
              slug: "bracketing-root-finding",
              title: "Bisection vs. Regula Falsi (False Position) Comparator",
              componentKey: "BracketingRootFindingLab",
              summary:
                "Step through $[a_k, b_k]$ brackets, secant intercepts, and convex Regula Falsi endpoint stagnation.",
              formulaLatex: "c_k = \\frac{a_k f(b_k) - b_k f(a_k)}{f(b_k) - f(a_k)}",
              dimensionBadge: "2D",
            },
            {
              id: "lab-6-2-2b",
              slug: "open-root-finding",
              title: "Fixed-Point Cobweb Diagrams & Newton–Raphson Explorer",
              componentKey: "OpenRootFindingLab",
              summary:
                "Test |g'(r)| < 1 vs. > 1 cobweb stability and custom f(x) Newton–Raphson tangent descent.",
              formulaLatex: "x_{n+1} = g(x_n) \\quad \\text{vs.} \\quad x_n - \\frac{f(x_n)}{f'(x_n)}",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "6.2.3",
          slug: "finite-differences-interpolation",
          title: "Finite Differences, Newton & Lagrange Interpolation",
          subtitle:
            "Build forward/backward difference triangles, evaluate non-uniform Lagrange cardinal basis polynomials $L_k(x)$, and bound remainder error.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["1.2.4", "6.2.2"],
          dimensionBadge: "2D",
          accentHex: "#029091",
          heroIntro: {
            questionToAsk:
              "When an experiment gives only discrete sample points $(x_k, y_k)$, how do we fit an exact passing polynomial—and measure how accurate it stays between samples?",
            briefExplanation: [
              "Over equally spaced grids, Forward ($\\Delta y_k$) and Backward ($\\nabla y_k$) difference tables eliminate redundant matrix inversions: Newton Forward hugs the start $x_0$ while Newton Backward hugs the end $x_n$, and at full degree $n$ both agree identically with Lagrange interpolation.",
              "For arbitrary non-uniform nodes, cardinal basis functions $L_k(x)$ equal $1$ at $x_k$ and $0$ at all $x_{j\\neq k}$, creating one unique interpolant $P_n(x) = \\sum y_k L_k(x)$ governed by the Cauchy remainder error $R_n(x)$.",
            ],
          },
          heroActionLinks: [
            {
              label: "Numerical Analysis Formula Sheet",
              href: "/formulas/numerical-analysis",
            },
          ],
          engineeringContext:
            "Steam/thermodynamic property table lookup, sensor calibration curves, CNC spline interpolation, and CFD staggered finite-difference stencils.",
          pedagogicalRhythm: {
            question:
              "Why do truncated Newton Forward and Backward curves differ mid-table yet coincide at degree n—and why can high-degree uniform interpolation blow up near edges?",
            labInteraction:
              "Edit $y_i$ entries in the difference triangle to watch $\\Delta^k$ diagonals shift, then test non-uniform nodes in the Lagrange basis explorer.",
            symbolicFormalizationLatex:
              "P_n(x) = \\sum_{k=0}^{n} y_k L_k(x), \\qquad R_n(x) = \\frac{f^{(n+1)}(\\xi)}{(n+1)!}\\prod_{i=0}^{n}(x - x_i)",
            edgeCasesAndBridge:
              "Once discrete samples are interpolated by quadratics or cubics, integrating those local interpolants yields the Trapezoidal and Simpson's 1/3 quadrature rules in Chapter 6.2.4.",
          },
          keyEquationsLatex: [
            "P_n(x_0+uh) = y_0 + u\\Delta y_0 + \\frac{u(u-1)}{2!}\\Delta^2 y_0 + \\cdots",
            "P_n(x) = \\sum_{k=0}^{n} y_k\\prod_{j\\neq k}\\frac{x-x_j}{x_k-x_j}",
          ],
          labs: [
            {
              id: "lab-6-2-3a",
              slug: "finite-difference-newton",
              title: "Finite Difference Table & Newton Forward/Backward Lab",
              componentKey: "FiniteDifferenceNewtonLab",
              summary:
                "Edit equispaced tables to inspect Δᵏ/∇ᵏ diagonals, truncated degree behavior, and remainder bounds.",
              formulaLatex: "u = \\frac{x-x_0}{h}, \\qquad v = \\frac{x-x_n}{h}",
              dimensionBadge: "2D",
            },
            {
              id: "lab-6-2-3b",
              slug: "lagrange-interpolation",
              title: "Lagrange Basis Polynomials Lₖ(x) & Non-Uniform Interpolant",
              componentKey: "LagrangeInterpolationLab",
              summary:
                "Verify $L_k(x_j) = \\delta_{kj}$, partition of unity $\\sum L_k(x) = 1$, and non-uniform polynomial curves.",
              formulaLatex: "L_k(x) = \\prod_{j\\neq k}\\frac{x-x_j}{x_k-x_j}",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "6.2.4",
          slug: "numerical-quadrature-error",
          title: "Trapezoidal, Simpson's & Gauss-Legendre Quadrature",
          subtitle:
            "Compare equispaced Newton-Cotes rules against optimal Gauss-Legendre nodes that integrate degree-(2n-1) polynomials exactly.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["1.2.4", "1.3.1", "6.2.3"],
          relatedChapters: ["1.3.1"],
          dimensionBadge: "2D",
          accentHex: "#8D9FCE",
          heroIntro: {
            questionToAsk:
              "When an antiderivative has no elementary formula, why do parabolic Simpson arcs beat flat trapezoids—and how can 3 Gauss–Legendre points integrate quintics exactly?",
            briefExplanation: [
              "Composite Trapezoidal connects equispaced points with straight chords ($O(h^2)$ error), whereas Simpson's $1/3$ rule fits parabolic arcs across consecutive pairs of subintervals (requiring an even panel count $n$), jumping cleanly to fourth-order $O(h^4)$ accuracy.",
              "Freeing node positions from equal spacing lets $n$-point Gauss–Legendre quadrature optimize both locations and weights simultaneously, achieving exact results for every polynomial up to degree $2n - 1$.",
            ],
          },
          heroActionLinks: [
            {
              label: "Numerical Analysis Formula Sheet",
              href: "/formulas/numerical-analysis",
            },
          ],
          engineeringContext:
            "Finite-element stiffness matrix assembly, robotic trajectory arc-length computation, and aerospace aerodynamic pressure integration.",
          pedagogicalRhythm: {
            question:
              "Why can just n = 3 optimally placed Gauss–Legendre nodes integrate every degree-5 polynomial to machine precision, while equispaced Trapezoidal panels stall at O(h²)?",
            labInteraction:
              "Switch among Midpoint, Trapezoidal, Simpson 1/3, and Gauss–Legendre rules across N ∈ [2, 16] while watching panel geometry and log₁₀|Error| vs. log₁₀ N slope.",
            symbolicFormalizationLatex:
              "\\int_{-1}^{1} f(x)\\,dx \\approx \\sum_{i=1}^{n} w_i\\,f(x_i), \\qquad P_n(x_i) = 0",
            edgeCasesAndBridge:
              "Select Polynomial Degree 5 and slide N = 2 → 3 under Gauss–Legendre to witness an instantaneous plunge to 10⁻¹³! Next, carry Simpson's midpoint insight into ODE stepping.",
          },
          keyEquationsLatex: [
            "\\int_{-1}^{1} f(x)\\,dx \\approx \\sum_{i=1}^{n} w_i\\,f(x_i)",
          ],
          labs: [
            {
              id: "lab-6-2-4a",
              slug: "quadrature-node-comparator",
              title: "Midpoint, Trapezoidal, Simpson & Gauss-Legendre Error Lab",
              componentKey: "NumericalQuadratureLab",
              summary:
                "Compare piecewise linear, parabolic, and Legendre-node approximations and log-log error slope.",
              formulaLatex: "E_{\\text{Simpson}} = O(h^4), \\quad E_{\\text{Gauss}} = O(h^{2n})",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "6.2.5",
          slug: "runge-kutta-ode-solvers",
          title: "Euler, Heun & Runge-Kutta (RK4) Trajectory Stepping",
          subtitle:
            "Inspect the four intermediate slope probes (k₁, k₂, k₃, k₄) inside a single step h to see how RK4 achieves fourth-order accuracy.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["4.1.1", "6.2.4"],
          relatedChapters: ["4.1.1"],
          dimensionBadge: "2D",
          accentHex: "#D35323",
          heroIntro: {
            questionToAsk:
              "Why does forward Euler drift rapidly along curved differential equations—and how do four slope probes $(k_1, k_2, k_3, k_4)$ inside one step match fourth-order Simpson integration?",
            briefExplanation: [
              "Stepping across $[t_n, t_n+h]$ using only the initial tangent $k_1 = f(t_n, y_n)$ accumulates $O(h)$ global error, while Heun's method averages start and predicted-end tangents to reach $O(h^2)$.",
              "Classical fourth-order Runge–Kutta (RK4) probes the interval midpoint twice ($k_2, k_3$) and weights the four slopes with Simpson's $(1, 2, 2, 1)/6$ ratios, matching Taylor curvature through $h^4$ without ever computing symbolic partial derivatives.",
            ],
          },
          heroActionLinks: [
            {
              label: "Numerical Analysis Formula Sheet",
              href: "/formulas/numerical-analysis",
            },
          ],
          engineeringContext:
            "Orbital propagator integration, flight dynamics simulation, autonomous vehicle MPC rollouts, and thermal transient circuit solvers.",
          pedagogicalRhythm: {
            question:
              "Why does Euler drift rapidly off curved trajectories—and how do four intermediate slope probes (k₁, k₂, k₃, k₄) with weights (1, 2, 2, 1)/6 achieve O(h⁴) global accuracy?",
            labInteraction:
              "Coarsen step size $h \\in [0.15, 1.1]$ and scrub the magnified step index $[t_n, t_n + h]$ to compare global trajectories alongside all four live slope needles $k_1 \\dots k_4$.",
            symbolicFormalizationLatex:
              "y_{n+1} = y_n + \\frac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4)",
            edgeCasesAndBridge:
              "Test the Stiff Relaxation preset near h = 0.75: Forward Euler crosses 2/|λ| and oscillates violently while RK4 tracks the decaying solution—closing all 6 textbook volumes!",
          },
          keyEquationsLatex: [
            "y_{n+1} = y_n + \\frac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4)",
          ],
          labs: [
            {
              id: "lab-6-2-5a",
              slug: "rk4-four-slope-magnifying-glass",
              title: "Euler vs. Heun vs. RK4 Slope Probe Magnifier",
              componentKey: "RungeKuttaSlopeLab",
              summary:
                "Adjust step size $h$ and zoom into a single time step $[t_n, t_n + h]$ to compare $k_1, k_2, k_3, k_4$.",
              formulaLatex: "k_1 = f(t_n, y_n),\\; k_2 = f(t_n + \\tfrac{h}{2}, y_n + \\tfrac{h}{2}k_1)",
              dimensionBadge: "2D",
            },
          ],
        },
      ],
    },
  ],
};
