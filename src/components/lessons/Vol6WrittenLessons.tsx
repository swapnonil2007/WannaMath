import React from "react";
import Link from "next/link";
import { KaTeXMath } from "@/components/math/KaTeXMath";

export function JacobiGaussSeidelLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
            Matrix Splitting &amp; Spectral Convergence • Ch. 6.2.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Jacobi vs. Gauss–Seidel Iteration &amp; Diagonal Dominance
          </h2>
        </div>
        <Link
          href="/formulas/numerical-analysis#iterative-linear-solvers"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-sweep)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-sweep)] transition-colors shrink-0"
        >
          Open Iterative Solver Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. A = D + L + U SPLITTING
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\mathbf{x}^{(k+1)} = -D^{-1}(L+U)\mathbf{x}^{(k)} + D^{-1}\mathbf{b}"
              block
            />
          </div>
          <p>
            Jacobi inverts only the diagonal <KaTeXMath math="D" />, keeping every component{" "}
            <KaTeXMath math="x_j^{(k)}" /> frozen during sweep <KaTeXMath math="k+1" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            2. GAUSS–SEIDEL IN-PLACE SWEEP
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\mathbf{x}^{(k+1)} = -(D+L)^{-1}U\mathbf{x}^{(k)} + (D+L)^{-1}\mathbf{b}"
              block
            />
          </div>
          <p>
            Forward substitution immediately reuses newly computed <KaTeXMath math="x_1^{(k+1)},\dots,x_{i-1}^{(k+1)}" />,
            halving memory storage and roughly doubling convergence speed on diagonally dominant systems.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            3. STRICT DIAGONAL DOMINANCE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="|a_{ii}| > \sum_{j \neq i} |a_{ij}| \;\forall i \implies \text{Converges}" block />
          </div>
          <p>
            If one row fails dominance, always test reordering rows before abandoning iterative
            solvers—simple equation swaps often restore strict dominance immediately!
          </p>
        </div>
      </div>
    </section>
  );
}

export function TranscendentalRootsLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            Bracketing vs. Open Root Solvers • Ch. 6.2.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Convergence Order &amp; Failure Modes Across All Four Root Methods
          </h2>
        </div>
        <Link
          href="/formulas/numerical-analysis#transcendental-roots"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-x)] transition-colors shrink-0"
        >
          Open Root-Finding Table →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1.5">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            BISECTION (ORDER 1)
          </span>
          <p>
            Never diverges once <KaTeXMath math="f(a_0)f(b_0) < 0" /> holds;{" "}
            <KaTeXMath math="k \ge \lceil \log_2((b_0-a_0)/\varepsilon)\rceil" /> guarantees{" "}
            <KaTeXMath math="\varepsilon" />-tolerance unconditionally.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1.5">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            REGULA FALSI (CHORD)
          </span>
          <p>
            Interpolates values linearly using <KaTeXMath math="c_k = \frac{a_k f(b_k) - b_k f(a_k)}{f(b_k)-f(a_k)}" />;
            often beats Bisection, unless fixed convexity freezes one endpoint.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1.5">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            FIXED-POINT (CONTRACTING)
          </span>
          <p>
            Success hinges completely on rearranging <KaTeXMath math="f(x)=0" /> into{" "}
            <KaTeXMath math="x=g(x)" /> with <KaTeXMath math="|g'(r)| < 1" />; otherwise cobwebs
            spiral outward.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1.5">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            NEWTON–RAPHSON (ORDER 2)
          </span>
          <p>
            Doubles accurate digits every step when <KaTeXMath math="f'(r) \neq 0" />; drops back
            to linear speed on multiple roots (<KaTeXMath math="(x-r)^m" />) or fails if{" "}
            <KaTeXMath math="f'(x_n)=0" />.
          </p>
        </div>
      </div>
    </section>
  );
}

export function FiniteDifferencesInterpolationLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Operators, Polynomial Uniqueness &amp; Error • Ch. 6.2.3
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Finite Difference Operators, Newton Formulas, Lagrange &amp; Interpolation Error
          </h2>
        </div>
        <Link
          href="/formulas/numerical-analysis#finite-differences-interpolation"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open Interpolation Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. DIFFERENCE ANNIHILATION
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\Delta^n (a_n x^n + \cdots + a_0) = n!\,a_n h^n, \qquad \Delta^{n+1} = 0" block />
          </div>
          <p>
            Each forward difference acts like a discrete derivative scaled by <KaTeXMath math="h" />:
            the <KaTeXMath math="k" />-th column turns constant for degree-<KaTeXMath math="k" /> data.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            2. CHOOSING FORWARD VS. BACKWARD VS. LAGRANGE
          </span>
          <p>
            At full degree <KaTeXMath math="n" />, all three produce the exact same unique degree-
            <KaTeXMath math="n" /> polynomial! Truncated forms differ: use Newton Forward near{" "}
            <KaTeXMath math="x_0" />, Backward near <KaTeXMath math="x_n" />, and Lagrange whenever
            nodes have uneven spacing.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            3. CAUCHY INTERPOLATION REMAINDER
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="R_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}\prod_{i=0}^n(x - x_i)"
              block
            />
          </div>
          <p>
            Zero at every data node <KaTeXMath math="x_i" />, yet uniform high-degree grids grow{" "}
            <KaTeXMath math="\prod(x-x_i)" /> near boundaries (the Runge phenomenon).
          </p>
        </div>
      </div>
    </section>
  );
}

export function QuadratureRulesLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            Composite Newton–Cotes Quadrature • Ch. 6.2.4
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Composite Trapezoidal Rule &amp; Simpson&apos;s 1/3 Rule Formulas
          </h2>
        </div>
        <Link
          href="/formulas/numerical-analysis#numerical-integration"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-x)] transition-colors shrink-0"
        >
          Open Quadrature Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            COMPOSITE TRAPEZOIDAL RULE (ANY n ≥ 1)
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\int_a^b f(x)\,dx \approx \frac{h}{2}\bigl[y_0 + 2(y_1 + \cdots + y_{n-1}) + y_n\bigr], \quad h = \frac{b-a}{n}"
              block
            />
          </div>
          <p>
            Error scales as <KaTeXMath math="O(h^2)" />: halving step size <KaTeXMath math="h" /> reduces
            global error by a factor of <KaTeXMath math="4" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            COMPOSITE SIMPSON&apos;S 1/3 RULE (EVEN n REQUIRED)
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\int_a^b f(x)\,dx \approx \frac{h}{3}\Bigl[y_0 + 4\!\!\sum_{\text{odd }i} y_i + 2\!\!\sum_{\text{even }i} y_i + y_n\Bigr]"
              block
            />
          </div>
          <p>
            Because every quadratic arc spans two subintervals, <KaTeXMath math="n" /> must be even.
            Symmetry cancels the cubic term, achieving <KaTeXMath math="O(h^4)" /> accuracy (<KaTeXMath math="16\times" />{" "}
            error drop when halving <KaTeXMath math="h" />).
          </p>
        </div>
      </div>
    </section>
  );
}

export function RungeKuttaLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
            Truncation Order &amp; Step Stability • Ch. 6.2.5
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Local vs. Global Truncation Error &amp; RK4 Stability
          </h2>
        </div>
        <Link
          href="/formulas/numerical-analysis#numerical-ode-solvers"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-sweep)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-sweep)] transition-colors shrink-0"
        >
          Open ODE Stepper Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1.5">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. LOCAL VS. GLOBAL ORDER
          </span>
          <p>
            Accumulating <KaTeXMath math="N = (T-t_0)/h" /> steps drops convergence by one power of{" "}
            <KaTeXMath math="h" />: local <KaTeXMath math="O(h^5)" /> per RK4 step yields global{" "}
            <KaTeXMath math="O(h^4)" /> error at final time <KaTeXMath math="T" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1.5">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. DERIVATIVE-FREE TAYLOR MATCH
          </span>
          <p>
            When <KaTeXMath math="f(t, y) = f(t)" /> depends purely on time, RK4 reduces identically
            to Simpson&apos;s 1/3 quadrature rule across <KaTeXMath math="[t_n, t_n + h]" />!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1.5">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. EXPLICIT STABILITY GUARD
          </span>
          <p>
            For decay <KaTeXMath math="y' = \lambda y" /> (<KaTeXMath math="\lambda < 0" />), Forward Euler
            blows up beyond <KaTeXMath math="h > 2/|\lambda|" />, while RK4 extends stability up to{" "}
            <KaTeXMath math="h \approx 2.785/|\lambda|" />.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ContinuousPdfCdfLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-grid)] block">
            Probability Density &amp; Moments • Ch. 6.1.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Probability Density, Cumulative Integrals, Moments &amp; Reliability Hazard Regimes
          </h2>
        </div>
        <Link
          href="/formulas/probability-distributions#pdf-cdf-axioms"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-grid)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-grid)] transition-colors shrink-0"
        >
          Open PDF &amp; CDF Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-grid)] block">
            1. INTERVAL MASS &amp; DENSITY &gt; 1 RULE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="P(a \le X \le b) = \int_a^b f_X(x)\,dx = F_X(b) - F_X(a)" block />
          </div>
          <p>
            Unlike discrete probabilities, <KaTeXMath math="f_X(x)" /> is probability <em>per unit length</em> and can
            exceed <KaTeXMath math="1" /> over narrow intervals so long as total integral area across{" "}
            <KaTeXMath math="\mathbb{R}" /> equals <KaTeXMath math="1" />. Because every single point has{" "}
            <KaTeXMath math="P(X=x)=0" />, <KaTeXMath math="F'_X(x) = f_X(x)" /> turns peak density straight into
            steepest CDF slope.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. MOMENTS &amp; TRANSFORM JACOBIAN
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto space-y-1">
            <KaTeXMath math="\mu = \int x f_X(x)\,dx, \qquad \sigma^2 = \int (x-\mu)^2 f_X(x)\,dx" block />
            <KaTeXMath math="f_Y(y) = f_X\bigl(g^{-1}(y)\bigr)\left|\frac{d}{dy}g^{-1}(y)\right|" block />
          </div>
          <p>
            Expectation <KaTeXMath math="\mu" /> acts as the horizontal center-of-mass pivot while variance{" "}
            <KaTeXMath math="\sigma^2" /> measures rotational inertia around <KaTeXMath math="\mu" />. Under any
            strictly monotone map <KaTeXMath math="Y=g(X)" />, the Jacobian stretch factor preserves probability area.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            3. MEMORYLESS &amp; WEIBULL HAZARD REGIMES
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="h(x) = \frac{f_X(x)}{1 - F_X(x)} = -\frac{d}{dx}\ln S(x)" block />
          </div>
          <p>
            Exponential lifetimes lock hazard rate constant (<KaTeXMath math="h(x)=\lambda" />, pure memorylessness).
            Weibull shape <KaTeXMath math="k" /> spans all three reliability phases: infant mortality (
            <KaTeXMath math="k < 1" /> decreasing hazard), constant random shocks (<KaTeXMath math="k = 1" />), and
            mechanical wear-out (<KaTeXMath math="k > 1" /> rising hazard).
          </p>
        </div>
      </div>

      <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-wrap items-center justify-between gap-3 text-xs font-math-serif text-[var(--text-secondary)]">
        <span>
          <strong className="font-tabular-mono uppercase text-[var(--math-ink-x)] mr-2">
            Explore Deeper in Volume S:
          </strong>
          Mixed CDF jumps, seven special continuous families, Z-scores &amp; Q-Q plots, and multi-branch{" "}
          <KaTeXMath math="Y = g(X)" /> Jacobian sums.
        </span>
        <div className="flex flex-wrap gap-2 font-tabular-mono">
          <Link
            href="/statistics/random-variables-moments/discrete-continuous-mixed-random-variables"
            className="px-2.5 py-1 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-panel)] text-[var(--math-ink-z)] transition-colors"
          >
            Ch. S.3.1 Mixed RVs →
          </Link>
          <Link
            href="/statistics/special-distributions-reliability/special-continuous-distributions"
            className="px-2.5 py-1 border border-[var(--border-subtle)] hover:border-[var(--math-ink-sweep)] bg-[var(--bg-panel)] text-[var(--math-ink-sweep)] transition-colors"
          >
            Ch. S.4.2 Continuous Laws →
          </Link>
          <Link
            href="/statistics/special-distributions-reliability/normal-distribution-z-scores-qq-plots"
            className="px-2.5 py-1 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-panel)] text-[var(--math-ink-x)] transition-colors"
          >
            Ch. S.4.3 Normal &amp; Q-Q →
          </Link>
          <Link
            href="/statistics/functions-of-random-variables/distribution-of-function-cdf-jacobian"
            className="px-2.5 py-1 border border-[var(--border-subtle)] hover:border-[var(--math-ink-lower)] bg-[var(--bg-panel)] text-[var(--math-ink-lower)] transition-colors"
          >
            Ch. S.5.1 Y = g(X) →
          </Link>
        </div>
      </div>
    </section>
  );
}

export function JointBivariateCovarianceLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)] block">
            Joint Densities &amp; Covariance • Ch. 6.1.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Marginal Projections, Conditional Variance Shrinkage, Uncorrelated Traps &amp; Ellipses
          </h2>
        </div>
        <Link
          href="/formulas/probability-distributions#joint-marginal-conditional"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-y)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-y)] transition-colors shrink-0"
        >
          Open Joint &amp; Covariance Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. SHADOW MARGINALIZATION VS. SLICING
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto space-y-1">
            <KaTeXMath math="f_X(x) = \int_{-\infty}^{\infty} f_{X,Y}(x,y)\,dy" block />
            <KaTeXMath math="f_{Y|X}(y \mid x_0) = \frac{f_{X,Y}(x_0,y)}{f_X(x_0)}" block />
          </div>
          <p>
            Marginalizing crushes all 3D density volume perpendicularly onto one coordinate wall, whereas conditioning at{" "}
            <KaTeXMath math="X = x_0" /> (<KaTeXMath math="f_X(x_0) > 0" />) slices vertically and renormalizes that
            1D cross-section to area <KaTeXMath math="1" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            2. GAUSSIAN SLICE &amp; UNCORRELATED TRAP
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="Y \mid (X=x_0) \sim \mathcal{N}\!\left(\rho\frac{\sigma_y}{\sigma_x}x_0,\; \sigma_y^2(1-\rho^2)\right)"
              block
            />
          </div>
          <p>
            Observing correlated <KaTeXMath math="X=x_0" /> tilts the regression mean while shrinking spread cleanly by{" "}
            <KaTeXMath math="\sqrt{1-\rho^2}" />. <strong>Trap:</strong> <KaTeXMath math="\operatorname{Cov}=0" />{" "}
            proves independence <em>only</em> for jointly Gaussian pairs—e.g. <KaTeXMath math="Y=X^2" /> around
            symmetric <KaTeXMath math="X\sim\mathcal{N}(0,1)" /> has <KaTeXMath math="\rho=0" /> yet total dependence!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-diff)] block">
            3. MAHALANOBIS CONFIDENCE ELLIPSES
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\mathbf{x}^T \Sigma^{-1} \mathbf{x} = k^2 \quad (k = 1, 2)" block />
          </div>
          <p>
            Level contours of a bivariate Gaussian align along the orthogonal eigenvectors of covariance matrix{" "}
            <KaTeXMath math="\Sigma" /> with radii set by <KaTeXMath math="\sqrt{\lambda_i}" />, remaining strictly
            positive-definite while <KaTeXMath math="|\rho| < 1" />.
          </p>
        </div>
      </div>

      <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-wrap items-center justify-between gap-3 text-xs font-math-serif text-[var(--text-secondary)]">
        <span>
          <strong className="font-tabular-mono uppercase text-[var(--math-ink-y)] mr-2">
            Explore Deeper in Volume S:
          </strong>
          Non-rectangular joint supports, zero-covariance counterexamples, and 2D Mahalanobis Bivariate Normal ellipses.
        </span>
        <div className="flex flex-wrap gap-2 font-tabular-mono">
          <Link
            href="/statistics/joint-distributions/joint-pmf-pdf-nonrectangular-marginals"
            className="px-2.5 py-1 border border-[var(--border-subtle)] hover:border-[var(--math-ink-grid)] bg-[var(--bg-panel)] text-[var(--math-ink-grid)] transition-colors"
          >
            Ch. S.6.1 Joint Supports →
          </Link>
          <Link
            href="/statistics/joint-distributions/product-moments-correlation-independence"
            className="px-2.5 py-1 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-panel)] text-[var(--math-ink-z)] transition-colors"
          >
            Ch. S.6.2 Cov = 0 Traps →
          </Link>
          <Link
            href="/statistics/joint-distributions/bivariate-normal-distribution"
            className="px-2.5 py-1 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-panel)] text-[var(--math-ink-x)] transition-colors"
          >
            Ch. S.6.3 Bivariate Normal →
          </Link>
        </div>
      </div>
    </section>
  );
}
