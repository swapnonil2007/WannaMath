import { VolumeMetadata } from "./types";

export const VOL3_MULTIVARIABLE: VolumeMetadata = {
  id: "vol-3",
  volumeNumber: "III",
  slug: "multivariable-calculus",
  title: "Multivariable & Vector Calculus",
  shortTitle: "Multivariable & Vector",
  accentToken: "--math-var-z",
  accentHex: "#029091",
  description:
    "Spatial geometry of scalar and vector fields in ℝ² and ℝ³: level surfaces, tangent planes, directional gradients, double and triple integration, curvilinear coordinates, Jacobians, and the integral theorems of Green, Stokes, and Gauss.",
  engineeringApplications: [
    "Structural Mechanics, Moments of Inertia & 3D Centroids",
    "Thermodynamics, Heat Flux & Control-Volume Conservation",
    "Maxwell's Equations in Electrodynamics & Field Potentials",
    "Finite Element Master-Element Isoparametric Mapping",
  ],
  modules: [
    {
      id: "mod-3-1",
      slug: "differential-calculus",
      numberLabel: "3.1",
      title: "Differential Calculus",
      description:
        "Surfaces, multivariable limits & total differentiability, Taylor expansions, partial derivatives & chain rule, homogeneous functions & Euler's theorems, maxima/minima, Lagrange multipliers, and the nested Differential Equations parent unit.",
      accentHex: "#8D9FCE",
      chapters: [
        {
          id: "3.1.1",
          slug: "surfaces-level-curves",
          title: "Surfaces, Level Curves & Contour Maps",
          subtitle:
            "Slice 3D surfaces z = f(x,y) with horizontal planes z = c and project contour elevation maps onto the xy-plane.",
          status: "published",
          estimatedMinutes: 25,
          prerequisites: ["1.1.1"],
          dimensionBadge: "2D + 3D",
          accentHex: "#8D9FCE",
          keyEquationsLatex: [
            "S = \\{(x,y,z) \\in \\mathbb{R}^3 : z = f(x,y)\\}",
            "C_k = \\{(x,y) \\in \\mathbb{R}^2 : f(x,y) = k\\}",
          ],
          engineeringContext:
            "Topographic terrain modeling, isobaric weather charts, and equipotential electrostatic surfaces.",
          heroActionLinks: [
            {
              label: "See Multivariable Derivative Formulas",
              href: "/formulas/multivariable-derivatives#partials-tangent-plane",
              description: "Level curves, partial derivatives, tangent planes & quadric surfaces",
            },
          ],
          heroIntro: {
            questionToAsk:
              "How can we read the height, slope, and shape of a 3D surface $z = f(x, y)$ from flat 2D horizontal slices $f(x, y) = k$?",
            briefExplanation: [
              "Imagine slicing a curved 3D landscape $z = f(x, y)$ at fixed elevations $z = k$ and stamping each slice down onto the $xy$-plane. Every curve traced out—written $C_k = \\{(x, y) \\in \\mathbb{R}^2 : f(x, y) = k\\}$—is a level curve (contour line), just like the elevation rings on a topographic map.",
              "Contour spacing directly encodes steepness: tightly packed rings mean rapid elevation change, wide gaps indicate flat plateaus, nested loops circle local peaks or bowls, and figure-eight crossings reveal saddle passes.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "How can we represent a 3D scalar landscape z = f(x,y) on a flat 2D engineering drawing without losing height and steepness information?",
            labInteraction:
              "Scrub horizontal slicing plane z = k through paraboloids, saddles, and custom surfaces while watching the intersection curve project onto the 2D contour map.",
            symbolicFormalizationLatex:
              "f(x,y) = k \\implies \\nabla f \\cdot d\\mathbf{r} = 0 \\text{ along level curve } C_k",
            edgeCasesAndBridge:
              "Closely packed level curves indicate steep terrain—leading directly to multivariable limits and continuity in Chapter 3.1.2 and partial derivatives in Chapter 3.1.3.",
          },
          labs: [
            {
              id: "lab-3-1-1a",
              slug: "surface-contour-slicer",
              title: "3D Surface & 2D Level Curve Contour Synchronizer",
              componentKey: "SurfaceContourSlicerLab",
              summary:
                "Sweep altitude plane z = k and inspect xy, xz, and yz trace curves.",
              formulaLatex: "f(x,y) = k",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
        {
          id: "3.1.2",
          slug: "limits-and-differentiability",
          title: "Multivariable Limits, Continuity & Differentiability",
          subtitle:
            "Test limits across lines y = mx, parabolas y = kx², and polar coordinates, and distinguish partial derivative existence from true total differentiability.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["1.1.1", "1.1.2", "3.1.1"],
          relatedChapters: ["1.1.1"],
          dimensionBadge: "2D + 3D",
          accentHex: "#8D9FCE",
          keyEquationsLatex: [
            "\\lim_{(x,y)\\to(a,b)} f(x,y) = L \\iff \\forall \\varepsilon>0,\\,\\exists\\delta>0 : 0<\\|(x,y)-(a,b)\\|<\\delta \\implies |f-L|<\\varepsilon",
            "\\lim_{(h,k)\\to(0,0)} \\frac{\\bigl|f(x_0+h,y_0+k) - \\bigl(f(x_0,y_0)+f_x h + f_y k\\bigr)\\bigr|}{\\sqrt{h^2+k^2}} = 0",
          ],
          engineeringContext:
            "Shock fronts, stress concentration corners, and justifying smooth linearization models in control and continuum mechanics.",
          heroActionLinks: [
            {
              label: "See Limit Formulas",
              href: "/formulas/limits",
              description: "Limit laws, trig/exponential limits & indeterminate forms",
            },
            {
              label: "Multivariable Derivative Formulas",
              href: "/formulas/multivariable-derivatives",
              description: "Total differentiability criterion, partials & Clairaut theorem",
            },
          ],
          heroIntro: {
            questionToAsk:
              "Why can a function approach $0$ along every straight line through $(a, b)$—or even have both partial derivatives $f_x$ and $f_y$—yet fail to have a 2D limit or tangent plane?",
            briefExplanation: [
              "Unlike 1D (where only left and right sides exist), approaching $(a, b)$ in $\\mathbb{R}^2$ allows infinitely many curved paths such as $y = mx$, $y = kx^2$, or spirals. Two paths yielding different values prove the limit does not exist, whereas proving $\\lim_{(x,y)\\to(a,b)} f(x, y) = L$ requires bounding $|f(x, y) - L| \\to 0$ uniformly across every direction (often using polar radius $r \\to 0$).",
              "Even when $f_x$ and $f_y$ both exist at a point, total differentiability requires the linearization error ratio $\\frac{|f(x_0+h,y_0+k) - L(x_0+h,y_0+k)|}{\\sqrt{h^2+k^2}} \\to 0$. Continuous partials ($C^1$) guarantee differentiability, which guarantees continuity, whereas sharp creases like $\\sqrt{|xy|}$ break both.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "Why can a function approach zero along every straight line through the origin—or even possess both partial derivatives—yet fail to have a genuine limit or tangent plane?",
            labInteraction:
              "Test linear rays y = m x, parabolic paths y = k x², and polar squeezes r → 0 in Lab 3.1.2A, then measure the normalized linearization error ratio |f - L|/r across every angle θ in Lab 3.1.2B.",
            symbolicFormalizationLatex:
              "C^1 \\implies \\text{Totally Differentiable} \\implies \\text{Continuous} \\;\\text{AND}\\; \\exists f_x, f_y \\;(\\text{Converse fails!})",
            edgeCasesAndBridge:
              "Continuous first partial derivatives guarantee differentiability and continuity—leading directly into partial derivatives, chain rules, and tangent planes in Chapter 3.1.3.",
          },
          labs: [
            {
              id: "lab-3-1-2a",
              slug: "multivariable-limits-paths",
              title: "Path-Dependent Limits & Polar Squeeze Laboratory",
              componentKey: "MultivariableLimitsPathsLab",
              summary:
                "Sweep rays y = mx, parabolas y = kx², and polar δ-disks approaching (0, 0).",
              formulaLatex: "y = kx^2 \\;\\text{vs.}\\; r \\to 0",
              dimensionBadge: "2D + 3D",
            },
            {
              id: "lab-3-1-2b",
              slug: "differentiability-error-cone",
              title: "Total Differentiability & Normalized Error Cone Inspector",
              componentKey: "DifferentiabilityErrorConeLab",
              summary:
                "Compare smooth surfaces against sharp cones and √|xy| creases where partials exist yet differentiability fails.",
              formulaLatex: "\\frac{|E(h,k)|}{\\sqrt{h^2+k^2}} \\to 0",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
        {
          id: "3.1.3",
          slug: "partial-derivatives-tangent-planes",
          title: "Partial Derivatives, Mixed Partials, Chain Rule & Tangent Planes",
          subtitle:
            "Slice surfaces into 1D partial curves, verify Clairaut's Theorem $f_{xy} = f_{yx}$, trace multivariable chain rule trees, and solve implicit surface tangents.",
          status: "published",
          estimatedMinutes: 40,
          prerequisites: ["1.2.1", "1.2.2", "3.1.1", "3.1.2"],
          relatedChapters: ["1.2.1", "1.2.3"],
          dimensionBadge: "2D + 3D",
          accentHex: "#96B898",
          keyEquationsLatex: [
            "f_x(x_0,y_0) = \\lim_{h\\to 0}\\frac{f(x_0+h,y_0)-f(x_0,y_0)}{h}, \\qquad f_{xy} = f_{yx}\\;(C^2)",
            "\\frac{dz}{dt} = \\frac{\\partial z}{\\partial x}\\frac{dx}{dt} + \\frac{\\partial z}{\\partial y}\\frac{dy}{dt}, \\qquad \\frac{\\partial z}{\\partial x} = -\\frac{F_x}{F_z}",
          ],
          engineeringContext:
            "Multivariable sensitivity analysis, thermodynamic Maxwell relations (Clairaut symmetry), kinematic chain rule rates, and implicit constraint manifolds.",
          heroActionLinks: [
            {
              label: "See Multivariable Derivative Formulas",
              href: "/formulas/multivariable-derivatives",
              description: "Partials, Clairaut symmetry, Chain Rule, Euler & Hessian tests",
            },
          ],
          heroIntro: {
            questionToAsk:
              "How does freezing one variable at a time let us measure slope in multiple dimensions, build a tangent plane, and differentiate composite or implicit surfaces?",
            briefExplanation: [
              "Hold $y = y_0$ fixed and differentiate along the $x$-slice to get $f_x = \\frac{\\partial f}{\\partial x}$; hold $x = x_0$ fixed to get $f_y = \\frac{\\partial f}{\\partial y}$. Together, these two slice tangents span the tangent plane $L(x, y) = f(x_0, y_0) + f_x(x_0, y_0)(x - x_0) + f_y(x_0, y_0)(y - y_0)$ whenever $f$ is differentiable.",
              "Higher-order mixed partials satisfy Clairaut's Theorem $f_{xy} = f_{yx}$ whenever both mixed partials are continuous near $(x_0, y_0)$. Moving along a curve $\\mathbf{r}(t) = \\langle x(t), y(t) \\rangle$ adds all partial rates via the Chain Rule $\\frac{dz}{dt} = f_x\\frac{dx}{dt} + f_y\\frac{dy}{dt}$, while an implicit relation $F(x, y, z) = 0$ gives $\\frac{\\partial z}{\\partial x} = -\\frac{F_x}{F_z}$ whenever $F_z \\neq 0$.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "When a surface z = f(x,y) depends on two independent variables, how do first-order partials build a tangent plane—and how do second-order partials, chain rule pathways, and implicit equations generalize differentiation?",
            labInteraction:
              "Inspect the x-slice, y-slice, and spanned tangent plane in Lab 3.1.3A, then explore mixed-partial Clairaut symmetry (plus Peano's counterexample), chain rule dependency trees, and implicit ellipsoid slopes in Lab 3.1.3B.",
            symbolicFormalizationLatex:
              "L(x,y) = f(x_0,y_0) + \\color{#8D9FCE}{f_x}(x-x_0) + \\color{#96B898}{f_y}(y-y_0), \\quad \\frac{dz}{dt} = \\nabla f \\cdot \\mathbf{r}'(t)",
            edgeCasesAndBridge:
              "Coordinate partials only measure slope along the $x$ and $y$ axes—to find the slope in any arbitrary compass direction $\\hat{\\mathbf{u}}$, we package $\\langle f_x, f_y \\rangle$ into the gradient vector $\\nabla f$ in Chapter 3.1.4.",
          },
          labs: [
            {
              id: "lab-3-1-3a",
              slug: "partial-tangent-plane-lab",
              title: "Partial Slice Curves & 3D Tangent Plane Linearization Lab",
              componentKey: "PartialDerivativeTangentPlaneLab",
              summary:
                "Inspect tangent vectors $T_x = (1, 0, f_x)$ and $T_y = (0, 1, f_y)$ and their normal $\\mathbf{n} = (-f_x, -f_y, 1)$.",
              formulaLatex: "dz = \\frac{\\partial f}{\\partial x}dx + \\frac{\\partial f}{\\partial y}dy",
              dimensionBadge: "2D + 3D",
            },
            {
              id: "lab-3-1-3b",
              slug: "higher-order-chain-implicit-lab",
              title: "Higher-Order Mixed Partials, Chain Rule & Implicit Differentiation Lab",
              componentKey: "HigherOrderChainImplicitLab",
              summary:
                "Test Clairaut symmetry $f_{xy} = f_{yx}$ (and its failure), compute live Chain Rule trees, and probe implicit slopes $-F_x/F_z$.",
              formulaLatex: "f_{xy} = f_{yx}, \\; \\frac{\\partial z}{\\partial x} = -\\frac{F_x}{F_z}",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
        {
          id: "3.1.4",
          slug: "gradient-directional-derivatives",
          title: "The Gradient Vector & Directional Derivatives",
          subtitle:
            "Rotate a vertical slicing plane in any unit direction u, trace gradient ascent/descent curves orthogonal to contours, and inspect 3D level-surface normals ∇F.",
          status: "published",
          estimatedMinutes: 40,
          prerequisites: ["2.1.1", "3.1.3"],
          relatedChapters: ["3.3.1", "3.3.2"],
          dimensionBadge: "2D + 3D",
          accentHex: "#D35323",
          keyEquationsLatex: [
            "D_{\\mathbf{u}}f(x,y) = \\nabla f(x,y) \\cdot \\mathbf{u} = \\|\\nabla f\\|\\cos\\theta",
            "\\nabla f = \\left\\langle \\frac{\\partial f}{\\partial x},\\; \\frac{\\partial f}{\\partial y} \\right\\rangle \\perp C_k, \\qquad \\nabla F(x_0,y_0,z_0) \\perp S_c",
          ],
          engineeringContext:
            "Gradient descent optimization in machine learning, Fourier heat conduction q = -k∇T, electrostatic fields E = -∇V, and surface normals in CAD/ray-tracing.",
          heroActionLinks: [
            {
              label: "See Vector Calculus & Del Formulas",
              href: "/formulas/vector-calculus",
              description: "Gradient ∇f, directional derivatives, Del identities & level-surface normals",
            },
            {
              label: "Multivariable Derivative Formulas",
              href: "/formulas/multivariable-derivatives",
              description: "Partials, tangent planes, Chain Rule & Lagrange multipliers",
            },
          ],
          heroIntro: {
            questionToAsk:
              "How do we measure the instantaneous slope of $z = f(x, y)$ or $F(x, y, z)$ in any unit direction $\\hat{\\mathbf{u}}$, and why does the gradient always point straight uphill?",
            briefExplanation: [
              "Collecting every first partial derivative into one arrow forms the gradient vector $\\nabla f = \\langle f_x, f_y \\rangle$ (or $\\langle F_x, F_y, F_z \\rangle$ in $\\mathbb{R}^3$). Stepping in any unit direction $\\hat{\\mathbf{u}}$ (always normalize so $\\|\\hat{\\mathbf{u}}\\| = 1$) gives the directional derivative via a single dot product: $D_{\\hat{\\mathbf{u}}} f = \\nabla f \\cdot \\hat{\\mathbf{u}} = \\|\\nabla f\\|\\cos\\theta$.",
              "Because $\\cos\\theta$ ranges from $-1$ to $+1$, steepest ascent runs along $+\\nabla f$ (at rate $\\|\\nabla f\\|$), steepest descent runs along $-\\nabla f$, and zero slope ($\\cos\\theta = 0$) occurs along level-curve tangents—proving $\\nabla f$ stands strictly perpendicular to contours and level surfaces.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "If you stand on a 3D hillside z = f(x,y) or inside a 3D potential field F(x,y,z) and move along unit heading u, what is your instantaneous rate of change—and why do steepest paths always cut level curves at 90°?",
            labInteraction:
              "Rotate the vertical slicing plane through 360°, trace continuous RK4 gradient flow vs. discrete step-size η optimization on contour maps, and tilt 3D heading vectors against a 3D level-surface normal ∇F.",
            symbolicFormalizationLatex:
              "df = \\nabla f \\cdot d\\mathbf{r} \\implies D_{\\mathbf{u}}f = \\color{#D35323}{\\nabla f} \\cdot \\color{#8D9FCE}{\\mathbf{u}} = \\|\\nabla f\\|\\cos\\theta \\in [-\\|\\nabla f\\|,\\; +\\|\\nabla f\\|]",
            edgeCasesAndBridge:
              "Because $D_{\\hat{\\mathbf{u}}} f = 0$ along a level curve or surface, $\\nabla f$ is strictly perpendicular to contours—leading into Taylor curvature (Ch. 3.1.5), extrema & Lagrange Multipliers (Ch. 3.1.7–3.1.8), and Vector Calculus (Ch. 3.3.1–3.3.3).",
          },
          labs: [
            {
              id: "lab-3-1-4a",
              slug: "directional-derivative-compass",
              title: "Directional Derivative Slicing Plane & Gradient Compass Lab",
              componentKey: "GradientDirectionalDerivativeLab",
              summary:
                "Rotate unit heading vector $\\hat{\\mathbf{u}}$ through $360^\\circ$ and compare directional slope $D_{\\hat{\\mathbf{u}}} f$ against $\\nabla f$.",
              formulaLatex: "D_{\\mathbf{u}}f = \\nabla f \\cdot \\mathbf{u}",
              dimensionBadge: "2D + 3D",
            },
            {
              id: "lab-3-1-4b",
              slug: "gradient-flow-level-surface-normal",
              title: "Gradient Flow, Polar Slope Rose & 3D Level Surface Normal Lab",
              componentKey: "GradientAscentAndLevelSurfaceLab",
              summary:
                "Trace steepest ascent/descent trajectories crossing contours orthogonally, test discrete step size η stability, and inspect 3D surface normals ∇F.",
              formulaLatex: "\\mathbf{r}'(t) = \\pm\\nabla f(\\mathbf{r}(t)), \\qquad \\nabla F \\cdot d\\mathbf{r} = 0",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
        {
          id: "3.1.5",
          slug: "taylor-expansions",
          title: "Taylor Expansions: Single-Variable & Multivariable",
          subtitle:
            "Osculating 1D Taylor polynomials $T_n(x)$, Lagrange remainder bounds, and 2D quadratic Hessian expansions $T_2(x,y)$ around $(x_0, y_0)$.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["3.1.2", "3.1.3"],
          relatedChapters: ["1.2.4", "5.2.3"],
          dimensionBadge: "2D + 3D",
          accentHex: "#FBEAA4",
          keyEquationsLatex: [
            "T_n(x) = \\sum_{k=0}^n \\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k",
            "T_2(x,y) = f(\\mathbf{p}_0) + \\nabla f(\\mathbf{p}_0)\\cdot\\mathbf{h} + \\frac{1}{2}\\mathbf{h}^T \\mathbf{H}_f(\\mathbf{p}_0)\\mathbf{h}",
          ],
          engineeringContext:
            "Small-angle nonlinear pendulum linearization, finite-difference truncation error orders, and quadratic optimization trust regions.",
          heroActionLinks: [
            {
              label: "See Taylor Expansion Formulas",
              href: "/formulas/taylor-expansions",
              description: "Maclaurin series, Lagrange remainder & convergence intervals",
            },
            {
              label: "Multivariable Derivative Formulas",
              href: "/formulas/multivariable-derivatives",
              description: "2D quadratic Taylor & Hessian matrix formulations",
            },
          ],
          heroIntro: {
            questionToAsk:
              "How do second- and higher-order derivatives bend a flat tangent line or tangent plane into a curved polynomial that hugs a function locally?",
            briefExplanation: [
              "In one variable, the degree-$n$ Taylor polynomial $T_n(x) = \\sum_{k=0}^n \\frac{f^{(k)}(x_0)}{k!}(x - x_0)^k$ matches the height and first $n$ derivatives of $f$ at $x_0$, with accuracy bounded by the Lagrange remainder $R_n(x)$.",
              "In two variables, adding second partials yields the quadratic Taylor surface $T_2(\\mathbf{p}_0 + \\mathbf{h}) = f(\\mathbf{p}_0) + \\nabla f(\\mathbf{p}_0)\\cdot\\mathbf{h} + \\frac{1}{2}\\mathbf{h}^T \\mathbf{H}_f(\\mathbf{p}_0)\\mathbf{h}$. Here the symmetric Hessian matrix $\\mathbf{H}_f$ captures elliptical bowls versus hyperbolic saddles, forming the foundation of the Second Derivative Test.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "How do higher-order derivatives let a simple polynomial match not just a function's height and slope, but also its 1D and 2D curvature around an operating point?",
            labInteraction:
              "Vary degree $n$ and center $x_0$ in Lab 3.1.5A to see the Lagrange remainder $|R_n(x)|$ shrink inside the convergence disk, then compare $T_1$ tangent planes against quadratic Hessian bowls $T_2(x,y)$ in Lab 3.1.5B.",
            symbolicFormalizationLatex:
              "T_2(\\mathbf{p}_0 + \\mathbf{h}) = f(\\mathbf{p}_0) + \\color{#8D9FCE}{\\nabla f \\cdot \\mathbf{h}} + \\frac{1}{2}\\color{#D35323}{\\mathbf{h}^T \\mathbf{H}_f \\mathbf{h}}",
            edgeCasesAndBridge:
              "Near singularities or poles (such as $1/(1-x)$ at $x = 1$), Taylor series diverge outside the distance to the nearest singularity; meanwhile the quadratic Hessian form $\\frac{1}{2}\\mathbf{h}^T H \\mathbf{h}$ directly powers the Second Derivative Test in Chapter 3.1.7.",
          },
          labs: [
            {
              id: "lab-3-1-5a",
              slug: "single-variable-taylor-lab",
              title: "Single-Variable Taylor Polynomial & Remainder Band Lab",
              componentKey: "SingleVariableTaylorLab",
              summary: "Adjust degree n and center x₀ to watch osculating convergence.",
              formulaLatex: "T_n(x) + R_n(x)",
              dimensionBadge: "2D",
            },
            {
              id: "lab-3-1-5b",
              slug: "multivariable-taylor-hessian-lab",
              title: "Multivariable 2D Taylor & Quadratic Hessian Surface Lab",
              componentKey: "MultivariableTaylorHessianLab",
              summary: "Overlay T₁ tangent plane and T₂ quadratic paraboloid onto z = f(x,y).",
              formulaLatex: "T_2(x_0+h, y_0+k)",
              dimensionBadge: "3D",
            },
          ],
        },
        {
          id: "3.1.6",
          slug: "homogeneous-functions-eulers-theorem",
          title: "Homogeneous Functions & Euler's Theorems",
          subtitle:
            "Radial scaling invariance $f(tx, ty) = t^n f(x, y)$, 1st-order Euler theorem $x f_x + y f_y = n f$, and 2nd-order identity $x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy} = n(n-1)f$.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["3.1.3"],
          dimensionBadge: "2D + 3D",
          accentHex: "#029091",
          keyEquationsLatex: [
            "x\\frac{\\partial f}{\\partial x} + y\\frac{\\partial f}{\\partial y} = n f(x,y)",
            "x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy} = n(n-1)f(x,y)",
          ],
          engineeringContext:
            "Constant returns to scale in production functions, Buckingham Pi dimensional scaling, and Euler's equation of isotropic elasticity.",
          heroActionLinks: [
            {
              label: "See Multivariable Derivative Formulas",
              href: "/formulas/multivariable-derivatives",
              description: "Euler's 1st/2nd-order homogeneous identities & composite rules",
            },
          ],
          heroIntro: {
            questionToAsk:
              "If stretching inputs radially turns $f(tx, ty) = t^n f(x, y)$, what exact partial differential equations must that surface obey at both 1st and 2nd order?",
            briefExplanation: [
              "A function is homogeneous of degree $n$ if scaling $(x, y) \\mapsto (tx, ty)$ for $t > 0$ multiplies its value by $t^n$. Differentiating $f(tx, ty) = t^n f(x, y)$ with respect to $t$ and setting $t = 1$ proves Euler's First-Order Theorem: $x f_x + y f_y = n f(x, y)$.",
              "For $C^2$ homogeneous functions, differentiating once more gives Euler's Second-Order identity $x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy} = n(n - 1)f(x, y)$. Even when $u$ is disguised inside an inverse function—such as $u = \\sin^{-1}(f)$ or $\\tan^{-1}(f)$ where $g(u) = f$ is degree $n$—applying Euler to $g(u)$ unlocks $x u_x + y u_y = n\\frac{g(u)}{g'(u)}$ directly.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "If scaling every coordinate radially by a factor $t$ scales output by $t^n$, what universal partial differential equation must all such surfaces satisfy—both at 1st and 2nd order?",
            labInteraction:
              "Slide scale factor $t$ along rays in Lab 3.1.6A to verify $f(tx, ty) = t^n f(x,y)$ and $x f_x + y f_y = n f$, then test 2nd-order Euler identities and disguised inverse-trig homogeneous forms in Lab 3.1.6B.",
            symbolicFormalizationLatex:
              "\\color{#8D9FCE}{x}\\frac{\\partial f}{\\partial x} + \\color{#96B898}{y}\\frac{\\partial f}{\\partial y} = nf \\implies \\color{#D35323}{x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy}} = n(n-1)f",
            edgeCasesAndBridge:
              "Even when $u = g^{-1}(f_n)$ looks non-homogeneous (such as $\\arcsin$ or $\\arctan$ quotients), applying Euler's Theorem to $g(u)$ unlocks $x u_x + y u_y = n g(u)/g'(u) = \\phi(u)$ and 2nd-order deduction $\\phi(u)[\\phi'(u)-1]$.",
          },
          labs: [
            {
              id: "lab-3-1-6a",
              slug: "homogeneous-scaling-ray-lab",
              title: "Radial Scaling $f(tx, ty) = t^n f(x,y)$ & 1st-Order Euler Lab",
              componentKey: "HomogeneousScalingRayLab",
              summary: "Scale points radially along rays and verify $x f_x + y f_y = n f$.",
              formulaLatex: "xf_x + yf_y = nf",
              dimensionBadge: "2D + 3D",
            },
            {
              id: "lab-3-1-6b",
              slug: "eulers-theorem-second-order-lab",
              title: "2nd-Order Euler Identity & Composite Homogeneous Deductions",
              componentKey: "EulersTheoremSecondOrderLab",
              summary: "Inspect $x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy} = n(n-1)f$ and inverse-trig cases.",
              formulaLatex: "x^2f_{xx}+2xyf_{xy}+y^2f_{yy}=n(n-1)f",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "3.1.7",
          slug: "maxima-minima-extrema",
          title: "Maxima & Minima: General Method & Second Derivative Test",
          subtitle:
            "Classify critical points via the Hessian discriminant $D = rt - s^2 = f_{xx} f_{yy} - f_{xy}^2$ and resolve $D = 0$ degeneracies using $\\Delta f$ sign-change analysis.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["3.1.3", "3.1.5"],
          relatedChapters: ["2.3.2"],
          dimensionBadge: "2D + 3D",
          accentHex: "#B95869",
          keyEquationsLatex: [
            "D = r t - s^2 = f_{xx}f_{yy} - f_{xy}^2",
            "\\Delta f(h,k) = f(x_0+h,y_0+k) - f(x_0,y_0)",
          ],
          engineeringContext:
            "Structural potential energy stability equilibria, least-squares regression convexity, and multi-well landscape optimization.",
          heroActionLinks: [
            {
              label: "See Multivariable Derivative Formulas",
              href: "/formulas/multivariable-derivatives",
              description: "Hessian Second Derivative Test, D = 0 cases & extrema classification",
            },
          ],
          heroIntro: {
            questionToAsk:
              "Once $\\nabla f = \\mathbf{0}$ finds a flat spot on a 3D surface, how does the Hessian discriminant $D = rt - s^2$ sort bowls from saddles—and what rescues $D = 0$?",
            briefExplanation: [
              "At a $C^2$ critical point $(x_0, y_0)$ where $f_x = f_y = 0$, set $r = f_{xx}$, $s = f_{xy}$, $t = f_{yy}$, and $D = r t - s^2$. When $D > 0$, all cross-sections bend the same way ($r > 0$ gives a local minimum, $r < 0$ a local maximum); when $D < 0$, principal curvatures have opposite signs, forming a saddle point.",
              "When $D = 0$, the Second Derivative Test is strictly inconclusive—it can hide a valley ($x^4 + y^4$), a degenerate trough, or Peano's surface $(y - x^2)(y - 2x^2)$, which rises along every line yet dips along intermediate parabolas. Resolving $D = 0$ requires testing the sign of $\\Delta f(h, k) = f(x_0 + h, y_0 + k) - f(x_0, y_0)$ directly.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "Once ∇f = 0 locates a stationary plateau, how does second-order curvature D = rt - s² classify bowls vs. saddles—and what happens when D = 0 renders the Hessian test inconclusive?",
            labInteraction:
              "Inspect Hessian eigenvalues and discriminant D = rt - s² on multi-critical surfaces in Lab 3.1.7A, then probe rays and parabolic curves y = kx² when D = 0 (including Peano's counterexample) in Lab 3.1.7B.",
            symbolicFormalizationLatex:
              "D = \\det(\\mathbf{H}_f) = rt - s^2 > 0 \\;\\text{with}\\; r>0 \\implies \\text{Local Min}; \\quad D=0 \\implies \\text{Inspect } \\Delta f(h,k)",
            edgeCasesAndBridge:
              "Once unconstrained critical points are classified, restricting motion to a boundary or constraint equation $g(x, y) = c$ leads directly to Lagrange Multipliers in Chapter 3.1.8.",
          },
          labs: [
            {
              id: "lab-3-1-7a",
              slug: "hessian-second-derivative-test",
              title: "3D Critical Point Classifier & Hessian Eigen-Curvature Lab",
              componentKey: "HessianSecondDerivativeTestLab",
              summary: "Inspect local minima, maxima, saddles, and principal curvatures.",
              formulaLatex: "rt - s^2 > 0",
              dimensionBadge: "2D + 3D",
            },
            {
              id: "lab-3-1-7b",
              slug: "general-method-degenerate-extrema",
              title: "General Sign-Change Method for D = 0 & Peano's Saddle",
              componentKey: "GeneralMethodDegenerateExtremaLab",
              summary: "Probe rays & parabolas when D = 0 leaves the second derivative test inconclusive.",
              formulaLatex: "(y-x^2)(y-2x^2)",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
        {
          id: "3.1.8",
          slug: "lagrange-multipliers",
          title: "Lagrange Multipliers & Constrained Optimization",
          subtitle:
            "Walk along a constraint curve g(x,y) = c until its normal ∇g aligns parallel with the objective gradient ∇f = λ∇g.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["3.1.4", "3.1.7"],
          dimensionBadge: "2D + 3D",
          accentHex: "#B95869",
          keyEquationsLatex: [
            "\\nabla f(x,y) = \\lambda\\,\\nabla g(x,y), \\qquad g(x,y) = c",
          ],
          engineeringContext:
            "Minimum-weight structural design under stress constraints, portfolio optimization, and maximum entropy.",
          heroActionLinks: [
            {
              label: "See Multivariable Derivative Formulas",
              href: "/formulas/multivariable-derivatives",
              description: "Lagrange multipliers, Hessian extrema & implicit derivatives",
            },
          ],
          heroIntro: {
            questionToAsk:
              "When motion is restricted to a constraint curve $g(x, y) = c$, why must the objective gradient $\\nabla f$ and constraint gradient $\\nabla g$ line up parallel at an extremum?",
            briefExplanation: [
              "Picture walking along the constraint curve $g(x, y) = c$. If $\\nabla f$ still has any nonzero push tangent to the curve, stepping slightly forward or backward changes $f$; therefore, at a constrained extremum, $\\nabla f$ must be perpendicular to the constraint, aligning collinearly with the constraint normal: $\\nabla f(x^*, y^*) = \\lambda\\,\\nabla g(x^*, y^*)$.",
              "Always check the regularity hypothesis $\\nabla g \\neq \\mathbf{0}$ (any constraint cusp or boundary endpoint where $\\nabla g = \\mathbf{0}$ must be tested separately). In practice, $\\lambda = \\frac{df^*}{dc}$ equals the sensitivity rate showing how fast the optimal value shifts when constraint budget $c$ relaxes.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "When our movement is restricted to a constraint path g(x,y) = c, why must the objective contour f(x,y) = k be tangent to the constraint curve at an extremum?",
            labInteraction:
              "Scrub parameter t along the constraint curve or click Snap to Max / Snap to Min to observe ∇f aligning collinearly with the constraint normal ∇g while df/ds = ∇f · T vanishes.",
            symbolicFormalizationLatex:
              "\\frac{df}{ds} = \\nabla f \\cdot \\hat{\\mathbf{T}} = 0 \\iff \\color{#D35323}{\\nabla f(x^*,y^*)} = \\lambda\\,\\color{#8D9FCE}{\\nabla g(x^*,y^*)}",
            edgeCasesAndBridge:
              "Watch for constraint cusps where ∇g = 0 (regularity fails and must be checked separately alongside endpoints). Next, Module 3.1 transitions from scalar extrema in Rⁿ to dynamic Differential Equations starting in Chapter 3.1.9.",
          },
          labs: [
            {
              id: "lab-3-1-8a",
              slug: "lagrange-contour-tangency",
              title: "Constrained Contour Tangency & Gradient Alignment Inspector",
              componentKey: "LagrangeMultipliersLab",
              summary:
                "Scrub along constraint path g(x,y) = c and observe where ∇f × ∇g = 0.",
              formulaLatex: "\\nabla f = \\lambda \\nabla g",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
        {
          id: "3.1.9",
          slug: "first-order-lde-bernoulli",
          title: "First-Order ODEs: LDE, Integrating Factors & Bernoulli's Equation",
          subtitle:
            "Solve linear first-order differential equations $y' + P(x)y = Q(x)$ via $\\mu(x) = e^{\\int P\\,dx}$ and linearize Bernoulli equations via $v = y^{1-n}$.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["3.1.3", "3.2.1"],
          relatedChapters: ["4.1.2", "4.1.3"],
          dimensionBadge: "Dual 2D",
          accentHex: "#D35323",
          subParent: {
            slug: "differential-equations",
            title: "Differential Equations",
            badge: "ODE Sub-Parent",
          },
          keyEquationsLatex: [
            "y' + P(x)y = Q(x) \\implies \\mu(x) = e^{\\int P(x)\\,dx}",
            "y' + P(x)y = Q(x)y^n \\xrightarrow{v=y^{1-n}} v' + (1-n)P(x)v = (1-n)Q(x)",
          ],
          engineeringContext:
            "RC/RL transient electrical circuits, Newton thermal cooling, brine tank mixing, and nonlinear logistic saturation dynamics.",
          heroActionLinks: [
            {
              label: "See ODE & Operator Formulas",
              href: "/formulas/ode-methods",
              description: "Integrating factors, Bernoulli reduction, 1/f(D), Variation & Cauchy-Euler",
            },
          ],
          heroIntro: {
            questionToAsk:
              "How does multiplying by an integrating factor $\\mu(x)$ collapse a first-order linear ODE into a single product derivative, and how does Bernoulli's substitution tame a nonlinear $y^n$ term?",
            briefExplanation: [
              "Write a first-order linear ODE in standard form $y' + P(x)y = Q(x)$ on an interval where $P$ and $Q$ are continuous, then multiply through by $\\mu(x) = e^{\\int P(x)\\,dx}$. Since $\\mu'(x) = P(x)\\mu(x)$, the left side collapses into $\\frac{d}{dx}[\\mu(x)\\,y] = \\mu(x)Q(x)$, solved directly by one integration.",
              "A Bernoulli equation $y' + P(x)y = Q(x)y^n$ ($n \\neq 0, 1$) is nonlinear in $y$, yet dividing by $y^n$ and substituting $v = y^{1-n}$ turns it into the linear ODE $v' + (1 - n)P(x)v = (1 - n)Q(x)$ (remembering to check the equilibrium $y \\equiv 0$ separately when $n > 0$).",
            ],
          },
          pedagogicalRhythm: {
            question:
              "Why does multiplying a non-exact linear equation $y' + P(x)y = Q(x)$ by the integrating factor $\\mu(x) = e^{\\int P\\,dx}$ collapse its left-hand side into a single product derivative—and how does Bernoulli's substitution pull nonlinear flows into the same straight framework?",
            labInteraction:
              "Click to launch initial conditions across slope fields and integrating factor curves in Lab 3.1.9A, then compare nonlinear Bernoulli trajectories side-by-side against their linearized (x, v) flows in Lab 3.1.9B.",
            symbolicFormalizationLatex:
              "\\frac{d}{dx}\\!\\left[\\color{#FBEAA4}{\\mu(x)}\\,y\\right] = \\color{#FBEAA4}{\\mu(x)}Q(x) \\implies y(x) = \\frac{1}{\\mu(x)}\\!\\left(\\int \\mu(x)Q(x)\\,dx + C\\right)",
            edgeCasesAndBridge:
              "Watch out for division-by-zero coefficient singularities P(x) = 2/x splitting domains at x = 0 and trivial equilibrium loss y = 0 when n > 0; next, Chapter 3.1.10 scales linearity up to 2nd- and higher-order ODEs via the Wronskian.",
          },
          labs: [
            {
              id: "lab-3-1-9a",
              slug: "linear-ode-integrating-factor",
              title: "Linear ODE Slope Field & Integrating Factor μ(x) Lab",
              componentKey: "LinearOdeIntegratingFactorLab",
              summary: "Trace integral curves and inspect exactness under μ(x).",
              formulaLatex: "(\\mu y)' = \\mu Q",
              dimensionBadge: "2D",
            },
            {
              id: "lab-3-1-9b",
              slug: "bernoulli-reduction-lab",
              title: "Bernoulli Nonlinear-to-Linear Substitution $v = y^{1-n}$ Lab",
              componentKey: "BernoulliReductionLab",
              summary: "Compare curved (x, y) Bernoulli slopes beside straightened (x, v) LDE slopes.",
              formulaLatex: "v = y^{1-n}",
              dimensionBadge: "Dual 2D",
            },
          ],
        },
        {
          id: "3.1.10",
          slug: "linear-odes-wronskian-roots",
          title: "Linear ODEs: Linear Independence, Wronskian & Root Regimes",
          subtitle:
            "Measure linear independence via the Wronskian area W(y₁, y₂) and construct general and particular solutions for distinct, repeated, and complex characteristic roots.",
          status: "published",
          estimatedMinutes: 40,
          prerequisites: ["3.1.9"],
          relatedChapters: ["4.2.1", "4.2.3"],
          dimensionBadge: "2D",
          accentHex: "#96B898",
          subParent: {
            slug: "differential-equations",
            title: "Differential Equations",
            badge: "ODE Sub-Parent",
          },
          keyEquationsLatex: [
            "W(y_1, y_2)(x) = \\begin{vmatrix} y_1 & y_2 \\\\ y_1' & y_2' \\end{vmatrix} = W(x_0)e^{-\\int \\frac{b}{a}dx}",
            "y_c(x) = C_1 e^{r_1 x} + C_2 e^{r_2 x} \\;\\big|\\; (C_1 + C_2 x)e^{rx} \\;\\big|\\; e^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x)",
          ],
          engineeringContext:
            "Mechanical spring-mass-damper suspension tuning (overdamped, critically damped, underdamped), RLC circuit resonance, and structural vibration poles.",
          heroActionLinks: [
            {
              label: "See ODE & Operator Formulas",
              href: "/formulas/ode-methods",
              description: "Wronskian, Abel identity, characteristic roots & reduction of order",
            },
          ],
          heroIntro: {
            questionToAsk:
              "How do we verify that two solutions $y_1, y_2$ truly span all solutions of a second-order linear ODE, and why does a repeated characteristic root force an extra factor of $x$?",
            briefExplanation: [
              "The Wronskian determinant $W(y_1, y_2)(x) = y_1 y_2' - y_2 y_1'$ measures the signed phase-plane parallelogram area of the two solution state vectors $\\langle y_1, y_1' \\rangle$ and $\\langle y_2, y_2' \\rangle$. By Abel's identity, on any interval with continuous coefficients, $W$ is either everywhere nonzero (linearly independent) or identically zero.",
              "For constant coefficients $a y'' + b y' + c y = 0$, trying $y = e^{rx}$ yields $a r^2 + b r + c = 0$: distinct real roots ($\\Delta > 0$) give $C_1 e^{r_1 x} + C_2 e^{r_2 x}$, repeated roots ($\\Delta = 0$) require $(C_1 + C_2 x)e^{rx}$ so $W \\neq 0$, and complex conjugate roots $\\alpha \\pm i\\beta$ ($\\Delta < 0$) generate oscillatory solutions $e^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x)$.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "When do two solutions y₁ and y₂ truly span the entire 2D solution space of a second-order ODE—and why does a repeated root r₁ = r₂ force an extra factor of x into the second basis function?",
            labInteraction:
              "Animate the sliding probe x₀ in Lab 3.1.10A to watch the Wronskian determinant trace out signed phase-plane parallelogram area, then scrub a, b, c and toggle the repeated-root limit morph in Lab 3.1.10B.",
            symbolicFormalizationLatex:
              "a r^2 + b r + c = 0 \\implies \\begin{cases} \\Delta > 0: & C_1 e^{r_1 x} + C_2 e^{r_2 x} \\\\ \\Delta = 0: & (C_1 + C_2 x)e^{rx} \\\\ \\Delta < 0: & e^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x) \\end{cases}",
            edgeCasesAndBridge:
              "At a repeated root $\\Delta = 0$, naive $e^{rx}$ gives $W \\equiv 0$ unless scaled by reduction of order via the limit $(e^{(r+\\varepsilon)x} - e^{rx})/\\varepsilon \\to x e^{rx}$; next, Chapter 3.1.11 solves non-homogeneous forcing $g(x)$ and Cauchy-Euler equations.",
          },
          labs: [
            {
              id: "lab-3-1-10a",
              slug: "wronskian-phase-area-lab",
              title: "Wronskian Determinant & Phase-Plane Area Independence Lab",
              componentKey: "WronskianPhaseAreaLab",
              summary: "Visualize signed parallelogram area formed by solution state vectors.",
              formulaLatex: "W \\neq 0 \\iff \\text{Linearly Independent}",
              dimensionBadge: "2D",
            },
            {
              id: "lab-3-1-10b",
              slug: "characteristic-roots-solution-lab",
              title: "Distinct, Repeated & Complex Characteristic Roots Explorer",
              componentKey: "CharacteristicRootsSolutionLab",
              summary: "Scrub coefficients a, b, c and watch the r₂ → r₁ repeated-root limit.",
              formulaLatex: "ar^2 + br + c = 0",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "3.1.11",
          slug: "operator-variation-cauchy-euler",
          title: "Operator Method (D), Variation of Parameters & Cauchy-Euler Equations",
          subtitle:
            "Compute particular integrals with inverse operators $1/f(D)$, general forcing envelopes via Variation of Parameters, and solve Cauchy-Euler equations via $x = e^t$.",
          status: "published",
          estimatedMinutes: 45,
          prerequisites: ["3.1.10"],
          relatedChapters: ["4.2.4", "4.2.5"],
          dimensionBadge: "2D",
          accentHex: "#D5658B",
          subParent: {
            slug: "differential-equations",
            title: "Differential Equations",
            badge: "ODE Sub-Parent",
          },
          keyEquationsLatex: [
            "y_p = \\frac{1}{f(D)}g(x), \\qquad u_1' = -\\frac{y_2 g}{W},\\; u_2' = \\frac{y_1 g}{W}",
            "a x^2 y'' + b x y' + c y = g(x) \\xrightarrow{x = e^t,\\; \\theta = xD} \\bigl(a\\theta(\\theta-1) + b\\theta + c\\bigr)y = g(e^t)",
          ],
          engineeringContext:
            "Forced mechanical resonance, AC circuit steady-state phasor response, radial spherical Laplace potentials (Cauchy-Euler r² R'' + 2r R' - λR = 0), and thick-walled pressure vessel stresses.",
          heroActionLinks: [
            {
              label: "See ODE & Operator Formulas",
              href: "/formulas/ode-methods",
              description: "Inverse operator 1/f(D) table, Variation of Parameters & Cauchy-Euler",
            },
          ],
          heroIntro: {
            questionToAsk:
              "How does treating $D = \\frac{d}{dx}$ like algebra fast-track particular integrals, what handles arbitrary forcing $g(x)$, and why does $x = e^t$ flatten Cauchy-Euler equations?",
            briefExplanation: [
              "Writing $f(D)y = g(x)$ enables inverse operator shortcuts $y_p = \\frac{1}{f(D)}g(x)$ for $e^{ax}$, $\\sin(ax)/\\cos(ax)$, polynomials, and exponential shifts (with derivative differentiation rescuing resonance denominators where $f(a) = 0$ or $f(-a^2) = 0$). For arbitrary continuous forcings like $\\sec(x)$, normalize to $y'' + p y' + q y = g(x)$ and apply Variation of Parameters using $W$.",
              "For equidimensional Cauchy-Euler equations $a x^2 y'' + b x y' + c y = g(x)$ (valid on $x > 0$, or using $|x|$ for $x < 0$), substituting $x = e^t$ and $\\theta = x\\frac{d}{dx}$ converts $x^2 D^2 = \\theta(\\theta - 1)$ into a constant-coefficient ODE in $t$.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "How does the algebraic symbol D = d/dx turn particular-integral calculus into fraction algebra—what rescues non-exponential forcings like sec(x)—and why does t = ln x flatten every Cauchy-Euler equation into constant coefficients?",
            labInteraction:
              "Test all five $1/f(D)$ inversion rules and resonance failures in Lab 3.1.11A (with live $f(D)[y_p] = g(x)$ verification), then switch between Variation of Parameters and the Cauchy-Euler log-pullback in Lab 3.1.11B.",
            symbolicFormalizationLatex:
              "x = e^t,\\; \\theta = x\\frac{d}{dx} \\implies x^k D^k = \\theta(\\theta - 1)\\cdots(\\theta - k + 1)",
            edgeCasesAndBridge:
              "Watch out for resonance poles f(a) = 0 in inverse operators, singularities like sec(x) at x = ±π/2 in Variation of Parameters, and x > 0 domain restrictions (use |x| for x < 0) in Cauchy-Euler equations. With Module 3.1 (Differential Calculus & ODEs) complete, Module 3.2 reverses differentiation to accumulate area, volume, mass, and Eulerian integrals across 2D and 3D domains.",
          },
          labs: [
            {
              id: "lab-3-1-11a",
              slug: "operator-method-tutorial-lab",
              title: "Inverse Differential Operator 1/f(D) Tutorial & Step Solver",
              componentKey: "OperatorMethodTutorialLab",
              summary: "Rules for $e^{ax}$, $\\sin(ax)/\\cos(ax)$, $x^m$, shift $e^{ax}V(x)$, and resonance failure.",
              formulaLatex: "y_p = \\frac{1}{f(D)}g(x)",
              dimensionBadge: "2D",
            },
            {
              id: "lab-3-1-11b",
              slug: "variation-of-parameters-cauchy-euler",
              title: "Variation of Parameters & Cauchy-Euler Log-Pullback Lab",
              componentKey: "VariationOfParametersCauchyEulerLab",
              summary: "Solve arbitrary forcing functions g(x) and equidimensional ODEs via t = ln x.",
              formulaLatex: "x = e^t \\implies x^2 D^2 = \\theta(\\theta-1)",
              dimensionBadge: "2D",
            },
          ],
        },
      ],
    },
    {
      id: "mod-3-2",
      slug: "integral-calculus",
      numberLabel: "3.2",
      title: "Integral Calculus",
      description:
        "Multiple integrals (double, triple, curvilinear, and Jacobians), improper integral & infinite series convergence tests, and Euler's Gamma and Beta functions.",
      accentHex: "#029091",
      chapters: [
        {
          id: "3.2.1",
          slug: "double-integrals",
          title: "Double Integrals & Fubini's Theorem",
          subtitle:
            "Visualize signed volume under z = f(x,y), Riemann prism convergence, Type I vs. Type II domain slicing, and Fubini's Theorem order reversal.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["1.3.1", "1.3.2", "3.1.1"],
          relatedChapters: ["1.3.1", "S.6.1"],
          dimensionBadge: "2D + 3D",
          accentHex: "#8D9FCE",
          engineeringContext:
            "Used across structural mechanics (area moments of inertia, centroids of laminae), hydrostatics (pressure force on submerged plates), and heat flux integration.",
          keyEquationsLatex: [
            "\\iint_{R} f(x,y)\\,dA = \\int_{a}^{b} \\int_{g_1(x)}^{g_2(x)} f(x,y)\\,dy\\,dx = \\int_{c}^{d} \\int_{h_1(y)}^{h_2(y)} f(x,y)\\,dx\\,dy",
            "V = \\lim_{\\Delta x, \\Delta y \\to 0} \\sum_{i=1}^{N_x} \\sum_{j=1}^{N_y} f(x_i^*, y_j^*)\\,\\Delta x\\,\\Delta y",
          ],
          heroActionLinks: [
            {
              label: "See Multiple Integral & Jacobian Formulas",
              href: "/formulas/multiple-integrals-jacobians",
              description: "Type I/II slicing, Fubini order reversal, coordinates & Jacobians",
            },
            {
              label: "Single-Variable Integral Formulas",
              href: "/formulas/integrals",
              description: "Standard antiderivatives, substitution, IBP & trig integrals",
            },
          ],
          heroIntro: {
            questionToAsk:
              "How do we add up columns under $z = f(x, y)$ over a curved 2D footprint $R$, and why can reversing $dy\\,dx \\leftrightarrow dx\\,dy$ unlock an impossible inner integral?",
            briefExplanation: [
              "Subdivide region $R$ into tiny tiles $\\Delta x\\,\\Delta y$, erect a prism of height $f(x_i^*, y_j^*)$ on each, and take the limit of their signed volumes to define $\\iint_R f(x, y)\\,dA$. Sweeping $R$ with vertical strips yields Type I bounds ($a \\le x \\le b$, $g_1(x) \\le y \\le g_2(x)$), while horizontal strips yield Type II bounds ($c \\le y \\le d$, $h_1(y) \\le x \\le h_2(y)$).",
              "By Fubini's Theorem, whenever $f$ is continuous on a bounded domain $R$ (or $\\iint_R |f|\\,dA < \\infty$), both iterated orders agree—letting you swap integration order to rescue non-elementary inner antiderivatives such as $\\int e^{y^2}\\,dy$.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "How do we compute the exact signed volume beneath a curved 3D surface z = f(x,y) over a non-rectangular 2D domain R, and why does swapping dy dx ↔ dx dy often transform an impossible integral into a trivial one?",
            labInteraction:
              "Refine the 2D partition (Nx × Ny) to watch 3D Riemann prisms converge, then scrub the cross-sectional slice curtain and toggle between Type I (vertical strips) and Type II (horizontal strips) with custom equations and limits.",
            symbolicFormalizationLatex:
              "\\int_{a}^{b} \\left[\\int_{\\color{#D5658B}{g_1(x)}}^{\\color{#B95869}{g_2(x)}} f(x,y)\\,\\color{#D35323}{dy}\\right]\\color{#8D9FCE}{dx} = \\int_{c}^{d} \\left[\\int_{\\color{#D5658B}{h_1(y)}}^{\\color{#B95869}{h_2(y)}} f(x,y)\\,\\color{#D35323}{dx}\\right]\\color{#96B898}{dy}",
            edgeCasesAndBridge:
              "When a region boundary changes formula mid-domain, one integration order requires splitting into multiple integrals while the reversed order sweeps cleanly in one pass—setting the stage for 3D solids in Chapter 3.2.2.",
          },
          labs: [
            {
              id: "riemann-volume",
              slug: "riemann-volume",
              title: "2D Domain & 3D Riemann Volume Convergence Lab",
              componentKey: "RiemannVolumeLab",
              summary:
                "Interactive subdivision grid (Nx × Ny) showing how rectangular columns over region R in the xy-plane converge to the smooth volume under z = f(x,y).",
              formulaLatex: "\\Delta V_{ij} = f(x_i, y_j)\\,\\Delta x\\,\\Delta y",
              dimensionBadge: "2D + 3D",
            },
            {
              id: "iterated-slicing",
              slug: "iterated-slicing",
              title: "Iterated Integrals, Type I/II Limits & Fubini Order Change Lab",
              componentKey: "IteratedOrderChangeLab",
              summary:
                "Synchronized 2D domain strip and 3D cross-sectional curtain demonstrating dy dx ↔ dx dy order reversal and custom region bounds.",
              formulaLatex:
                "A(x) = \\int_{g_1(x)}^{g_2(x)} f(x,y)\\,dy \\implies V = \\int_{a}^{b} A(x)\\,dx",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
        {
          id: "3.2.2",
          slug: "triple-integrals",
          title: "Triple Integrals, 6-Order Slicing & Density",
          subtitle:
            "Master 3D bounded solids E, the 3-stage geometric collapse (1D ray → 2D curtain → 3D solid), coordinate wall shadow projections, and all 6 permutations of dx dy dz.",
          status: "published",
          estimatedMinutes: 40,
          prerequisites: ["3.2.1"],
          dimensionBadge: "3D + 2D Shadow",
          accentHex: "#029091",
          engineeringContext:
            "Essential for computing 3D mass distributions with variable density ρ(x,y,z), moments of inertia of rigid bodies, gravitational potentials, and control-volume conservation laws.",
          keyEquationsLatex: [
            "\\iiint_{E} f(x,y,z)\\,dV = \\int_{a}^{b} \\int_{g_1(x)}^{g_2(x)} \\int_{u_1(x,y)}^{u_2(x,y)} f(x,y,z)\\,dz\\,dy\\,dx",
            "M = \\iiint_{E} \\rho(x,y,z)\\,dV, \\qquad \\bar{z} = \\frac{1}{M}\\iiint_{E} z\\,\\rho(x,y,z)\\,dV",
          ],
          heroActionLinks: [
            {
              label: "See Multiple Integral & Jacobian Formulas",
              href: "/formulas/multiple-integrals-jacobians",
              description: "6-order triple integrals, shadow walls, mass & centroids",
            },
          ],
          heroIntro: {
            questionToAsk:
              "How do you write all six bounds of a triple integral $\\iiint_E f(x, y, z)\\,dV$ systematically without guessing, and how do the $6$ orders correspond to 2D shadows?",
            briefExplanation: [
              "Follow the 3-stage collapse: first shoot a 1D ray through solid $E$ (say along $z$) from entry surface $u_1(x, y)$ to exit surface $u_2(x, y)$ to set the inner integral. Then flatten the entire 3D solid onto the $xy$-plane to read the remaining 2D bounds over its shadow $\\pi_{xy}(E)$.",
              "Aiming the inner ray along $z$, $y$, or $x$ and projecting the shadow onto the $xy$, $xz$, or $yz$ wall produces all $6$ permutations of $dx\\,dy\\,dz$, letting you choose the cleanest shadow to compute volume, variable-density mass $M = \\iiint_E \\rho\\,dV$, and center of mass.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "How do we systematically determine the six bounds of a 3D triple integral over a curved solid E without guessing, and how do the 6 permutations of dx dy dz correspond to shadows on the three coordinate walls?",
            labInteraction:
              "Shoot a 1D inner ray between entry/exit surfaces, sweep it into a 2D lamina curtain, project the 3D solid's shadow onto the xy, xz, or yz wall, and inspect 3D voxel density and center of mass.",
            symbolicFormalizationLatex:
              "\\iiint_{E} f\\,dV = \\iint_{\\pi_{xy}(E)} \\left[\\int_{\\color{#D5658B}{u_1(x,y)}}^{\\color{#B95869}{u_2(x,y)}} f(x,y,z)\\,\\color{#029091}{dz}\\right] dA_{xy}",
            edgeCasesAndBridge:
              "Cylindrical and spherical solids produce square-root bounds in Cartesian (x,y,z)—motivating curvilinear coordinate systems in Chapter 3.2.3.",
          },
          labs: [
            {
              id: "three-stage-collapse",
              slug: "three-stage-collapse",
              title: "3-Stage Geometric Collapse, Shadow Projections & 6-Order Explorer",
              componentKey: "TripleIntegralOrderLab",
              summary:
                "Step through Ray → Curtain → Solid, orthographic shadow projections on xy/xz/yz walls, and all 6 integration orders with editable limits.",
              formulaLatex:
                "\\text{Ray } (dz) \\longrightarrow \\text{Curtain } (dy\\,dz) \\longrightarrow \\text{Solid } (dx\\,dy\\,dz)",
              dimensionBadge: "2D + 3D",
            },
            {
              id: "voxel-density",
              slug: "voxel-density",
              title: "3D Voxel Subdivision, Scalar Density ρ(x,y,z) & Center of Mass Lab",
              componentKey: "TripleVoxelDensityLab",
              summary:
                "Subdivide 3D solids into voxels ΔV = Δx Δy Δz, slice horizontally, and compute live mass M and centroid (x̄, ȳ, z̄).",
              formulaLatex: "\\Delta m_{ijk} = \\rho(x_i, y_j, z_k)\\,\\Delta x\\,\\Delta y\\,\\Delta z",
              dimensionBadge: "3D",
            },
          ],
        },
        {
          id: "3.2.3",
          slug: "coordinate-systems",
          title: "Curvilinear Coordinates: Polar, Cylindrical & Spherical",
          subtitle:
            "Explore 2D Cartesian & Polar and 3D Cartesian, Cylindrical (r, θ, z), and Spherical (ρ, φ, θ) coordinate surfaces, local basis vectors, and differential volume elements dV.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["3.2.1", "3.2.2"],
          dimensionBadge: "2D & 3D",
          accentHex: "#AAA36D",
          engineeringContext:
            "Crucial for electromagnetics (spherical/cylindrical symmetry in Gauss's & Ampère's laws), pipe flow fluid mechanics, antenna radiation patterns, and orbital mechanics.",
          keyEquationsLatex: [
            "dV = dx\\,dy\\,dz = r\\,dr\\,d\\theta\\,dz = \\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta",
            "(x,y,z) = (\\rho\\sin\\phi\\cos\\theta,\\; \\rho\\sin\\phi\\sin\\theta,\\; \\rho\\cos\\phi)",
          ],
          heroActionLinks: [
            {
              label: "See Multiple Integral & Jacobian Formulas",
              href: "/formulas/multiple-integrals-jacobians",
              description: "Polar, Cylindrical & Spherical transforms and scale factors",
            },
          ],
          heroIntro: {
            questionToAsk:
              "Why does polar area need an extra $r$ ($dA = r\\,dr\\,d\\theta$) and spherical volume need $\\rho^2\\sin\\phi$ ($dV = \\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$) instead of multiplying differentials alone?",
            briefExplanation: [
              "An angular increment $d\\theta$ is dimensionless—the physical distance it sweeps scales with radius from the origin or symmetry axis. In polar and cylindrical coordinates that arc length is $r\\,d\\theta$; in spherical coordinates ($\\rho \\ge 0$, polar colatitude $\\phi \\in [0, \\pi]$ from the $+z$-axis, azimuth $\\theta \\in [0, 2\\pi)$), the three orthogonal box edges measure $d\\rho$, $\\rho\\,d\\phi$, and $\\rho\\sin\\phi\\,d\\theta$.",
              "Multiplying those three orthogonal arc-length factors yields $dV = h_1 h_2 h_3\\,dq_1\\,dq_2\\,dq_3$, turning square-root Cartesian boundaries on disks, cylinders, cones, and spheres into constant integration bounds.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "Why does a polar area wedge require an extra factor of r (dA = r dr dθ) and a spherical volume box require ρ² sin φ (dV = ρ² sin φ dρ dφ dθ)?",
            labInteraction:
              "Inspect the 2D polar wedge magnifier, toggle the 3 intersecting orthogonal coordinate surfaces in 3D, and zoom the camera directly onto the 3D curvilinear volume element dV.",
            symbolicFormalizationLatex:
              "dV_{\\text{cyl}} = (dr)(r\\,d\\theta)(dz), \\qquad dV_{\\text{sph}} = (d\\rho)(\\rho\\,d\\phi)(\\rho\\sin\\phi\\,d\\theta)",
            edgeCasesAndBridge:
              "Orthogonal scale factors h₁ h₂ h₃ are a special case of a universal distortion law for arbitrary coordinate mappings—the Jacobian determinant in Chapter 3.2.4.",
          },
          labs: [
            {
              id: "2d-polar-cartesian",
              slug: "2d-polar-cartesian",
              title: "2D Cartesian (x, y) vs. Polar (r, θ) & Area Element dA Lab",
              componentKey: "PolarCoordinateAreaLab",
              summary:
                "Interactive point locator, rotating polar basis vectors, polar wedge magnifier dA = r dr dθ, and custom polar double integral evaluator.",
              formulaLatex: "dA = dx\\,dy = r\\,dr\\,d\\theta",
              dimensionBadge: "2D",
            },
            {
              id: "3d-coordinate-surfaces",
              slug: "3d-coordinate-surfaces",
              title: "3D Intersecting Coordinate Surfaces, Basis Triads & dV Magnifier",
              componentKey: "Curvilinear3DSurfacesAndElementLab",
              summary:
                "Toggle planes, cylinders, cones, and spheres in 3D, zoom into the dV wedge, and evaluate custom 3D curvilinear integrals.",
              formulaLatex:
                "dV = h_1 h_2 h_3\\,dq_1\\,dq_2\\,dq_3 = \\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta",
              dimensionBadge: "3D",
            },
          ],
        },
        {
          id: "3.2.4",
          slug: "jacobians",
          title: "The Jacobian & Change of Variables Pullback",
          subtitle:
            "Understand the Jacobian matrix and determinant |det J| as the local area/volume distortion factor via continuous (u,v) → (x,y) grid morphing and tangent parallelograms.",
          status: "published",
          estimatedMinutes: 40,
          prerequisites: ["2.2.2", "3.1.3", "3.2.1", "3.2.3"],
          relatedChapters: ["2.2.2", "S.7.1"],
          dimensionBadge: "Dual 2D & 3D",
          accentHex: "#D35323",
          engineeringContext:
            "Foundation of Finite Element Analysis (isoparametric master element mapping), continuum mechanics deformation gradient tensor F, robotic kinematics, and coordinate transformations.",
          keyEquationsLatex: [
            "\\iint_{R_{xy}} f(x,y)\\,dx\\,dy = \\iint_{R_{uv}} f(x(u,v), y(u,v))\\,\\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|\\,du\\,dv",
            "J = \\frac{\\partial(x,y)}{\\partial(u,v)} = \\begin{vmatrix} \\dfrac{\\partial x}{\\partial u} & \\dfrac{\\partial x}{\\partial v} \\\\[8pt] \\dfrac{\\partial y}{\\partial u} & \\dfrac{\\partial y}{\\partial v} \\end{vmatrix} = \\frac{\\partial x}{\\partial u}\\frac{\\partial y}{\\partial v} - \\frac{\\partial x}{\\partial v}\\frac{\\partial y}{\\partial u}",
          ],
          heroActionLinks: [
            {
              label: "See Multiple Integral & Jacobian Formulas",
              href: "/formulas/multiple-integrals-jacobians",
              description: "2D/3D Jacobian determinants, pullback & inverse identities",
            },
          ],
          heroIntro: {
            questionToAsk:
              "When you pull a slanted or curved domain $R_{xy}$ back into a flat rectangle $R_{uv}$, how does the Jacobian $|\\det J|$ measure exact local area or volume distortion?",
            briefExplanation: [
              "A smooth, one-to-one mapping $(u, v) \\mapsto (x(u, v), y(u, v))$ deforms each parameter tile $\\Delta u\\,\\Delta v$ into a tangent parallelogram spanned by $\\mathbf{r}_u \\Delta u$ and $\\mathbf{r}_v \\Delta v$. Its area scales by the absolute Jacobian determinant $\\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right| = |x_u y_v - x_v y_u|$.",
              "That local stretch factor powers the Change of Variables formula $\\iint_{R_{xy}} f\\,dx\\,dy = \\iint_{R_{uv}} f(x(u,v), y(u,v))\\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|du\\,dv$ (and its $3 \\times 3$ 3D counterpart). Polar ($r$) and spherical ($\\rho^2\\sin\\phi$) elements are special cases, while $\\det J = 0$ marks where a mapping folds or collapses dimension.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "When we deform a complicated physical domain $R_{xy}$ back into a clean rectangle $R_{uv}$ in parameter space, how much does each infinitesimal grid square stretch, compress, or twist?",
            labInteraction:
              "Animate the homotopy slider $t \\in [0,1]$ from $(u,v)$ to $(x,y)$, click anywhere in parameter space to compare the tangent parallelogram $\\mathbf{r}_u \\Delta u \\times \\mathbf{r}_v \\Delta v$ against the true curved patch, and solve domain pullback integrals.",
            symbolicFormalizationLatex:
              "\\Delta A_{xy} \\approx \\|\\mathbf{r}_u \\times \\mathbf{r}_v\\|\\,\\Delta u\\,\\Delta v = \\left|\\det J(u,v)\\right|\\,\\Delta u\\,\\Delta v",
            edgeCasesAndBridge:
              "Where det J = 0, the coordinate mapping folds or collapses dimension and loses local invertibility—bridging to parametric surfaces and vector flux integrals in Module 3.3.",
          },
          labs: [
            {
              id: "dual-grid-morphing",
              slug: "dual-grid-morphing",
              title: "Dual-Space (u, v) ↔ (x, y) Homotopy Morphing & Tangent Parallelogram Lab",
              componentKey: "DualGridMorphingAndTangentLab",
              summary:
                "Side-by-side parameter and physical space viewports with continuous homotopy slider t ∈ [0,1] and tangent vector parallelogram inspector.",
              formulaLatex:
                "\\Delta A_{xy} \\approx \\|\\mathbf{r}_u \\times \\mathbf{r}_v\\|\\,\\Delta u\\,\\Delta v = |\\det J|\\,\\Delta u\\,\\Delta v",
              dimensionBadge: "Dual 2D",
            },
            {
              id: "jacobian-matrix-explorer",
              slug: "jacobian-matrix-explorer",
              title: "Integral Domain Pullback Solver & 2D/3D Jacobian Matrix Explorer",
              componentKey: "JacobianIntegralPullbackLab",
              summary:
                "Pull slanted or curved physical regions back to parameter space, color-code cells by |det J|, and inspect 3×3 3D Jacobians.",
              formulaLatex:
                "\\left|\\frac{\\partial(x,y,z)}{\\partial(\\rho,\\phi,\\theta)}\\right| = \\rho^2\\sin\\phi",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
        {
          id: "3.2.5",
          slug: "convergence-and-divergence",
          title: "Convergence & Divergence (Improper Integrals & Series Tests)",
          subtitle:
            "Master Type I (infinite-tail) and Type II (singular) improper integrals alongside interactive visual tutorials for p-tests, Comparison, Limit Comparison, Integral, Ratio, Root, and Alternating Series tests.",
          status: "published",
          estimatedMinutes: 45,
          prerequisites: ["1.3.1", "1.4.1", "3.2.1"],
          relatedChapters: ["1.4.1"],
          dimensionBadge: "2D",
          accentHex: "#D5658B",
          engineeringContext:
            "Laplace/Fourier transform existence abscissas, Gaussian probability tail normalization, control stability margins, and infinite-horizon impulse energy bounds.",
          keyEquationsLatex: [
            "\\int_{a}^{\\infty} f(x)\\,dx = \\lim_{T \\to \\infty} \\int_{a}^{T} f(x)\\,dx, \\qquad \\int_{1}^{\\infty} \\frac{dx}{x^p} \\text{ converges } \\iff p > 1",
            "\\sum_{n=1}^{\\infty} a_n \\text{ vs. } \\int_1^\\infty f(x)\\,dx, \\quad L = \\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|, \\quad R = \\lim_{n\\to\\infty}\\sqrt[n]{|a_n|}",
          ],
          heroActionLinks: [
            {
              label: "See Convergence, Gamma & Beta Formulas",
              href: "/formulas/convergence-gamma-beta",
              description: "Type I/II improper integrals, series tests & Eulerian special functions",
            },
          ],
          heroIntro: {
            questionToAsk:
              "How can an infinitely long tail ($x \\to \\infty$) or an unbounded vertical spike still enclose finite area, and which test decides convergence fastest for integrals and series?",
            briefExplanation: [
              "Improper integrals replace infinite endpoints with a limit cutoff $\\lim_{T\\to\\infty}\\int_a^T$ (Type I) or excise vertical asymptotes with a shrinking gap $\\varepsilon \\to 0^+$ (Type II). Crucially, the $p$-test flips between the two: $\\int_1^\\infty x^{-p}\\,dx$ converges iff $p > 1$, whereas $\\int_0^1 x^{-p}\\,dx$ converges iff $p < 1$.",
              "For positive continuous decreasing functions, the Integral Test links improper tails directly to infinite series $\\sum a_n$. Combined with Direct/Limit Comparison, Ratio, Root, and Alternating Series tests, it separates genuine convergence from deceptive harmonic traps like $\\sum \\frac{1}{n}$, where terms vanish yet the sum still diverges.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "How can an infinitely long region (x → ∞) or an infinitely tall vertical spike enclose a finite area—and which systematic convergence test settles any integral or infinite series?",
            labInteraction:
              "Scrub upper tail bound T → ∞ (or singularity gap ε → 0⁺) with Comparison envelopes g(x), then step through all 7 interactive convergence test tutorials with live partial-sum plots and counterexamples.",
            symbolicFormalizationLatex:
              "\\begin{aligned} &0 \\le f(x) \\le g(x),\\; \\int_a^\\infty g < \\infty \\implies \\int_a^\\infty f < \\infty \\\\ &\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right| = L \\;\\begin{cases} < 1 & \\text{abs. convergent} \\\\ > 1 & \\text{divergent} \\\\ = 1 & \\text{inconclusive} \\end{cases} \\end{aligned}",
            edgeCasesAndBridge:
              "Harmonic decay ($1/x$, $\\sum 1/n$) sits directly on the divergence knife-edge ($p = 1$) even though terms vanish! Exponentially damped power integrals $x^{z-1} e^{-x}$ converge for all $z > 0$—defining Euler's Gamma Function in Chapter 3.2.6.",
          },
          labs: [
            {
              id: "improper-integral-tail",
              slug: "improper-integral-tail",
              title: "Improper Integrals (Type I Tail & Type II Singularity) & Comparison Envelope Lab",
              componentKey: "ImproperIntegralConvergenceLab",
              summary:
                "Scrub tail cutoff T or singularity gap ε across p-integrals, Gaussian/Laplace decays, and custom integrands with Direct Comparison envelopes.",
              formulaLatex: "I(T) = \\int_a^T f(x)\\,dx \\xrightarrow{T\\to\\infty} L",
              dimensionBadge: "2D",
            },
            {
              id: "convergence-test-tutorials",
              slug: "convergence-test-tutorials",
              title: "Convergence Test Tutorials & Visual Comparator (Integral, Comparison, Ratio, Root, Alternating)",
              componentKey: "ConvergenceTestsTutorialLab",
              summary:
                "Step-by-step interactive tutorials, worked proofs, decision rules, and live sequence/partial-sum plots for every convergence test.",
              formulaLatex: "S_N = \\sum_{n=1}^{N} a_n \\quad\\text{vs.}\quad \\int_1^N f(x)\\,dx",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "3.2.6",
          slug: "gamma-and-beta-functions",
          title: "Gamma & Beta Functions (Eulerian Integrals)",
          subtitle:
            "Extend factorial $n!$ smoothly to real numbers via $\\Gamma(z) = \\int_0^\\infty t^{z-1} e^{-t}\\,dt$, prove $\\Gamma(1/2) = \\sqrt{\\pi}$, and unify $B(p,q)$ with $\\Gamma(p)\\Gamma(q)/\\Gamma(p+q)$ via polar coordinates.",
          status: "published",
          estimatedMinutes: 40,
          prerequisites: ["3.2.3", "3.2.5"],
          relatedChapters: ["S.4.2"],
          dimensionBadge: "2D + 3D",
          accentHex: "#FBEAA4",
          engineeringContext:
            "Probability & statistics (Gamma, Chi-squared, Student-t, and Beta Bayesian priors), fractional calculus, asymptotic Stirling expansions, and quantum statistical partition integrals.",
          keyEquationsLatex: [
            "\\begin{aligned} \\Gamma(z) &= \\int_{0}^{\\infty} t^{z-1} e^{-t}\\,dt \\quad (z > 0) \\\\ \\Gamma(z+1) &= z\\,\\Gamma(z), \\quad \\Gamma\\!\\left(\\tfrac{1}{2}\\right) = \\sqrt{\\pi} \\end{aligned}",
            "\\begin{aligned} \\mathrm{B}(p,q) &= \\int_{0}^{1} t^{p-1}(1-t)^{q-1}\\,dt = \\frac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)} \\\\ &= 2\\int_{0}^{\\pi/2} \\sin^{2p-1}\\theta\\cos^{2q-1}\\theta\\,d\\theta \\end{aligned}",
          ],
          heroActionLinks: [
            {
              label: "See Convergence, Gamma & Beta Formulas",
              href: "/formulas/convergence-gamma-beta",
              description: "Gamma Γ(z), reflection/duplication, Beta B(p,q) & Wallis integrals",
            },
          ],
          heroIntro: {
            questionToAsk:
              "How does Euler's integral $\\Gamma(z)$ turn discrete factorials $n!$ into a smooth curve across real numbers, and how does Beta $\\mathrm{B}(p, q)$ evaluate tough trigonometric integrals in one line?",
            briefExplanation: [
              "Euler's Gamma function $\\Gamma(z) = \\int_0^\\infty t^{z-1}e^{-t}\\,dt$ converges for $z > 0$ (or $\\operatorname{Re}(z) > 0$) and satisfies the integration-by-parts recurrence $\\Gamma(z + 1) = z\\Gamma(z)$, reproducing $\\Gamma(n + 1) = n!$ at nonnegative integers while yielding $\\Gamma\\!\\left(\\frac{1}{2}\\right) = \\sqrt{\\pi}$ from the Gaussian integral. Rearranging $\\Gamma(z) = \\frac{\\Gamma(z+1)}{z}$ reveals simple poles at $z = 0, -1, -2, \\dots$.",
              "Euler's Beta function $\\mathrm{B}(p, q) = \\int_0^1 t^{p-1}(1 - t)^{q-1}\\,dt$ ($p, q > 0$) transforms via $t = \\sin^2\\theta$ into $2\\int_0^{\\pi/2}\\sin^{2p-1}\\theta\\cos^{2q-1}\\theta\\,d\\theta$ and unifies with Gamma through 2D polar integration: $\\mathrm{B}(p, q) = \\frac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)}$.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "How can we continuously interpolate the discrete factorial n! across fractional and negative values—and how do tricky trigonometric integrals like ∫₀^(π/2) sin⁵θ cos⁴θ dθ evaluate in seconds without repeated parts?",
            labInteraction:
              "Scrub parameter $z$ to reshape the Gamma kernel $t^{z-1}e^{-t}$ and trace poles across the $\\Gamma(x)$ curve, then adjust $(p,q)$ to inspect the algebraic & trigonometric Beta curves alongside the 3D polar-coordinate proof.",
            symbolicFormalizationLatex:
              "\\begin{aligned} \\Gamma(p)\\Gamma(q) &= \\Bigl(2\\!\\int_0^\\infty r^{2(p+q)-1}e^{-r^2}\\,dr\\Bigr) \\\\ &\\quad \\times \\Bigl(2\\!\\int_0^{\\pi/2}\\cos^{2p-1}\\theta\\sin^{2q-1}\\theta\\,d\\theta\\Bigr) \\\\ &= \\Gamma(p+q)\\,\\mathrm{B}(p,q) \\end{aligned}",
            edgeCasesAndBridge:
              "Γ(z) has simple poles at zero and negative integers z = 0, -1, -2, ... where Γ(z)Γ(1-z) = π/sin(πz) blows up—tying improper convergence directly to the Complex Plane & Residue Calculus in Volume V.",
          },
          labs: [
            {
              id: "gamma-function-lab",
              slug: "gamma-function-lab",
              title: "Euler's Gamma Function Γ(z), Integration-by-Parts Ladder & Analytic Poles Lab",
              componentKey: "GammaFunctionLab",
              summary:
                "Explore the integrand peak $t^{z-1}e^{-t}$, recurrence $\\Gamma(z+1) = z\\,\\Gamma(z)$, Gaussian half-integer $\\Gamma(1/2) = \\sqrt{\\pi}$, and simple poles at $z \\le 0$.",
              formulaLatex: "\\Gamma(z+1) = z\\,\\Gamma(z)",
              dimensionBadge: "2D",
            },
            {
              id: "beta-function-lab",
              slug: "beta-function-lab",
              title: "Beta Function B(p,q), Trigonometric Form & 3D Polar Γ-B Unification Lab",
              componentKey: "BetaFunctionLab",
              summary:
                "Compare algebraic Beta distributions on [0,1], trigonometric Wallis integrals on [0, π/2], and the 3D polar transformation proving B(p,q) = Γ(p)Γ(q)/Γ(p+q).",
              formulaLatex: "\\mathrm{B}(p,q) = \\frac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)}",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
      ],
    },
    {
      id: "mod-3-3",
      slug: "vector-calculus",
      numberLabel: "3.3",
      title: "Vector Calculus & Integral Theorems",
      description:
        "Scalar field gradients (∇φ), directional derivatives (D_û f), 2D/3D vector fields, divergence, curl, work and circulation line integrals, oriented surface flux, and Green's, Stokes', and Gauss's Theorems.",
      accentHex: "#D35323",
      chapters: [
        {
          id: "3.3.1",
          slug: "gradient-of-scalar-fields",
          title: "The Gradient Operator (∇φ), Level Surfaces & Normals",
          subtitle:
            "Input any 2D scalar field f(x,y) or 3D scalar point function φ(x,y,z), evaluate ∇φ at a chosen point P, inspect tangent planes, and visualize contour & level-surface orthogonality.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["3.1.3", "3.1.4"],
          relatedChapters: ["3.1.4"],
          dimensionBadge: "2D + 3D",
          accentHex: "#D35323",
          keyEquationsLatex: [
            "\\nabla \\phi(x,y,z) = \\frac{\\partial \\phi}{\\partial x}\\,\\mathbf{i} + \\frac{\\partial \\phi}{\\partial y}\\,\\mathbf{j} + \\frac{\\partial \\phi}{\\partial z}\\,\\mathbf{k}",
            "\\hat{\\mathbf{n}} = \\frac{\\nabla \\phi(P)}{\\|\\nabla \\phi(P)\\|}, \\qquad \\nabla\\phi(P)\\cdot(\\mathbf{r} - \\mathbf{r}_0) = 0",
          ],
          engineeringContext:
            "Electric field potentials E = -∇V, Fourier thermal flux q = -k∇T, aerodynamic pressure gradients, CAD level-set surface normals, and steepest-ascent optimization.",
          heroActionLinks: [
            {
              label: "See Vector Calculus & Integral Theorem Formulas",
              href: "/formulas/vector-calculus",
              description: "Del in Cartesian/Cylindrical/Spherical, gradient normals & integral theorems",
            },
          ],
          heroIntro: {
            questionToAsk:
              "How does applying the Del operator $\\nabla$ to a scalar field $\\phi(x, y, z)$ produce a vector pointing toward steepest rise and perpendicular to every level surface $\\phi = c$?",
            briefExplanation: [
              "Applying $\\nabla = \\mathbf{i}\\frac{\\partial}{\\partial x} + \\mathbf{j}\\frac{\\partial}{\\partial y} + \\mathbf{k}\\frac{\\partial}{\\partial z}$ to a differentiable scalar potential $\\phi(x, y, z)$ builds the gradient field $\\nabla\\phi = \\langle \\phi_x, \\phi_y, \\phi_z \\rangle$. At any point $P$, $\\nabla\\phi(P)$ points toward the fastest spatial increase and its length $\\|\\nabla\\phi(P)\\|$ equals that peak rate.",
              "Along any curve $\\mathbf{r}(t)$ lying on the level surface $\\phi(x, y, z) = c$, $\\phi(\\mathbf{r}(t))$ stays constant, so $\\nabla\\phi \\cdot \\mathbf{r}'(t) = 0$. Wherever $\\nabla\\phi(P) \\neq \\mathbf{0}$, normalizing yields the unit surface normal $\\hat{\\mathbf{n}} = \\frac{\\nabla\\phi(P)}{\\|\\nabla\\phi(P)\\|}$ and tangent plane $\\nabla\\phi(P)\\cdot(\\mathbf{r} - \\mathbf{r}_0) = 0$.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "How does the vector differential operator Del (∇) turn a scalar potential field φ(x,y,z) into a normal vector field pointing toward steepest spatial increase?",
            labInteraction:
              "Switch between 2D f(x,y) and 3D φ(x,y,z), type any custom scalar function and point P, inspect the step-by-step partial derivatives and tangent plane equation, and orbit the 3D surface or level surface φ = c.",
            symbolicFormalizationLatex:
              "\\nabla \\phi = \\left(\\mathbf{i}\\frac{\\partial}{\\partial x} + \\mathbf{j}\\frac{\\partial}{\\partial y} + \\mathbf{k}\\frac{\\partial}{\\partial z}\\right)\\phi \\perp \\{\\phi(x,y,z) = c\\}",
            edgeCasesAndBridge:
              "Where ∇φ = 0, the point is stationary or singular and the level surface may self-intersect or pinch; away from critical points, projecting ∇φ onto any unit direction û measures directional slope in Chapter 3.3.2.",
          },
          labs: [
            {
              id: "lab-3-3-1-grad",
              slug: "vector-gradient-calculator",
              title: "Interactive 2D/3D Gradient Calculator & Level-Surface Normal Lab",
              componentKey: "VectorGradientCalculatorLab",
              summary:
                "Input any 2D f(x,y) or 3D φ(x,y,z) scalar field and point P to compute ∇φ(P), ‖∇φ(P)‖, unit normal n̂, and tangent plane in 2D and 3D.",
              formulaLatex: "\\nabla\\phi(P) = \\langle \\phi_x, \\phi_y, \\phi_z \\rangle",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
        {
          id: "3.3.2",
          slug: "directional-derivatives",
          title: "Directional Derivatives (D_û f = ∇f · û) & Rate of Change",
          subtitle:
            "Input any 2D or 3D scalar function, point P, and direction vector v to normalize û = v/‖v‖, calculate D_û f(P) step by step, and visualize slicing planes and 1D ray profiles.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["3.3.1"],
          relatedChapters: ["3.1.4"],
          dimensionBadge: "2D + 3D",
          accentHex: "#8D9FCE",
          keyEquationsLatex: [
            "D_{\\hat{\\mathbf{u}}}\\phi(P) = \\nabla\\phi(P)\\cdot\\hat{\\mathbf{u}} = \\nabla\\phi(P)\\cdot\\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|} = \\|\\nabla\\phi(P)\\|\\cos\\theta",
            "-\\|\\nabla\\phi(P)\\| \\le D_{\\hat{\\mathbf{u}}}\\phi(P) \\le +\\|\\nabla\\phi(P)\\|",
          ],
          engineeringContext:
            "Aircraft glide slope sensitivity along flight velocity v, thermal rate of change measured by a moving probe, angle between intersecting surfaces, and conservative path differentials df = ∇f · dr.",
          heroActionLinks: [
            {
              label: "See Vector Calculus & Integral Theorem Formulas",
              href: "/formulas/vector-calculus",
              description: "Directional derivatives $D_{\\hat{\\mathbf{u}}} f = \\nabla f \\cdot \\hat{\\mathbf{u}}$, Del identities & vector theorems",
            },
          ],
          heroIntro: {
            questionToAsk:
              "Given any 2D or 3D direction vector $\\mathbf{v}$ starting at $P$, how fast does a scalar field $\\phi$ change per unit arc length—and why must $\\mathbf{v}$ be normalized first?",
            briefExplanation: [
              "Directional rate of change measures change per unit physical distance, not per raw step of length $\\|\\mathbf{v}\\|$. Always convert a nonzero vector $\\mathbf{v}$ into the unit heading $\\hat{\\mathbf{u}} = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|}$ first, then dot with the gradient: $D_{\\hat{\\mathbf{u}}}\\phi(P) = \\nabla\\phi(P)\\cdot\\hat{\\mathbf{u}} = \\|\\nabla\\phi(P)\\|\\cos\\theta$.",
              "The $\\cos\\theta$ factor immediately characterizes all extremes: $D_{\\hat{\\mathbf{u}}}\\phi$ peaks at $+\\|\\nabla\\phi(P)\\|$ along $+\\nabla\\phi$, bottoms out at $-\\|\\nabla\\phi(P)\\|$ along $-\\nabla\\phi$, and equals $0$ along any tangent direction perpendicular to $\\nabla\\phi$.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "Given an arbitrary non-unit direction vector $\\mathbf{v} = \\langle v_x, v_y, v_z \\rangle$ starting at $P$, how fast does a scalar field $\\phi$ change per unit arc length—and which directions produce extreme or zero change?",
            labInteraction:
              "Enter any 2D or 3D formula, point P, and vector v (or snap to +∇f, -∇f, or orthogonal tangent), watch v normalize to û, inspect the 3-step dot-product calculation, and view the 3D slice alongside the 2D projection & 1D ray slope curve.",
            symbolicFormalizationLatex:
              "D_{\\hat{\\mathbf{u}}}\\phi(P) = \\left.\\frac{d}{ds}\\phi(P + s\\hat{\\mathbf{u}})\\right|_{s=0} = \\color{#D35323}{\\nabla\\phi(P)} \\cdot \\color{#8D9FCE}{\\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|}}",
            edgeCasesAndBridge:
              "Never dot ∇φ with raw v when ‖v‖ ≠ 1—always normalize to û first! With gradient vectors mastered, Chapter 3.3.3 elevates general vector fields F(x,y,z) via divergence ∇·F and curl ∇×F.",
          },
          labs: [
            {
              id: "lab-3-3-2-dir",
              slug: "directional-derivative-calculator",
              title: "Interactive 2D/3D Directional Derivative Calculator & Slicer Lab",
              componentKey: "DirectionalDerivativeCalculatorLab",
              summary:
                "Input f(x,y) or φ(x,y,z), point P, and direction vector v to compute û, ∇φ·û, angle θ, and visualize 3D slicing planes, contours, and 1D ray profiles.",
              formulaLatex: "D_{\\hat{\\mathbf{u}}}\\phi = \\nabla\\phi\\cdot\\hat{\\mathbf{u}}",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
        {
          id: "3.3.3",
          slug: "vector-fields-divergence-curl",
          title: "Vector Fields, Divergence & Curl",
          subtitle:
            "Explore 2D/3D vector field streamlines, local Jacobian expansion/strain/spin decomposition, microscopic flux boxes (∇·F), and 3D curl axes (∇×F).",
          status: "published",
          estimatedMinutes: 45,
          prerequisites: ["3.3.1", "3.3.2"],
          dimensionBadge: "2D + 3D",
          accentHex: "#029091",
          keyEquationsLatex: [
            "\\operatorname{div}\\mathbf{F} = \\nabla \\cdot \\mathbf{F} = \\frac{\\partial P}{\\partial x} + \\frac{\\partial Q}{\\partial y} + \\frac{\\partial R}{\\partial z}",
            "\\operatorname{curl}\\mathbf{F} = \\nabla \\times \\mathbf{F} = \\left\\langle \\frac{\\partial R}{\\partial y} - \\frac{\\partial Q}{\\partial z},\\; \\frac{\\partial P}{\\partial z} - \\frac{\\partial R}{\\partial x},\\; \\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} \\right\\rangle",
          ],
          engineeringContext:
            "Incompressible fluid continuity (∇·u = 0), aerodynamic vorticity, electrostatic potential fields F = -∇φ, Maxwell's differential laws, and continuum strain-rotation splitting.",
          heroActionLinks: [
            {
              label: "See Vector Calculus & Integral Theorem Formulas",
              href: "/formulas/vector-calculus",
              description: "Div, curl & Laplacian in all coordinate systems plus C² identities",
            },
          ],
          heroIntro: {
            questionToAsk:
              "Inside a velocity or force field $\\mathbf{F}(x, y, z)$, how do we measure net outward expansion ($\\nabla\\cdot\\mathbf{F}$) separately from local rotational spin ($\\nabla\\times\\mathbf{F}$)?",
            briefExplanation: [
              "Divergence $\\nabla\\cdot\\mathbf{F} = P_x + Q_y + R_z$ is a scalar measuring net outward flux per unit volume (positive at sources, negative at sinks, zero in incompressible flow). Curl $\\nabla\\times\\mathbf{F}$ is a 3D vector whose axis and magnitude capture microscopic circulation per unit area via the right-hand rule.",
              "Watch two classic geometric surprises: straight shear flow $\\langle y, 0, 0\\rangle$ has nonzero curl even with parallel streamlines, whereas the swirling point vortex $\\langle -y, x, 0\\rangle/(x^2+y^2)$ is curl-free everywhere off the singular $z$-axis. On any $C^2$ domain, two identities always hold: $\\nabla\\times(\\nabla\\phi) = \\mathbf{0}$ and $\\nabla\\cdot(\\nabla\\times\\mathbf{F}) = 0$.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "Given a vector field F(x,y,z) assigning magnitude and direction to every point in space, how do we trace particle trajectories (streamlines) and separately measure local outward expansion (∇·F) versus 3D local spin (∇×F)?",
            labInteraction:
              "Move the microscopic flux box and paddlewheel probe, click to seed 2D/3D streamlines over potential contours while inspecting DF, and decompose opposite cube-face fluxes alongside the tilted 3D curl axis.",
            symbolicFormalizationLatex:
              "\\nabla\\cdot\\mathbf{F} = \\lim_{|V|\\to 0}\\frac{1}{|V|}\\oiint_{\\partial V}\\mathbf{F}\\cdot d\\mathbf{S}, \\qquad (\\nabla\\times\\mathbf{F})\\cdot\\hat{\\mathbf{n}} = \\lim_{|A|\\to 0}\\frac{1}{|A|}\\oint_{\\partial A}\\mathbf{F}\\cdot d\\mathbf{r}",
            edgeCasesAndBridge:
              "Straight streamlines like shear flow ⟨y, 0, 0⟩ carry non-zero curl, whereas circular vortex flow ⟨-y, x⟩/r² is irrotational away from 0! Always verify ∇×(∇f) = 0 and ∇·(∇×F) = 0 before accumulating work in Chapter 3.3.4.",
          },
          labs: [
            {
              id: "lab-3-3-1a",
              slug: "div-curl-paddlewheel-probe",
              title: "Interactive Divergence Flux Box & Curl Paddlewheel Probe",
              componentKey: "DivCurlProbeLab",
              summary:
                "Drag a probe across sources, sinks, shears, and vortices to measure net outflow and angular velocity.",
              formulaLatex: "\\nabla \\cdot \\mathbf{F}, \\qquad \\nabla \\times \\mathbf{F}",
              dimensionBadge: "2D + 3D",
            },
            {
              id: "lab-3-3-1b",
              slug: "vector-field-streamlines",
              title: "Vector Field Anatomy, RK4 Streamlines & Velocity-Gradient Tensor Lab",
              componentKey: "VectorFieldStreamlineExplorerLab",
              summary:
                "Click to seed 2D/3D streamlines over potential contours and split local DF into expansion, shear strain, and spin.",
              formulaLatex: "\\mathbf{r}'(t) = \\mathbf{F}(\\mathbf{r}(t)), \\qquad D\\mathbf{F} = \\mathbf{E}_{\\text{div}} + \\mathbf{S}_{\\text{shear}} + \\mathbf{\\Omega}_{\\text{curl}}",
              dimensionBadge: "2D + 3D",
            },
            {
              id: "lab-3-3-1c",
              slug: "div-curl-decomposition",
              title: "Component Flux Budget, Tilted 3D Curl Axis & Del Identity Verifier",
              componentKey: "DivCurlDecompositionLab",
              summary:
                "Compare opposing cube-face fluxes ∂P/∂x + ∂Q/∂y + ∂R/∂z, tilt the 3D curl axis ω = ∇×F, and verify ∇·(∇×F) = 0.",
              formulaLatex: "\\nabla\\cdot(\\nabla\\times\\mathbf{F}) = 0, \\qquad \\nabla\\times(\\nabla f) = \\mathbf{0}",
              dimensionBadge: "3D",
            },
          ],
        },
        {
          id: "3.3.4",
          slug: "line-integrals-work",
          title: "Line Integrals (Work & Circulation)",
          subtitle:
            "Project vector field F onto unit tangent T along curve C to accumulate mechanical work ∫_C F · dr and test path independence.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["3.3.1", "3.3.3"],
          relatedChapters: ["1.3.2", "5.2.1"],
          dimensionBadge: "2D + 3D",
          accentHex: "#8D9FCE",
          keyEquationsLatex: [
            "W = \\int_{C} \\mathbf{F}\\cdot d\\mathbf{r} = \\int_{a}^{b} \\mathbf{F}(\\mathbf{r}(t))\\cdot \\mathbf{r}'(t)\\,dt",
            "\\mathbf{F} = \\nabla f \\implies \\int_A^B \\mathbf{F}\\cdot d\\mathbf{r} = f(B) - f(A)",
          ],
          engineeringContext:
            "Mechanical work in conservative gravitational/electrostatic fields vs. dissipative aerodynamic drag and vortex circulation.",
          heroActionLinks: [
            {
              label: "See Vector Calculus & Integral Theorem Formulas",
              href: "/formulas/vector-calculus",
              description: "Line integrals, FTLI, conservative fields & the Big Four theorems",
            },
          ],
          heroIntro: {
            questionToAsk:
              "How does a force field $\\mathbf{F}$ accumulate mechanical work $\\int_C \\mathbf{F}\\cdot d\\mathbf{r}$ along a curved trajectory $C$, and when does that work depend only on the endpoints $A$ and $B$?",
            briefExplanation: [
              "Parameterizing curve $C$ by $\\mathbf{r}(t)$ from $t = a$ to $b$, the tangential work integral $W = \\int_C \\mathbf{F}\\cdot d\\mathbf{r} = \\int_a^b \\mathbf{F}(\\mathbf{r}(t))\\cdot\\mathbf{r}'(t)\\,dt$ sums how strongly $\\mathbf{F}$ pushes along the curve's tangent direction at every step.",
              "When $\\mathbf{F} = \\nabla f$ is conservative, the Fundamental Theorem for Line Integrals collapses the integral to $f(B) - f(A)$ and guarantees zero circulation around closed loops. Remember that $\\nabla\\times\\mathbf{F} = \\mathbf{0}$ implies $\\mathbf{F} = \\nabla f$ only on a simply connected domain free of holes or singularities.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "When a particle travels along a curved path C through a force field F, when does the total work depend on the chosen path versus only the endpoints A and B?",
            labInteraction:
              "Deform path C₁ relative to the straight chord C₀ and compare W(C₁) against W(C₀) in conservative gradient fields (∇×F = 0) versus rotational fields.",
            symbolicFormalizationLatex:
              "\\int_C \\mathbf{F}\\cdot d\\mathbf{r} = \\int_a^b \\mathbf{F}(\\mathbf{r}(t))\\cdot\\mathbf{r}'(t)\\,dt",
            edgeCasesAndBridge:
              "When C closes into a loop ∂D, the net circulation equals the interior curl summed over D—which is Green's Theorem in Chapter 3.3.5.",
          },
          labs: [
            {
              id: "lab-3-3-2a",
              slug: "line-integral-work-path",
              title: "Tangential Work Accumulator & Conservative Field Path Explorer",
              componentKey: "LineIntegralWorkLab",
              summary:
                "Deform path C between endpoints A and B in conservative vs. non-conservative fields.",
              formulaLatex: "\\int_C \\mathbf{F}\\cdot \\hat{\\mathbf{T}}\\,ds",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
        {
          id: "3.3.5",
          slug: "greens-theorem",
          title: "Green's Theorem",
          subtitle:
            "Subdivide a 2D region D into N×N interior circulation loops to watch adjacent interior edges cancel, leaving only boundary circulation.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["3.2.1", "3.3.3", "3.3.4"],
          relatedChapters: ["1.3.2", "5.2.2"],
          dimensionBadge: "2D",
          accentHex: "#96B898",
          keyEquationsLatex: [
            "\\oint_{\\partial D} (P\\,dx + Q\\,dy) = \\iint_{D} \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right) dA",
          ],
          engineeringContext:
            "Mechanical planimeters, aerodynamic lift circulation, and 2D finite-volume conservation laws.",
          heroActionLinks: [
            {
              label: "See Vector Calculus & Integral Theorem Formulas",
              href: "/formulas/vector-calculus",
              description: "Green's circulation & flux forms, Stokes', Gauss & Del identities",
            },
          ],
          heroIntro: {
            questionToAsk:
              "Why does summing microscopic spin $\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}$ over every tile inside a 2D region $D$ equal one counter-clockwise walk around its boundary $\\partial D$?",
            briefExplanation: [
              "Partition a flat 2D region $D$ into a fine grid of tiny rectangles and traverse each counter-clockwise. Every shared interior edge is walked forward by one tile and backward by its neighbor, so internal line integrals cancel pair by pair—leaving only the outer positively oriented boundary $\\partial D$.",
              "That cancellation proves Green's Theorem $\\oint_{\\partial D}(P\\,dx + Q\\,dy) = \\iint_D \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right)dA$ (plus its twin outward-flux form $\\oint_{\\partial D}\\mathbf{F}\\cdot\\hat{\\mathbf{n}}\\,ds = \\iint_D (\\nabla\\cdot\\mathbf{F})\\,dA$), provided $P$ and $Q$ are $C^1$ across the entire interior of $D$ with no enclosed singularities.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "Why does summing microscopic spin (∂Q/∂x - ∂P/∂y) over the entire 2D interior D equal the single 1D line integral around the outer boundary ∂D?",
            labInteraction:
              "Increase the N×N subdivision resolution and verify numerically that the 4-edge boundary line integral matches the 2D double integral of curl.",
            symbolicFormalizationLatex:
              "\\oint_{\\partial D} (P\\,dx + Q\\,dy) = \\iint_D \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right) dA",
            edgeCasesAndBridge:
              "Green's Theorem lives in the flat xy-plane; to generalize flux and circulation to curved 3D surfaces, we first build oriented surface flux integrals in Chapter 3.3.6.",
          },
          labs: [
            {
              id: "lab-3-3-3a",
              slug: "greens-cancellation-grid",
              title: "Microscopic Curl Cancellation Grid & Boundary Circulation Lab",
              componentKey: "GreensTheoremLab",
              summary:
                "Increase subdivision N to see internal counter-directed edges cancel on screen.",
              formulaLatex: "\\oint_{\\partial D} \\mathbf{F}\\cdot d\\mathbf{r} = \\iint_D (\\nabla \\times \\mathbf{F})_z\\,dA",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "3.3.6",
          slug: "surface-integrals-flux",
          title: "Surface Integrals & Flux",
          subtitle:
            "Map parameter patch $(u,v)$ onto 3D surface $S$ with normal vector $\\mathbf{r}_u \\times \\mathbf{r}_v$ to measure volumetric fluid and electric flux.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["3.2.4", "3.3.3"],
          dimensionBadge: "3D",
          accentHex: "#029091",
          keyEquationsLatex: [
            "\\Phi = \\iint_{S} \\mathbf{F}\\cdot \\hat{\\mathbf{n}}\\,dS = \\iint_{R_{uv}} \\mathbf{F}\\cdot (\\mathbf{r}_u \\times \\mathbf{r}_v)\\,du\\,dv",
          ],
          engineeringContext:
            "Volumetric mass flow rate across turbine blades, Gauss's law for electric flux, and radiative heat transfer.",
          heroActionLinks: [
            {
              label: "See Vector Calculus & Integral Theorem Formulas",
              href: "/formulas/vector-calculus",
              description: "Parametric & graph surface flux elements dS alongside Stokes & Gauss",
            },
          ],
          heroIntro: {
            questionToAsk:
              "How do we integrate flow crossing a curved 3D surface $S$ when both the vector field $\\mathbf{F}$ and the surface orientation $\\hat{\\mathbf{n}}$ vary from patch to patch?",
            briefExplanation: [
              "Parameterizing $S$ by $\\mathbf{r}(u, v)$ turns each parameter tile $\\Delta u\\,\\Delta v$ into an oriented tangent patch $d\\mathbf{S} = (\\mathbf{r}_u \\times \\mathbf{r}_v)\\,du\\,dv = \\hat{\\mathbf{n}}\\,dS$ (for an explicit graph $z = g(x, y)$, upward orientation gives $d\\mathbf{S} = \\langle -g_x, -g_y, 1 \\rangle\\,dx\\,dy$).",
              "Surface flux $\\Phi = \\iint_S \\mathbf{F}\\cdot\\hat{\\mathbf{n}}\\,dS$ totals the normal flow piercing every patch across $S$. Because flux tracks signed crossing direction, reversing $\\hat{\\mathbf{n}} \\to -\\hat{\\mathbf{n}}$ flips $\\Phi$ to $-\\Phi$, and non-orientable one-sided surfaces like a Möbius strip admit no global flux sign.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "How do we compute the total volumetric flow piercing a curved 3D canopy S when both the flow F and the surface normal n̂ vary from point to point?",
            labInteraction:
              "Edit surface height z = g(x,y) and field F = ⟨P, Q, R⟩, inspect local normal vectors n̂ vs. flow arrows F, and flip surface orientation to observe Φ → -Φ.",
            symbolicFormalizationLatex:
              "\\Phi = \\iint_S \\mathbf{F}\\cdot \\hat{\\mathbf{n}}\\,dS = \\iint_{R_{xy}} \\mathbf{F}\\cdot \\langle -g_x, -g_y, 1 \\rangle\\,dx\\,dy",
            edgeCasesAndBridge:
              "Non-orientable surfaces (like a Möbius strip) cannot support a consistent global normal n̂. For orientable surfaces, Chapter 3.3.7 unifies flux and curl via Stokes' and Gauss's Theorems.",
          },
          labs: [
            {
              id: "lab-3-3-4a",
              slug: "surface-flux-canopy",
              title: "3D Oriented Surface Normal & Vector Flux Inspector",
              componentKey: "SurfaceFluxLab",
              summary:
                "Inspect local normal patches $d\\mathbf{S} = (\\mathbf{r}_u \\times \\mathbf{r}_v)\\,du\\,dv$ inside 3D vector fields.",
              formulaLatex: "d\\mathbf{S} = (\\mathbf{r}_u \\times \\mathbf{r}_v)\\,du\\,dv",
              dimensionBadge: "3D",
            },
          ],
        },
        {
          id: "3.3.7",
          slug: "stokes-divergence-theorems",
          title: "The Vector Integral Theorems: Green, Stokes & Gauss Overview",
          subtitle:
            "Compare Green's Theorem (flat 2D), Stokes' Theorem (curved 3D surface-to-rim), and Gauss's Divergence Theorem (3D shell-to-volume) inside the unified Generalized Stokes ladder.",
          status: "published",
          estimatedMinutes: 20,
          prerequisites: ["3.2.2", "3.3.5", "3.3.6"],
          dimensionBadge: "Overview • 2D/3D",
          accentHex: "#D35323",
          subParent: {
            slug: "vector-integral-theorems",
            title: "Vector Integral Theorems",
            badge: "Integral Theorems",
          },
          keyEquationsLatex: [
            "\\iint_{S} (\\nabla \\times \\mathbf{F})\\cdot d\\mathbf{S} = \\oint_{\\partial S} \\mathbf{F}\\cdot d\\mathbf{r}, \\qquad \\oiint_{\\partial E} \\mathbf{F}\\cdot\\hat{\\mathbf{n}}\\,dS = \\iiint_{E} (\\nabla \\cdot \\mathbf{F})\\,dV",
            "\\int_{\\Omega} d\\omega = \\int_{\\partial\\Omega} \\omega",
          ],
          engineeringContext:
            "Maxwell's equations in integral and differential form, finite-volume CFD conservation laws, and topological invariance across manifolds.",
          heroActionLinks: [
            {
              label: "See Vector Calculus & Integral Theorem Formulas",
              href: "/formulas/vector-calculus",
              description: "Stokes' Theorem, Gauss's Divergence Theorem & Generalized Stokes ladder",
            },
          ],
          heroIntro: {
            questionToAsk:
              "Why do FTC in 1D, Green's Theorem in 2D, Stokes' Theorem on curved 3D caps, and Gauss's Divergence Theorem on 3D solids all follow one identical boundary-versus-interior law?",
            briefExplanation: [
              "Every fundamental integral theorem equates a global evaluation along an outer boundary $\\partial\\Omega$ to the sum of microscopic derivatives throughout its interior $\\Omega$. Stokes' Theorem $\\iint_S (\\nabla\\times\\mathbf{F})\\cdot d\\mathbf{S} = \\oint_{\\partial S}\\mathbf{F}\\cdot d\\mathbf{r}$ equates spinning curl piercing a 3D cap to work around its wire rim, while Gauss's Divergence Theorem $\\oiint_{\\partial E}\\mathbf{F}\\cdot\\hat{\\mathbf{n}}\\,dS = \\iiint_E (\\nabla\\cdot\\mathbf{F})\\,dV$ equates closed-shell outflow to interior sources minus sinks.",
              "Use this overview page to compare Green ($3.3.5$), Stokes ($3.3.7a$), and Divergence ($3.3.7b$) side by side under the Generalized Stokes Principle $\\int_\\Omega d\\omega = \\int_{\\partial\\Omega}\\omega$, then open the dedicated 3D laboratory for each theorem.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "How do dimension, boundary orientation (right-hand rule vs. outward normal), and interior singularities distinguish Green, Stokes, and Gauss?",
            labInteraction:
              "Follow the 4-step Dimensional Ladder and side-by-side matrix below, then launch Lab 3.3.7a (Stokes' 4-cap deformer) and Lab 3.3.7b (Divergence Cube, Sphere & Cylinder control volumes).",
            symbolicFormalizationLatex:
              "\\text{1D FTLI} \\longrightarrow \\text{2D Green} \\longrightarrow \\text{3D Stokes } (\\nabla\\times\\mathbf{F}) \\longrightarrow \\text{3D Gauss } (\\nabla\\cdot\\mathbf{F})",
            edgeCasesAndBridge:
              "Select Chapter 3.3.7a (Stokes' Theorem) or Chapter 3.3.7b (Gauss's Divergence Theorem) next for full 3D visual experiments and singularity failure tests.",
          },
          labs: [],
        },
        {
          id: "3.3.7a",
          slug: "stokes-theorem",
          title: "Stokes' Theorem: 3D Cap Surface Invariance & Boundary Rim Work",
          subtitle:
            "Test four spanning surfaces anchored to the same counterclockwise rim ∂S, verify invariant curl flux numerically, and observe how a punctured z-axis vortex breaks smoothness.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["3.3.5", "3.3.6", "3.3.7"],
          dimensionBadge: "3D",
          accentHex: "#D35323",
          subParent: {
            slug: "vector-integral-theorems",
            title: "Vector Integral Theorems",
            badge: "Integral Theorems",
          },
          keyEquationsLatex: [
            "\\iint_{S} (\\nabla \\times \\mathbf{F})\\cdot d\\mathbf{S} = \\oint_{\\partial S} \\mathbf{F}\\cdot d\\mathbf{r}",
            "\\iint_{S_1} (\\nabla \\times \\mathbf{F})\\cdot d\\mathbf{S} = \\iint_{S_2} (\\nabla \\times \\mathbf{F})\\cdot d\\mathbf{S} \\quad (\\partial S_1 = \\partial S_2)",
          ],
          engineeringContext:
            "Faraday's law of electromagnetic induction, Ampère–Maxwell magnetostatics, aerodynamic wingtip circulation, and reducing messy 3D surface curl integrals to flat 2D disk caps.",
          heroActionLinks: [
            {
              label: "See Vector Calculus & Integral Theorem Formulas",
              href: "/formulas/vector-calculus",
              description: "Stokes' Theorem, right-hand-rule orientation & curl identities",
            },
          ],
          heroIntro: {
            questionToAsk:
              "Why do a steep paraboloid dome, a hemisphere, an undulating saddle, and a flat disk all collect the exact same curl flux whenever they share the same wire boundary rim $\\partial S$?",
            briefExplanation: [
              "Think of a soap film stretched across a closed wire loop $\\partial S$. No matter how wildly you blow air into the film to deform its 3D surface $S$, Stokes' Theorem guarantees $\\iint_S (\\nabla\\times\\mathbf{F})\\cdot d\\mathbf{S} = \\oint_{\\partial S}\\mathbf{F}\\cdot d\\mathbf{r}$—the total curl piercing the cap depends solely on the boundary rim circulation, provided $\\mathbf{F} \\in C^1$ across $S$ and orientation follows the right-hand rule.",
              "Equivalently, whenever a tricky curved cap shares its rim with a flat disk, you can replace the curved 3D cap with the flat disk (or vice versa) without changing the integral—unless a singularity like the $1/r^2$ vortex pierces straight through the cap.",
            ],
          },
          pedagogicalRhythm: {
            question:
              "Why can you deform a spanning surface S arbitrarily while keeping its curl flux locked to rim ∂S, and when does a hidden vortex line break that equality?",
            labInteraction:
              "Switch between Paraboloid, Ellipsoid Cap, Flat Disk, and Saddle Cap in Lab 3.3.7a while varying height H and rim radius R, then trigger the Singularity Trap preset to see a punctured z-axis vortex yield 0 interior curl yet 2π rim circulation.",
            symbolicFormalizationLatex:
              "\\iint_S (\\nabla\\times\\mathbf{F})\\cdot\\hat{\\mathbf{n}}\\,dS = \\oint_{\\partial S}\\mathbf{F}\\cdot d\\mathbf{r}",
            edgeCasesAndBridge:
              "Stokes' Theorem requires an orientable surface S (unlike a Möbius strip) and C¹ smoothness of F across S. Next, Chapter 3.3.7b encloses a full 3D solid E with Gauss's Divergence Theorem.",
          },
          labs: [
            {
              id: "lab-3-3-7a",
              slug: "stokes-theorem-cap-invariance",
              title: "Stokes' Theorem 4-Cap Surface Invariance & Punctured Vortex Lab",
              componentKey: "StokesTheoremLab",
              summary:
                "Compare Paraboloid, Ellipsoid, Flat Disk, and Saddle caps sharing identical CCW rim ∂S alongside right-hand normals, curl vectors, and singularity traps.",
              formulaLatex:
                "\\iint_S (\\nabla\\times\\mathbf{F})\\cdot d\\mathbf{S} = \\oint_{\\partial S}\\mathbf{F}\\cdot d\\mathbf{r}",
              dimensionBadge: "3D",
            },
          ],
        },
        {
          id: "3.3.7b",
          slug: "divergence-theorem",
          title: "Gauss's Divergence Theorem: Closed-Shell Flux & Volume Divergence",
          subtitle:
            "Compare closed-surface outward flux across a Cube, Sphere, and Closed Cylinder against interior triple-integral divergence, and explore why a point charge at 0 yields 4π flux.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["3.2.2", "3.3.6", "3.3.7"],
          dimensionBadge: "3D",
          accentHex: "#029091",
          subParent: {
            slug: "vector-integral-theorems",
            title: "Vector Integral Theorems",
            badge: "Integral Theorems",
          },
          keyEquationsLatex: [
            "\\oiint_{\\partial E} \\mathbf{F}\\cdot\\hat{\\mathbf{n}}\\,dS = \\iiint_E (\\nabla\\cdot\\mathbf{F})\\,dV",
            "\\oiint_{\\partial E} \\frac{\\mathbf{r}}{\\|\\mathbf{r}\\|^3}\\cdot\\hat{\\mathbf{n}}\\,dS = 4\\pi \\quad (\\mathbf{0} \\in \\operatorname{int} E)",
          ],
          engineeringContext:
            "Gauss's Law in electrostatics and gravitation, finite-volume CFD conservation (mass, momentum, energy), and Fourier heat-equation derivation.",
          heroActionLinks: [
            {
              label: "See Vector Calculus & Integral Theorem Formulas",
              href: "/formulas/vector-calculus",
              description: "Gauss Divergence Theorem, spherical/cylindrical div & conservation laws",
            },
          ],
          heroIntro: {
            questionToAsk:
              "Why does adding up outward flow piercing every face of a closed 3D shell $\\partial E$ equal integrating local expansion $\\nabla\\cdot\\mathbf{F}$ throughout the interior solid $E$?",
            briefExplanation: [
              "Imagine packing solid $E$ with millions of tiny cubes. Any fluid leaving the right wall of one interior cube enters the left wall of its neighbor with opposite outward normal sign, so every internal face cancels identically. Only the outer skin $\\partial E$ survives, proving $\\oiint_{\\partial E}\\mathbf{F}\\cdot\\hat{\\mathbf{n}}\\,dS = \\iiint_E (\\nabla\\cdot\\mathbf{F})\\,dV$.",
              "Whenever $\\mathbf{F}$ is $C^1$ throughout solid $E$, net outward flux equals total sources minus sinks inside $E$. If an enclosed inverse-square point charge $\\mathbf{r}/\\|\\mathbf{r}\\|^3$ sits inside $E$, $\\nabla\\cdot\\mathbf{F} = 0$ everywhere away from $\\mathbf{0}$ yet outward flux equals $4\\pi$ regardless of whether $\\partial E$ is a cube, sphere, or cylinder!",
            ],
          },
          pedagogicalRhythm: {
            question:
              "How do 6 cube faces, a sphere shell, and a closed cylinder (top + bottom + lateral wall) balance interior divergence sources and sinks?",
            labInteraction:
              "Switch between Cube, Sphere, and Closed Cylinder control volumes in Lab 3.3.7b to inspect face/cap flux budgets against ∭_E (∇·F) dV, then load the Point Charge (r/r³) singularity trap.",
            symbolicFormalizationLatex:
              "\\oiint_{\\partial E}\\mathbf{F}\\cdot\\hat{\\mathbf{n}}\\,dS = \\iiint_E (\\nabla\\cdot\\mathbf{F})\\,dV",
            edgeCasesAndBridge:
              "This completes Volume III (Multivariable & Vector Calculus)! The integral theorems and singularities studied here carry directly into complex contour integration and the Residue Theorem in Volume V.",
          },
          labs: [
            {
              id: "lab-3-3-7b",
              slug: "divergence-theorem-control-volumes",
              title: "Gauss's Divergence Cube, Sphere & Cylinder Flux Budget Lab",
              componentKey: "DivergenceTheoremLab",
              summary:
                "Verify boundary outward flux against interior divergence across Cube (6 faces), Sphere, and Closed Cylinder (caps + wall), plus inverse-square origin singularity traps.",
              formulaLatex:
                "\\oiint_{\\partial E}\\mathbf{F}\\cdot\\hat{\\mathbf{n}}\\,dS = \\iiint_E (\\nabla\\cdot\\mathbf{F})\\,dV",
              dimensionBadge: "3D",
            },
          ],
        },
      ],
    },
  ],
};
