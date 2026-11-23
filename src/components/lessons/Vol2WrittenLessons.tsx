import React from "react";
import Link from "next/link";
import { KaTeXMath } from "@/components/math/KaTeXMath";

export function VectorSpacesSubspacesLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)] block">
            First-Principles Vector Space Theory • Ch. 2.1.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Vector Spaces over <KaTeXMath math="\mathbb{R}" /> &amp;{" "}
            <KaTeXMath math="\mathbb{C}" />, The Subspace Test &amp; Non-Subspace Traps
          </h2>
        </div>
        <Link
          href="/formulas/linear-algebra-spaces-systems"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-y)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-y)] transition-colors shrink-0"
        >
          Open Spaces &amp; Systems Formula Sheet →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. TWO-STEP SUBSPACE TEST
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="W \neq \emptyset \;\land\; (\alpha\mathbf{u} + \beta\mathbf{v} \in W)"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            Because all vector-addition axioms inherit automatically from ambient space{" "}
            <KaTeXMath math="V" />, verifying non-emptiness (<KaTeXMath math="\mathbf{0} \in W" />)
            plus closure under linear combinations proves <KaTeXMath math="W" /> is a subspace.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. REAL VS. COMPLEX SCALARS
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="\dim_{\mathbb{C}}(\mathbb{C}^n) = n, \qquad \dim_{\mathbb{R}}(\mathbb{C}^n) = 2n"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            Multiplying by complex scalars <KaTeXMath math="c \in \mathbb{C}" /> turns{" "}
            <KaTeXMath math="(1, 0)" /> and <KaTeXMath math="(i, 0)" /> dependent over{" "}
            <KaTeXMath math="\mathbb{C}" /> yet linearly independent over{" "}
            <KaTeXMath math="\mathbb{R}" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            3. CLASSIC NON-SUBSPACE TRAPS
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="x + y = 1, \quad x \ge 0, \quad \text{axes } \{xy = 0\}"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            Shifted affine planes miss <KaTeXMath math="\mathbf{0}" />, first quadrants fail negative
            scaling (<KaTeXMath math="-1 \cdot \mathbf{v}" />), and unions of lines fail vector
            addition.
          </p>
        </div>
      </div>
    </section>
  );
}

export function IndependenceBasisDimensionLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="border-b border-[var(--border-subtle)] pb-3">
        <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
          Echelon Reduction, Basis &amp; Dimension • Ch. 2.1.2
        </span>
        <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
          Detecting Linear Independence &amp; Dimension via Row Echelon Form
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. ROW ECHELON FORM (REF) TEST
          </span>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            Place candidate vectors as columns of <KaTeXMath math="A" /> and reduce to echelon form.
            Pivot columns correspond directly to a maximal linearly independent subset in{" "}
            <KaTeXMath math="A" />; free columns are combinations of earlier pivot columns.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            2. DIMENSION EQUIVALENCES IN ℝⁿ
          </span>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            Every basis of <KaTeXMath math="V" /> contains the exact same count{" "}
            <KaTeXMath math="n = \dim V" /> of vectors. More than <KaTeXMath math="n" /> vectors
            in <KaTeXMath math="\mathbb{F}^n" /> are always dependent; fewer than{" "}
            <KaTeXMath math="n" /> can never span <KaTeXMath math="\mathbb{F}^n" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. SUBSPACE SUM DIMENSION LAW
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="\dim(W_1 + W_2) = \dim W_1 + \dim W_2 - \dim(W_1 \cap W_2)"
              block
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function RankNullityLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-4">
      <div className="border-b border-[var(--border-subtle)] pb-3">
        <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
          General Vector-Space Rank–Nullity • Ch. 2.1.3
        </span>
        <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
          Kernel, Range &amp; Rank–Nullity for Any Linear Map <KaTeXMath math="T: V \to W" />
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. KERNEL &amp; INJECTIVITY
          </span>
          <p>
            <KaTeXMath math="\ker(T) = \{\mathbf{v} \in V : T(\mathbf{v}) = \mathbf{0}\}" /> is a
            subspace of <KaTeXMath math="V" />. A linear map <KaTeXMath math="T" /> is one-to-one
            if and only if <KaTeXMath math="\ker(T) = \{\mathbf{0}\}" /> (<KaTeXMath math="\text{nullity}=0" />).
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            2. CONSERVATION OF DIMENSION
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\dim\operatorname{im}(T) + \dim\ker(T) = \dim V" block />
          </div>
          <p>
            Every domain basis extends cleanly from a basis of <KaTeXMath math="\ker(T)" />, whose
            remaining vectors map bijectively onto a basis of <KaTeXMath math="\operatorname{im}(T)" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. SQUARE BIJECTION EQUIVALENCE
          </span>
          <p>
            When <KaTeXMath math="\dim V = \dim W = n" />, injectivity (<KaTeXMath math="\text{nullity}=0" />),
            surjectivity (<KaTeXMath math="\text{rank}=n" />), and invertibility (<KaTeXMath math="\det A \neq 0" />)
            all stand or fall together.
          </p>
        </div>
      </div>
    </section>
  );
}

export function GaussEliminationSystemsLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)] block">
            Rouché–Capelli Rank Theorem • Ch. 2.1.4
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Homogeneous vs. Non-Homogeneous Systems via Rank &amp; Gauss Elimination
          </h2>
        </div>
        <Link
          href="/formulas/linear-algebra-spaces-systems#linear-systems-gauss"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-y)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-y)] transition-colors shrink-0"
        >
          See Linear Systems Reference Table →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. ROW-REDUCTION INVARIANCE
          </span>
          <p>
            Swapping rows, scaling a row by <KaTeXMath math="c \neq 0" />, and replacing{" "}
            <KaTeXMath math="R_i \leftarrow R_i + cR_j" /> preserve the exact solution set while
            exposing <KaTeXMath math="r = \operatorname{rank}(A)" /> pivot positions.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            2. ROUCHÉ–CAPELLI CONSISTENCY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\text{Consistent} \iff \operatorname{rank}(A) = \operatorname{rank}([A \mid \mathbf{b}])"
              block
            />
          </div>
          <p>
            If reducing <KaTeXMath math="[A\mid\mathbf{b}]" /> creates a row{" "}
            <KaTeXMath math="[0\;\cdots\;0 \mid c]" /> with <KaTeXMath math="c \neq 0" />,{" "}
            <KaTeXMath math="\mathbf{b} \notin \mathcal{C}(A)" /> and zero solutions exist.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            3. PARTICULAR + HOMOGENEOUS STRUCTURE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\mathbf{x} = \mathbf{x}_p + \mathbf{x}_h \quad (\mathbf{x}_h \in \mathcal{N}(A))" block />
          </div>
          <p>
            Every consistent non-homogeneous solution translates the <KaTeXMath math="(n-r)" />-dim
            homogeneous nullspace away from the origin by one fixed particular vector{" "}
            <KaTeXMath math="\mathbf{x}_p" />.
          </p>
        </div>
      </div>
    </section>
  );
}

export function LinearTransformationsRepLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-4">
      <div className="border-b border-[var(--border-subtle)] pb-3">
        <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
          Matrix Representation &amp; Similarity • Ch. 2.2.1
        </span>
        <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
          Representing Abstract Linear Transformations <KaTeXMath math="T: V \to W" /> Relative to Bases
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. COLUMNS FROM BASIS IMAGES
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="[T]_{\mathcal{B}\to\mathcal{C}} = \bigl[\,[T(\mathbf{v}_1)]_{\mathcal{C}} \mid \cdots \mid [T(\mathbf{v}_n)]_{\mathcal{C}}\,\bigr]"
              block
            />
          </div>
          <p>
            For finite-dimensional spaces (<KaTeXMath math="\dim V = n" />,{" "}
            <KaTeXMath math="\dim W = m" />), transforming any vector simplifies to matrix product{" "}
            <KaTeXMath math="[T(\mathbf{x})]_{\mathcal{C}} = [T]_{\mathcal{B}\to\mathcal{C}}[\mathbf{x}]_{\mathcal{B}}" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            2. DERIVATIVE &amp; ROTATION EXAMPLES
          </span>
          <p>
            Even differentiation <KaTeXMath math="D(p) = p'" /> on polynomials{" "}
            <KaTeXMath math="\mathcal{P}_2" /> relative to <KaTeXMath math="(1, x, x^2)" /> acts as a
            concrete <KaTeXMath math="3\times 3" /> upper-triangular nilpotent matrix!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. CHANGE-OF-BASIS SIMILARITY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="[T]_{\mathcal{B}'} = P^{-1}[T]_{\mathcal{B}} P" block />
          </div>
          <p>
            Switching coordinates of a single operator <KaTeXMath math="T: V \to V" /> yields similar
            matrices sharing identical rank, determinant, trace, and eigenvalues.
          </p>
        </div>
      </div>
    </section>
  );
}

export function OrthogonalityGramSchmidtLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-4">
      <div className="border-b border-[var(--border-subtle)] pb-3">
        <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
          Orthonormal Bases • Ch. 2.2.3
        </span>
        <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
          Building Orthogonal Bases via the Gram–Schmidt Process
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. STEP-BY-STEP PROJECTION REMOVAL
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\mathbf{q}_k = \mathbf{v}_k - \sum_{j=1}^{k-1} \frac{\mathbf{q}_j^T \mathbf{v}_k}{\mathbf{q}_j^T \mathbf{q}_j}\,\mathbf{q}_j"
              block
            />
          </div>
          <p>
            Subtracting each earlier orthogonal direction leaves only the component strictly
            perpendicular to <KaTeXMath math="\operatorname{span}\{\mathbf{v}_1,\dots,\mathbf{v}_{k-1}\}" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. NORMALIZATION TO ORTHONORMAL
          </span>
          <p>
            Scaling each <KaTeXMath math="\hat{\mathbf{q}}_k = \mathbf{q}_k / \|\mathbf{q}_k\|" /> turns{" "}
            <KaTeXMath math="A^T A" /> inside normal equations into the identity matrix, giving
            projection <KaTeXMath math="P = Q Q^T" /> directly with zero inversion!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. ORTHOGONAL COMPLEMENT BRIDGE
          </span>
          <p>
            In Chapter 2.2.4, we generalize dot products and lengths to weighted real and complex{" "}
            <KaTeXMath math="\mathbb{C}^n" /> spaces bounded universally by Cauchy–Schwarz.
          </p>
        </div>
      </div>
    </section>
  );
}

export function InnerProductCauchySchwarzLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            Inner Product Axioms &amp; Norm Inequalities • Ch. 2.2.4
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Real &amp; Complex Inner Products, Norms and The Cauchy–Schwarz Inequality
          </h2>
        </div>
        <Link
          href="/formulas/linear-algebra-spaces-systems#inner-products-norms-cs"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-x)] transition-colors shrink-0"
        >
          Open Inner Product Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. HERMITIAN INNER PRODUCT AXIOMS
          </span>
          <p>
            Over <KaTeXMath math="\mathbb{C}" />, <KaTeXMath math="\langle \mathbf{u}, \mathbf{v}\rangle" /> satisfies
            conjugate symmetry (<KaTeXMath math="\overline{\langle\mathbf{v},\mathbf{u}\rangle}" />), linearity, and
            positive definiteness (<KaTeXMath math="\langle \mathbf{u},\mathbf{u}\rangle \ge 0" />, zero iff{" "}
            <KaTeXMath math="\mathbf{u}=\mathbf{0}" />).
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. CAUCHY–SCHWARZ INEQUALITY (STATEMENT)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="|\langle \mathbf{u}, \mathbf{v}\rangle| \le \|\mathbf{u}\|\,\|\mathbf{v}\| \quad (\text{equality} \iff \mathbf{u},\mathbf{v}\text{ dependent})"
              block
            />
          </div>
          <p>
            Holds in every real and complex inner product space (including weighted spaces and{" "}
            <KaTeXMath math="L^2" /> integrals!), guaranteeing <KaTeXMath math="|\cos\theta| \le 1" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            3. INDUCED VS. GENERAL NORMS
          </span>
          <p>
            A norm arises from an inner product if and only if it obeys the Parallelogram Law{" "}
            <KaTeXMath math="\|\mathbf{u}+\mathbf{v}\|^2 + \|\mathbf{u}-\mathbf{v}\|^2 = 2\|\mathbf{u}\|^2 + 2\|\mathbf{v}\|^2" />
            —satisfied by <KaTeXMath math="L_2" />, yet violated by <KaTeXMath math="L_1" /> and{" "}
            <KaTeXMath math="L_\infty" />.
          </p>
        </div>
      </div>
    </section>
  );
}

export function DiagonalizationEigenLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-4">
      <div className="border-b border-[var(--border-subtle)] pb-3">
        <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
          Multiplicity &amp; Diagonalizability Criteria • Ch. 2.3.1
        </span>
        <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
          When Is a Matrix Diagonalizable? Algebraic vs. Geometric Multiplicity
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. DISTINCT EIGENVALUES RULE
          </span>
          <p>
            Eigenvectors attached to distinct eigenvalues <KaTeXMath math="\lambda_1, \dots, \lambda_k" /> are
            always linearly independent. Thus any <KaTeXMath math="n\times n" /> matrix with{" "}
            <KaTeXMath math="n" /> distinct roots is immediately diagonalizable.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. EXACT CRITERION (m_g = m_a)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="A = P\Lambda P^{-1} \iff m_g(\lambda_i) = \dim\mathcal{N}(A-\lambda_i I) = m_a(\lambda_i)\;\forall i"
              block
            />
          </div>
          <p>
            Even with repeated roots, an identity matrix <KaTeXMath math="cI" /> has{" "}
            <KaTeXMath math="m_g = m_a = n" /> and stays diagonal, whereas a shear loses eigenvectors.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            3. UNIVERSALITY OF CAYLEY–HAMILTON
          </span>
          <p>
            Diagonalizable matrices compute <KaTeXMath math="A^k = P\Lambda^k P^{-1}" /> cleanly;
            even when <KaTeXMath math="A" /> is defective, Chapter 2.3.4 proves{" "}
            <KaTeXMath math="p(A) = \mathbf{0}" /> still simplifies every power <KaTeXMath math="A^k" />!
          </p>
        </div>
      </div>
    </section>
  );
}

export function HermitianUnitaryCayleyLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Complex Matrix Spectra &amp; Cayley–Hamilton • Ch. 2.3.4
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Hermitian, Skew-Hermitian &amp; Unitary Properties + Cayley–Hamilton Statement
          </h2>
        </div>
        <Link
          href="/formulas/linear-algebra-eigen-decompositions"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open Full Special Matrices Table →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            1. HERMITIAN (A* = A) &amp; REAL EIGENVALUES
          </span>
          <p>
            From <KaTeXMath math="\lambda\|\mathbf{v}\|^2 = \langle\mathbf{v}, A\mathbf{v}\rangle = \langle A\mathbf{v},\mathbf{v}\rangle = \overline{\lambda}\|\mathbf{v}\|^2" />,
            every eigenvalue is real (<KaTeXMath math="\lambda \in \mathbb{R}" />) and distinct eigenspaces are orthogonal.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. SKEW-HERMITIAN &amp; UNITARY LAWS
          </span>
          <p>
            Skew-Hermitian matrices (<KaTeXMath math="A^* = -A" />) lock eigenvalues onto{" "}
            <KaTeXMath math="i\mathbb{R}" /> (diagonal entries purely imaginary). Unitary matrices (
            <KaTeXMath math="U^*U = I" />) preserve lengths and restrict all eigenvalues to{" "}
            <KaTeXMath math="|\lambda| = 1" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            3. CAYLEY–HAMILTON (STATEMENT)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="p(\lambda) = \det(\lambda I - A) \implies p(A) = \mathbf{0}" block />
          </div>
          <p>
            Every square matrix satisfies its own characteristic equation (multiplying the constant
            term by <KaTeXMath math="I" />), enabling polynomial computation of <KaTeXMath math="A^{-1}" />{" "}
            and <KaTeXMath math="A^k" />.
          </p>
        </div>
      </div>
    </section>
  );
}
