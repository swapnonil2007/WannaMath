import { VolumeMetadata } from "./types";

export const VOL4_DIFFERENTIAL_EQUATIONS: VolumeMetadata = {
  id: "vol-4",
  volumeNumber: "IV",
  slug: "differential-equations",
  title: "Differential Equations & Dynamical Systems",
  shortTitle: "Differential Equations",
  accentToken: "--math-active-sweep",
  accentHex: "#D35323",
  description:
    "Continuous-time dynamical systems and physical field equations: first-order direction fields, damped and forced harmonic oscillators, 2D nonlinear phase portraits, bifurcations, and the Heat and Wave partial differential equations.",
  engineeringApplications: [
    "Mechanical & Structural Vibration Isolation (Mass-Spring-Damper)",
    "RLC Circuit Transient & Frequency Response",
    "Nonlinear Control Systems, Phase-Locked Loops & Limit Cycles",
    "Transient Heat Conduction & Acoustic Wave Propagation",
  ],
  modules: [
    {
      id: "mod-4-1",
      slug: "first-order-odes",
      numberLabel: "4.1",
      title: "First-Order ODEs, Exactness & Slope Fields",
      description:
        "Direction field geometry, existence and uniqueness of integral trajectories, autonomous equilibria, exact differential equations, and integrating factors.",
      accentHex: "#D35323",
      chapters: [
        {
          id: "4.1.1",
          slug: "direction-fields-integral-curves",
          title: "Direction Fields, Integral Curves & Picard Existence",
          subtitle:
            "Drop initial conditions (t₀, y₀) into a slope field dy/dt = f(t, y) to trace RK4 solution curves, inspect constant-slope isoclines, and spot Picard–Lindelöf uniqueness traps.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["1.2.1", "1.3.2"],
          relatedChapters: ["6.2.5"],
          dimensionBadge: "2D",
          accentHex: "#D35323",
          heroIntro: {
            questionToAsk:
              "When $dy/dt = f(t,y)$ cannot be integrated into elementary formulas, how does a slope field lock down every solution curve—and when can two trajectories collide?",
            briefExplanation: [
              "Every point $(t,y)$ carries a prescribed tangent slope $f(t,y)$ pointing forward along $\\langle 1, f(t,y)\\rangle$; connecting tangent needles traces integral trajectories directly across the plane.",
              "Continuity of $f$ and $\\partial f/\\partial y$ (Picard–Lindelöf) prevents solution curves from ever crossing or splitting—whereas singular roots like $y' = 1.4|y|^{2/3}$ allow infinite curves to peel apart at $y = 0$.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open ODE Methods & Series Formulas",
              href: "/formulas/differential-equations-odes",
            },
          ],
          keyEquationsLatex: [
            "\\frac{dy}{dt} = f(t, y), \\qquad y(t_0) = y_0",
            "y_{n+1} = y_n + h f(t_n, y_n) \\quad (\\text{Euler}) \\;\\text{ vs. }\\; \\mathcal{O}(h^4)\\text{ RK4}",
          ],
          engineeringContext:
            "RC circuit transients under AC forcing, aerodynamic glide trajectories, Euler vs. Runge–Kutta flight simulation integrators, and singular boundary-layer uniqueness limits.",
          pedagogicalRhythm: {
            question:
              "Even when an ODE dy/dt = f(t, y) cannot be integrated in closed form, how can we determine every trajectory's shape directly from geometry?",
            labInteraction:
              "Click anywhere in the (t, y) plane to launch forward/backward RK4 integral curves, sweep constant-slope isoclines f(t, y) = c, and compare Euler step-size drift against true solutions.",
            symbolicFormalizationLatex:
              "\\mathbf{T}(t,y) = \\langle 1,\\; f(t,y) \\rangle \\quad \\text{with unique curves when } f,\\; \\frac{\\partial f}{\\partial y} \\text{ are continuous}",
            edgeCasesAndBridge:
              "When ∂f/∂y blows up (e.g., y' = 1.4|y|^(2/3) at y = 0), solution curves peel apart and violate uniqueness! Next, Chapter 4.1.2 collapses time-independent flows onto 1D phase lines and bifurcations.",
          },
          labs: [
            {
              id: "lab-4-1-1a",
              slug: "slope-field-particle-tracer",
              title: "Interactive Slope Field, Isocline & Trajectory Tracer",
              componentKey: "SlopeFieldTracerLab",
              summary:
                "Click anywhere in the (t, y) plane to launch forward/backward integral curves.",
              formulaLatex: "y'(t) = f(t, y(t))",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "4.1.2",
          slug: "separable-linear-odes",
          title: "Separable, Linear & Autonomous Phase-Line Models",
          subtitle:
            "Analyze logistic harvesting, thermal cooling, and parameter bifurcations via 1D phase lines, stability linearization f'(y*), and bifurcation diagrams.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["3.1.9", "4.1.1"],
          relatedChapters: ["3.1.9"],
          dimensionBadge: "2D",
          accentHex: "#96B898",
          heroIntro: {
            questionToAsk:
              "How do 1D phase lines predict the long-term fate of autonomous models without integrating—and when does nudging parameter $r$ create or destroy equilibria?",
            briefExplanation: [
              "When $dy/dt = f(y; r)$ has no explicit time dependence, solutions flow purely along the vertical $y$-axis toward attracting sinks ($f'(y^*) < 0$) and away from repelling sources ($f'(y^*) > 0$).",
              "Whenever a root $y^*$ becomes tangent ($f'(y^*)=0$), nudging parameter $r$ across that threshold triggers a saddle-node, transcritical, or pitchfork bifurcation.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open ODE Methods & Series Formulas",
              href: "/formulas/differential-equations-odes",
            },
          ],
          keyEquationsLatex: [
            "\\frac{dy}{dt} = f(y; r), \\qquad f(y^*) = 0,\\; \\begin{cases} f'(y^*) < 0 & \\text{Sink (Stable)} \\\\ f'(y^*) > 0 & \\text{Source (Unstable)} \\end{cases}",
            "y' + P(t)y = Q(t) \\implies \\mu(t) = e^{\\int P(t)\\,dt}",
          ],
          engineeringContext:
            "Sustainable fishery & bioreactors harvesting thresholds, structural buckling (pitchfork bifurcation), population carrying capacity, and optical bistability.",
          pedagogicalRhythm: {
            question:
              "For an autonomous system dy/dt = f(y; r), how can we predict the long-term fate of every initial condition—and when does nudging parameter r trigger a sudden regime collapse?",
            labInteraction:
              "Scrub bifurcation parameter r across Saddle-Node, Transcritical, Pitchfork, and Harvesting models while watching equilibria collide on the 1D phase line, time trajectories y(t), and the bifurcation diagram.",
            symbolicFormalizationLatex:
              "\\dot{y} = f(y; r) \\approx f'(y^*)(y - y^*) \\implies y(t) - y^* \\sim C e^{f'(y^*)t}",
            edgeCasesAndBridge:
              "Whenever f'(y*) = 0, linear stability stalls—marking a non-hyperbolic bifurcation tipping point! In Module 4.2, second-order inertia turns monotonous phase lines into damped and resonant oscillations.",
          },
          labs: [
            {
              id: "lab-4-1-2a",
              slug: "autonomous-phase-line-bifurcation",
              title: "1D Autonomous Phase Line & Saddle-Node Bifurcation Lab",
              componentKey: "AutonomousPhaseLineLab",
              summary:
                "Identify stable attractors, unstable repellers, and semi-stable equilibria.",
              formulaLatex: "f(y^*) = 0,\\; f'(y^*) < 0",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "4.1.3",
          slug: "exact-differential-equations",
          title: "First-Order Exact Differential Equations & Integrating Factors",
          subtitle:
            "Test conservative differential forms M(x,y)dx + N(x,y)dy = 0 via the curl condition ∂M/∂y = ∂N/∂x, reconstruct scalar potentials F(x,y) = C, and rescue non-exact forms with integrating factors μ(x) or μ(y).",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["3.1.3", "4.1.2"],
          relatedChapters: ["3.1.9"],
          dimensionBadge: "2D",
          accentHex: "#029091",
          heroIntro: {
            questionToAsk:
              "When does a differential equation $M(x,y)\\,dx + N(x,y)\\,dy = 0$ hide a conserved level curve $F(x,y) = C$—and how can an integrating factor $\\mu$ restore exactness when $\\partial M/\\partial y \\neq \\partial N/\\partial x$?",
            briefExplanation: [
              "If $\\partial M/\\partial y = \\partial N/\\partial x$ on a simply connected region, the 1-form $M\\,dx + N\\,dy$ equals the total differential $dF = F_x\\,dx + F_y\\,dy$ of a scalar potential $F(x,y)$, forcing solution curves to follow level contours $F(x,y) = C$ orthogonal to $\\nabla F = \\langle M, N\\rangle$.",
              "Even when $M_y \\neq N_x$, testing $(M_y - N_x)/N$ (function of $x$ alone) or $(N_x - M_y)/M$ (function of $y$ alone) constructs an integrating factor $\\mu$ that makes $\\mu M\\,dx + \\mu N\\,dy = 0$ exact without changing any integral curves.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open ODE Methods & Series Formulas",
              href: "/formulas/differential-equations-odes",
            },
          ],
          keyEquationsLatex: [
            "M(x,y)\\,dx + N(x,y)\\,dy = 0 \\text{ is exact } \\iff \\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}",
            "\\mu(x) = \\exp\\!\\left(\\int \\frac{M_y - N_x}{N}\\,dx\\right), \\qquad \\mu(y) = \\exp\\!\\left(\\int \\frac{N_x - M_y}{M}\\,dy\\right)",
          ],
          engineeringContext:
            "Conservative potential fields in electrostatics and fluid stream functions, exact thermodynamic differentials (dU, dS, Maxwell relations), and nonlinear curve families.",
          pedagogicalRhythm: {
            question:
              "How can we solve $M(x,y)\\,dx + N(x,y)\\,dy = 0$ implicitly as $F(x,y) = C$—and what if $M_y \\neq N_x$ breaks exactness?",
            labInteraction:
              "Click anywhere in the (x,y) plane to pin an initial condition (x₀, y₀), inspect the active contour F(x,y) = C, toggle ∇F vs. tangent vectors, and compare raw non-exact curl against integrating-factor rescue μ(x) and μ(y).",
            symbolicFormalizationLatex:
              "F(x,y) = \\int M(x,y)\\,dx + h(y), \\qquad h'(y) = N(x,y) - \\frac{\\partial}{\\partial y}\\!\\int M(x,y)\\,dx",
            edgeCasesAndBridge:
              "Along points where μ(x,y) = 0 (like y = 0 for μ(y) = y), check whether the factor introduced or masked a singular equilibrium solution! Next, Module 4.2 shifts to higher-order linear ODEs.",
          },
          labs: [
            {
              id: "lab-4-1-3a",
              slug: "exact-ode-potential-explorer",
              title: "Exact Differential Equations, Curl Test & Integrating Factor Lab",
              componentKey: "ExactOdePotentialLab",
              summary:
                "Click $(x_0, y_0)$ to trace conservative contours $F(x,y) = C$, verify $M_y = N_x$, and apply integrating factors $\\mu(x)$ or $\\mu(y)$.",
              formulaLatex: "\\frac{\\partial (\\mu M)}{\\partial y} = \\frac{\\partial (\\mu N)}{\\partial x}",
              dimensionBadge: "2D",
            },
          ],
        },
      ],
    },
    {
      id: "mod-4-2",
      slug: "second-order-oscillations",
      numberLabel: "4.2",
      title: "Linear Differential Equations, Oscillations & Series Solutions",
      description:
        "Characteristic roots in the complex plane, damped/forced oscillations, higher-order constant-coefficient ODEs, variation of parameters, Cauchy–Euler equations, and power series / Frobenius solutions.",
      accentHex: "#8D9FCE",
      chapters: [
        {
          id: "4.2.1",
          slug: "damped-harmonic-oscillators",
          title: "Harmonic Oscillators: Undamped, Underdamped & Overdamped",
          subtitle:
            "Couple the complex characteristic root plane s₁,₂ with live mass-spring-damper time responses, decay envelopes, and (x, v) phase orbits.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["3.1.10", "4.1.2"],
          relatedChapters: ["3.1.10", "5.3.1"],
          dimensionBadge: "2D",
          accentHex: "#8D9FCE",
          heroIntro: {
            questionToAsk:
              "How does the damping ratio $\\zeta$ steer characteristic roots $s_{1,2}$ across the complex plane from sustained ringing to fast critically damped settling?",
            briefExplanation: [
              "Normalizing $m\\ddot{x} + c\\dot{x} + kx = 0$ puts every second-order spring–damper–RLC system onto two parameters: undamped frequency $\\omega_n = \\sqrt{k/m}$ and dimensionless damping $\\zeta = c/(2\\sqrt{mk})$.",
              "Sweeping $\\zeta$ moves roots $s_{1,2} = -\\zeta\\omega_n \\pm \\omega_n\\sqrt{\\zeta^2 - 1}$ along the circle $|s| = \\omega_n$ until they collide at $s = -\\omega_n$ ($\\zeta = 1$, critical damping) and split along the negative real axis.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Oscillations, Phase & PDE Formulas",
              href: "/formulas/dynamical-systems-pdes",
            },
          ],
          keyEquationsLatex: [
            "m\\ddot{x} + c\\dot{x} + kx = 0 \\implies s^2 + 2\\zeta\\omega_n s + \\omega_n^2 = 0",
            "\\zeta = \\frac{c}{2\\sqrt{mk}}, \\qquad s_{1,2} = -\\zeta\\omega_n \\pm \\omega_n\\sqrt{\\zeta^2 - 1}",
          ],
          engineeringContext:
            "Automotive suspension shock absorbers, MEMS accelerometer damping, seismic building isolators, and series/parallel RLC circuit transients (L, R, 1/C).",
          pedagogicalRhythm: {
            question:
              "How does the dimensionless damping ratio ζ steer characteristic roots s₁,₂ in the complex plane—turning perpetual oscillation into decaying ringing or fast non-overshooting return?",
            labInteraction:
              "Scrub mass m, damping c, and stiffness k across ζ < 1, ζ = 1, and ζ > 1 while watching the roots trace the semicircular arc |s| = ω_n, collide at -ω_n, and split along the negative real axis.",
            symbolicFormalizationLatex:
              "x(t) = \\begin{cases} e^{-\\zeta\\omega_n t}(A\\cos\\omega_d t + B\\sin\\omega_d t) & \\zeta < 1 \\\\ (c_1 + c_2 t)e^{-\\omega_n t} & \\zeta = 1 \\\\ c_1 e^{s_1 t} + c_2 e^{s_2 t} & \\zeta > 1 \\end{cases}",
            edgeCasesAndBridge:
              "At $\\zeta = 1$, the double root produces the secular factor $t e^{-\\omega_n t}$, giving fastest return without overshoot. Next, Chapter 4.2.2 adds periodic external forcing $F_0 \\cos(\\omega t)$ to unlock beats and resonance.",
          },
          labs: [
            {
              id: "lab-4-2-1a",
              slug: "damping-ratio-root-locus",
              title: "Damping Ratio ζ Scrubber & Characteristic Root Plane Lab",
              componentKey: "HarmonicOscillatorLab",
              summary:
                "Scrub damping ratio ζ across <1, =1, and >1 while watching roots move from imaginary axis to real axis.",
              formulaLatex: "s_{1,2} = -\\zeta\\omega_n \\pm \\omega_n\\sqrt{\\zeta^2 - 1}",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "4.2.2",
          slug: "forced-oscillations-resonance",
          title: "Forced Oscillations, Beats & Resonance Frequency Response",
          subtitle:
            "Sweep driving frequency ω against natural frequency ω_n to observe acoustic beats, secular blowup, 90° phase lag, and resonant amplitude peaks.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["4.2.1"],
          dimensionBadge: "2D",
          accentHex: "#B95869",
          heroIntro: {
            questionToAsk:
              "Why do near-resonant driving tones create slow amplitude beats without friction—and why does viscous damping shift the resonance peak slightly below $\\omega_n$?",
            briefExplanation: [
              "Driving an undamped oscillator near $\\omega_n$ lets forced and natural waves drift slowly out of phase, producing beating envelopes that grow unboundedly into secular $t\\sin(\\omega_n t)$ blowup when $\\omega = \\omega_n$.",
              "Adding viscous damping $\\zeta > 0$ caps steady-state amplitude $|H(i\\omega)|$ and shifts the true maximum down to $\\omega_{\\text{res}} = \\omega_n\\sqrt{1 - 2\\zeta^2}$—until $\\zeta \\ge 1/\\sqrt{2}$ erases the peak altogether.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Oscillations, Phase & PDE Formulas",
              href: "/formulas/dynamical-systems-pdes",
            },
          ],
          keyEquationsLatex: [
            "m\\ddot{x} + c\\dot{x} + kx = F_0\\cos(\\omega t), \\qquad |H(i\\omega)| = \\frac{1/k}{\\sqrt{(1 - (\\omega/\\omega_n)^2)^2 + (2\\zeta\\omega/\\omega_n)^2}}",
            "\\omega_{\\text{res}} = \\omega_n\\sqrt{1 - 2\\zeta^2} \\quad (\\zeta < 1/\\sqrt{2}), \\qquad \\phi(\\omega) = \\operatorname{atan2}(2\\zeta r,\\; 1 - r^2)",
          ],
          engineeringContext:
            "Bridge structural wind-load resonance (Tacoma Narrows), RF bandpass filter Q-factor tuning, vibration isolation mounts, and acoustic beats.",
          pedagogicalRhythm: {
            question:
              "When an oscillator is pushed periodically at frequency ω, why do small mismatches create slow beats while viscous friction shifts peak amplitude below ω_n?",
            labInteraction:
              "Click anywhere on the Bode amplitude curve or scrub ω and ζ to switch smoothly between acoustic beats, unbounded t·sin(ω_n t) resonance, sharp high-Q peaks, and flat damped isolation.",
            symbolicFormalizationLatex:
              "x(t) = x_h(t) + x_p(t), \\qquad x_p(t) = \\frac{F_0}{m}|H(i\\omega)|\\cos(\\omega t - \\phi(\\omega))",
            edgeCasesAndBridge:
              "When ζ ≥ 1/√2 ≈ 0.707, 1 - 2ζ² ≤ 0 eliminates the resonance peak completely! Next, Module 4.3 generalizes single oscillators to 2D coupled linear and nonlinear phase-plane systems.",
          },
          labs: [
            {
              id: "lab-4-2-2a",
              slug: "resonance-bode-amplitude",
              title: "Forced Resonance Gain & Phase Lag Inspector",
              componentKey: "ForcedResonanceLab",
              summary:
                "Synchronized time-domain waveform and steady-state amplitude-frequency response curve.",
              formulaLatex: "\\omega_{\\text{res}} = \\omega_n\\sqrt{1 - 2\\zeta^2}",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "4.2.3",
          slug: "general-linear-constant-coefficients",
          title: "General Linear ODEs with Constant Coefficients",
          subtitle:
            "Factor nth-order characteristic polynomials P(r) = 0 across distinct real, repeated, and complex-conjugate roots, verify linear independence via Wronskians, and construct particular solutions via undetermined coefficients.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["3.1.10", "4.2.1"],
          relatedChapters: ["3.1.10"],
          dimensionBadge: "2D",
          accentHex: "#AAA36D",
          heroIntro: {
            questionToAsk:
              "How does turning an $n$th-order derivative operator $P(D)y = 0$ into algebraic roots of $P(r) = 0$ generate the entire $n$-dimensional solution space—and why does root resonance force multiplying $y_p$ by $t^s$?",
            briefExplanation: [
              "Because $D(e^{rt}) = r e^{rt}$, the linear operator $P(D) = a_n D^n + \\dots + a_0$ turns differentiation into polynomial multiplication: every root $r$ of multiplicity $m$ yields $m$ independent basis modes $e^{rt}, te^{rt}, \\dots, t^{m-1}e^{rt}$ (or cosine/sine pairs for complex roots $\\alpha \\pm i\\beta$).",
              "When solving $P(D)y = g(t)$ by undetermined coefficients, if the forcing frequency $\\lambda$ already sits among the homogeneous roots with multiplicity $s$, multiplying the naive ansatz by $t^s$ prevents $P(D)$ from annihilating the trial function.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open ODE Methods & Series Formulas",
              href: "/formulas/differential-equations-odes",
            },
          ],
          keyEquationsLatex: [
            "P(r) = \\sum_{k=0}^{n} a_k r^k = 0, \\qquad (r - r_0)^m \\implies \\{e^{r_0 t},\\, t e^{r_0 t},\\, \\dots,\\, t^{m-1}e^{r_0 t}\\}",
            "y_p(t) = t^s\\bigl(P_d(t)\\cos\\beta t + Q_d(t)\\sin\\beta t\\bigr)e^{\\alpha t}, \\qquad W(t) = W(t_0)\\exp\\!\\left(-\\int_{t_0}^{t} \\frac{a_{n-1}}{a_n}\\,du\\right)",
          ],
          engineeringContext:
            "Multi-degree-of-freedom structural beams (4th-order Euler–Bernoulli), multi-stage RLC ladder filters, aerospace pitch-heave modes, and linear control pole placement.",
          pedagogicalRhythm: {
            question:
              "How do algebraic root multiplicities in P(r) = 0 control both homogeneous basis completeness and particular-solution resonance shifts?",
            labInteraction:
              "Switch across 3rd- and 4th-order root configurations, scrub basis weights $C_1 \\dots C_4$ to superpose modes, verify Abel's Wronskian $W(t)$, and select forcing functions $g(t)$ to watch root collisions trigger $t^s$ shifts.",
            symbolicFormalizationLatex:
              "y(t) = \\sum_{k=1}^{n} C_k y_k(t) + y_p(t), \\qquad \\det\\bigl[y_j^{(i-1)}(0)\\bigr] \\neq 0",
            edgeCasesAndBridge:
              "Undetermined coefficients works only when g(t) is annihilated by a constant-coefficient operator (polynomials, exponentials, sines/cosines). For general continuous g(t) like sec(t) or ln(t), Chapter 4.2.4 unlocks Variation of Parameters.",
          },
          labs: [
            {
              id: "lab-4-2-3a",
              slug: "constant-coeff-higher-order-lab",
              title: "Higher-Order Characteristic Roots, Wronskian & Undetermined Coefficients Lab",
              componentKey: "ConstantCoeffHigherOrderLab",
              summary:
                "Visualize complex root multiplicities, Abel's Wronskian $W(t)$, mode superposition, and $t^s$ resonance shifts.",
              formulaLatex: "P(D)y = g(t) \\implies y = y_h + y_p",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "4.2.4",
          slug: "variation-of-parameters",
          title: "Method of Variation of Parameters",
          subtitle:
            "Replace constant basis weights C₁, C₂ with varying parameter envelopes u₁(x), u₂(x) using Lagrange's zero-constraint system and Wronskian quadrature for arbitrary continuous forcing g(x).",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["4.2.3"],
          relatedChapters: ["3.1.11"],
          dimensionBadge: "2D",
          accentHex: "#D5658B",
          heroIntro: {
            questionToAsk:
              "When forcing terms like $\\sec x$, $\\tan x$, or $e^x/x$ fall outside Undetermined Coefficients, how can we build a particular solution $y_p(x)$ directly from the homogeneous basis $\\{y_1, y_2\\}$?",
            briefExplanation: [
              "Promoting constants $C_1, C_2$ into unknown functions $u_1(x), u_2(x)$ introduces two degrees of freedom for one differential equation—so Lagrange imposed the auxiliary zero constraint $u_1' y_1 + u_2' y_2 = 0$ to eliminate second derivatives of $u_1, u_2$.",
              "After dividing by the leading coefficient $a_2(x)$ to write $y'' + p(x)y' + q(x)y = g(x)$, Cramer's rule gives $u_1' = -y_2 g / W$ and $u_2' = y_1 g / W$ universally—working equally well for constant- and variable-coefficient linear equations.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open ODE Methods & Series Formulas",
              href: "/formulas/differential-equations-odes",
            },
          ],
          keyEquationsLatex: [
            "y_p(x) = u_1(x)y_1(x) + u_2(x)y_2(x), \\qquad u_1'y_1 + u_2'y_2 = 0,\\quad u_1'y_1' + u_2'y_2' = g(x)",
            "u_1'(x) = -\\frac{y_2(x)\\,g(x)}{W(x)}, \\qquad u_2'(x) = \\frac{y_1(x)\\,g(x)}{W(x)}, \\qquad W = y_1 y_2' - y_2 y_1'",
          ],
          engineeringContext:
            "Impulse-driven beams and variable-stiffness spring systems under non-periodic forcing (ln x, 1/x, sec x, arbitrary sensor logs) and Green's function boundary kernels.",
          pedagogicalRhythm: {
            question:
              "Why does imposing $u_1' y_1 + u_2' y_2 = 0$ cleanly decouple $y_p''$ into two first-order integrals over the Wronskian $W(x)$?",
            labInteraction:
              "Switch across $\\sec x$, $\\tan x$, $e^x/x$, and variable-coefficient $x^2 y'' - 2x y' + 2y = x^3 \\ln x$, scrub probe $x_0$, and watch Lagrange's zero constraint hold to zero while $u_1(x), u_2(x)$ shape $y_p(x)$.",
            symbolicFormalizationLatex:
              "y_p(x) = -y_1\\!\\int \\frac{y_2 g}{W}\\,dx + y_2\\!\\int \\frac{y_1 g}{W}\\,dx \\quad (\\text{monic form } a_2 = 1)",
            edgeCasesAndBridge:
              "Forgetting to divide by a₂(x) before substituting g(x) creates an off-by-a₂ error! Next, Chapter 4.2.5 solves the variable-coefficient Cauchy–Euler homogeneous basis that feeds this exact method.",
          },
          labs: [
            {
              id: "lab-4-2-4a",
              slug: "variation-of-parameters-lab",
              title: "Method of Variation of Parameters Explorer",
              componentKey: "VariationOfParametersLab",
              summary:
                "Inspect varying parameters u₁(x), u₂(x), monic normalization, and Lagrange's constraint u₁'y₁ + u₂'y₂ = 0.",
              formulaLatex: "u_1' = -\\frac{y_2 g}{W},\\; u_2' = \\frac{y_1 g}{W}",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "4.2.5",
          slug: "cauchy-euler-equations",
          title: "Cauchy–Euler (Equidimensional) Equations",
          subtitle:
            "Solve variable-coefficient power equations x²y'' + bxy' + cy = 0 across real powers xᵐ, logarithmic repeated modes xᵐ ln x, and log-periodic spirals—and straighten them via x = eᵗ.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["4.2.1", "4.2.3"],
          relatedChapters: ["3.1.11"],
          dimensionBadge: "Dual 2D",
          accentHex: "#029091",
          heroIntro: {
            questionToAsk:
              "Why does matching derivative order to powers of $x$ in $x^2 y'' + bxy' + cy = 0$ turn variable coefficients into simple algebra—and where do logarithmic $\\ln x$ factors come from?",
            briefExplanation: [
              "Every derivative of $x^m$ drops a power of $x$ while multiplying by $x$ restores it, so each term of $a x^2 y'' + b x y' + c y$ scales identically as $x^m$—reducing the ODE to the indicial quadratic $a m(m-1) + bm + c = 0$.",
              "Better still, substituting $t = \\ln x$ ($x = e^t$, $x\\frac{d}{dx} = \\frac{d}{dt}$) converts the equidimensional equation directly into a constant-coefficient ODE in $t$, explaining why repeated roots inherit $\\ln x$ and complex roots oscillate in $\\cos(\\beta\\ln x)$.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open ODE Methods & Series Formulas",
              href: "/formulas/differential-equations-odes",
            },
          ],
          keyEquationsLatex: [
            "a x^2 y'' + b x y' + c y = 0 \\xrightarrow{\\;y = x^m\\;} a m(m - 1) + b m + c = 0",
            "x = e^t \\;(t = \\ln x) \\implies a \\frac{d^2 Y}{dt^2} + (b - a)\\frac{dY}{dt} + c Y = 0",
          ],
          engineeringContext:
            "Laplace potential inside cylindrical pipes and spherical shells (radial Euler operator), stress concentrations around circular holes, and power-law scale-invariant physics.",
          pedagogicalRhythm: {
            question:
              "How does the logarithmic coordinate x = eᵗ reveal Cauchy–Euler equations as disguised constant-coefficient oscillators?",
            labInteraction:
              "Scrub b and c across distinct real, repeated (Δ = 0), and complex conjugate indicial regimes while clicking either plot to track synchronized points between physical space x > 0 and straightened log-time t = ln x.",
            symbolicFormalizationLatex:
              "y(x) = \\begin{cases} C_1 x^{m_1} + C_2 x^{m_2} & \\Delta > 0 \\\\ x^m(C_1 + C_2\\ln x) & \\Delta = 0 \\\\ x^{\\alpha}\\bigl(C_1\\cos(\\beta\\ln x) + C_2\\sin(\\beta\\ln x)\\bigr) & \\Delta < 0 \\end{cases}",
            edgeCasesAndBridge:
              "The singular point x = 0 forces logarithmic divergence or infinitely rapid oscillation for x → 0⁺! Chapter 4.2.6 generalizes this equidimensional scaling into full Frobenius power series around regular singular points.",
          },
          labs: [
            {
              id: "lab-4-2-5a",
              slug: "cauchy-euler-equidimensional-lab",
              title: "Cauchy–Euler Equations & Log-Time Coordinate Equivalence Lab",
              componentKey: "CauchyEulerEquidimensionalLab",
              summary:
                "Cross Δ > 0, Δ = 0, and Δ < 0 regimes while watching t = ln x flatten xᵐ, xᵐ ln x, and log-waves.",
              formulaLatex: "m^2 + (b - 1)m + c = 0",
              dimensionBadge: "Dual 2D",
            },
          ],
        },
        {
          id: "4.2.6",
          slug: "power-series-solutions-odes",
          title: "Power Series Solutions of ODEs & Frobenius Method",
          subtitle:
            "Classify ordinary vs. regular singular points, solve Taylor recurrence relations for analytic coefficients, observe complex-pole radius walls |x| = R, and unlock fractional/logarithmic Frobenius modes.",
          status: "published",
          estimatedMinutes: 40,
          prerequisites: ["1.4.2", "4.2.5"],
          relatedChapters: ["1.4.2"],
          dimensionBadge: "2D",
          accentHex: "#D35323",
          heroIntro: {
            questionToAsk:
              "When variable-coefficient ODEs like Airy's or Bessel's equation admit no elementary antiderivatives, how do power series and the Frobenius shift $x^r \\sum a_n x^n$ build exact solutions anyway?",
            briefExplanation: [
              "Writing $y'' + P(x)y' + Q(x)y = 0$ in monic form separates ordinary points (where $P, Q$ are analytic and Taylor series converge up to the nearest complex-plane singularity) from regular singular points (where $(x-x_0)P$ and $(x-x_0)^2 Q$ remain analytic).",
              "Around a regular singular point, multiplying by the Frobenius indicial factor $x^r$ generalizes Cauchy–Euler scaling—capturing fractional cusps like $x^{1/2}$ or Bessel waves—with indicial roots $r_1 \\ge r_2$ dictating whether the second branch stays independent or requires $\\ln x$.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open ODE Methods & Series Formulas",
              href: "/formulas/differential-equations-odes",
            },
          ],
          keyEquationsLatex: [
            "y(x) = \\sum_{n=0}^{\\infty} a_n (x - x_0)^n \\quad (\\text{Ordinary}), \\qquad y(x) = (x - x_0)^r \\sum_{n=0}^{\\infty} a_n (x - x_0)^n \\quad (\\text{Frobenius})",
            "I(r) = r(r - 1) + p_0 r + q_0 = 0, \\qquad p_0 = \\lim_{x\\to 0} x P(x),\\; q_0 = \\lim_{x\\to 0} x^2 Q(x)",
          ],
          engineeringContext:
            "Circular drumhead vibration modes (Bessel J₀, Y₀), optical caustics and quantum turning points (Airy Ai, Bi), spherical multipoles (Legendre), and harmonic oscillator wavefunctions (Hermite).",
          pedagogicalRhythm: {
            question:
              "Why can a real ODE solution look smooth everywhere yet have a series that explodes outside $|x| = 1$, while singular ODEs require fractional Frobenius powers $x^r$?",
            labInteraction:
              "Scrub series truncation order $N$ from 1 to 14 across Airy's equation, the complex-pole $\\arctan(x)$ wall at $R = 1$, fractional Frobenius $x^{1/2}$ modes, and Bessel $J_0(x)$.",
            symbolicFormalizationLatex:
              "r_1 - r_2 \\notin \\mathbb{Z}_{\\ge 0} \\implies y_2 = x^{r_2}\\sum b_n x^n; \\quad r_1 = r_2 \\implies y_2 = y_1\\ln x + x^{r_1}\\sum c_n x^n",
            edgeCasesAndBridge:
              "When r₁ − r₂ is a non-negative integer, the smaller root can collide with the higher-root recurrence and force a ln x term—just like Y₀(x) in Bessel's equation! Next, Module 4.3 lifts single ODEs into coupled 2D dynamical systems.",
          },
          labs: [
            {
              id: "lab-4-2-6a",
              slug: "power-series-frobenius-lab",
              title: "Power Series Solutions & Frobenius Method Lab",
              componentKey: "PowerSeriesOdeLab",
              summary:
                "Compare N-term Taylor/Frobenius partial sums against exact Airy, arctan(x), √x, and Bessel J₀ solutions.",
              formulaLatex: "y = x^r \\sum_{n=0}^{\\infty} a_n x^n",
              dimensionBadge: "2D",
            },
          ],
        },
      ],
    },
    {
      id: "mod-4-3",
      slug: "phase-plane-systems",
      numberLabel: "4.3",
      title: "Systems of ODEs & Phase Plane Portraits",
      description:
        "Trace-determinant classification of 2D linear systems, eigenvector manifolds, nullclines, and nonlinear limit cycles.",
      accentHex: "#029091",
      chapters: [
        {
          id: "4.3.1",
          slug: "linear-phase-portraits",
          title: "2D Linear Phase Portraits: Nodes, Saddles, Spirals & Centers",
          subtitle:
            "Click or drag inside the Poincaré Trace–Determinant (τ, Δ) diagram to morph eigenvalues λ₁,₂, eigenvector manifolds, and (x, y) phase portraits in real time.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["2.3.1", "4.2.1"],
          relatedChapters: ["2.3.1"],
          dimensionBadge: "Dual 2D",
          accentHex: "#029091",
          heroIntro: {
            questionToAsk:
              "Why do just two matrix numbers—trace $\\tau = \\operatorname{tr}(A)$ and determinant $\\Delta = \\det(A)$—map out every possible 2D linear phase portrait?",
            briefExplanation: [
              "Eigenvalues $\\lambda_{1,2}$ of any $2\\times 2$ system $\\dot{\\mathbf{x}} = A\\mathbf{x}$ solve $\\lambda^2 - \\tau\\lambda + \\Delta = 0$, splitting real vs. complex regimes neatly across the Poincaré parabola $\\Delta = \\tau^2/4$.",
              "Real eigenvectors act as straight invariant manifolds guiding saddles and nodes, while $\\Delta > \\tau^2/4$ spins trajectories into spirals—stable in the left quadrant ($\\tau < 0, \\Delta > 0$) and centers along $\\tau = 0$.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Oscillations, Phase & PDE Formulas",
              href: "/formulas/dynamical-systems-pdes",
            },
          ],
          keyEquationsLatex: [
            "\\dot{\\mathbf{x}} = A\\mathbf{x}, \\qquad \\lambda^2 - \\tau\\lambda + \\Delta = 0",
            "\\tau = \\operatorname{tr}(A) = \\lambda_1 + \\lambda_2, \\qquad \\Delta = \\det(A) = \\lambda_1\\lambda_2",
          ],
          engineeringContext:
            "Coupled spring-mass normal modes, dual-tank chemical mixing networks, linearized state-space control stability (τ < 0, Δ > 0), and orbital station-keeping.",
          pedagogicalRhythm: {
            question:
              "Why do just two scalar invariants—the trace τ and determinant Δ of a 2×2 matrix A—completely classify every possible linear trajectory pattern around the origin?",
            labInteraction:
              "Click anywhere inside the Poincaré (τ, Δ) bifurcation diagram to cross the Δ = τ²/4 parabola or edit entries [[a,b],[c,d]] directly while dropping seeds onto eigenvector manifolds.",
            symbolicFormalizationLatex:
              "\\lambda_{1,2} = \\frac{\\tau \\pm \\sqrt{\\tau^2 - 4\\Delta}}{2}, \\qquad \\text{Asymptotically Stable} \\iff \\tau < 0 \\;\\land\\; \\Delta > 0",
            edgeCasesAndBridge:
              "Along the parabola Δ = τ²/4, off-diagonal shear produces defective repeated-root nodes with only one eigenvector! Next, Chapter 4.3.2 computes Jacobians J(x*, y*) to classify nonlinear systems.",
          },
          labs: [
            {
              id: "lab-4-3-1a",
              slug: "poincare-trace-det-explorer",
              title: "Poincaré Trace-Determinant Plane & Live Phase Portrait Lab",
              componentKey: "TraceDeterminantPhaseLab",
              summary:
                "Explore stable/unstable nodes, saddles, spirals, and centers across Δ = τ²/4.",
              formulaLatex: "\\lambda_{1,2} = \\frac{\\tau \\pm \\sqrt{\\tau^2 - 4\\Delta}}{2}",
              dimensionBadge: "Dual 2D",
            },
          ],
        },
        {
          id: "4.3.2",
          slug: "nonlinear-nullclines-limit-cycles",
          title: "Nonlinear Stability, Nullclines & Limit Cycles",
          subtitle:
            "Inspect intersecting x/y nullclines, track closed self-sustained limit cycles in the Van der Pol oscillator, and linearize equilibria via J(x*, y*).",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["3.2.4", "4.3.1"],
          dimensionBadge: "2D",
          accentHex: "#D35323",
          heroIntro: {
            questionToAsk:
              "How do crossing nullclines locate equilibria in nonlinear systems—and how can self-sustained limit cycles persist cleanly without external periodic forcing?",
            briefExplanation: [
              "Setting $\\dot{x}=f(x,y)=0$ and $\\dot{y}=g(x,y)=0$ draws $x$- and $y$-nullclines that partition the plane into directional quadrants and pinpoint every fixed point at their intersections.",
              "Around hyperbolic equilibria ($\\operatorname{Re}(\\lambda_k) \\neq 0$), the Jacobian matrix $J(x^*, y^*)$ reveals local stability, while nonlinear feedback like Van der Pol's pumps small orbits outward and damps large orbits inward onto a single closed limit cycle.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Oscillations, Phase & PDE Formulas",
              href: "/formulas/dynamical-systems-pdes",
            },
          ],
          keyEquationsLatex: [
            "\\dot{x} = f(x,y),\\; \\dot{y} = g(x,y) \\implies J(x^*,y^*) = \\frac{\\partial(f,g)}{\\partial(x,y)}",
            "f(x^*, y^*) = 0 \\;\\land\\; g(x^*, y^*) = 0 \\quad (\\text{Nullcline Intersection})",
          ],
          engineeringContext:
            "Electronic Van der Pol oscillators & neural cardiac pacemakers, biological Lotka–Volterra ecology, nonlinear pendulum dynamics, and bistable genetic toggle switches.",
          pedagogicalRhythm: {
            question:
              "When nonlinearities bend straight lines into spirals, basins, and isolated closed loops, how do nullclines and the local Jacobian reveal equilibria and sustained limit cycles?",
            labInteraction:
              "Click anywhere in the phase plane across Van der Pol, Damped Pendulum, Duffing Double-Well, and Predator–Prey models to trace RK4 paths, toggle f=0 / g=0 nullclines, and inspect J(x*, y*).",
            symbolicFormalizationLatex:
              "\\dot{\\mathbf{x}} \\approx J(\\mathbf{x}^*)(\\mathbf{x} - \\mathbf{x}^*) \\quad (\\text{Hartman–Grobman valid when } \\operatorname{Re}(\\lambda_i) \\neq 0)",
            edgeCasesAndBridge:
              "When Re(λ) = 0 (non-hyperbolic centers), nonlinear terms can turn closed loops into faint spirals—and self-sustained limit cycles arise via Poincaré–Bendixson trapping regions! Module 4.4 expands from discrete ODE states into continuous PDE fields.",
          },
          labs: [
            {
              id: "lab-4-3-2a",
              slug: "nullcline-limit-cycle-lab",
              title: "Nullcline Intersection & Van der Pol Limit Cycle Explorer",
              componentKey: "NonlinearPhasePortraitLab",
              summary:
                "Toggle x-nullclines (dx/dt = 0) and y-nullclines (dy/dt = 0) and inspect self-sustained oscillations.",
              formulaLatex: "\\ddot{x} - \\mu(1 - x^2)\\dot{x} + x = 0",
              dimensionBadge: "2D",
            },
          ],
        },
      ],
    },
    {
      id: "mod-4-4",
      slug: "partial-differential-equations",
      numberLabel: "4.4",
      title: "Partial Differential Equations (Heat & Wave Equations)",
      description:
        "Separation of variables, Fourier eigenmodes, diffusive curvature smoothing in the Heat Equation, and characteristic wave propagation.",
      accentHex: "#B95869",
      chapters: [
        {
          id: "4.4.1",
          slug: "heat-equation-diffusion",
          title: "The 1D/2D Heat Equation & Diffusive Smoothing",
          subtitle:
            "See why ∂u/∂t = α ∇²u damps high-frequency spatial jaggedness exponentially faster than fundamental modes.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["3.1.3", "4.2.1"],
          relatedChapters: ["5.4.1"],
          dimensionBadge: "2D + 3D",
          accentHex: "#B95869",
          heroIntro: {
            questionToAsk:
              "Why does thermal diffusion $u_t = \\alpha \\nabla^2 u$ instantly melt sharp spikes into smooth curves—and how do insulated ends change the long-term limit?",
            briefExplanation: [
              "Separating space and time turns $u_t = \\alpha u_{xx}$ into Fourier eigenmodes whose amplitudes shrink as $e^{-\\alpha(n\\pi/L)^2 t}$—damping jagged $n$-th harmonics $n^2$ times faster than the fundamental mode.",
              "Fixed cold endpoints ($u=0$, Dirichlet) pull all temperature toward zero, whereas insulated ends ($u_x=0$, Neumann) trap heat inside so every profile flattens toward its spatial mean $a_0/2$.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Oscillations, Phase & PDE Formulas",
              href: "/formulas/dynamical-systems-pdes",
            },
          ],
          keyEquationsLatex: [
            "\\frac{\\partial u}{\\partial t} = \\alpha \\nabla^2 u",
            "u(x,t) = \\sum_{n=1}^{\\infty} b_n e^{-\\alpha (n\\pi/L)^2 t}\\sin\\!\\left(\\frac{n\\pi x}{L}\\right)",
          ],
          engineeringContext:
            "Laser annealing & semiconductor thermal dissipation, bridge/slab transient heat conduction, chemical Fickian concentration diffusion, and Gaussian image blur.",
          pedagogicalRhythm: {
            question:
              "Why does thermal diffusion $u_t = \\alpha u_{xx}$ immediately round sharp corners and spikes into smooth sinusoids instead of translating pulses sideways?",
            labInteraction:
              "Switch between Square Pulse, Triangle Tent, Dual Hotspots, and custom $f(x)$ under Dirichlet ($u=0$) or Insulated Neumann ($u_x=0$) boundaries while inspecting the decaying Fourier mode spectrum.",
            symbolicFormalizationLatex:
              "b_n(t) = b_n(0)\\,e^{-\\alpha(n\\pi/L)^2 t}, \\qquad u_{xx} < 0 \\implies u_t < 0",
            edgeCasesAndBridge:
              "Under Neumann insulation $u_x = 0$, total heat energy is conserved and every initial profile flattens toward its spatial mean $a_0/2$; in contrast, hyperbolic waves (Chapter 4.4.2) propagate energy across space without decaying.",
          },
          labs: [
            {
              id: "lab-4-4-1a",
              slug: "heat-diffusion-surface-3d",
              title: "3D Thermal Diffusion Evolution & Curvature Rate Inspector",
              componentKey: "HeatEquationDiffusionLab",
              summary:
                "Play time evolution t ≥ 0 from step, triangular, or custom initial temperature profiles.",
              formulaLatex: "u_t = \\alpha u_{xx}",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
        {
          id: "4.4.2",
          slug: "wave-equation-normal-modes",
          title: "The Wave Equation, Normal Modes & D'Alembert's Solution",
          subtitle:
            "Compare standing-wave normal modes on strings and 2D membranes against traveling left/right D'Alembert pulses.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["4.4.1"],
          relatedChapters: ["5.4.1"],
          dimensionBadge: "2D + 3D",
          accentHex: "#029091",
          heroIntro: {
            questionToAsk:
              "How does the single hyperbolic wave PDE $u_{tt} = c^2\\nabla^2 u$ simultaneously describe counter-propagating pulses on a string and stationary Chladni nodal curves on a drum?",
            briefExplanation: [
              "Along characteristic coordinates $x \\pm ct$, a 1D string splits any initial displacement into two half-height traveling waves $f(x-ct)$ and $f(x+ct)$ that pass cleanly through each other and flip upside-down at pinned ends.",
              "On a 2D square membrane, standing eigenmodes $(m,n)$ with degenerate frequency $\\omega_{mn} = \\omega_{nm}$ interfere constructively and destructively to carve crisp geometric Chladni sand-nodal lines.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Oscillations, Phase & PDE Formulas",
              href: "/formulas/dynamical-systems-pdes",
            },
          ],
          keyEquationsLatex: [
            "\\frac{\\partial^2 u}{\\partial t^2} = c^2 \\nabla^2 u",
            "u(x,t) = \\frac{1}{2}\\big[f(x - ct) + f(x + ct)\\big]",
          ],
          engineeringContext:
            "Acoustic musical instruments & string harmonics, seismic ground wave propagation, electromagnetic waveguides, and structural membrane vibration (Chladni resonance).",
          pedagogicalRhythm: {
            question:
              "How can a single hyperbolic PDE $u_{tt} = c^2 \\nabla^2 u$ act both as half-height pulses gliding past each other on a string AND stationary geometric Chladni nodal patterns on a drumhead?",
            labInteraction:
              "Watch Gaussian & custom pulses split into D'Alembert right/left waves and reflect upside-down at pinned ends in 1D, then mix degenerate square eigenmodes (m₁, n₁) + β(m₂, n₂) to carve 2D Chladni sand curves.",
            symbolicFormalizationLatex:
              "u_{\\xi\\eta} = 0 \\;(\\xi=x-ct,\\;\\eta=x+ct), \\qquad \\omega_{mn} = c\\pi\\sqrt{\\frac{m^2}{L_x^2} + \\frac{n^2}{L_y^2}}",
            edgeCasesAndBridge:
              "This completes Volume IV (Differential Equations & Dynamical Systems)! Separation of variables and Fourier modes lead directly into Fourier & Laplace Transform Spectra in Volume V.",
          },
          labs: [
            {
              id: "lab-4-4-2a",
              slug: "wave-dalembert-membrane-3d",
              title: "D'Alembert Traveling Pulse & 3D Drumhead Chladni Mode Lab",
              componentKey: "WaveEquationModesLab",
              summary:
                "Inspect 1D pulse superposition and 2D rectangular/circular membrane eigenmodes (m, n).",
              formulaLatex: "u_{tt} = c^2(u_{xx} + u_{yy})",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
      ],
    },
  ],
};
