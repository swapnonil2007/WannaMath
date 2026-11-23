import type { FormulaSheetDefinition } from "./types";

export const LINEAR_ALGEBRA_SPACES_SYSTEMS_SHEET: FormulaSheetDefinition = {
  slug: "linear-algebra-spaces-systems",
  volumeId: "vol-2",
  volumeLabel: "Volume II: Linear Algebra & Space Geometry",
  previewLatex:
    "\\operatorname{rank}(A) + \\dim\\mathcal{N}(A) = n, \\qquad \\lvert\\langle \\mathbf{u}, \\mathbf{v} \\rangle\\rvert \\le \\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|",
  title: "Vector Spaces, Rank–Nullity, Linear Systems & Inner Products",
  shortTitle: "Vector Spaces & Systems",
  subtitle:
    "Vector spaces over ℝ and ℂ, subspaces, linear independence, row echelon form (REF/RREF), basis and dimension, linear transformations and matrix representations, Gauss elimination, inner products, norms, and Cauchy–Schwarz.",
  badge: "FORMULA SHEET • MODULES 2.1–2.2",
  accentHex: "#96B898",
  backChapterRoute: "/linear-algebra/vectors-subspaces/vectors-linear-combinations",
  backChapterLabel: "Back to Ch. 2.1.1: Vectors, Linear Combinations & Span",
  relatedSlugs: [
    "linear-algebra-eigen-decompositions",
    "multivariable-derivatives",
    "multiple-integrals-jacobians",
  ],
  accuracyNotes: [
    "Real vs. Complex Field Dimension Caveat: $\\mathbb{C}^n$ has dimension $n$ as a vector space over scalar field $\\mathbb{C}$, whereas viewing $\\mathbb{C}^n$ as a vector space over $\\mathbb{R}$ doubles its dimension to $2n$. Always check which scalar field $\\mathbb{F} \\in \\{\\mathbb{R}, \\mathbb{C}\\}$ defines closure and linear combinations.",
    "Row Operations Preserve Row Space and Nullspace — Not Column Space: Elementary row operations transform $A \\to U$ without changing solutions to $A\\mathbf{x} = \\mathbf{0}$ or $\\mathcal{R}(A^T)$, but they do alter the Column Space. Read pivot column indices from REF/RREF, then pick those exact columns from the original matrix $A$ for a basis of $\\mathcal{C}(A)$.",
    "Homogeneous vs. Non-Homogeneous Consistency: Every homogeneous system $A\\mathbf{x} = \\mathbf{0}$ is guaranteed consistent ($\\mathbf{0}$ is always a solution). A non-homogeneous system $A\\mathbf{x} = \\mathbf{b}$ is consistent if and only if $\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}])$ (Rouché–Capelli Theorem).",
    "Complex Inner Product Conjugate Symmetry: Over $\\mathbb{C}^n$, positivity $\\langle \\mathbf{x}, \\mathbf{x}\\rangle \\ge 0$ requires complex conjugation on one factor: $\\langle \\mathbf{u}, \\mathbf{v}\\rangle = \\mathbf{u}^*\\mathbf{v} = \\sum_{i=1}^n \\overline{u_i}\\,v_i$ (physics/linear-algebra convention conjugate-linear in $\\mathbf{u}$, linear in $\\mathbf{v}$). Cauchy–Schwarz equality holds if and only if $\\mathbf{u}$ and $\\mathbf{v}$ are linearly dependent.",
  ],
  sections: [
    {
      id: "vector-spaces-subspaces",
      title: "1. Vector Spaces over ℝ & ℂ, Subspaces & Spanning Sets",
      accentHex: "#96B898",
      intro:
        "A vector space $(V, +, \\cdot)$ over field $\\mathbb{F} \\in \\{\\mathbb{R}, \\mathbb{C}\\}$ satisfies eight vector-addition/scalar-multiplication axioms together with closure under addition and scalar scaling.",
      formulas: [
        {
          label: "Two-Step Subspace Criterion",
          latex:
            "W \\le V \\iff \\bigl(W \\neq \\emptyset\\bigr) \\land \\bigl(\\forall\\,\\alpha,\\beta \\in \\mathbb{F},\\; \\forall\\,\\mathbf{u},\\mathbf{v} \\in W,\\; \\alpha\\mathbf{u} + \\beta\\mathbf{v} \\in W\\bigr)",
          condition:
            "Every subspace must contain the zero vector $\\mathbf{0}$; a plane or line shifted off $\\mathbf{0}$ (e.g. $x + y = 1$) fails closure.",
        },
        {
          label: "Linear Combination & Spanning Set",
          latex:
            "\\operatorname{span}\\{\\mathbf{v}_1,\\dots,\\mathbf{v}_k\\} = \\left\\{\\sum_{i=1}^k c_i\\mathbf{v}_i : c_1,\\dots,c_k \\in \\mathbb{F}\\right\\}",
          note: "$\\operatorname{span}(S)$ is always the smallest subspace of $V$ containing $S$.",
        },
        {
          label: "Subspace Sum & Direct Sum",
          latex:
            "V = W_1 \\oplus W_2 \\iff \\bigl(V = W_1 + W_2\\bigr) \\land \\bigl(W_1 \\cap W_2 = \\{\\mathbf{0}\\}\\bigr)",
          note: "Every vector $\\mathbf{v} \\in W_1 \\oplus W_2$ splits uniquely as $\\mathbf{v} = \\mathbf{w}_1 + \\mathbf{w}_2$ with $\\mathbf{w}_i \\in W_i$.",
        },
        {
          label: "Real vs. Complex Polynomial & Matrix Spaces",
          latex:
            "\\dim\\mathcal{P}_n(\\mathbb{F}) = n + 1, \\qquad \\dim M_{m\\times n}(\\mathbb{F}) = m n",
          condition: "Dimensions hold directly over scalar field $\\mathbb{F} \\in \\{\\mathbb{R}, \\mathbb{C}\\}$.",
        },
      ],
    },
    {
      id: "independence-echelon-basis",
      title: "2. Linear Independence, Echelon Form (REF/RREF), Basis & Dimension",
      accentHex: "#8D9FCE",
      formulas: [
        {
          label: "Linear Independence Criterion",
          latex:
            "c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0} \\implies c_1 = c_2 = \\cdots = c_k = 0",
          condition:
            "Only the trivial scalar combination yields $\\mathbf{0}$; otherwise some vector lies in the span of the others.",
        },
        {
          label: "Unique Coordinate Vector Relative to Basis ℬ",
          latex:
            "\\mathbf{x} = c_1\\mathbf{b}_1 + \\cdots + c_n\\mathbf{b}_n \\;\\longleftrightarrow\\; [\\mathbf{x}]_{\\mathcal{B}} = \\begin{bmatrix} c_1 \\\\ \\vdots \\\\ c_n \\end{bmatrix} = P^{-1}\\mathbf{x}",
          condition:
            "Requires $\\mathcal{B} = (\\mathbf{b}_1,\\dots,\\mathbf{b}_n)$ to be both linearly independent and spanning ($n = \\dim V$).",
        },
        {
          label: "Dimension Formula for Subspace Sums",
          latex:
            "\\dim(W_1 + W_2) = \\dim W_1 + \\dim W_2 - \\dim(W_1 \\cap W_2)",
          note: "In finite-dimensional $V$, any linearly independent set of size $\\dim V$ automatically spans $V$.",
        },
        {
          label: "Square Matrix Independence & Basis Test",
          latex:
            "\\{\\mathbf{a}_1,\\dots,\\mathbf{a}_n\\} \\text{ forms a basis of } \\mathbb{F}^n \\iff \\operatorname{rank}(A) = n \\iff \\det(A) \\neq 0",
        },
      ],
      bulletNotes: [
        "**Elementary Row Operations (Invertible Pre-Multiplication):** Row swap $R_i \\leftrightarrow R_j$, nonzero scaling $R_i \\leftarrow cR_i$ ($c \\neq 0$), and row replacement $R_i \\leftarrow R_i + cR_j$ preserve the nullspace $\\mathcal{N}(A)$, row space $\\mathcal{R}(A^T)$, and all linear relations among columns.",
        "**Row Echelon Form (REF):** Zero rows lie at the bottom, and each row's leading nonzero entry (pivot) sits strictly to the right of the pivot in the row above.",
        "**Reduced Row Echelon Form (RREF):** Every pivot equals $1$ and is the sole nonzero entry in its column — exposing basic/free variable dependencies immediately.",
      ],
    },
    {
      id: "rank-linear-transformations",
      title: "3. Rank, Linear Transformations, Rank–Nullity & Matrix Representation",
      accentHex: "#D35323",
      formulas: [
        {
          label: "Linear Transformation Axioms",
          latex:
            "T(\\alpha\\mathbf{u} + \\beta\\mathbf{v}) = \\alpha T(\\mathbf{u}) + \\beta T(\\mathbf{v}) \\qquad (\\forall\\,\\alpha,\\beta \\in \\mathbb{F},\\; \\mathbf{u},\\mathbf{v} \\in V)",
          condition:
            "Every linear map satisfies $T(\\mathbf{0}) = \\mathbf{0}$; affine shifts $T(\\mathbf{x}) = A\\mathbf{x} + \\mathbf{b}$ with $\\mathbf{b} \\neq \\mathbf{0}$ are not linear.",
        },
        {
          label: "Rank–Nullity Theorem (General & Matrix Form)",
          latex:
            "\\operatorname{rank}(T) + \\operatorname{nullity}(T) = \\dim V, \\qquad \\operatorname{rank}(A) + \\dim\\mathcal{N}(A) = n",
          condition:
            "Applies to any linear map $T: V \\to W$ (finite-dimensional $V$) and any $m \\times n$ matrix $A$.",
        },
        {
          label: "Four Fundamental Subspace Orthogonalities (ℝ)",
          latex:
            "\\mathcal{R}(A^T) \\perp \\mathcal{N}(A) \\text{ in } \\mathbb{R}^n, \\qquad \\mathcal{C}(A) \\perp \\mathcal{N}(A^T) \\text{ in } \\mathbb{R}^m, \\qquad \\dim\\mathcal{R}(A^T)=\\dim\\mathcal{C}(A)=r",
        },
        {
          label: "Matrix Representation Relative to Ordered Bases ℬ → 𝒞",
          latex:
            "[T(\\mathbf{x})]_{\\mathcal{C}} = [T]_{\\mathcal{B}\\to\\mathcal{C}}\\, [\\mathbf{x}]_{\\mathcal{B}}, \\qquad [T]_{\\mathcal{B}\\to\\mathcal{C}} = \\bigl[\\,[T(\\mathbf{v}_1)]_{\\mathcal{C}} \\mid \\cdots \\mid [T(\\mathbf{v}_n)]_{\\mathcal{C}}\\,\\bigr]",
          note: "For $T: V \\to V$ under change of basis $\\mathcal{B} \\to \\mathcal{B}'$, similarity gives $[T]_{\\mathcal{B}'} = P^{-1}[T]_{\\mathcal{B}}P$.",
        },
      ],
    },
    {
      id: "linear-systems-gauss",
      title: "4. Homogeneous & Non-Homogeneous Systems: Rank Criterion & Gauss Elimination",
      accentHex: "#029091",
      formulas: [
        {
          label: "Rouché–Capelli Rank Consistency Theorem",
          latex:
            "A\\mathbf{x} = \\mathbf{b} \\text{ is consistent} \\iff \\operatorname{rank}(A) = \\operatorname{rank}\\bigl([A \\mid \\mathbf{b}]\\bigr)",
          note: "If $\\operatorname{rank}([A\\mid\\mathbf{b}]) = \\operatorname{rank}(A) + 1$, Gauss elimination produces a contradiction row $[0\\;\\cdots\\;0 \\mid c]$ with $c \\neq 0$.",
        },
        {
          label: "Superposition Structure of Solutions",
          latex:
            "\\mathbf{x}_{\\text{general}} = \\mathbf{x}_p + \\mathbf{x}_h = \\mathbf{x}_p + \\sum_{k=1}^{n-r} t_k\\,\\mathbf{v}_k, \\qquad A\\mathbf{x}_p = \\mathbf{b}, \\quad A\\mathbf{v}_k = \\mathbf{0}",
          condition: "There are $n - r$ free parameters where $r = \\operatorname{rank}(A)$ and $n$ is the number of unknowns.",
        },
      ],
      table: {
        title: "Solution Classification for $m \\times n$ System $A\\mathbf{x} = \\mathbf{b}$ and Homogeneous $A\\mathbf{x} = \\mathbf{0}$",
        headers: ["System Type", "Rank Condition", "Free Parameters ($n - r$)", "Solution Structure"],
        rows: [
          [
            "Non-homogeneous $A\\mathbf{x} = \\mathbf{b}$",
            "$\\operatorname{rank}(A) < \\operatorname{rank}([A \\mid \\mathbf{b}])$",
            "—",
            "Inconsistent: empty solution set $\\emptyset$",
          ],
          [
            "Non-homogeneous $A\\mathbf{x} = \\mathbf{b}$",
            "$\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}]) = n$",
            "$0$",
            "Unique particular solution $\\mathbf{x} = \\mathbf{x}_p$",
          ],
          [
            "Non-homogeneous $A\\mathbf{x} = \\mathbf{b}$",
            "$\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}]) = r < n$",
            "$n - r \\ge 1$",
            "Infinitely many solutions forming an $(n-r)$-dim affine subspace $\\mathbf{x}_p + \\mathcal{N}(A)$",
          ],
          [
            "Homogeneous $A\\mathbf{x} = \\mathbf{0}$",
            "$\\operatorname{rank}(A) = n$",
            "$0$",
            "Trivial solution $\\mathbf{x} = \\mathbf{0}$ only (square case $\\iff \\det A \\neq 0$)",
          ],
          [
            "Homogeneous $A\\mathbf{x} = \\mathbf{0}$",
            "$\\operatorname{rank}(A) = r < n$",
            "$n - r \\ge 1$",
            "$(n - r)$-dimensional Nullspace $\\mathcal{N}(A)$ of nontrivial solutions (always holds if $m < n$)",
          ],
        ],
      },
      examples: [
        {
          title: "Solving a 3×3 System via Gauss Elimination & Rank Analysis",
          stepsLatex: [
            "\\left[\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 2 & 4 & 1 & 9 \\\\ -1 & -2 & 4 & 0 \\end{array}\\right] \\xrightarrow{\\;R_2 \\leftarrow R_2 - 2R_1,\\; R_3 \\leftarrow R_3 + R_1\\;} \\left[\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 0 & 0 & 3 & 3 \\\\ 0 & 0 & 3 & 3 \\end{array}\\right]",
            "\\xrightarrow{\\;R_3 \\leftarrow R_3 - R_2,\\; R_2 \\leftarrow \\tfrac{1}{3}R_2,\\; R_1 \\leftarrow R_1 + R_2\\;} \\left[\\begin{array}{ccc|c} 1 & 2 & 0 & 4 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right]",
            "\\operatorname{rank}(A) = \\operatorname{rank}([A\\mid\\mathbf{b}]) = 2 < n = 3 \\implies 1 \\text{ free variable } x_2 = t \\in \\mathbb{R}",
            "\\mathbf{x} = \\begin{bmatrix} 4 - 2t \\\\ t \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ 0 \\\\ 1 \\end{bmatrix} + t\\begin{bmatrix} -2 \\\\ 1 \\\\ 0 \\end{bmatrix}",
          ],
          takeaway:
            "Notice how RREF isolates particular solution $\\mathbf{x}_p = [4,0,1]^T$ (setting $t=0$) plus special nullspace direction $\\mathbf{v}_1 = [-2,1,0]^T$.",
        },
      ],
    },
    {
      id: "inner-products-norms-cs",
      title: "5. Inner Products, Vector Norms, Orthogonality & Cauchy–Schwarz",
      accentHex: "#AAA36D",
      formulas: [
        {
          label: "Standard Real (ℝⁿ) & Complex (ℂⁿ) Inner Products",
          latex:
            "\\langle \\mathbf{u}, \\mathbf{v}\\rangle_{\\mathbb{R}^n} = \\mathbf{u}^T\\mathbf{v} = \\sum_{i=1}^n u_i v_i, \\qquad \\langle \\mathbf{u}, \\mathbf{v}\\rangle_{\\mathbb{C}^n} = \\mathbf{u}^*\\mathbf{v} = \\sum_{i=1}^n \\overline{u_i}\\,v_i",
          condition:
            "Satisfies linearity in $\\mathbf{v}$, conjugate symmetry $\\langle\\mathbf{u},\\mathbf{v}\\rangle = \\overline{\\langle\\mathbf{v},\\mathbf{u}\\rangle}$, and positive definiteness $\\langle\\mathbf{u},\\mathbf{u}\\rangle \\ge 0$ ($=0 \\iff \\mathbf{u}=\\mathbf{0}$).",
        },
        {
          label: "Induced Norm, L₁, L₂ and L∞ Vector Norms",
          latex:
            "\\|\\mathbf{x}\\|_2 = \\sqrt{\\langle \\mathbf{x}, \\mathbf{x}\\rangle}, \\qquad \\|\\mathbf{x}\\|_1 = \\sum_{i=1}^n |x_i|, \\qquad \\|\\mathbf{x}\\|_\\infty = \\max_{1\\le i\\le n}|x_i|",
          condition:
            "Every norm satisfies positivity, homogeneity $\\|\\alpha\\mathbf{x}\\| = |\\alpha|\\|\\mathbf{x}\\|$, and the Triangle Inequality $\\|\\mathbf{u}+\\mathbf{v}\\| \\le \\|\\mathbf{u}\\| + \\|\\mathbf{v}\\|$.",
        },
        {
          label: "Cauchy–Schwarz Inequality (Statement)",
          latex:
            "\\lvert \\langle \\mathbf{u}, \\mathbf{v}\\rangle \\rvert \\le \\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\| \\qquad \\bigl(\\text{equality holds} \\iff \\mathbf{u}, \\mathbf{v} \\text{ are linearly dependent}\\bigr)",
          note: "Defines geometric angle in real inner product spaces via $\\cos\\theta = \\frac{\\langle\\mathbf{u},\\mathbf{v}\\rangle}{\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|}$ and proves the Triangle Inequality.",
        },
        {
          label: "Orthogonality, Pythagoras & Gram–Schmidt Orthogonalization",
          latex:
            "\\langle \\mathbf{u}, \\mathbf{v}\\rangle = 0 \\implies \\|\\mathbf{u}+\\mathbf{v}\\|^2 = \\|\\mathbf{u}\\|^2 + \\|\\mathbf{v}\\|^2, \\qquad \\mathbf{u}_k = \\mathbf{v}_k - \\sum_{j=1}^{k-1}\\frac{\\langle \\mathbf{q}_j, \\mathbf{v}_k\\rangle}{\\langle \\mathbf{q}_j, \\mathbf{q}_j\\rangle}\\mathbf{q}_j",
          condition: "Gram–Schmidt turns any linearly independent sequence $(\\mathbf{v}_1,\\dots,\\mathbf{v}_k)$ into an orthogonal/orthonormal basis.",
        },
      ],
    },
  ],
};
