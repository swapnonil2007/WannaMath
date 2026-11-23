import type { FormulaSheetDefinition } from "./types";

export const LINEAR_ALGEBRA_EIGEN_DECOMPOSITIONS_SHEET: FormulaSheetDefinition = {
  slug: "linear-algebra-eigen-decompositions",
  volumeId: "vol-2",
  volumeLabel: "Volume II: Linear Algebra & Space Geometry",
  previewLatex:
    "A\\mathbf{v} = \\lambda\\mathbf{v}, \\qquad p(A) = \\mathbf{0}, \\qquad A = U\\Sigma V^T",
  title: "Eigenvalues, Hermitian/Unitary Matrices, Cayley–Hamilton & SVD",
  shortTitle: "Eigen-Systems & Special Matrices",
  subtitle:
    "Determinants as oriented volume scaling, characteristic polynomials, diagonalization, spectral properties of Hermitian, Skew-Hermitian and Unitary matrices, Cayley–Hamilton Theorem, least-squares projections, quadratic forms, and SVD.",
  badge: "FORMULA SHEET • MODULES 2.2–2.3",
  accentHex: "#029091",
  backChapterRoute: "/linear-algebra/eigen-systems-svd/eigenvalues-eigenvectors",
  backChapterLabel: "Back to Ch. 2.3.1: Eigenvalues, Eigenvectors & Invariant Directions",
  relatedSlugs: [
    "linear-algebra-spaces-systems",
    "multiple-integrals-jacobians",
    "multivariable-derivatives",
  ],
  accuracyNotes: [
    "Diagonalizability Requires Complete Eigenbases: An $n\\times n$ matrix $A$ is diagonalizable ($A = P\\Lambda P^{-1}$) if and only if for every eigenvalue $\\lambda_i$, its geometric multiplicity $m_g(\\lambda_i) = \\dim\\mathcal{N}(A - \\lambda_i I) = n - \\operatorname{rank}(A - \\lambda_i I)$ equals its algebraic multiplicity $m_a(\\lambda_i)$. Having distinct eigenvalues is sufficient but not necessary.",
    "Conjugate Transpose Notation: $A^* = \\overline{A}^T$ (also written $A^H$). When all entries of $A$ are real, $A^* = A^T$, so Hermitian reduces to real symmetric, Skew-Hermitian to real skew-symmetric, and Unitary to real orthogonal.",
    "Cayley–Hamilton Matrix Identity Caveat: Substituting matrix $A$ into $p(\\lambda) = \\lambda^n + c_{n-1}\\lambda^{n-1} + \\dots + c_0$ multiplies the constant term $c_0$ by the $n\\times n$ identity matrix $I$ ($p(A) = A^n + c_{n-1}A^{n-1} + \\dots + c_0 I = \\mathbf{0}$), never adding a bare scalar.",
    "Normal Equations Regularity: $A^T A\\hat{\\mathbf{x}} = A^T\\mathbf{b}$ has a unique solution $\\hat{\\mathbf{x}} = (A^TA)^{-1}A^T\\mathbf{b}$ if and only if $A$ has linearly independent columns ($\\operatorname{rank}(A) = n$).",
  ],
  sections: [
    {
      id: "determinants-volume",
      title: "1. Determinants, Row Operations & Oriented Volume",
      accentHex: "#D35323",
      formulas: [
        {
          label: "2×2 Signed Area & 3×3 Parallelepiped Volume",
          latex:
            "\\det\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} = ad - bc, \\qquad \\det[\\mathbf{a}_1\\;\\mathbf{a}_2\\;\\mathbf{a}_3] = \\mathbf{a}_1 \\cdot (\\mathbf{a}_2 \\times \\mathbf{a}_3)",
          note: "Region measure scales globally under $T(\\mathbf{x})=A\\mathbf{x}$ via $\\operatorname{Vol}(A(\\Omega)) = |\\det A|\\cdot\\operatorname{Vol}(\\Omega)$; $\\det A < 0$ reverses orientation.",
        },
        {
          label: "Multiplicative, Adjoint & Inverse Laws",
          latex:
            "\\det(AB) = \\det(A)\\det(B), \\qquad \\det(A^T) = \\det(A), \\qquad \\det(A^*) = \\overline{\\det(A)}, \\qquad \\det(cA) = c^n\\det(A)",
          condition: "Valid for all $n\\times n$ square matrices $A, B$ and scalars $c \\in \\mathbb{C}$; $A$ is invertible $\\iff \\det A \\neq 0$.",
        },
        {
          label: "Determinant Behavior Under Row Operations",
          latex:
            "\\text{Swap } R_i \\leftrightarrow R_j \\;(\\times -1), \\qquad R_i \\leftarrow cR_i \\;(\\times c), \\qquad R_i \\leftarrow R_i + cR_j \\;(\\times 1)",
          note: "If $A$ reduces to upper-triangular $U$ via $s$ row swaps without scaling, $\\det A = (-1)^s \\prod_{i=1}^n u_{ii}$.",
        },
      ],
    },
    {
      id: "eigen-diagonalization",
      title: "2. Eigenvalues, Eigenvectors & Matrix Diagonalization",
      accentHex: "#029091",
      formulas: [
        {
          label: "Eigenvalue Problem & Characteristic Equation",
          latex:
            "A\\mathbf{v} = \\lambda\\mathbf{v} \\;(\\mathbf{v} \\neq \\mathbf{0}) \\iff (A - \\lambda I)\\mathbf{v} = \\mathbf{0} \\iff p(\\lambda) = \\det(\\lambda I - A) = 0",
          condition: "Each eigenspace $E_\\lambda = \\mathcal{N}(A - \\lambda I)$ is a nontrivial subspace of dimension $m_g(\\lambda) \\ge 1$.",
        },
        {
          label: "Trace & Determinant Spectral Invariants",
          latex:
            "\\operatorname{tr}(A) = \\sum_{i=1}^n a_{ii} = \\sum_{i=1}^n \\lambda_i, \\qquad \\det(A) = \\prod_{i=1}^n \\lambda_i",
          note: "Counted with algebraic multiplicity over $\\mathbb{C}$; both invariants remain unchanged under similarity $B = P^{-1}AP$.",
        },
        {
          label: "Diagonalization & Fast Matrix Powers",
          latex:
            "A = P\\Lambda P^{-1} \\;\\Longrightarrow\\; A^k = P\\Lambda^k P^{-1}, \\qquad P = [\\mathbf{v}_1\\mid\\cdots\\mid\\mathbf{v}_n], \\quad \\Lambda = \\operatorname{diag}(\\lambda_1,\\dots,\\lambda_n)",
          condition:
            "Requires $n$ linearly independent eigenvectors ($m_g(\\lambda_i) = m_a(\\lambda_i)$ for every eigenvalue).",
        },
        {
          label: "Real 2×2 Characteristic Formula & Eigen-Regimes",
          latex:
            "\\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = 0, \\qquad \\Delta = \\operatorname{tr}(A)^2 - 4\\det(A)",
          note: "$\\Delta > 0$ gives two real eigenrays; $\\Delta < 0$ gives complex conjugate rotation-scaling roots; $\\Delta = 0$ can produce defective shears.",
        },
      ],
    },
    {
      id: "hermitian-skew-unitary",
      title: "3. Hermitian, Skew-Hermitian, Unitary & Real Orthogonal Matrices",
      accentHex: "#8D9FCE",
      formulas: [
        {
          label: "Normal Matrices & Spectral Theorem",
          latex:
            "A^*A = AA^* \\iff A = U\\Lambda U^* \\quad \\bigl(U^*U = UU^* = I\\bigr)",
          condition:
            "Hermitian ($A^*=A$), Skew-Hermitian ($A^*=-A$), and Unitary ($U^*U=I$) matrices are all normal — hence every one is unitarily diagonalizable over $\\mathbb{C}$ with mutually orthogonal eigenvectors.",
        },
        {
          label: "Unitary Norm & Inner-Product Preservation",
          latex:
            "U^* = U^{-1} \\;\\Longrightarrow\\; \\langle U\\mathbf{x}, U\\mathbf{y}\\rangle = \\langle \\mathbf{x}, \\mathbf{y}\\rangle, \\qquad \\|U\\mathbf{x}\\|_2 = \\|\\mathbf{x}\\|_2, \\qquad |\\det U| = 1",
          note: "Columns (and rows) of a unitary matrix form an orthonormal basis of $\\mathbb{C}^n$.",
        },
      ],
      table: {
        title: "Spectral & Geometric Properties of Special Real and Complex Matrix Classes",
        headers: ["Matrix Class", "Defining Relation", "Eigenvalue Constraint", "Eigenvectors & Diagonalization"],
        rows: [
          [
            "Hermitian",
            "$A^* = A$",
            "All $\\lambda_i \\in \\mathbb{R}$ (strictly real)",
            "Orthogonal for distinct $\\lambda$; always unitarily diagonalizable ($U\\Lambda U^*$)",
          ],
          [
            "Skew-Hermitian",
            "$A^* = -A$",
            "All $\\lambda_i \\in i\\mathbb{R}$ (purely imaginary or $0$)",
            "Diagonal elements are purely imaginary/zero; always unitarily diagonalizable",
          ],
          [
            "Unitary",
            "$U^*U = UU^* = I$",
            "All $|\\lambda_i| = 1$ (on unit circle)",
            "Orthogonal eigenbasis; preserves norms and angles ($\\|U\\mathbf{x}\\| = \\|\\mathbf{x}\\|$)",
          ],
          [
            "Real Symmetric",
            "$A^T = A$ ($A\\in\\mathbb{R}^{n\\times n}$)",
            "All $\\lambda_i \\in \\mathbb{R}$",
            "Real orthogonal diagonalization $A = Q\\Lambda Q^T$ ($Q^TQ = I$)",
          ],
          [
            "Real Skew-Symmetric",
            "$A^T = -A$ ($A\\in\\mathbb{R}^{n\\times n}$)",
            "Zero or pure-imaginary $\\pm i\\omega$ pairs",
            "Diagonal entries are $0$; even rank; unitarily diagonalizable over $\\mathbb{C}$",
          ],
          [
            "Real Orthogonal",
            "$Q^T Q = Q Q^T = I$",
            "$|\\lambda_i| = 1$ ($\\det Q = \\pm 1$)",
            "Rotations ($\\det = +1$) and reflections ($\\det = -1$); unitarily diagonalizable over $\\mathbb{C}$",
          ],
        ],
      },
    },
    {
      id: "cayley-hamilton",
      title: "4. Cayley–Hamilton Theorem (Statement, Inverse & Power Reduction)",
      accentHex: "#B95869",
      formulas: [
        {
          label: "Cayley–Hamilton Theorem (Statement)",
          latex:
            "p(\\lambda) = \\det(\\lambda I - A) = \\lambda^n + c_{n-1}\\lambda^{n-1} + \\cdots + c_1\\lambda + c_0 \\implies p(A) = A^n + c_{n-1}A^{n-1} + \\cdots + c_1 A + c_0 I = \\mathbf{0}",
          condition:
            "Holds for EVERY $n\\times n$ matrix $A$ over $\\mathbb{R}$ or $\\mathbb{C}$, even when $A$ is defective and not diagonalizable.",
        },
        {
          label: "Polynomial Formula for A⁻¹ & High Powers Aᵏ",
          latex:
            "A^{-1} = -\\frac{1}{c_0}\\bigl(A^{n-1} + c_{n-1}A^{n-2} + \\cdots + c_1 I\\bigr), \\qquad A^k = r(A) \\;\\bigl(\\text{where } \\lambda^k = q(\\lambda)p(\\lambda) + r(\\lambda)\\bigr)",
          condition: "Inverse formula requires $c_0 = (-1)^n\\det(A) \\neq 0$ (invertible $A$).",
        },
      ],
      examples: [
        {
          title: "Verify Cayley–Hamilton & Compute A⁻¹ and A³ for a 2×2 Matrix",
          stepsLatex: [
            "A = \\begin{bmatrix} 3 & 1 \\\\ 1 & 2 \\end{bmatrix} \\implies p(\\lambda) = \\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = \\lambda^2 - 5\\lambda + 5",
            "p(A) = A^2 - 5A + 5I = \\begin{bmatrix} 10 & 5 \\\\ 5 & 5 \\end{bmatrix} - \\begin{bmatrix} 15 & 5 \\\\ 5 & 10 \\end{bmatrix} + \\begin{bmatrix} 5 & 0 \\\\ 0 & 5 \\end{bmatrix} = \\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix}",
            "A^2 - 5A + 5I = \\mathbf{0} \\implies A^{-1} = \\frac{1}{5}(5I - A) = \\frac{1}{5}\\begin{bmatrix} 2 & -1 \\\\ -1 & 3 \\end{bmatrix}",
            "A^3 = A(5A - 5I) = 5A^2 - 5A = 5(5A - 5I) - 5A = 20A - 25I = \\begin{bmatrix} 35 & 20 \\\\ 20 & 15 \\end{bmatrix}",
          ],
          takeaway:
            "Cayley–Hamilton expresses every positive power $A^k$ ($k \\ge n$) and $A^{-1}$ as a polynomial of degree at most $n - 1$ in $A$.",
        },
      ],
    },
    {
      id: "projections-quadratic-svd",
      title: "5. Orthogonal Projections, Least Squares, Quadratic Forms & SVD",
      accentHex: "#96B898",
      formulas: [
        {
          label: "Normal Equations & Orthogonal Projection Operator",
          latex:
            "A^T A\\,\\hat{\\mathbf{x}} = A^T\\mathbf{b}, \\qquad \\mathbf{p} = P\\mathbf{b} = A(A^T A)^{-1}A^T\\mathbf{b}, \\qquad \\mathbf{e} = \\mathbf{b} - \\mathbf{p} \\in \\mathcal{C}(A)^\\perp",
          condition: "Requires full column rank ($\\operatorname{rank}(A) = n$) so $A^T A$ is positive definite and invertible.",
        },
        {
          label: "Quadratic Forms & Principal Axis Diagonalization",
          latex:
            "q(\\mathbf{x}) = \\mathbf{x}^T A\\mathbf{x} = \\sum_{i=1}^n \\lambda_i y_i^2 \\qquad (A = Q\\Lambda Q^T,\\; \\mathbf{y} = Q^T\\mathbf{x})",
          note: "Positive definite iff all $\\lambda_i > 0$; indefinite (saddle) iff eigenvalues take both positive and negative signs.",
        },
        {
          label: "Singular Value Decomposition (SVD)",
          latex:
            "A = U\\Sigma V^T = \\sum_{i=1}^{r} \\sigma_i\\mathbf{u}_i\\mathbf{v}_i^T, \\qquad A\\mathbf{v}_i = \\sigma_i\\mathbf{u}_i, \\quad \\sigma_i = \\sqrt{\\lambda_i(A^* A)} \\ge 0",
          condition: "Holds for EVERY $m \\times n$ real or complex matrix (replacing $V^T$ by $V^*$ over $\\mathbb{C}$).",
        },
      ],
    },
  ],
};
