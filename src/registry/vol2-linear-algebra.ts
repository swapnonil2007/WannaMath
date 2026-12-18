import { VolumeMetadata } from "./types";

export const VOL2_LINEAR_ALGEBRA: VolumeMetadata = {
  id: "vol-2",
  volumeNumber: "II",
  slug: "linear-algebra",
  title: "Linear Algebra & Space Geometry",
  shortTitle: "Linear Algebra",
  accentToken: "--math-var-y",
  accentHex: "#96B898",
  description:
    "Matrices as geometric linear transformations of 2D and 3D space: vector span, basis changes, determinants as oriented volume scaling, the four fundamental subspaces, eigensystems, and Singular Value Decomposition (SVD).",
  engineeringApplications: [
    "Robotic Manipulator Kinematics & Coordinate Frames",
    "Structural Stiffness Matrices & Modal Vibration Analysis",
    "Principal Component Analysis (PCA) & Low-Rank SVD Compression",
    "Least-Squares Sensor Fusion & State Estimation",
  ],
  modules: [
    {
      id: "mod-2-1",
      slug: "vectors-subspaces",
      numberLabel: "2.1",
      title: "Vectors, Span & The Fundamental Subspaces",
      description:
        "Linear combinations, independence, basis coordinate grids, and the orthogonal geometry of column space and nullspace.",
      accentHex: "#96B898",
      chapters: [
        {
          id: "2.1.1",
          slug: "vectors-linear-combinations",
          title: "Vectors, Linear Combinations & Span in 2D/3D",
          subtitle:
            "Sweep scalar weights c₁v₁ + c₂v₂ to see when vectors span a line, a plane, or all of ℝ³.",
          status: "published",
          estimatedMinutes: 25,
          prerequisites: [],
          dimensionBadge: "2D + 3D",
          accentHex: "#96B898",
          heroIntro: {
            questionToAsk:
              "What makes a set of vectors closed under scaling and addition—and which points can a collection $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ reach through weighted combinations?",
            briefExplanation: [
              "A vector space $V$ over the real or complex scalar field ($\\mathbb{R}$ or $\\mathbb{C}$) provides a closed arena where any linear combination $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2$ stays inside $V$, while a subspace $W \\le V$ is a subset through $\\mathbf{0}$ closed under both operations.",
              "The set of all reachable combinations $\\operatorname{span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ automatically forms the smallest subspace containing those vectors—collapsing onto a line or plane whenever one generator is redundant.",
            ],
          },
          heroActionLinks: [
            {
              label: "Vector Spaces, Systems & Inner Products Formula Sheet",
              href: "/formulas/linear-algebra-spaces-systems",
            },
          ],
          keyEquationsLatex: [
            "\\mathbf{w} = c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k",
            "\\operatorname{span}\\{\\mathbf{v}_1, \\mathbf{v}_2\\}",
          ],
          engineeringContext:
            "Robotic workspace reachability, RGB/CMYK color gamut mixing, truss force equilibrium, and state-space reachability subspaces.",
          pedagogicalRhythm: {
            question:
              "When can two or three vectors reach every point in 2D/3D space—and what geometric collapse occurs the moment one vector becomes redundant?",
            labInteraction:
              "Drag or type vector components and sweep weights c₁, c₂ (or c₃ in 3D), click any point b in 2D to solve b = c₁v₁ + c₂v₂, and test coplanar collapse in 3D.",
            symbolicFormalizationLatex:
              "\\mathbf{w} = \\color{#8D9FCE}{c_1\\mathbf{v}_1} + \\color{#96B898}{c_2\\mathbf{v}_2} \\;\\in\\; \\operatorname{span}\\{\\mathbf{v}_1,\\mathbf{v}_2\\}",
            edgeCasesAndBridge:
              "When vectors align (det = 0), span drops a dimension and only points directly on the collapsed line or plane are solvable! Independent spanning vectors form a basis in Chapter 2.1.2.",
          },
          labs: [
            {
              id: "lab-2-1-1a",
              slug: "vector-span-explorer",
              title: "2D/3D Linear Combination & Subspace Span Explorer",
              componentKey: "VectorSpanExplorerLab",
              summary:
                "Drag vectors v₁, v₂ and scalar sliders c₁, c₂ to inspect collinear collapse vs. planar span.",
              formulaLatex: "\\mathbf{b} = x_1\\mathbf{a}_1 + x_2\\mathbf{a}_2",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
        {
          id: "2.1.2",
          slug: "basis-change-of-basis",
          title: "Linear Independence, Basis & Change of Basis",
          subtitle:
            "Translate coordinates of the same physical point between standard basis (î, ĵ) and a custom oblique basis (b₁, b₂).",
          status: "published",
          estimatedMinutes: 25,
          prerequisites: ["2.1.1"],
          dimensionBadge: "2D",
          accentHex: "#96B898",
          heroIntro: {
            questionToAsk:
              "When are vectors truly free of redundancy so every point in the space has one unique coordinate address?",
            briefExplanation: [
              "Vectors $\\mathbf{v}_1, \\dots, \\mathbf{v}_n$ are linearly independent when only $c_1 = \\cdots = c_n = 0$ builds the zero vector; if they also span $V$, they form a basis of cardinality $\\dim V$, discovered systematically via pivot columns of Row Echelon Form (REF).",
              "Placing those basis columns into invertible matrix $P = [\\mathbf{b}_1 \\mid \\mathbf{b}_2]$ translates physical vectors $\\mathbf{x} = P[\\mathbf{x}]_{\\mathcal{B}}$ seamlessly between oblique grid coordinates $[\\mathbf{x}]_{\\mathcal{B}} = P^{-1}\\mathbf{x}$ and standard axes.",
            ],
          },
          heroActionLinks: [
            {
              label: "Vector Spaces, Systems & Inner Products Formula Sheet",
              href: "/formulas/linear-algebra-spaces-systems",
            },
          ],
          keyEquationsLatex: [
            "[\\mathbf{x}]_{\\mathcal{B}} = P^{-1}\\mathbf{x}",
          ],
          engineeringContext:
            "Computer graphics camera-to-world transforms, robot end-effector frames, crystallographic lattices, and Principal Component coordinate axes.",
          pedagogicalRhythm: {
            question:
              "If a physical point stays fixed in space while we tilt and stretch our coordinate grid axes, how do its numerical coordinates transform?",
            labInteraction:
              "Click either the oblique ℬ-coordinate space or physical Cartesian space overlaid with the B-lattice to watch x = P[x]_ℬ and [x]_ℬ = P⁻¹x update synchronously.",
            symbolicFormalizationLatex:
              "\\mathbf{x} = P[\\mathbf{x}]_{\\mathcal{B}}, \\qquad [\\mathbf{x}]_{\\mathcal{B}} = P^{-1}\\mathbf{x}, \\qquad P = [\\mathbf{b}_1\\mid\\mathbf{b}_2]",
            edgeCasesAndBridge:
              "If b₁ and b₂ collapse onto one line (det P = 0), P is singular and unique coordinates fail—leading to Nullspace & Column Space analysis in Chapter 2.1.3.",
          },
          labs: [
            {
              id: "lab-2-1-2a",
              slug: "change-of-basis-grid",
              title: "Dual-Grid Change of Basis Coordinate Translator",
              componentKey: "ChangeOfBasisLab",
              summary:
                "Overlay custom basis lattice B on standard Cartesian space.",
              formulaLatex: "\\mathbf{x} = P[\\mathbf{x}]_{\\mathcal{B}}",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "2.1.3",
          slug: "four-fundamental-subspaces",
          title: "The Four Fundamental Subspaces & Rank-Nullity",
          subtitle:
            "Visualize how matrix A maps Row Space bijectively to Column Space while collapsing Nullspace to the origin.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["2.1.2"],
          dimensionBadge: "2D + 3D",
          accentHex: "#96B898",
          heroIntro: {
            questionToAsk:
              "When an $m\\times n$ matrix $A$ acts on $\\mathbb{R}^n$, how many input dimensions survive into the output—and where does the lost dimension go?",
            briefExplanation: [
              "Every linear map splits its domain into the $r$-dimensional Row Space $\\mathcal{R}(A^T)$ (which maps one-to-one onto the $r$-dimensional Column Space $\\mathcal{C}(A)$) and the $(n-r)$-dimensional Nullspace $\\mathcal{N}(A)$ that collapses to $\\mathbf{0}$.",
              "Adding these dimensions always recovers the Rank–Nullity conservation law $\\operatorname{rank}(A) + \\dim\\mathcal{N}(A) = n$, which governs how many free parameters appear when solving linear systems in Chapter 2.1.4.",
            ],
          },
          heroActionLinks: [
            {
              label: "Vector Spaces, Systems & Inner Products Formula Sheet",
              href: "/formulas/linear-algebra-spaces-systems",
            },
          ],
          keyEquationsLatex: [
            "\\mathcal{R}(A^T) \\perp \\mathcal{N}(A), \\qquad \\mathcal{C}(A) \\perp \\mathcal{N}(A^T)",
            "\\operatorname{rank}(A) + \\dim \\mathcal{N}(A) = n",
          ],
          engineeringContext:
            "Underdetermined control actuator nullspaces, static structural indeterminacy vs. kinematic mechanisms, and Fredholm alternative solvability.",
          pedagogicalRhythm: {
            question:
              "Every linear map Ax decomposes both domain ℝⁿ and codomain ℝᵐ into perpendicular pairs—how does Row Space carry all information while Nullspace vanishes?",
            labInteraction:
              "Click domain vector $x$ to watch $x = x_r + x_n$ split orthogonally across Row Space and Nullspace, then slide $\\alpha$ along $N(A)$ and verify $Ax$ stays completely fixed in Column Space $C(A)$.",
            symbolicFormalizationLatex:
              "A(\\mathbf{x}_r + \\mathbf{x}_n) = A\\mathbf{x}_r + \\mathbf{0}, \\qquad \\mathcal{R}(A^T) \\xrightarrow{\\;\\sim\\;} \\mathcal{C}(A)",
            edgeCasesAndBridge:
              "When rank(A) < m, outputs outside C(A) have a non-zero Left Nullspace component—which Module 2.2 resolves via orthogonal least-squares projection.",
          },
          labs: [
            {
              id: "lab-2-1-3a",
              slug: "fundamental-subspaces-strang",
              title: "Strang's Four Fundamental Subspaces Action Diagram",
              componentKey: "FourSubspacesLab",
              summary:
                "Decompose any vector $x = x_{\\text{row}} + x_{\\text{null}}$ and watch $A(x_{\\text{row}} + x_{\\text{null}}) = Ax_{\\text{row}}$.",
              formulaLatex: "A(\\mathbf{x}_r + \\mathbf{x}_n) = A\\mathbf{x}_r + \\mathbf{0}",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
        {
          id: "2.1.4",
          slug: "linear-systems-gauss-elimination",
          title: "Linear Systems, Rank Consistency & Gauss Elimination",
          subtitle:
            "Reduce augmented matrices [A | b] to REF/RREF, apply Rouché–Capelli rank tests, and extract homogeneous vs. non-homogeneous solutions.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["2.1.2", "2.1.3"],
          relatedChapters: ["6.2.1"],
          dimensionBadge: "2D + 3D",
          accentHex: "#96B898",
          heroIntro: {
            questionToAsk:
              "How does Gauss elimination prove in one sweep whether $A\\mathbf{x} = \\mathbf{b}$ has zero, one, or infinitely many solutions?",
            briefExplanation: [
              "Elementary row operations preserve the exact solution set while converting $[A\\mid\\mathbf{b}]$ to echelon form, comparing $\\operatorname{rank}(A)$ against $\\operatorname{rank}([A\\mid\\mathbf{b}])$ to decide consistency instantaneously via the Rouché–Capelli Theorem.",
              "Every consistent solution splits cleanly into one particular vector $\\mathbf{x}_p$ plus all $n - r$ nullspace vectors satisfying the associated homogeneous equation $A\\mathbf{x} = \\mathbf{0}$.",
            ],
          },
          heroActionLinks: [
            {
              label: "Vector Spaces, Systems & Inner Products Formula Sheet",
              href: "/formulas/linear-algebra-spaces-systems",
            },
          ],
          engineeringContext:
            "Kirchhoff circuit mesh/nodal analyzers, structural truss stiffness solvers, chemical stoichiometry balancing, and CFD sparse direct elimination.",
          pedagogicalRhythm: {
            question:
              "When can row operations eliminate unknowns to pinpoint a unique solution, produce an entire nullspace family, or prove inconsistency?",
            labInteraction:
              "Edit any entry of [A | b], toggle Homogeneous (b = 0), step through REF/RREF row operations, and read pivot vs. free columns alongside rank(A) and rank([A | b]).",
            symbolicFormalizationLatex:
              "\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}]) = r \\implies \\mathbf{x} = \\mathbf{x}_p + \\sum_{k=1}^{n-r} t_k\\mathbf{v}_k",
            edgeCasesAndBridge:
              "A contradiction row [0 ... 0 | c] with c ≠ 0 bumps rank([A | b]) above rank(A) and forces empty solution set; homogeneous systems Ax = 0 never contradict and yield nontrivial rays iff r < n.",
          },
          keyEquationsLatex: [
            "\\operatorname{rank}(A) = \\operatorname{rank}\\bigl([A \\mid \\mathbf{b}]\\bigr)",
            "\\mathbf{x} = \\mathbf{x}_p + \\mathbf{x}_h \\quad (A\\mathbf{x}_h = \\mathbf{0})",
          ],
          labs: [
            {
              id: "lab-2-1-4a",
              slug: "gauss-elimination-rref",
              title: "Gaussian Elimination, REF/RREF & Rank Consistency Lab",
              componentKey: "GaussEliminationRrefLab",
              summary:
                "Step through row operations on [A | b], test homogeneous vs. non-homogeneous rank criteria, and inspect parametric solutions.",
              formulaLatex: "[A \\mid \\mathbf{b}] \\longrightarrow [R \\mid \\mathbf{d}]",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
      ],
    },
    {
      id: "mod-2-2",
      slug: "linear-transformations",
      numberLabel: "2.2",
      title: "Matrices as Linear Transformations & Determinants",
      description:
        "Shear, rotation, reflection, projection, determinants as signed area/volume scaling, and orthogonal least-squares.",
      accentHex: "#D35323",
      chapters: [
        {
          id: "2.2.1",
          slug: "matrix-transformations-2d-3d",
          title: "Matrix Multiplication as Composition of Transformations",
          subtitle:
            "Follow where the basis columns [a₁ | a₂] land to read any 2×2 or 3×3 matrix geometrically.",
          status: "published",
          estimatedMinutes: 25,
          prerequisites: ["2.1.1"],
          dimensionBadge: "2D + 3D",
          accentHex: "#D35323",
          heroIntro: {
            questionToAsk:
              "Why can every finite-dimensional linear transformation $T: V \\to W$ be captured completely inside a single rectangular grid of numbers?",
            briefExplanation: [
              "Because $T$ preserves linear combinations, knowing where basis vectors $\\mathbf{v}_1, \\dots, \\mathbf{v}_n$ land uniquely locks $T(\\mathbf{x})$ everywhere: stacking their coordinate vectors $[T(\\mathbf{v}_j)]_{\\mathcal{C}}$ forms the exact matrix representation $[T]_{\\mathcal{B}\\to\\mathcal{C}}$.",
              "Function composition $S \\circ T$ turns directly into matrix multiplication $BA$ from right to left, which is non-commutative because rotating then shearing differs from shearing then rotating.",
            ],
          },
          heroActionLinks: [
            {
              label: "Vector Spaces, Systems & Inner Products Formula Sheet",
              href: "/formulas/linear-algebra-spaces-systems",
            },
          ],
          engineeringContext:
            "Every linear neural-network layer, robot arm forward-kinematic Jacobian, finite-element stiffness stencil, and 3D graphics pipeline composes transformations by stacking matrices from right to left.",
          pedagogicalRhythm: {
            question:
              "How can we read any 2×2 matrix geometrically at a glance—and why does changing multiplication order from BA to AB land at a completely different point?",
            labInteraction:
              "Scrub the continuous homotopy I → A to deform the unit grid, inspect column landing vectors a₁ and a₂, and compare (BA)x against (AB)x side-by-side.",
            symbolicFormalizationLatex:
              "A\\mathbf{x} = \\color{#8D9FCE}{x\\,\\mathbf{a}_1} + \\color{#96B898}{y\\,\\mathbf{a}_2}, \\qquad (BA)\\mathbf{x} = B(A\\mathbf{x})",
            edgeCasesAndBridge:
              "When rank drops, grid cells collapse into lines or the origin—whose signed scaling factor is quantified by det(A) in Chapter 2.2.2.",
          },
          keyEquationsLatex: [
            "A\\mathbf{x} = x\\,\\mathbf{a}_1 + y\\,\\mathbf{a}_2",
            "(BA)\\mathbf{x} = B(A\\mathbf{x})",
          ],
          labs: [
            {
              id: "lab-2-2-1a",
              slug: "matrix-grid-homotopy",
              title: "Interactive Matrix Grid Homotopy & Composition Lab",
              componentKey: "MatrixTransformationLab",
              summary:
                "Animate the grid deformation I → A and compare (BA)x vs. (AB)x non-commutativity.",
              formulaLatex: "T(\\mathbf{x}) = A\\mathbf{x}",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "2.2.2",
          slug: "determinants-volume-scaling",
          title: "Determinants as Oriented Area & Parallelepiped Volume Scaling",
          subtitle:
            "See det(A) as the signed scaling factor of any region's area/volume and why det(A) = 0 collapses dimension.",
          status: "published",
          estimatedMinutes: 25,
          prerequisites: ["2.2.1"],
          relatedChapters: ["3.2.4", "S.7.1"],
          dimensionBadge: "2D + 3D",
          accentHex: "#D35323",
          heroIntro: {
            questionToAsk:
              "What single number tells us both how much a matrix scales area or volume and whether it flips handedness like a mirror?",
            briefExplanation: [
              "The determinant $\\det(A)$ measures the signed area or volume of the parallelogram or parallelepiped spanned by the columns of $A$: positive values keep right-handed orientation, negative values invert space through a reflection, and $\\det(A) = 0$ signals rank deficiency.",
              "Because volumes multiply when maps compose, $\\det(AB) = (\\det A)(\\det B)$ holds universally, turning row reduction into a fast $O(n^3)$ way to test invertibility and compute characteristic polynomials.",
            ],
          },
          heroActionLinks: [
            {
              label: "Eigen-Systems, Special Matrices & SVD Formula Sheet",
              href: "/formulas/linear-algebra-eigen-decompositions",
            },
          ],
          engineeringContext:
            "Jacobians in multivariable change-of-variables, finite-element mesh element quality checks, and 3D rigid-body inertia tensors all rely on det(A) to track volume distortion and orientation preservation.",
          pedagogicalRhythm: {
            question:
              "What does det(A) actually measure in 2D and 3D space—and what geometric catastrophe happens when det(A) crosses zero?",
            labInteraction:
              "Adjust column vectors in 2D or 3D to watch the unit square/cube stretch, flip inside-out across the mirror boundary (det < 0), or flatten onto a rank-deficient line/plane (det = 0).",
            symbolicFormalizationLatex:
              "\\text{Vol}(A(\\Omega)) = |\\det A|\\cdot\\text{Vol}(\\Omega), \\qquad \\det[\\mathbf{a}_1\\;\\mathbf{a}_2\\;\\mathbf{a}_3] = \\mathbf{a}_1\\cdot(\\mathbf{a}_2\\times\\mathbf{a}_3)",
            edgeCasesAndBridge:
              "When det(A) = 0 or a system is overdetermined (m > n), exact inversion fails and we project orthogonally onto C(A) via Least Squares in Chapter 2.2.3.",
          },
          keyEquationsLatex: [
            "\\text{Area}(A(S)) = |\\det A|\\cdot\\text{Area}(S)",
            "\\det[\\mathbf{a}_1\\;\\mathbf{a}_2\\;\\mathbf{a}_3] = \\mathbf{a}_1 \\cdot (\\mathbf{a}_2 \\times \\mathbf{a}_3)",
          ],
          labs: [
            {
              id: "lab-2-2-2a",
              slug: "determinant-parallelepiped-lab",
              title: "2D Parallelogram & 3D Parallelepiped Determinant Inspector",
              componentKey: "DeterminantVolumeLab",
              summary:
                "Manipulate column vectors to observe area/volume scaling, orientation flip (det < 0), and singular collapse (det = 0).",
              formulaLatex: "\\det(AB) = (\\det A)(\\det B)",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
        {
          id: "2.2.3",
          slug: "orthogonality-least-squares",
          title: "Orthogonality, Projections & Least-Squares Fitting",
          subtitle:
            "Project an unreachable vector b orthogonally onto Column Space C(A) so the residual e = b - Âx is perpendicular.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["2.1.3"],
          relatedChapters: ["S.11.1", "S.11.2"],
          dimensionBadge: "2D + 3D",
          accentHex: "#8D9FCE",
          heroIntro: {
            questionToAsk:
              "When noisy measurements make $A\\mathbf{x} = \\mathbf{b}$ inconsistent, how does orthogonality pick the unique best approximation inside $\\mathcal{C}(A)$?",
            briefExplanation: [
              "If $\\mathbf{b}$ lies outside $\\mathcal{C}(A)$, the closest point $\\mathbf{p} = A\\hat{\\mathbf{x}}$ inside $\\mathcal{C}(A)$ drops a perpendicular error vector $\\mathbf{e} = \\mathbf{b} - A\\hat{\\mathbf{x}}$ orthogonal to every column of $A$, minimizing $\\|\\mathbf{b} - A\\mathbf{x}\\|_2$.",
              "Requiring $A^T(\\mathbf{b} - A\\hat{\\mathbf{x}}) = \\mathbf{0}$ yields the symmetric normal equations $A^T A\\hat{\\mathbf{x}} = A^T\\mathbf{b}$, powered by the inner products, norms, and Cauchy–Schwarz bounds explored formally in Chapter 2.2.4.",
            ],
          },
          heroActionLinks: [
            {
              label: "Vector Spaces, Systems & Inner Products Formula Sheet",
              href: "/formulas/linear-algebra-spaces-systems",
            },
          ],
          engineeringContext:
            "Linear regression, GPS trilateration, Kalman filter measurement updates, and sensor calibration all solve overdetermined systems Ax ≈ b by dropping the shortest perpendicular from b to C(A).",
          pedagogicalRhythm: {
            question:
              "When an overdetermined data vector b lies outside the Column Space plane C(A), how do we find the unique closest vector p = A x̂ inside C(A)?",
            labInteraction:
              "Click or slide three experimental samples (tᵢ, yᵢ) in 2D data space while watching b ∈ ℝ³ cast its orthogonal shadow p = A x̂ onto C(A) in 3D.",
            symbolicFormalizationLatex:
              "\\mathbf{e} = \\mathbf{b} - A\\hat{\\mathbf{x}} \\in \\mathcal{C}(A)^\\perp = \\mathcal{N}(A^T) \\;\\Longrightarrow\\; A^T A\\,\\hat{\\mathbf{x}} = A^T\\mathbf{b}",
            edgeCasesAndBridge:
              "If all tᵢ coincide, columns become linearly dependent (AᵀA is singular) and slope d is undetermined; next, Module 2.3 reveals eigenvalues, diagonalization, and SVD.",
          },
          keyEquationsLatex: [
            "A^T A\\,\\hat{\\mathbf{x}} = A^T\\mathbf{b}",
            "P = A(A^T A)^{-1}A^T",
          ],
          labs: [
            {
              id: "lab-2-2-3a",
              slug: "least-squares-subspace-projection",
              title: "3D Subspace Orthogonal Projection & Regression Line Lab",
              componentKey: "LeastSquaresProjectionLab",
              summary:
                "Synchronize 3D column-space projection p = A x̂ with 2D least-squares data fitting.",
              formulaLatex: "\\|\\mathbf{b} - A\\hat{\\mathbf{x}}\\|_2 = \\min",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
        {
          id: "2.2.4",
          slug: "inner-products-norms-cauchy-schwarz",
          title: "Inner Products, Norms, Orthogonality & Cauchy–Schwarz",
          subtitle:
            "Explore Euclidean, weighted, and complex Hermitian inner products, L₁/L₂/L∞ norm balls, and Cauchy–Schwarz equality.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["2.1.1", "2.2.3"],
          dimensionBadge: "2D",
          accentHex: "#8D9FCE",
          heroIntro: {
            questionToAsk:
              "What turns dot products into a universal machine for measuring length, distance, and perpendicularity across both real $\\mathbb{R}^n$ and complex $\\mathbb{C}^n$ spaces?",
            briefExplanation: [
              "Any bilinear (over $\\mathbb{R}$) or sesquilinear (over $\\mathbb{C}$) positive-definite inner product $\\langle \\mathbf{u}, \\mathbf{v}\\rangle$ induces a vector norm $\\|\\mathbf{u}\\| = \\sqrt{\\langle\\mathbf{u},\\mathbf{u}\\rangle}$ and locks alignment universally through the Cauchy–Schwarz Inequality $|\\langle \\mathbf{u}, \\mathbf{v}\\rangle| \\le \\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|$.",
              "Whether weighting sensor axes unequally or introducing complex conjugate symmetry $\\langle \\mathbf{u}, \\mathbf{v}\\rangle = \\mathbf{u}^*\\mathbf{v}$, equality occurs exclusively when $\\mathbf{u}$ and $\\mathbf{v}$ are linearly dependent while $\\langle \\mathbf{u}, \\mathbf{v}\\rangle = 0$ defines generalized orthogonality.",
            ],
          },
          heroActionLinks: [
            {
              label: "Vector Spaces, Systems & Inner Products Formula Sheet",
              href: "/formulas/linear-algebra-spaces-systems",
            },
          ],
          engineeringContext:
            "Signal correlation & matched filtering, Mahalanobis weighted covariance metrics, quantum Hilbert state overlaps ⟨ψ|φ⟩, and L₁/L₂ regularization balls.",
          pedagogicalRhythm: {
            question:
              "How can two non-perpendicular arrows in standard Euclidean coordinates still be genuinely orthogonal under a weighted or complex Hermitian inner product?",
            labInteraction:
              "Switch among Euclidean ℝ², Weighted ⟨u, v⟩_W, and Hermitian ℂ² modes, toggle L₁ / L₂ / L∞ unit norm balls, and drag u or v to watch the Cauchy–Schwarz bound and orthogonality meter.",
            symbolicFormalizationLatex:
              "|\\langle \\mathbf{u}, \\mathbf{v}\\rangle| \\le \\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|, \\qquad \\langle \\mathbf{u}, \\mathbf{v}\\rangle = 0 \\implies \\|\\mathbf{u}+\\mathbf{v}\\|^2 = \\|\\mathbf{u}\\|^2 + \\|\\mathbf{v}\\|^2",
            edgeCasesAndBridge:
              "Only norms obeying the Parallelogram Law come from an inner product (L₂ does, whereas L₁ and L∞ unit diamonds/squares violate it). Complex Hermitian products directly govern Module 2.3's Hermitian & Unitary eigensystems.",
          },
          keyEquationsLatex: [
            "|\\langle \\mathbf{u}, \\mathbf{v}\\rangle| \\le \\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|",
            "\\langle \\mathbf{u}, \\mathbf{v}\\rangle_{\\mathbb{C}^n} = \\mathbf{u}^*\\mathbf{v} = \\sum_{i=1}^n \\overline{u_i}\\,v_i",
          ],
          labs: [
            {
              id: "lab-2-2-4a",
              slug: "inner-product-cauchy-schwarz",
              title: "Inner Products, Unit Norm Balls & Cauchy–Schwarz Explorer",
              componentKey: "InnerProductNormCauchySchwarzLab",
              summary:
                "Compare Euclidean, weighted, and complex Hermitian inner products, L₁/L₂/L∞ balls, and Cauchy–Schwarz equality.",
              formulaLatex: "|\\langle \\mathbf{u}, \\mathbf{v}\\rangle| \\le \\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|",
              dimensionBadge: "2D",
            },
          ],
        },
      ],
    },
    {
      id: "mod-2-3",
      slug: "eigen-systems-svd",
      numberLabel: "2.3",
      title: "Eigen-Systems, Diagonalization & SVD",
      description:
        "Invariant eigenvector axes, coupled dynamical diagonalization, symmetric quadratic forms, and Singular Value Decomposition.",
      accentHex: "#029091",
      chapters: [
        {
          id: "2.3.1",
          slug: "eigenvalues-eigenvectors",
          title: "Eigenvalues, Eigenvectors & Invariant Directions",
          subtitle:
            "Sweep unit circle vector v until Av aligns collinearly with v, revealing the invariant axes of A.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["2.2.1", "2.2.2"],
          relatedChapters: ["4.3.1"],
          dimensionBadge: "2D",
          accentHex: "#029091",
          heroIntro: {
            questionToAsk:
              "Which special directions avoid rotation under a linear transformation—and when does finding them turn matrix powers into simple diagonal scaling?",
            briefExplanation: [
              "Nonzero solutions to $A\\mathbf{v} = \\lambda\\mathbf{v}$ satisfy $\\det(A - \\lambda I) = 0$; each root $\\lambda$ is an eigenvalue and each eigenvector $\\mathbf{v}$ defines a line kept completely invariant up to scaling by $\\lambda$.",
              "Whenever $n$ linearly independent eigenvectors exist ($m_g = m_a$ for every eigenvalue), $A$ diagonalizes cleanly as $A = P\\Lambda P^{-1}$, while every square matrix still obeys its own characteristic polynomial via the Cayley–Hamilton Theorem ($p(A)=\\mathbf{0}$).",
            ],
          },
          heroActionLinks: [
            {
              label: "Eigen-Systems, Special Matrices & SVD Formula Sheet",
              href: "/formulas/linear-algebra-eigen-decompositions",
            },
          ],
          engineeringContext:
            "Structural vibration normal modes, Markov steady-state PageRank vectors, decoupled differential-equation eigensolutions, and robotic stability poles.",
          pedagogicalRhythm: {
            question:
              "When a matrix twists almost every vector in space onto a new direction, which special invariant rays merely stretch or flip without rotating?",
            labInteraction:
              "Sweep the unit vector v(θ) around the circle until Av aligns collinearly with v, then inspect the roots of det(A − λI) = 0 on the characteristic parabola.",
            symbolicFormalizationLatex:
              "A\\mathbf{v} = \\lambda\\mathbf{v} \\iff (A - \\lambda I)\\mathbf{v} = \\mathbf{0} \\implies \\det(A - \\lambda I) = 0",
            edgeCasesAndBridge:
              "Rotation matrices have Δ < 0 (complex eigenvalues, zero real rays), while defective shears have repeated roots with only 1 eigendirection. Next, symmetric matrices unlock orthogonal diagonalization in Chapter 2.3.2.",
          },
          keyEquationsLatex: [
            "A\\mathbf{v} = \\lambda\\mathbf{v} \\iff \\det(A - \\lambda I) = 0",
            "A = P\\Lambda P^{-1}",
          ],
          labs: [
            {
              id: "lab-2-3-1a",
              slug: "eigen-clock-compass",
              title: "Interactive Eigenvector Compass & Characteristic Polynomial Lab",
              componentKey: "EigenvectorCompassLab",
              summary:
                "Rotate input vector v around the unit circle and track Av alignment.",
              formulaLatex: "(A - \\lambda I)\\mathbf{v} = \\mathbf{0}",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "2.3.2",
          slug: "quadratic-forms-spectral",
          title: "Spectral Theorem, Quadratic Forms & Principal Axes",
          subtitle:
            "Diagonalize symmetric matrices Q = Qᵀ via orthogonal eigenvectors to align ellipses/hyperboloids with principal axes.",
          status: "published",
          estimatedMinutes: 25,
          prerequisites: ["2.3.1"],
          relatedChapters: ["3.1.7", "S.6.3"],
          dimensionBadge: "2D + 3D",
          accentHex: "#029091",
          heroIntro: {
            questionToAsk:
              "Why do real symmetric (and complex Hermitian) matrices guarantee strictly real eigenvalues and orthogonal axes that un-tilt any quadratic surface?",
            briefExplanation: [
              "Symmetry $A = A^T$ (or its complex counterpart $A^* = A$) forces all eigenvalues to be real and eigenvectors from distinct eigenspaces to meet at $90^\\circ$, yielding orthogonal diagonalization $A = Q\\Lambda Q^T$.",
              "Substituting $\\mathbf{x} = Q\\mathbf{y}$ eliminates cross-terms $2bxy$ from the quadratic form $\\mathbf{x}^T A\\mathbf{x} = \\lambda_1 y_1^2 + \\lambda_2 y_2^2$, letting eigenvalue signs immediately classify elliptic bowls ($\\lambda_i > 0$) vs. hyperbolic saddles.",
            ],
          },
          heroActionLinks: [
            {
              label: "Eigen-Systems, Special Matrices & SVD Formula Sheet",
              href: "/formulas/linear-algebra-eigen-decompositions",
            },
          ],
          engineeringContext:
            "Rigid-body principal moments of inertia, multivariable Hessian curvature classification (minima vs. saddles), Gaussian covariance ellipsoids, and strain-energy potentials.",
          pedagogicalRhythm: {
            question:
              "Why do cross-terms 2bxy tilt conic bowls and saddles—and how does an orthogonal rotation Q = [q₁ | q₂] erase every cross-term simultaneously?",
            labInteraction:
              "Adjust symmetric entries a, b, c to morph between elliptic bowls, hyperbolic saddles, and semidefinite troughs while clicking level contours to verify xᵀAx = λ₁y₁² + λ₂y₂².",
            symbolicFormalizationLatex:
              "A = Q\\Lambda Q^T \\;\\Longrightarrow\\; q(\\mathbf{x}) = \\mathbf{x}^T A \\mathbf{x} = \\color{#8D9FCE}{\\lambda_1 y_1^2} + \\color{#96B898}{\\lambda_2 y_2^2}",
            edgeCasesAndBridge:
              "Every real symmetric matrix has orthogonal eigenvectors, whereas arbitrary rectangular or asymmetric matrices require two distinct orthonormal bases U and V in Singular Value Decomposition (Chapter 2.3.3).",
          },
          keyEquationsLatex: [
            "q(\\mathbf{x}) = \\mathbf{x}^T A \\mathbf{x} = \\lambda_1 y_1^2 + \\lambda_2 y_2^2",
            "A = Q\\Lambda Q^T",
          ],
          labs: [
            {
              id: "lab-2-3-2a",
              slug: "quadratic-form-bowl",
              title: "3D Quadratic Form Surface & Principal Axis Rotator",
              componentKey: "QuadraticFormLab",
              summary:
                "Inspect positive-definite bowls, indefinite saddles, and principal axis contours.",
              formulaLatex: "\\mathbf{x}^T A \\mathbf{x} = c",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
        {
          id: "2.3.3",
          slug: "singular-value-decomposition",
          title: "Singular Value Decomposition (SVD) Geometry",
          subtitle:
            "Factor any matrix A = U Σ Vᵀ into an input rotation Vᵀ, principal axis stretch Σ, and output rotation U.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["2.3.2"],
          dimensionBadge: "2D + 3D",
          accentHex: "#029091",
          heroIntro: {
            questionToAsk:
              "What happens when a matrix is rectangular or defective and lacks an eigenbasis—is there still an orthogonal coordinate decomposition that always works?",
            briefExplanation: [
              "Singular Value Decomposition factors every matrix $A$ (square, rectangular, or singular) as $A = U\\Sigma V^T$: an input orthonormal rotation/reflection $V^T$, axis-aligned non-negative stretches $\\sigma_i = \\sqrt{\\lambda_i(A^T A)}$, and an output orthonormal frame $U$.",
              "Geometrically, SVD shows that every linear transformation turns orthogonal axes $\\{\\mathbf{v}_i\\}$ into the orthogonal semi-axes $\\{\\sigma_i\\mathbf{u}_i\\}$ of a stretched hyperellipse, unlocking optimal low-rank data compression.",
            ],
          },
          heroActionLinks: [
            {
              label: "Eigen-Systems, Special Matrices & SVD Formula Sheet",
              href: "/formulas/linear-algebra-eigen-decompositions",
            },
          ],
          engineeringContext:
            "Principal Component Analysis (PCA), low-rank image compression, pseudoinverse robot kinematics A⁺, and latent semantic recommendation matrices.",
          pedagogicalRhythm: {
            question:
              "How can ANY matrix—even a rank-deficient shear or rectangular matrix with zero eigenvectors—always turn an orthogonal pair of input axes into an orthogonal pair of ellipse semi-axes?",
            labInteraction:
              "Step continuously from Stage 0 to Stage 3 (x → Vᵀx → ΣVᵀx → UΣVᵀx) and toggle the rank-1 outer product σ₁u₁v₁ᵀ overlay to inspect compression energy capture.",
            symbolicFormalizationLatex:
              "A = U\\Sigma V^T = \\sum_{i=1}^{r} \\sigma_i \\mathbf{u}_i \\mathbf{v}_i^T, \\qquad A\\mathbf{v}_i = \\sigma_i\\mathbf{u}_i",
            edgeCasesAndBridge:
              "While SVD generalizes orthogonal axes to arbitrary rectangular matrices, complex square operators split into Hermitian, Skew-Hermitian, and Unitary spectral classes unified by the Cayley–Hamilton Theorem in Chapter 2.3.4.",
          },
          keyEquationsLatex: [
            "A = U\\Sigma V^T = \\sum_{i=1}^{r} \\sigma_i \\mathbf{u}_i \\mathbf{v}_i^T",
          ],
          labs: [
            {
              id: "lab-2-3-3a",
              slug: "svd-three-stage-stepper",
              title: "Three-Stage SVD Unit Circle → Hyperellipse Decomposition Lab",
              componentKey: "SVDThreeStageLab",
              summary:
                "Step through Vᵀ (rotate), Σ (stretch by σ₁, σ₂), and U (rotate).",
              formulaLatex: "A\\mathbf{v}_i = \\sigma_i\\mathbf{u}_i",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "2.3.4",
          slug: "hermitian-unitary-cayley-hamilton",
          title: "Hermitian, Skew-Hermitian, Unitary Matrices & Cayley–Hamilton",
          subtitle:
            "Inspect complex eigenvalues on the real axis, imaginary axis, and unit circle, and verify Cayley–Hamilton p(A) = 0.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["2.3.1", "2.3.2"],
          dimensionBadge: "2D",
          accentHex: "#029091",
          heroIntro: {
            questionToAsk:
              "Which complex matrix symmetries lock eigenvalues onto the real line, imaginary axis, or unit circle—and why does every square matrix satisfy its own characteristic equation?",
            briefExplanation: [
              "Using the conjugate transpose $A^* = \\overline{A}^T$, Hermitian ($A^* = A$), Skew-Hermitian ($A^* = -A$), and Unitary ($U^*U = I$) matrices are automatically unitarily diagonalizable with orthogonal eigenvectors and eigenvalues constrained respectively to $\\mathbb{R}$, $i\\mathbb{R}$, and $|\\lambda| = 1$.",
              "Even for defective Jordan matrices lacking a full eigenbasis, the Cayley–Hamilton Theorem guarantees $p(A) = \\mathbf{0}$ for $p(\\lambda) = \\det(\\lambda I - A)$, turning $A^{-1}$ and arbitrary high powers $A^k$ into simple low-degree matrix polynomials.",
            ],
          },
          heroActionLinks: [
            {
              label: "Eigen-Systems, Special Matrices & SVD Formula Sheet",
              href: "/formulas/linear-algebra-eigen-decompositions",
            },
          ],
          engineeringContext:
            "Quantum mechanical Hermitian observables & unitary time-evolution gates, skew-Hermitian gyroscope generators, discrete-time FFT unitary transforms, and control matrix-exponential $e^{At}$ reduction via Cayley–Hamilton.",
          pedagogicalRhythm: {
            question:
              "Why do Hermitian eigenvalues stay real, Unitary eigenvalues preserve unit magnitude, and defective matrices still obey p(A) = 0?",
            labInteraction:
              "Switch among Hermitian, Skew-Hermitian, Unitary, and Defective Jordan matrices, tune complex parameters, plot λ₁, λ₂ live on the Argand plane, and verify p(A) = 0 alongside A⁻¹ and Aᵏ.",
            symbolicFormalizationLatex:
              "p(\\lambda) = \\det(\\lambda I - A) \\implies p(A) = \\mathbf{0}, \\qquad A^* = A \\implies \\lambda \\in \\mathbb{R}",
            edgeCasesAndBridge:
              "This completes Volume II (Linear Algebra & Space Geometry)! Complex matrix spectra connect directly to Complex Analysis in Volume V and Numerical Linear Solvers in Volume VI.",
          },
          keyEquationsLatex: [
            "A^* = A \\;(\\lambda \\in \\mathbb{R}), \\qquad A^* = -A \\;(\\lambda \\in i\\mathbb{R}), \\qquad U^*U = I \\;(|\\lambda| = 1)",
            "p(\\lambda) = \\det(\\lambda I - A) \\implies p(A) = \\mathbf{0}",
          ],
          labs: [
            {
              id: "lab-2-3-4a",
              slug: "complex-matrix-spectrum-cayley",
              title: "Hermitian, Skew-Hermitian, Unitary & Cayley–Hamilton Lab",
              componentKey: "ComplexMatrixSpectrumCayleyLab",
              summary:
                "Plot complex eigenvalues on the Argand plane and verify Cayley–Hamilton p(A) = 0 plus polynomial reduction of A⁻¹ and Aᵏ.",
              formulaLatex: "p(A) = A^2 - \\operatorname{tr}(A)A + \\det(A)I = \\mathbf{0}",
              dimensionBadge: "2D",
            },
          ],
        },
      ],
    },
  ],
};
