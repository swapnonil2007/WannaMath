import { VolumeMetadata } from "./types";

export const VOL5_TRANSFORMS_COMPLEX: VolumeMetadata = {
  id: "vol-5",
  volumeNumber: "V",
  slug: "transforms-complex-analysis",
  title: "Transforms & Complex Analysis",
  shortTitle: "Transforms & Complex",
  accentToken: "--math-bound-lower",
  accentHex: "#D5658B",
  description:
    "Complex analytic geometry and frequency-domain engineering: conformal mappings, Cauchy-Riemann orthogonality, contour residue integration, Laplace s-plane pole-zero surfaces, and Fourier harmonic analysis.",
  engineeringApplications: [
    "Control Theory Transfer Functions & s-Plane Root Stability",
    "Digital Signal Processing (DSP) & Spectral Filtering",
    "2D Airfoil Potential Flow via Joukowski Conformal Mapping",
    "Impedance Networks, Phasors & Diffraction Integrals",
  ],
  modules: [
    {
      id: "mod-5-1",
      slug: "complex-functions-conformal",
      numberLabel: "5.1",
      title: "Complex Numbers & Conformal Mappings",
      description:
        "Euler's formula phasors, complex mappings w = f(z), Cauchy-Riemann local angle preservation, and harmonic conjugates.",
      accentHex: "#D5658B",
      chapters: [
        {
          id: "5.1.1",
          slug: "euler-formula-complex-plane",
          title: "Complex Plane, Euler's Formula & Phasor Geometry",
          subtitle:
            "See multiplication by $r e^{i\\theta}$ as simultaneous radial scaling and rotation in the Argand plane.",
          status: "published",
          estimatedMinutes: 25,
          prerequisites: ["1.4.2"],
          dimensionBadge: "2D + 3D",
          accentHex: "#D5658B",
          heroIntro: {
            questionToAsk:
              "Why does imaginary exponentiation $e^{i\\theta}$ turn multiplication into pure rotation—and how does a single complex spiral generate sine and cosine waves together?",
            briefExplanation: [
              "Writing complex numbers in polar form $z = r e^{i\\theta} = r(\\cos\\theta + i\\sin\\theta)$ via Euler's formula makes complex multiplication effortlessly geometric: radii multiply ($r_1 r_2$) while phase angles add ($\\theta_1 + \\theta_2$).",
              "Letting amplitude decay or grow through $s = \\sigma + i\\omega$ produces the 3D exponential helix $e^{(\\sigma + i\\omega)t}$, whose real and imaginary projections trace damped oscillations across signals and circuits.",
            ],
          },
          heroActionLinks: [
            {
              label: "Complex Analysis Formula Sheet",
              href: "/formulas/complex-analysis",
            },
          ],
          engineeringContext:
            "AC impedance phasor networks, quadrature RF I/Q modulation, quantum probability-amplitude phase evolution, and damping/oscillation envelopes.",
          pedagogicalRhythm: {
            question:
              "Why does imaginary exponentiation $e^{i\\omega t}$ produce circles and waves instead of blowing up like $e^{\\sigma t}$—and what does multiplying complex numbers look like geometrically?",
            labInteraction:
              "Play or scrub the 3D helix $z(t) = A e^{(\\sigma+i\\omega)t}$ to see cosine and sine walls cast by a single rotating vector, then toggle Multiply $z_1 \\cdot z_2$ in the 2D Argand plane.",
            symbolicFormalizationLatex:
              "e^{(\\sigma + i\\omega)t} = e^{\\sigma t}(\\color{#8D9FCE}{\\cos\\omega t} + i\\,\\color{#96B898}{\\sin\\omega t}), \\qquad z_1 z_2 = r_1 r_2 e^{i(\\theta_1 + \\theta_2)}",
            edgeCasesAndBridge:
              "Setting σ = 0 confines the spiral onto a constant cylinder; negative σ decays inward toward stability. Next, letting the full 2D plane transform under w = f(z) introduces Analyticity & Harmonic Conjugates in Chapter 5.1.2.",
          },
          keyEquationsLatex: [
            "e^{i\\theta} = \\cos\\theta + i\\sin\\theta",
            "z_1 z_2 = r_1 r_2 e^{i(\\theta_1 + \\theta_2)}",
          ],
          labs: [
            {
              id: "lab-5-1-1a",
              slug: "euler-helix-phasor",
              title: "3D Complex Exponential Helix (t, Re, Im) & Phasor Lab",
              componentKey: "EulerHelixPhasorLab",
              summary:
                "Project the 3D helix $e^{i\\omega t}$ onto real $\\cos(\\omega t)$ and imaginary $\\sin(\\omega t)$ walls.",
              formulaLatex: "e^{(\\sigma + i\\omega)t} = e^{\\sigma t}(\\cos\\omega t + i\\sin\\omega t)",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
        {
          id: "5.1.2",
          slug: "cauchy-riemann-conformal",
          title: "Complex Limits, Analyticity, Cauchy-Riemann & Harmonic Conjugates",
          subtitle:
            "Test directional complex limits, verify Cauchy–Riemann equations, build harmonic conjugates via Milne–Thomson, and morph conformal grids.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["3.2.4", "5.1.1"],
          dimensionBadge: "Dual 2D",
          accentHex: "#D5658B",
          heroIntro: {
            questionToAsk:
              "Why is complex differentiability dramatically stricter than real 2D differentiability—and how do the Cauchy–Riemann equations lock harmonic flows and angles together?",
            briefExplanation: [
              "Because $\\Delta z \\to 0$ can approach $z_0$ from all $360^\\circ$ directions in $\\mathbb{C}$, the limit $\\lim_{\\Delta z\\to 0}\\frac{f(z_0+\\Delta z)-f(z_0)}{\\Delta z}$ agrees across every ray only when $u_x = v_y$ and $u_y = -v_x$ (the Cauchy–Riemann equations).",
              "Being differentiable across an entire open disk makes $f(z)$ analytic: automatically guaranteeing both $u$ and $v$ solve Laplace's equation ($\\nabla^2 u = \\nabla^2 v = 0$), form orthogonal equipotential/streamline families, and preserve $90^\\circ$ grid angles wherever $f'(z) \\neq 0$.",
            ],
          },
          heroActionLinks: [
            {
              label: "Complex Analysis Formula Sheet",
              href: "/formulas/complex-analysis",
            },
          ],
          engineeringContext:
            "Joukowski airfoil aerodynamics, electrostatic Laplace boundary-value mapping, 2D incompressible potential flow streamlines, and microwave waveguide design.",
          pedagogicalRhythm: {
            question:
              "Out of all smooth 2D coordinate maps (u(x,y), v(x,y)), what extraordinary algebraic symmetry makes a function complex-differentiable, harmonic, and angle-preserving all at once?",
            labInteraction:
              "First test directional rays and harmonic conjugate grids in Lab 5.1.2A, then morph conformal maps $z^2$, $e^z$, $1/z$, and Joukowski Airfoil in Lab 5.1.2B.",
            symbolicFormalizationLatex:
              "\\frac{\\partial u}{\\partial x} = \\frac{\\partial v}{\\partial y}, \\qquad \\frac{\\partial u}{\\partial y} = -\\frac{\\partial v}{\\partial x} \\;\\Longrightarrow\\; \\nabla^2 u = 0,\\; \\nabla u \\cdot \\nabla v = 0",
            edgeCasesAndBridge:
              "Pointwise differentiability at z = 0 alone (like |z|²) is NOT enough for analyticity—differentiability must hold on an open disk! Module 5.2 next builds complex line and contour integration.",
          },
          keyEquationsLatex: [
            "f(x+iy) = u(x,y) + i\\,v(x,y)",
            "\\frac{\\partial u}{\\partial x} = \\frac{\\partial v}{\\partial y}, \\qquad \\frac{\\partial u}{\\partial y} = -\\frac{\\partial v}{\\partial x}",
          ],
          labs: [
            {
              id: "lab-5-1-2a",
              slug: "complex-limit-harmonic",
              title: "Directional Complex Limits, Analyticity & Milne–Thomson Lab",
              componentKey: "ComplexLimitHarmonicLab",
              summary:
                "Compare ray-dependent quotients (|z|², z̄, z̄/z) against analytic z² and plot orthogonal harmonic conjugates.",
              formulaLatex: "\\nabla^2 u = 0, \\quad f'(z) = \\phi_1(z, 0) - i\\phi_2(z, 0)",
              dimensionBadge: "Dual 2D",
            },
            {
              id: "lab-5-1-2b",
              slug: "conformal-grid-morpher",
              title: "Conformal Mapping Grid Morpher ($z^2, e^z, 1/z$, Joukowski)",
              componentKey: "ConformalMappingLab",
              summary:
                "Verify 90° angle preservation between level curves of u(x,y) and v(x,y).",
              formulaLatex: "f'(z) = u_x + i v_x \\ne 0",
              dimensionBadge: "Dual 2D",
            },
          ],
        },
      ],
    },
    {
      id: "mod-5-2",
      slug: "contour-integration",
      numberLabel: "5.2",
      title: "Contour Integration, Laurent Series & Residues",
      description:
        "Complex line integrals $\\int_\\gamma f(z)\\,dz$ & path independence, Cauchy's Integral Theorem & $n$-th derivatives, Taylor/Laurent annular series, and Residue evaluation of real integrals.",
      accentHex: "#B95869",
      chapters: [
        {
          id: "5.2.1",
          slug: "complex-line-integrals-path-independence",
          title: "Complex Line Integrals, Path Independence & ML-Bound",
          subtitle:
            "Compare open paths $\\gamma_1, \\gamma_2, \\gamma_3$ from $z_A$ to $z_B$ to see why analytic integrands depend only on endpoints while $\\bar{z}$ depends on route.",
          status: "published",
          estimatedMinutes: 25,
          prerequisites: ["3.3.4", "5.1.2"],
          dimensionBadge: "2D",
          accentHex: "#8D9FCE",
          heroIntro: {
            questionToAsk:
              "When does an integral $\\int_\\gamma f(z)\\,dz$ along a curve in $\\mathbb{C}$ depend ONLY on its endpoints $z_A$ and $z_B$—and how do we bound its maximum possible size?",
            briefExplanation: [
              "Parametrizing $\\gamma(t) = x(t) + i y(t)$ turns complex contour integration into paired real work/flux integrals bounded universally by the ML-inequality $|\\int_\\gamma f\\,dz| \\le M \\cdot L(\\gamma)$.",
              "Whenever $f$ has a complex antiderivative $F'(z)=f(z)$ on domain $D$ (guaranteed if $f$ is analytic on a simply connected domain), $\\int_\\gamma f\\,dz = F(z_B) - F(z_A)$ stays path-independent — collapsing dramatically for non-analytic maps like $\\bar{z}$.",
            ],
          },
          heroActionLinks: [
            {
              label: "Complex Analysis Formula Sheet",
              href: "/formulas/complex-analysis",
            },
          ],
          engineeringContext:
            "Electromagnetic complex potential drops, 2D vortex-free aerodynamic circulation, and large-arc decay estimates via the ML-inequality.",
          pedagogicalRhythm: {
            question:
              "Why do three completely different routes from $z_A$ to $z_B$ give identical answers for $z^2$, $e^z$, and $\\cos(z)$, yet diverge for $\\bar{z}$ and $|z|^2$?",
            labInteraction:
              "Reposition endpoints $z_A$ and $z_B$ on the complex plane and inspect live integrals, arc lengths, and ML-bounds across straight, parabolic, and L-corner routes.",
            symbolicFormalizationLatex:
              "\\int_{z_A}^{z_B} f(z)\\,dz = F(z_B) - F(z_A), \\qquad \\left|\\int_\\gamma f(z)\\,dz\\right| \\le M\\,L",
            edgeCasesAndBridge:
              "Closing two distinct paths into a single loop proves path independence is equivalent to ∮_C f(z) dz = 0 — unlocking Cauchy's Integral Theorem & Formula in Chapter 5.2.2.",
          },
          keyEquationsLatex: [
            "\\int_\\gamma f(z)\\,dz = \\int_a^b f(z(t))\\,z'(t)\\,dt",
            "\\left|\\int_\\gamma f(z)\\,dz\\right| \\le M\\,L",
          ],
          labs: [
            {
              id: "lab-5-2-1a",
              slug: "complex-line-integrals-path",
              title: "Complex Line Integrals, Path Independence & ML-Inequality Lab",
              componentKey: "ComplexLineIntegralPathLab",
              summary:
                "Compare straight, parabolic, and polygonal integrals across analytic vs. non-analytic functions.",
              formulaLatex: "\\int_\\gamma f(z)\\,dz = F(z_B) - F(z_A)",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "5.2.2",
          slug: "cauchy-integral-formula",
          title: "Cauchy's Integral Theorem, Integral Formula & Derivatives",
          subtitle:
            "Deform closed contours C in the z-plane to see why ∮ f(z) dz = 0 in analytic domains, recover f(z₀), and compute n-th derivatives from boundary loops.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["3.3.5", "5.2.1"],
          dimensionBadge: "2D",
          accentHex: "#B95869",
          heroIntro: {
            questionToAsk:
              "Why can you stretch a closed contour $C$ freely without changing $\\oint_C f(z)\\,dz$—and how can boundary values alone recover any analytic function's exact interior values and derivatives?",
            briefExplanation: [
              "When $f$ is analytic across a simply connected region, the Cauchy–Riemann equations zero out both real and imaginary circulation around every loop, yielding $\\oint_C f(z)\\,dz = 0$ (Cauchy–Goursat Theorem).",
              "Puncturing a pole at $z_0$ produces a universal topological jump of $2\\pi i\\,f(z_0)$, enabling Cauchy's Integral Formula and its $n$-th derivative integrals $f^{(n)}(z_0) = \\frac{n!}{2\\pi i}\\oint_C \\frac{f(z)}{(z-z_0)^{n+1}}\\,dz$.",
            ],
          },
          heroActionLinks: [
            {
              label: "Complex Analysis Formula Sheet",
              href: "/formulas/complex-analysis",
            },
          ],
          engineeringContext:
            "Nyquist stability criterion encirclement counts in feedback control, electromagnetic Biot–Savart complex potentials, and Liouville / Fundamental Theorem of Algebra proofs.",
          pedagogicalRhythm: {
            question:
              "Why can you stretch and wiggle a closed contour C arbitrarily in the complex plane without changing ∮ f(z) dz—unless the loop crosses a singularity?",
            labInteraction:
              "Drag contour $C$ across poles, test Cauchy derivative orders $n = 0, 1, 2$, and watch the numerical loop integral jump cleanly in multiples of $2\\pi i\\,f^{(n)}(z_0)/n!$.",
            symbolicFormalizationLatex:
              "\\oint_{C} f(z)\\,dz = 0 \\;\\text{(analytic inside }C\\text{)}, \\qquad f^{(n)}(z_0) = \\frac{n!}{2\\pi i}\\oint_{C} \\frac{f(z)}{(z - z_0)^{n+1}}\\,dz",
            edgeCasesAndBridge:
              "Because an analytic function is infinitely differentiable inside every pole-free disk, it admits exact Taylor disks and Laurent annular expansions in Chapter 5.2.3.",
          },
          keyEquationsLatex: [
            "\\oint_{C} f(z)\\,dz = 0, \\qquad f^{(n)}(z_0) = \\frac{n!}{2\\pi i}\\oint_{C} \\frac{f(z)}{(z - z_0)^{n+1}}\\,dz",
          ],
          labs: [
            {
              id: "lab-5-2-2a",
              slug: "cauchy-contour-winding",
              title: "Interactive Contour Winding & Cauchy Integral Inspector",
              componentKey: "CauchyContourLab",
              summary:
                "Drag contour C across singularities and verify Cauchy's Integral Formula & n-th derivatives.",
              formulaLatex: "\\oint_C \\frac{f(z)}{(z - z_0)^{n+1}}\\,dz = \\frac{2\\pi i}{n!}f^{(n)}(z_0)",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "5.2.3",
          slug: "singularities-taylor-laurent-series",
          title: "Singularities, Taylor Series & Laurent Annular Expansions",
          subtitle:
            "Classify removable, pole, and essential singularities, and expand rational functions across distinct concentric Taylor disks and Laurent annuli.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["1.4.2", "5.2.2"],
          relatedChapters: ["1.2.4", "3.1.5"],
          dimensionBadge: "2D",
          accentHex: "#029091",
          heroIntro: {
            questionToAsk:
              "Why does the exact same function require different positive- and negative-power expansions in concentric rings around a singularity—and what separates a pole from an essential singularity?",
            briefExplanation: [
              "Inside any pole-free disk $|z - z_0| < R$, analytic functions expand in pure positive powers (Taylor series). Across an annulus $r < |z - z_0| < R$ wrapping singularities inside $|z-z_0|\\le r$, a two-sided Laurent series adds negative powers $(z - z_0)^{-n}$ (its principal part).",
              "Counting nonzero negative-power terms classifies isolated singularities completely: $0$ terms means Removable ($\\sin z/z$), finitely many ($m$) means a Pole of order $m$ ($e^z/z^2$), and infinitely many means an Essential Singularity ($e^{1/z}$).",
            ],
          },
          heroActionLinks: [
            {
              label: "Complex Analysis Formula Sheet",
              href: "/formulas/complex-analysis",
            },
          ],
          engineeringContext:
            "Digital filter stability shells (Z-transform Laurent ROC), asymptotic multipole potential expansions, and transfer-function partial-fraction synthesis.",
          pedagogicalRhythm: {
            question:
              "Why do $1/((z-1)(z-2))$ expansions jump completely across $|z|<1$, $1<|z|<2$, and $|z|>2$ — and how wild does $e^{1/z}$ get near $z = 0$?",
            labInteraction:
              "Click anywhere on the complex plane to test convergence inside/outside Taylor disks and Laurent annuli, then classify $\\sin(z)/z$, $e^z/z^2$, and $e^{1/z}$.",
            symbolicFormalizationLatex:
              "f(z) = \\sum_{n=0}^{\\infty} a_n(z-z_0)^n + \\sum_{n=1}^{\\infty} \\frac{b_n}{(z-z_0)^n}",
            edgeCasesAndBridge:
              "Out of the entire Laurent series, the single coefficient b₁ = a₋₁ multiplies 1/(z − z₀) to survive contour integration — powering Chapter 5.2.4's Residue Theorem.",
          },
          keyEquationsLatex: [
            "f(z) = \\sum_{n=0}^{\\infty} a_n(z-z_0)^n + \\sum_{n=1}^{\\infty} b_n(z-z_0)^{-n}",
          ],
          labs: [
            {
              id: "lab-5-2-3a",
              slug: "taylor-laurent-annulus",
              title: "Taylor Disks, Multi-Region Laurent Annuli & Singularity Classifier",
              componentKey: "TaylorLaurentAnnulusLab",
              summary:
                "Compare concentric series convergence regions and inspect removable, pole, and essential singularities.",
              formulaLatex: "\\operatorname{Res}(f, z_0) = b_1 = a_{-1}",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "5.2.4",
          slug: "poles-residue-theorem",
          title: "Residue Theorem & Evaluation of Real Integrals",
          subtitle:
            "Sum local residues at enclosed poles inside a contour to evaluate real trigonometric, rational, and Fourier integrals effortlessly.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["5.2.3"],
          dimensionBadge: "2D + 3D",
          accentHex: "#B95869",
          heroIntro: {
            questionToAsk:
              "Why does only a single $(z - z_0)^{-1}$ Laurent coefficient survive closed-contour integration—and how does closing real lines or unit circles solve tough real integrals algebraically?",
            briefExplanation: [
              "Around every isolated singularity inside loop $C$, positive powers and $(z - z_0)^{-m}$ ($m \\ge 2$) possess antiderivatives and integrate to zero, leaving ONLY $2\\pi i \\cdot a_{-1} = 2\\pi i\\operatorname{Res}(f, z_k)$ per enclosed pole.",
              "Closing a real-axis definite integral with an upper-half-plane semicircle (or converting $\\theta \\in [0, 2\\pi]$ to the unit circle $|z|=1$) turns classical trigonometric and Fourier integrals into quick residue sums.",
            ],
          },
          heroActionLinks: [
            {
              label: "Complex Analysis Formula Sheet",
              href: "/formulas/complex-analysis",
            },
          ],
          engineeringContext:
            "Inverse Laplace Bromwich integration, quantum scattering amplitude poles, improper Fourier transform integrals, and trigonometric real definite integrals.",
          pedagogicalRhythm: {
            question:
              "How can a single coefficient a₋₁ in the Laurent expansion around each pole collapse an entire boundary integral ∮ f(z) dz—and even solve real improper integrals ∫_{-∞}^∞ f(x) dx?",
            labInteraction:
              "Orbit the 3D pole-chimney landscape |f(z)| while repositioning the 2D contour or toggling the Upper-Half-Plane semicircle to sum enclosed Laurent residues.",
            symbolicFormalizationLatex:
              "\\oint_{C} f(z)\\,dz = 2\\pi i \\sum_{z_k \\in \\operatorname{int}(C)} \\operatorname{Res}(f, z_k), \\qquad \\operatorname{Res}\\!\\left(f, z_0\\right) = a_{-1}",
            edgeCasesAndBridge:
              "For higher-order poles of order $m$, pure $1/(z-z_0)^m$ loops integrate to $0$ unless lower-order terms exist via derivatives of $(z-z_0)^m f(z)$. Module 5.3 applies these poles directly to Laplace Transforms.",
          },
          keyEquationsLatex: [
            "\\oint_{C} f(z)\\,dz = 2\\pi i \\sum_{k} \\operatorname{Res}(f, z_k)",
          ],
          labs: [
            {
              id: "lab-5-2-4a",
              slug: "residue-pole-summation",
              title: "Complex Modulus Pole Surface |f(z)| & Residue Summing Lab",
              componentKey: "ResidueTheoremLab",
              summary:
                "Inspect 3D pole chimneys |f(z)| and enclose subsets of poles with contour C.",
              formulaLatex: "\\operatorname{Res}(f, z_0) = a_{-1}",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
      ],
    },
    {
      id: "mod-5-3",
      slug: "laplace-transforms",
      numberLabel: "5.3",
      title: "Laplace Transforms & s-Plane Poles/Zeros",
      description:
        "Complex frequency s = σ + iω, 3D transfer function magnitude surfaces |F(s)|, Regions of Convergence, and impulse/step dynamics.",
      accentHex: "#029091",
      chapters: [
        {
          id: "5.3.1",
          slug: "s-plane-poles-zeros",
          title: "The s-Plane Surface, Poles/Zeros & Region of Convergence",
          subtitle:
            "Slice the 3D surface |F(σ + iω)| along the imaginary axis σ = 0 to reveal how nearby poles sculpt the frequency response.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["4.2.1", "5.1.1"],
          dimensionBadge: "2D + 3D",
          accentHex: "#029091",
          heroIntro: {
            questionToAsk:
              "How do pole and zero locations in the complex $s$-plane simultaneously predict exponential stability in time and resonant peaks across frequency?",
            briefExplanation: [
              "Replacing $i\\omega$ with complex frequency $s = \\sigma + i\\omega$ adds an adjustable damping veil $e^{-\\sigma t}$ so growing signals still converge inside a vertical half-plane Region of Convergence (ROC).",
              "Visualizing $|H(s)|$ as a 3D tent anchored by poles ($\\infty$ peaks) and pinned down by zeros ($0$ valleys) reveals Bode frequency response directly as the cross-sectional ridge sliced along $\\sigma = 0$.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Laplace & Fourier Formulas",
              href: "/formulas/laplace-fourier-transforms",
            },
          ],
          engineeringContext:
            "PID flight control root-locus tuning, analog/IIR Butterworth and Chebyshev filter synthesis, MEMS accelerometer damping, and RLC impedance analysis.",
          pedagogicalRhythm: {
            question:
              "Where does the Bode frequency-response curve |H(iω)| come from geometrically—and why does a single pole crossing Re(s) > 0 destabilize an LTI system?",
            labInteraction:
              "Click anywhere on the 2D s-plane to drag conjugate poles σ_p ± iω_p and toggle a real zero while watching the 3D |H(s)| tent, its gold σ = 0 Bode ridge, ROC shading, and h(t) morph instantaneously.",
            symbolicFormalizationLatex:
              "F(s) = \\mathcal{L}\\{f(t)\\} = \\int_{0}^{\\infty} f(t)e^{-(\\sigma + i\\omega)t}\\,dt, \\qquad \\text{Stable} \\iff \\text{ROC} \\supset i\\omega",
            edgeCasesAndBridge:
              "Pulling σ_p → 0⁻ causes a needle-sharp resonant spike on the jω slice; pushing σ_p > 0 excludes the imaginary axis from the ROC so h(t) blows up. Next, Chapter 5.3.2 reveals why multiplying H(s)X(s) equals time-domain convolution.",
          },
          keyEquationsLatex: [
            "F(s) = \\mathcal{L}\\{f(t)\\} = \\int_{0}^{\\infty} f(t)e^{-st}\\,dt, \\qquad s = \\sigma + i\\omega",
          ],
          labs: [
            {
              id: "lab-5-3-1a",
              slug: "s-plane-3d-pole-tent",
              title: "3D s-Plane Pole-Zero Tent Surface & jω Bode Slicer",
              componentKey: "LaplaceSPlane3DLab",
              summary:
                "Drag poles (×) and zeros (○) in the s-plane and inspect 3D |F(s)|, step response, and Bode plot.",
              formulaLatex: "H(s) = K\\frac{\\prod (s - z_i)}{\\prod (s - p_j)}",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
        {
          id: "5.3.2",
          slug: "impulse-response-convolution",
          title: "Impulse Response, Step Response & Convolution Integral",
          subtitle:
            "Slide flipped kernel h(t - τ) across input x(τ) to visualize the convolution integral (x * h)(t) step by step.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["5.3.1"],
          relatedChapters: ["S.7.2"],
          dimensionBadge: "2D",
          accentHex: "#8D9FCE",
          heroIntro: {
            questionToAsk:
              "Why does sliding a time-reversed filter kernel $h(t - \\tau)$ across input $x(\\tau)$ predict every LTI system output—and collapse to simple multiplication $X(s)H(s)$ in Laplace space?",
            briefExplanation: [
              "Treating an input signal as a dense train of weighted impulses at times $\\tau$ causes a linear, time-invariant system to sum delayed impulse responses $x(\\tau)\\,h(t - \\tau)\\,d\\tau$ at present time $t$.",
              "Reversing $h(\\tau) \\mapsto h(t - \\tau)$ aligns fresh inputs with the start of the impulse response; Laplace transforming turns that entire integral into algebraic multiplication $Y(s) = X(s)H(s)$.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Laplace & Fourier Formulas",
              href: "/formulas/laplace-fourier-transforms",
            },
          ],
          engineeringContext:
            "Audio room-impulse reverb, camera Gaussian optical blur, matched radar pulse detection, and LTI circuit zero-state transient response.",
          pedagogicalRhythm: {
            question:
              "Why do we flip the impulse kernel backward in dummy time τ and slide it past t to compute the causal output of a linear time-invariant filter?",
            labInteraction:
              "Animate or scrub evaluation time t to watch h(t − τ) sweep over x(τ), shade their instantaneous product overlap, and accumulate the output waveform y(t).",
            symbolicFormalizationLatex:
              "(x * h)(t) = \\int_{0}^{t} x(\\tau)\\,h(t - \\tau)\\,d\\tau \\;\\longleftrightarrow\\; Y(s) = X(s)H(s)",
            edgeCasesAndBridge:
              "When an input sharp step enters a first-order RC exponential kernel, corners smooth out cleanly into $1 - e^{-at}$. Module 5.4 specializes this Laplace $j\\omega$-axis slice into Fourier Series & Transforms.",
          },
          keyEquationsLatex: [
            "(x * h)(t) = \\int_{0}^{t} x(\\tau)\\,h(t - \\tau)\\,d\\tau \\;\\longleftrightarrow\\; X(s)H(s)",
          ],
          labs: [
            {
              id: "lab-5-3-2a",
              slug: "convolution-flip-slide",
              title: "Interactive Flip-and-Slide Convolution Accumulator",
              componentKey: "ConvolutionFlipSlideLab",
              summary:
                "Scrub time t to watch overlap area ∫ x(τ)h(t-τ) dτ trace the output waveform.",
              formulaLatex: "y(t) = \\int_0^t x(\\tau)h(t-\\tau)\\,d\\tau",
              dimensionBadge: "2D",
            },
          ],
        },
      ],
    },
    {
      id: "mod-5-4",
      slug: "fourier-analysis",
      numberLabel: "5.4",
      title: "Fourier Series & Fourier Transforms",
      description:
        "Orthogonal harmonic synthesis, Gibbs overshoot at discontinuities, and continuous time-frequency duality.",
      accentHex: "#96B898",
      chapters: [
        {
          id: "5.4.1",
          slug: "fourier-series-gibbs",
          title: "Orthogonal Harmonics, Epicycles & Gibbs Phenomenon",
          subtitle:
            "Build square, sawtooth, and triangle waves from N sinusoids and inspect the 9% Gibbs overshoot near jump discontinuities.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["1.3.1", "5.1.1"],
          relatedChapters: ["4.4.1", "4.4.2"],
          dimensionBadge: "2D",
          accentHex: "#96B898",
          heroIntro: {
            questionToAsk:
              "How can smooth sine waves stack to build sharp square corners—and why does a stubborn ~9% ringing spike survive near jump edges no matter how many harmonics you add?",
            briefExplanation: [
              "Distinct harmonics $\\{\\cos(n\\omega_0 t), \\sin(n\\omega_0 t)\\}$ are mutually orthogonal under definite integration over one period, letting each Fourier coefficient project independently like vector components.",
              "At any jump discontinuity, partial sums squeeze oscillations inward without losing peak height (~8.95% Gibbs overshoot), whereas smooth continuous waves like triangles converge uniformly with rapid $O(1/n^2)$ decay.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Laplace & Fourier Formulas",
              href: "/formulas/laplace-fourier-transforms",
            },
          ],
          engineeringContext:
            "Digital audio harmonic synthesis, JPEG/MP3 spectral compression, JPEG blocking ringing artifacts, and structural harmonic resonance balancing.",
          pedagogicalRhythm: {
            question:
              "Why do sine and cosine harmonics form perpendicular basis axes for periodic signals—and why does a ~9% Gibbs spike refuse to vanish near sudden jumps?",
            labInteraction:
              "Scrub harmonic count N ∈ [1, 45] across Square, Sawtooth, Triangle, and 25% Duty Pulse waveforms while spinning the rotating epicycle chain.",
            symbolicFormalizationLatex:
              "f(t) \\sim \\frac{a_0}{2} + \\sum_{n=1}^{N} \\big(a_n\\cos(n\\omega_0 t) + b_n\\sin(n\\omega_0 t)\\big), \\qquad \\|f\\|_2^2 = \\text{Parseval}",
            edgeCasesAndBridge:
              "Notice that continuous Triangle waves decay at O(1/n²) with zero Gibbs overshoot, whereas jump-discontinuous Square waves decay at O(1/n) and lock at ~8.95% peak overshoot. Chapter 5.4.2 opens the period T → ∞ to reach the continuous Fourier Transform.",
          },
          keyEquationsLatex: [
            "f(t) \\sim \\frac{a_0}{2} + \\sum_{n=1}^{N} \\big(a_n\\cos(n\\omega_0 t) + b_n\\sin(n\\omega_0 t)\\big)",
          ],
          labs: [
            {
              id: "lab-5-4-1a",
              slug: "fourier-harmonic-synthesizer",
              title: "Fourier Harmonic Synthesizer, Spectrum & Gibbs Inspector",
              componentKey: "FourierSeriesGibbsLab",
              summary:
                "Scrub harmonic count N ∈ [1, 50] and inspect orthogonal inner-product coefficients.",
              formulaLatex: "c_n = \\frac{1}{T}\\int_0^T f(t)e^{-in\\omega_0 t}\\,dt",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "5.4.2",
          slug: "fourier-transform-spectra",
          title: "Continuous Fourier Transform & Time-Frequency Uncertainty",
          subtitle:
            "Wrap signal f(t) around the origin in the complex plane at winding frequency ω to see why narrow pulses have wide spectra.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["5.4.1"],
          relatedChapters: ["S.3.2"],
          dimensionBadge: "Dual 2D",
          accentHex: "#96B898",
          heroIntro: {
            questionToAsk:
              "How does wrapping a time waveform $f(t)$ around the complex origin detect pure frequencies—and why does compressing a pulse in time automatically widen its frequency spectrum?",
            briefExplanation: [
              "Integrating $f(t)e^{-i\\omega t}$ winds the signal around $0 \\in \\mathbb{C}$ at angular rate $\\omega$: off-resonance tones balance symmetrically near zero, whereas a matching frequency pulls the centroid cleanly outward to expose $\\hat{f}(\\omega)$.",
              "Compressing a pulse by factor $a$ stretches frequency scale inversely by $1/a$, enforcing the universal time–bandwidth uncertainty principle $\\Delta t \\cdot \\Delta\\omega \\ge \\tfrac{1}{2}$ (uniquely minimized by Gaussians).",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Laplace & Fourier Formulas",
              href: "/formulas/laplace-fourier-transforms",
            },
          ],
          engineeringContext:
            "5G OFDM spectrum allocation, radar chirp Doppler resolution, MRI k-space image reconstruction, and quantum Heisenberg position-momentum duality.",
          pedagogicalRhythm: {
            question:
              "How does winding a continuous signal f(t) around the complex origin detect hidden frequencies—and why does squeezing a pulse narrower in time force its spectrum wider?",
            labInteraction:
              "Sweep winding frequency ω or click any peak in |f̂(ω)| to watch the winding coil's gold center of mass jump outward, then vary pulse width a to test Δt · Δω ≥ 1/2.",
            symbolicFormalizationLatex:
              "\\hat{f}(\\omega) = \\int_{-\\infty}^{\\infty} f(t)e^{-i\\omega t}\\,dt, \\qquad \\Delta t \\cdot \\Delta \\omega \\ge \\frac{1}{2}",
            edgeCasesAndBridge:
              "This completes Volume V (Transforms & Complex Analysis)! From Euler helices and Cauchy residues to Laplace s-planes and Fourier duality, time and frequency now form one unified lens.",
          },
          keyEquationsLatex: [
            "\\hat{f}(\\omega) = \\int_{-\\infty}^{\\infty} f(t)e^{-i\\omega t}\\,dt",
            "\\Delta t \\cdot \\Delta \\omega \\ge \\frac{1}{2}",
          ],
          labs: [
            {
              id: "lab-5-4-2a",
              slug: "fourier-winding-centroid",
              title: "Complex Winding Machine & Time-Bandwidth Duality Lab",
              componentKey: "FourierTransformWindingLab",
              summary:
                "Track center-of-mass of $f(t)e^{-i\\omega t}$ as winding frequency $\\omega$ sweeps.",
              formulaLatex: "\\mathcal{F}\\{f(a t)\\} = \\frac{1}{|a|}\\hat{f}\\!\\left(\\frac{\\omega}{a}\\right)",
              dimensionBadge: "Dual 2D",
            },
          ],
        },
      ],
    },
  ],
};
