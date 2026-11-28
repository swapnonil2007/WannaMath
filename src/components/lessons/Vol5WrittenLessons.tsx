import React from "react";
import Link from "next/link";
import { KaTeXMath } from "@/components/math/KaTeXMath";

export function ComplexAnalyticityHarmonicLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-lower)] block">
            Analyticity &amp; Conformal Geometry • Ch. 5.1.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Limits, Differentiability vs. Analyticity, Cauchy–Riemann &amp; Harmonic Conjugates
          </h2>
        </div>
        <Link
          href="/formulas/complex-analysis#complex-limits-cr-harmonic"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-lower)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-lower)] transition-colors shrink-0"
        >
          Open Analyticity Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. POINT DIFFERENTIABILITY ≠ ANALYTICITY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="f'(z_0) = \lim_{\Delta z \to 0}\frac{f(z_0+\Delta z)-f(z_0)}{\Delta z}"
              block
            />
          </div>
          <p>
            Unlike real calculus, <KaTeXMath math="\Delta z = r e^{i\theta} \to 0" /> must yield the exact same
            complex number from <em>every</em> angle <KaTeXMath math="\theta" />. Moreover,{" "}
            <KaTeXMath math="f" /> is <strong>analytic</strong> at <KaTeXMath math="z_0" /> only when{" "}
            <KaTeXMath math="f'(z)" /> exists on an entire open neighborhood disk{" "}
            <KaTeXMath math="|z-z_0| < \varepsilon" />.
          </p>
          <p>
            <strong>Trap Example:</strong> <KaTeXMath math="f(z) = |z|^2 = x^2 + y^2" /> satisfies{" "}
            <KaTeXMath math="u_x = 2x = 0 = v_y" /> and <KaTeXMath math="u_y = 2y = 0 = -v_x" /> at{" "}
            <KaTeXMath math="z=0" />, so <KaTeXMath math="f'(0)=0" />, yet it is differentiable nowhere else and
            is <em>nowhere analytic</em>.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. CAUCHY–RIEMANN &amp; CONFORMAL JACOBIAN
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto space-y-1">
            <KaTeXMath math="u_x = v_y, \quad u_y = -v_x, \qquad u_r = \frac{1}{r}v_\theta, \quad v_r = -\frac{1}{r}u_\theta" block />
            <KaTeXMath math="J_f = |f'(z)|\begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix}" block />
          </div>
          <p>
            When all four first partials are continuous on an open domain <KaTeXMath math="D" /> and satisfy
            Cartesian (or polar for <KaTeXMath math="r>0" />) Cauchy–Riemann symmetry, <KaTeXMath math="f=u+iv" /> is
            guaranteed analytic with derivative <KaTeXMath math="f'(z) = u_x + iv_x = v_y - iu_y" />. Wherever{" "}
            <KaTeXMath math="f'(z) \neq 0" />, the map acts as an isotropic scaling plus rigid rotation, preserving
            oriented curve angles.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. HARMONIC CONJUGATES &amp; MILNE–THOMSON
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto space-y-1">
            <KaTeXMath math="\nabla^2 u = u_{xx}+u_{yy}=0, \quad \nabla^2 v = 0, \quad \nabla u \cdot \nabla v = 0" block />
            <KaTeXMath math="f'(z) = \phi_1(z, 0) - i\,\phi_2(z, 0)" block />
          </div>
          <p>
            Equating mixed partials <KaTeXMath math="u_{xy}=u_{yx}" /> shows both <KaTeXMath math="u" /> and{" "}
            <KaTeXMath math="v" /> solve Laplace&apos;s equation with orthogonal level curves. Given harmonic{" "}
            <KaTeXMath math="u(x,y) = x^2 - y^2" />, setting <KaTeXMath math="\phi_1 = u_x = 2x" /> and{" "}
            <KaTeXMath math="\phi_2 = u_y = -2y" /> produces <KaTeXMath math="f'(z) = 2z - i(0) = 2z" />, so
            integrating yields <KaTeXMath math="f(z) = z^2 + iC" /> with conjugate <KaTeXMath math="v = 2xy + C" />.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ComplexLineIntegralsLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            Complex Integration Fundamentals • Ch. 5.2.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Parametric Complex Line Integrals, Darboux ML-Bound &amp; Path Independence
          </h2>
        </div>
        <Link
          href="/formulas/complex-analysis#complex-line-integrals"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-x)] transition-colors shrink-0"
        >
          Open Line Integral Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. PARAMETRIC LINE INTEGRAL RECIPE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\int_\gamma f(z)\,dz = \int_a^b f\bigl(z(t)\bigr)\,z'(t)\,dt = \int_\gamma (u\,dx - v\,dy) + i\int_\gamma (v\,dx + u\,dy)"
              block
            />
          </div>
          <p>
            Every piecewise-smooth contour <KaTeXMath math="\gamma: z(t)=x(t)+iy(t)" /> splits a complex integral
            into two ordinary real line integrals weighted by <KaTeXMath math="dz = dx + i\,dy" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            2. DARBOUX ML-INEQUALITY BOUND
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\left|\int_\gamma f(z)\,dz\right| \le \int_\gamma |f(z)|\,|dz| \le M\,L"
              block
            />
          </div>
          <p>
            Here <KaTeXMath math="M = \max_{z \in \gamma} |f(z)|" /> and{" "}
            <KaTeXMath math="L = \int_a^b |z'(t)|\,dt" /> is arc length. On a semicircle of radius{" "}
            <KaTeXMath math="R" /> where <KaTeXMath math="|f(z)| \sim c/R^2" />, the product{" "}
            <KaTeXMath math="ML \sim \frac{\pi c}{R} \to 0" />, letting semicircular closure arcs vanish cleanly as{" "}
            <KaTeXMath math="R \to \infty" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-lower)] block">
            3. PATH INDEPENDENCE VS. NON-ANALYTIC WORKED CHECK
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\int_{z_A}^{z_B} f(z)\,dz = F(z_B) - F(z_A) \iff F'(z) = f(z)"
              block
            />
          </div>
          <p>
            On a simply connected domain <KaTeXMath math="D" />, analytic functions possess antiderivatives and give
            identical values on all paths from <KaTeXMath math="z_A" /> to <KaTeXMath math="z_B" />. For non-analytic{" "}
            <KaTeXMath math="f(z) = \bar{z}" /> from <KaTeXMath math="0" /> to <KaTeXMath math="1+i" />, integrating
            along the line <KaTeXMath math="y=x" /> yields <KaTeXMath math="1" />, whereas the parabola{" "}
            <KaTeXMath math="y=x^2" /> yields <KaTeXMath math="1 + \frac{i}{3}" />!
          </p>
        </div>
      </div>
    </section>
  );
}

export function CauchyIntegralDerivativesLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-upper)] block">
            Boundary Reconstruction &amp; Analyticity • Ch. 5.2.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Cauchy–Goursat Theorem, Cauchy&apos;s Integral Formula, n-th Derivatives &amp; Liouville&apos;s Theorem
          </h2>
        </div>
        <Link
          href="/formulas/complex-analysis#cauchy-theorems-derivatives"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-upper)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-upper)] transition-colors shrink-0"
        >
          Open Cauchy Theorem Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            1. CAUCHY–GOURSAT &amp; DEFORMATION
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\oint_C (u+iv)(dx+i\,dy) = 0" block />
          </div>
          <p>
            By Green&apos;s Theorem, <KaTeXMath math="-v_x - u_y = 0" /> and <KaTeXMath math="u_x - v_y = 0" /> vanish
            identically via Cauchy–Riemann symmetry inside any simply connected analytic region. Contours may
            freely deform across pole-free annuli while preserving winding totals{" "}
            <KaTeXMath math="\oint \frac{dz}{z-z_0} = 2\pi i W(C, z_0)" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. CAUCHY&apos;S INTEGRAL FORMULA
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="f(z_0) = \frac{1}{2\pi i}\oint_C \frac{f(z)}{z - z_0}\,dz" block />
          </div>
          <p>
            Shrinking <KaTeXMath math="C" /> to a tiny circle <KaTeXMath math="z_0 + \varepsilon e^{i\theta}" /> shows
            every interior value of an analytic function is completely locked by its values along the outer boundary{" "}
            <KaTeXMath math="C" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. GENERALIZED n-TH DERIVATIVE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="f^{(n)}(z_0) = \frac{n!}{2\pi i}\oint_C \frac{f(z)}{(z - z_0)^{n+1}}\,dz" block />
          </div>
          <p>
            Differentiating under the integral proves complex differentiability once automatically implies{" "}
            <KaTeXMath math="C^\infty" /> smoothness! <strong>Example:</strong>{" "}
            <KaTeXMath math="\oint_{|z|=2} \frac{e^z}{(z-1)^3}\,dz = \frac{2\pi i}{2!}\left.\frac{d^2}{dz^2}(e^z)\right|_{1} = \pi i e" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            4. CAUCHY INEQUALITY &amp; LIOUVILLE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="|f^{(n)}(z_0)| \le \frac{n!\,M_R}{R^n}" block />
          </div>
          <p>
            Applying the ML-bound on a circle of radius <KaTeXMath math="R" /> with{" "}
            <KaTeXMath math="|f| \le M_R" /> bounds every derivative. If <KaTeXMath math="f" /> is entire and globally
            bounded (<KaTeXMath math="M_R \le M" />), letting <KaTeXMath math="R \to \infty" /> forces{" "}
            <KaTeXMath math="f'(z_0) = 0" /> everywhere, proving Liouville&apos;s Theorem:{" "}
            <KaTeXMath math="f" /> must be constant.
          </p>
        </div>
      </div>
    </section>
  );
}

export function SingularitiesLaurentLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Concentric Series &amp; Singular Taxonomy • Ch. 5.2.3
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Isolated Singularities, Complex Taylor Disks &amp; Multi-Region Laurent Annuli
          </h2>
        </div>
        <Link
          href="/formulas/complex-analysis#singularities-taylor-laurent"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open Taylor &amp; Laurent Formulas →
        </Link>
      </div>

      {/* Classification Table */}
      <div className="overflow-x-auto border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        <table className="w-full text-left border-collapse text-xs font-math-serif">
          <thead>
            <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-panel)] font-tabular-mono text-[var(--text-primary)]">
              <th className="p-3">Isolated Singularity</th>
              <th className="p-3">Principal Part (<KaTeXMath math="\sum b_n (z-z_0)^{-n}" />)</th>
              <th className="p-3">Local Limit Behavior as <KaTeXMath math="z \to z_0" /></th>
              <th className="p-3">Canonical Example</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--text-secondary)]">
            <tr>
              <td className="p-3 font-semibold text-[var(--math-ink-y)]">Removable Singularity</td>
              <td className="p-3">Zero negative powers (<KaTeXMath math="b_n = 0" /> for all <KaTeXMath math="n \ge 1" />)</td>
              <td className="p-3">Finite limit exists; <KaTeXMath math="|f(z)|" /> stays bounded near <KaTeXMath math="z_0" /></td>
              <td className="p-3"><KaTeXMath math="\frac{\sin z}{z}" /> at <KaTeXMath math="0" /></td>
            </tr>
            <tr>
              <td className="p-3 font-semibold text-[var(--math-ink-sweep)]">Pole of Order <KaTeXMath math="m \ge 1" /></td>
              <td className="p-3">Finite principal part: <KaTeXMath math="b_m \neq 0" /> and <KaTeXMath math="b_n = 0" /> for <KaTeXMath math="n > m" /></td>
              <td className="p-3"><KaTeXMath math="\lim_{z \to z_0} |f(z)| = +\infty" /> along every path</td>
              <td className="p-3"><KaTeXMath math="\frac{1}{(z-1)^2}" /> (order 2)</td>
            </tr>
            <tr>
              <td className="p-3 font-semibold text-[var(--math-ink-lower)]">Essential Singularity</td>
              <td className="p-3">Infinitely many nonzero negative-power terms (<KaTeXMath math="b_n \neq 0" />)</td>
              <td className="p-3">Casorati–Weierstrass: image is dense in <KaTeXMath math="\mathbb{C}" /> on every punctured disk</td>
              <td className="p-3"><KaTeXMath math="e^{1/z} = \sum_{n=0}^{\infty} \frac{1}{n!\,z^n}" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Taylor Disk vs Multi-Region Laurent Selection Rule */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            COMPLEX TAYLOR DISK VS. LAURENT ANNULUS
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="f(z) = \sum_{n=0}^{\infty} a_n(z-z_0)^n + \sum_{n=1}^{\infty} \frac{b_n}{(z-z_0)^n}, \qquad r < |z-z_0| < R"
              block
            />
          </div>
          <p>
            A Taylor series converges cleanly out to the distance <KaTeXMath math="R" /> of the nearest singularity.
            Across any concentric punctured ring <KaTeXMath math="r < |z - z_0| < R" /> bounded by singularities,
            Laurent&apos;s theorem extends the expansion using both positive and negative powers, with{" "}
            <KaTeXMath math="b_1 = \operatorname{Res}(f, z_0)" /> governing all contour integrals enclosing{" "}
            <KaTeXMath math="z_0" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            RATIO-MATCHING RULE FOR THREE REGIONS OF f(z) = 1 / ((z−1)(z−2))
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto space-y-1">
            <KaTeXMath math="|z| < 1:\; f(z) = -\frac{1}{2}\sum_{n=0}^{\infty}\left(\frac{z}{2}\right)^n + \sum_{n=0}^{\infty} z^n" block />
            <KaTeXMath math="1 < |z| < 2:\; f(z) = -\frac{1}{2}\sum_{n=0}^{\infty}\left(\frac{z}{2}\right)^n - \sum_{n=1}^{\infty} \frac{1}{z^n}" block />
            <KaTeXMath math="|z| > 2:\; f(z) = \sum_{n=1}^{\infty} \frac{2^{n-1} - 1}{z^n}" block />
          </div>
          <p>
            Never write a single series across poles: split via partial fractions{" "}
            <KaTeXMath math="\frac{1}{z-2}-\frac{1}{z-1}" /> and factor out whichever term is larger in modulus inside
            your chosen annulus so every geometric ratio obeys <KaTeXMath math="|w| < 1" />.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ResidueRealIntegralsLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)] block">
            Residue Calculus &amp; Real Integration • Ch. 5.2.4
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Residue Computation Rules &amp; Three Contour Templates for Real Integrals
          </h2>
        </div>
        <Link
          href="/formulas/complex-analysis#residue-real-integrals"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-y)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-y)] transition-colors shrink-0"
        >
          Open Residue Theorem Formulas →
        </Link>
      </div>

      {/* Residue Rules Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-math-serif text-[var(--text-secondary)]">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1.5">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            CAUCHY&apos;S RESIDUE THEOREM &amp; SIMPLE-POLE SHORTCUTS
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\oint_C f(z)\,dz = 2\pi i \sum_{z_k \in \operatorname{int}(C)} \operatorname{Res}(f, z_k), \qquad \operatorname{Res}\!\left(\frac{P}{Q}, z_0\right) = \frac{P(z_0)}{Q'(z_0)}"
              block
            />
          </div>
          <p>
            Every power <KaTeXMath math="(z-z_0)^n" /> except <KaTeXMath math="n=-1" /> integrates to zero around
            closed loops, leaving only the sum of <KaTeXMath math="a_{-1}" /> residues enclosed inside{" "}
            <KaTeXMath math="C" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1.5">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            HIGHER-ORDER POLES &amp; ESSENTIAL LAURENT EXTRACTION
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\operatorname{Res}(f, z_0) = \frac{1}{(m-1)!}\lim_{z\to z_0}\frac{d^{m-1}}{dz^{m-1}}\Bigl[(z-z_0)^m f(z)\Bigr]"
              block
            />
          </div>
          <p>
            For order-<KaTeXMath math="m" /> poles, clear the singularity by multiplying by{" "}
            <KaTeXMath math="(z-z_0)^m" /> and differentiating <KaTeXMath math="m-1" /> times; for essential
            singularities (like <KaTeXMath math="e^{1/z}" />), expand Laurent series directly to read off{" "}
            <KaTeXMath math="a_{-1}" />.
          </p>
        </div>
      </div>

      {/* Three Real Integral Templates */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-lower)] block">
            TYPE I • UNIT-CIRCLE TRIGONOMETRIC
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\cos\theta = \frac{z + z^{-1}}{2}, \quad \sin\theta = \frac{z - z^{-1}}{2i}, \quad d\theta = \frac{dz}{iz}"
              block
            />
          </div>
          <p>
            Substituting <KaTeXMath math="z = e^{i\theta}" /> turns trigonometric integrals on{" "}
            <KaTeXMath math="[0, 2\pi]" /> into closed loop integrals around <KaTeXMath math="|z| = 1" />.{" "}
            <strong>Example:</strong>{" "}
            <KaTeXMath math="\int_0^{2\pi} \frac{d\theta}{5 + 4\cos\theta} = 2\pi i\,\operatorname{Res}\!\left(\frac{1}{i(2z^2+5z+2)}, -\frac{1}{2}\right) = \frac{2\pi}{3}" />{" "}
            (pole <KaTeXMath math="z_2 = -2" /> lies outside <KaTeXMath math="|z|=1" />).
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            TYPE II • UHP RATIONAL IMPROPER
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\int_{-\infty}^{\infty} \frac{P(x)}{Q(x)}\,dx = 2\pi i \sum_{\operatorname{Im} z_k > 0} \operatorname{Res}\!\left(\frac{P}{Q}, z_k\right)"
              block
            />
          </div>
          <p>
            When <KaTeXMath math="Q(x) \neq 0" /> on the real axis and <KaTeXMath math="\deg Q \ge \deg P + 2" />, the
            upper semicircular arc <KaTeXMath math="\Gamma_R" /> vanishes by the ML-bound, collapsing the integral to
            upper-half-plane poles (e.g. <KaTeXMath math="\int_{-\infty}^{\infty}\frac{dx}{x^2+1} = \pi" />).
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            TYPE III • JORDAN&apos;S LEMMA FOURIER
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\int_{-\infty}^{\infty} \frac{P(x)}{Q(x)} e^{iax}\,dx = 2\pi i \sum_{\operatorname{Im} z_k > 0} \operatorname{Res}\!\left(\frac{P(z)}{Q(z)}e^{iaz}, z_k\right)"
              block
            />
          </div>
          <p>
            For <KaTeXMath math="a > 0" />, <KaTeXMath math="|e^{iaz}| = e^{-a y}" /> decays exponentially in the
            upper half-plane, so Jordan&apos;s Lemma weakens the degree requirement to{" "}
            <KaTeXMath math="\deg Q \ge \deg P + 1" />. <strong>Example:</strong>{" "}
            <KaTeXMath math="\int_{-\infty}^{\infty} \frac{\cos x}{x^2+1}\,dx = \operatorname{Re}\!\left(2\pi i\,\frac{e^{-1}}{2i}\right) = \frac{\pi}{e}" />.
          </p>
        </div>
      </div>
    </section>
  );
}

export function LaplaceSPlaneRocLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Complex Frequency &amp; Stability • Ch. 5.3.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            s-Plane Geometry, Causal ROC Stability, Bode Slices &amp; Final Value Traps
          </h2>
        </div>
        <Link
          href="/formulas/laplace-fourier-transforms#laplace-definitions-roc"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open Laplace &amp; ROC Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            1. EXPONENTIAL DAMPING VEIL
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="F(s) = \int_{0^-}^{\infty} f(t)e^{-\sigma t}e^{-i\omega t}\,dt" block />
          </div>
          <p>
            Writing <KaTeXMath math="s = \sigma + i\omega" /> multiplies <KaTeXMath math="f(t)" /> by{" "}
            <KaTeXMath math="e^{-\sigma t}" /> before winding at frequency <KaTeXMath math="\omega" />—letting even
            growing signals converge wherever <KaTeXMath math="\sigma" /> beats exponential growth.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            2. CAUSAL ROC &amp; BIBO STABILITY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\operatorname{Re}(s) > \max_k \operatorname{Re}(p_k)" block />
          </div>
          <p>
            A causal LTI system is BIBO stable if and only if every pole sits strictly in the open left half-plane{" "}
            <KaTeXMath math="\operatorname{Re}(p_k) < 0" />, putting the imaginary axis <KaTeXMath math="\sigma = 0" />{" "}
            inside the Region of Convergence.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            3. GEOMETRIC BODE SLICE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="|H(i\omega)| = |K|\frac{\prod |i\omega - z_i|}{\prod |i\omega - p_j|}" block />
          </div>
          <p>
            Slicing the 3D surface <KaTeXMath math="|H(s)|" /> along <KaTeXMath math="s = i\omega" /> equals dividing
            vector lengths from <KaTeXMath math="i\omega" /> to zeros by vector lengths to poles: poles near the axis
            sculpt sharp resonant ridges!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            4. FINAL VALUE THEOREM GUARD
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\lim_{t\to\infty} f(t) = \lim_{s\to 0} sF(s)" block />
          </div>
          <p>
            <strong>Trap:</strong> FVT holds <em>only</em> if all poles of <KaTeXMath math="sF(s)" /> satisfy{" "}
            <KaTeXMath math="\operatorname{Re}(s) < 0" />. Applying it to <KaTeXMath math="\sin(\omega t)" /> (poles at{" "}
            <KaTeXMath math="\pm i\omega" />) falsely returns <KaTeXMath math="0" /> even though the wave oscillates forever.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ConvolutionTheoremLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            LTI Time–Frequency Duality • Ch. 5.3.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            LTI Impulse Superposition, Time-Reversal Geometry &amp; The Convolution Theorem
          </h2>
        </div>
        <Link
          href="/formulas/laplace-fourier-transforms#laplace-pairs-properties"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-x)] transition-colors shrink-0"
        >
          Open Convolution &amp; Pairs →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. IMPULSE-TRAIN SUPERPOSITION
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="y(t) = (x * h)(t) = \int_{0}^{t} x(\tau)\,h(t - \tau)\,d\tau" block />
          </div>
          <p>
            Slicing input <KaTeXMath math="x(\tau)" /> into narrow impulses <KaTeXMath math="x(\tau)\,d\tau\,\delta(t-\tau)" />{" "}
            causes a linear, time-invariant system to add shifted impulse echoes across <KaTeXMath math="0 \le \tau \le t" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            2. WHY THE KERNEL FLIPS BACKWARD
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\text{Elapsed impulse age} = t - \tau" block />
          </div>
          <p>
            An impulse emitted at <KaTeXMath math="\tau" /> has aged by <KaTeXMath math="t - \tau" /> seconds by
            present time <KaTeXMath math="t" />. Reversing <KaTeXMath math="h(\tau) \mapsto h(t-\tau)" /> aligns recent
            inputs (<KaTeXMath math="\tau \approx t" />) with the fresh start of <KaTeXMath math="h(0^+)" /> and older
            inputs with decayed tails.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            3. ALGEBRAIC s-DOMAIN PRODUCT (WORKED RC CHECK)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\mathcal{L}\{(x * h)(t)\} = X(s)\,H(s)" block />
          </div>
          <p>
            Feeding step <KaTeXMath math="x(t)=u(t)" /> into causal RC filter <KaTeXMath math="h(t)=ae^{-at}u(t)" />{" "}
            gives <KaTeXMath math="Y(s) = \frac{1}{s}\cdot\frac{a}{s+a} = \frac{1}{s} - \frac{1}{s+a}" />, inverting
            immediately to <KaTeXMath math="y(t) = (1 - e^{-at})u(t)" /> without computing integrals!
          </p>
        </div>
      </div>
    </section>
  );
}

export function FourierSeriesGibbsLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)] block">
            Orthogonal Harmonics &amp; Energy • Ch. 5.4.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Orthogonal Harmonics, Smoothness Decay Rates, Parseval Energy &amp; Gibbs Overshoot
          </h2>
        </div>
        <Link
          href="/formulas/laplace-fourier-transforms#fourier-series-gibbs"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-y)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-y)] transition-colors shrink-0"
        >
          Open Fourier Series Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            1. INNER-PRODUCT PROJECTION &amp; SMOOTHNESS DECAY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\int_{-\pi}^{\pi} \sin(nt)\sin(mt)\,dt = \pi\,\delta_{nm}" block />
          </div>
          <p>
            Distinct harmonics are mutually orthogonal, isolating each <KaTeXMath math="a_n, b_n" /> independently. Jump
            discontinuities (Square wave) force slow <KaTeXMath math="O(1/n)" /> tails, whereas continuous piecewise-smooth
            corners (Triangle wave) decay rapidly at <KaTeXMath math="O(1/n^2)" /> and converge uniformly.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. PARSEVAL POWER CONSERVATION
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\frac{1}{\pi}\int_{-\pi}^{\pi} |f(t)|^2\,dt = \frac{a_0^2}{2} + \sum_{n=1}^{\infty} (a_n^2 + b_n^2)" block />
          </div>
          <p>
            Total signal power in time equals the sum of squared harmonic amplitudes in frequency, giving exact{" "}
            <KaTeXMath math="L^2" /> truncation error control whenever a spectrum is truncated at mode{" "}
            <KaTeXMath math="N" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. DIRICHLET MIDPOINT &amp; WILBRAHAM–GIBBS RINGING
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\frac{1}{\pi}\int_0^{\pi} \frac{\sin u}{u}\,du - \frac{1}{2} \approx 8.95\%" block />
          </div>
          <p>
            By Dirichlet&apos;s theorem, partial sums at any jump <KaTeXMath math="t_0" /> converge to the midpoint{" "}
            <KaTeXMath math="\tfrac{1}{2}[f(t_0^+)+f(t_0^-)]" />, while ringing horns squeeze inward without shrinking
            below <KaTeXMath math="\approx 8.95\%" /> of the step height.
          </p>
        </div>
      </div>
    </section>
  );
}

export function FourierTransformUncertaintyLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-lower)] block">
            Continuous Spectra &amp; Uncertainty • Ch. 5.4.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Continuous Fourier Integral, Scaling Duality, Plancherel Energy &amp; Uncertainty
          </h2>
        </div>
        <Link
          href="/formulas/laplace-fourier-transforms#fourier-transform-duality"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-lower)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-lower)] transition-colors shrink-0"
        >
          Open Fourier Transform Table →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. T → ∞ WINDING SPECTRUM
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\hat{f}(\omega) = \int_{-\infty}^{\infty} f(t)e^{-i\omega t}\,dt" block />
          </div>
          <p>
            Opening period <KaTeXMath math="T \to \infty" /> merges discrete harmonic lines into a continuous spectral
            density. Geometrically, <KaTeXMath math="e^{-i\omega t}" /> winds <KaTeXMath math="f(t)" /> around{" "}
            <KaTeXMath math="0 \in \mathbb{C}" /> so matching carrier tones snap the center of mass outward.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            2. SCALING &amp; PLANCHEREL ENERGY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto space-y-1">
            <KaTeXMath math="\mathcal{F}\{f(at)\} = \frac{1}{|a|}\hat{f}\!\left(\frac{\omega}{a}\right)" block />
            <KaTeXMath math="\int_{-\infty}^{\infty} |f(t)|^2\,dt = \frac{1}{2\pi}\int_{-\infty}^{\infty} |\hat{f}(\omega)|^2\,d\omega" block />
          </div>
          <p>
            Squeezing a pulse in time (<KaTeXMath math="|a| > 1" />) stretches its spectrum wider across frequency, while
            Plancherel&apos;s identity preserves total <KaTeXMath math="L^2" /> signal energy between domains.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-diff)] block">
            3. HEISENBERG–GABOR UNCERTAINTY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\Delta t \cdot \Delta\omega \ge \frac{1}{2}" block />
          </div>
          <p>
            No nonzero signal can be arbitrarily sharp in both time and frequency simultaneously. Gaussian wavepackets{" "}
            <KaTeXMath math="e^{-at^2}" /> transform into Gaussians in <KaTeXMath math="\omega" /> and uniquely achieve
            exact minimum uncertainty equality <KaTeXMath math="\Delta t \cdot \Delta\omega = \tfrac{1}{2}" />.
          </p>
        </div>
      </div>
    </section>
  );
}

export function EulerFormulaComplexPlaneLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-lower)] block">
            Polar Algebra, Roots &amp; Branches • Ch. 5.1.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Polar Form, De Moivre&apos;s Theorem, nth Roots of Unity &amp; Complex Branches
          </h2>
        </div>
        <Link
          href="/formulas/complex-analysis#complex-limits-cr-harmonic"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-lower)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-lower)] transition-colors shrink-0"
        >
          Open Complex Analysis Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-lower)] block">
            1. POLAR FORM &amp; TRIANGLE BOUNDS
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="z = x + iy = r e^{i\theta},\quad z\bar{z} = |z|^2,\quad \bigl||z_1| - |z_2|\bigr| \le |z_1 + z_2| \le |z_1| + |z_2|" block />
          </div>
          <p>
            Every nonzero complex number carries radius <KaTeXMath math="r = |z| = \sqrt{x^2+y^2}" /> and principal
            argument <KaTeXMath math="\operatorname{Arg}(z) \in (-\pi, \pi]" />. Multiplying by conjugate{" "}
            <KaTeXMath math="\bar{z}" /> rationalizes quotients cleanly, while the forward and reverse triangle
            inequalities bound contour integrals across <KaTeXMath math="\mathbb{C}" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. DE MOIVRE &amp; nTH ROOTS
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta),\qquad z_k = r^{1/n} e^{i(\theta + 2\pi k)/n}" block />
          </div>
          <p>
            Raising <KaTeXMath math="e^{i\theta}" /> to power <KaTeXMath math="n" /> scales argument by{" "}
            <KaTeXMath math="n" /> via De Moivre&apos;s theorem. Conversely, solving <KaTeXMath math="z^n = w" /> yields{" "}
            <KaTeXMath math="n" /> distinct roots (<KaTeXMath math="k = 0, \dots, n-1" />) spaced evenly by{" "}
            <KaTeXMath math="2\pi/n" /> on the circle of radius <KaTeXMath math="r^{1/n}" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            3. COMPLEX TRIG &amp; LOG BRANCH CUT
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\cos z = \frac{e^{iz}+e^{-iz}}{2},\quad \sin z = \frac{e^{iz}-e^{-iz}}{2i},\quad \log z = \ln|z| + i(\operatorname{Arg} z + 2\pi k)" block />
          </div>
          <p>
            Euler&apos;s identities extend <KaTeXMath math="\cos z" /> and <KaTeXMath math="\sin z" /> to unbounded
            entire functions of <KaTeXMath math="z = x + iy" /> via hyperbolic growth along <KaTeXMath math="y" />.
            Because adding <KaTeXMath math="2\pi" /> to angle winds around <KaTeXMath math="0" />, cutting the plane
            along the negative real axis <KaTeXMath math="(-\infty, 0]" /> isolates the principal single-valued
            logarithm branch.
          </p>
        </div>
      </div>
    </section>
  );
}
