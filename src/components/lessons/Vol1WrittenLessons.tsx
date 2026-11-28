import React from "react";
import Link from "next/link";
import { KaTeXMath } from "@/components/math/KaTeXMath";

export function EpsilonDeltaLimitsLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            Rigorous Tolerance Proofs • Ch. 1.1.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Step-by-Step ε–δ Proof Construction, Punctured Neighborhoods &amp; Counterexamples
          </h2>
        </div>
        <Link
          href="/formulas/limits#definitions"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-x)] transition-colors shrink-0"
        >
          Open Limit Definitions →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. LINEAR CALIBRATION: δ = ε / |m|
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="|(mx+b) - (ma+b)| = |m|\,|x-a| < \varepsilon \iff |x-a| < \frac{\varepsilon}{|m|}"
              block
            />
          </div>
          <p>
            For any line of slope <KaTeXMath math="m \neq 0" />, shrinking input tolerance{" "}
            <KaTeXMath math="\delta = \varepsilon/|m|" /> locks output error cleanly inside{" "}
            <KaTeXMath math="(L-\varepsilon, L+\varepsilon)" />. Notice steeper lines demand tighter{" "}
            <KaTeXMath math="\delta" /> corridors.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            2. WORKED QUADRATIC PROOF: lim_(x→2) x² = 4
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="|x^2 - 4| = |x+2|\,|x-2| \le 5|x-2| < \varepsilon \;\;(|x-2|<1)"
              block
            />
          </div>
          <p>
            Here slope grows with <KaTeXMath math="x" />! First cap <KaTeXMath math="|x-2| &lt; 1" /> so{" "}
            <KaTeXMath math="1 &lt; x &lt; 3 \implies |x+2| &lt; 5" />, then pick{" "}
            <KaTeXMath math="\delta = \min(1,\, \varepsilon/5)" /> to guarantee{" "}
            <KaTeXMath math="|x^2-4| &lt; 5(\varepsilon/5) = \varepsilon" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            3. WHY HOLES PASS BUT sin(1/x) FAILS
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="0 < |x-a| < \delta \text{ ignores } x=a; \quad \sin(1/x) \text{ spans } [-1,1]"
              block
            />
          </div>
          <p>
            Strict positivity <KaTeXMath math="0 &lt; |x-a|" /> explicitly skips <KaTeXMath math="x=a" />{" "}
            so removable holes never disturb limits. Yet for <KaTeXMath math="\sin(1/x)" />, every tiny
            interval <KaTeXMath math="(-\delta,\delta)" /> hits both <KaTeXMath math="+1" /> and{" "}
            <KaTeXMath math="-1" />, escaping any <KaTeXMath math="\varepsilon &lt; 1" /> band.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ContinuityIvtLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            Topological Guarantees • Ch. 1.1.3
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Continuity Algebra, Closed-Interval IVT/EVT Compactness &amp; Bisection Bounds
          </h2>
        </div>
        <Link
          href="/formulas/limits#continuous-functions-ivt"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-x)] transition-colors shrink-0"
        >
          Open Continuity &amp; IVT Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. ALGEBRA &amp; COMPOSITION OF CONTINUITY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\lim_{x\to a} f(g(x)) = f\!\left(\lim_{x\to a} g(x)\right) = f(g(a))"
              block
            />
          </div>
          <p>
            Sums, products, nonzero quotients, and compositions of continuous functions remain
            continuous everywhere inside their domains—allowing limits to pass cleanly inside{" "}
            <KaTeXMath math="\sin" />, <KaTeXMath math="e^{(\cdot)}" />, and radicals.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            2. WHY CLOSED [a, b] IS ESSENTIAL FOR IVT &amp; EVT
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="f \in C([a,b]) \implies \text{attains } \min/\max \;\text{ and }\; \text{every } N \in [f(a), f(b)]"
              block
            />
          </div>
          <p>
            A connected closed domain <KaTeXMath math="[a,b]" /> prevents endpoints from escaping to
            holes or vertical poles. Open intervals like <KaTeXMath math="1/x" /> on{" "}
            <KaTeXMath math="(0,1]" /> attain no global maximum, while jump gaps break IVT crossings.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. BISECTION ROOT PROOF &amp; ASYMPTOTE TRAP
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\cos(x) - x = 0 \text{ on } [0, 1]:\;\; f(0)=1 > 0,\;\; f(1) \approx -0.46 < 0"
              block
            />
          </div>
          <p>
            Halving <KaTeXMath math="[a_k, b_k]" /> at each step shrinks root error below{" "}
            <KaTeXMath math="(b_0-a_0)/2^k" /> unconditionally for continuous sign flips—whereas
            checking only <KaTeXMath math="f(a)f(b) &lt; 0" /> on <KaTeXMath math="f(x)=1/x" /> across{" "}
            <KaTeXMath math="[-1, 1]" /> falsely brackets a pole at <KaTeXMath math="x=0" />!
          </p>
        </div>
      </div>
    </section>
  );
}

export function SecantTangentDerivativeLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
            First-Principles Differentiation • Ch. 1.2.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Difference Quotients, Differentiability Implies Continuity &amp; Non-Smooth Breakdowns
          </h2>
        </div>
        <Link
          href="/formulas/derivatives#basic-rules"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-sweep)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-sweep)] transition-colors shrink-0"
        >
          Open Derivative Rules →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            1. WORKED DERIVATION: d/dx (√x)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\lim_{h\to 0}\frac{\sqrt{x+h}-\sqrt{x}}{h} \cdot \frac{\sqrt{x+h}+\sqrt{x}}{\sqrt{x+h}+\sqrt{x}} = \frac{1}{2\sqrt{x}} \;\;(x > 0)"
              block
            />
          </div>
          <p>
            Rationalizing the numerator cancels the bare factor <KaTeXMath math="h" /> before taking{" "}
            <KaTeXMath math="h \to 0" />, turning the <KaTeXMath math="0/0" /> secant chord directly
            into the exact slope <KaTeXMath math="1/(2\sqrt{x})" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. DIFFERENTIABLE ⇒ CONTINUOUS (ONE-WAY!)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\lim_{x\to a}\bigl[f(x)-f(a)\bigr] = \lim_{x\to a}\frac{f(x)-f(a)}{x-a}(x-a) = f'(a)\cdot 0 = 0"
              block
            />
          </div>
          <p>
            Any curve with a finite tangent slope cannot jump or have a hole at{" "}
            <KaTeXMath math="x=a" />. However, the converse fails: <KaTeXMath math="f(x)=|x|" /> is
            continuous everywhere yet fails differentiability at <KaTeXMath math="x=0" />!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            3. FOUR WAYS f&apos;(a) CAN FAIL TO EXIST
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\underbrace{|x|}_{\text{corner } -1\neq +1}, \quad \underbrace{x^{2/3}}_{\text{cusp } \mp\infty}, \quad \underbrace{x^{1/3}}_{\text{vertical } +\infty}, \quad \underbrace{x\sin(1/x)}_{\text{wild slopes}}"
              block
            />
          </div>
          <p>
            Even zooming <KaTeXMath math="1000\times" /> into a corner preserves a sharp V-bend; at
            cusps or vertical tangents, secant chords turn vertical so no finite tangent function{" "}
            <KaTeXMath math="y=mx+b" /> exists.
          </p>
        </div>
      </div>
    </section>
  );
}

export function LocalLinearityNewtonLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
            Tangent Approximation &amp; Solvers • Ch. 1.2.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Differential Error O(Δx²), Worked Root Estimate &amp; Newton Convergence Limits
          </h2>
        </div>
        <Link
          href="/formulas/derivatives#basic-rules"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-sweep)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-sweep)] transition-colors shrink-0"
        >
          Open Derivative Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            1. WORKED LINEARIZATION: √4.04 ≈ 2.01
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\sqrt{4 + 0.04} \approx f(4) + f'(4)(0.04) = 2 + \frac{1}{2\sqrt{4}}(0.04) = 2.0100"
              block
            />
          </div>
          <p>
            Exact <KaTeXMath math="\sqrt{4.04} \approx 2.009975" /> differs by only{" "}
            <KaTeXMath math="2.5 \times 10^{-5}" />—governed by second-derivative curvature error{" "}
            <KaTeXMath math="|\Delta y - dy| \le \frac{1}{2}\max|f''|\,(\Delta x)^2" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. NEWTON&apos;S QUADRATIC CONTRACTION
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="e_{n+1} \approx \frac{f''(r)}{2f'(r)}\,e_n^2 \qquad (e_n = x_n - r)"
              block
            />
          </div>
          <p>
            Whenever a simple root satisfies <KaTeXMath math="f'(r) \neq 0" />, Taylor-expanding
            around <KaTeXMath math="r" /> shows error squares at every step—turning <KaTeXMath math="10^{-2}" />{" "}
            error into <KaTeXMath math="10^{-4} \to 10^{-8} \to 10^{-16}" /> in three iterations.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            3. STATIONARY POINTS &amp; 2-CYCLE TRAPS
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="f'(x_n) = 0 \implies \text{horizontal tangent shoots off to } \pm\infty"
              block
            />
          </div>
          <p>
            At double roots (<KaTeXMath math="f(r)=f'(r)=0" />), convergence slows to linear; on
            inflected curves like <KaTeXMath math="x^3 - 2x + 2" />, seeding <KaTeXMath math="x_0=0" />{" "}
            bounces forever between <KaTeXMath math="0 \leftrightarrow 1" />.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ChainRuleImplicitLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)] block">
            Composite &amp; Implicit Rates • Ch. 1.2.3
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Chain Rule Proof, Implicit Curve Tangents &amp; Inverse-Function Derivative Formula
          </h2>
        </div>
        <Link
          href="/formulas/derivatives#basic-rules"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-y)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-y)] transition-colors shrink-0"
        >
          Open Chain &amp; Inverse Rules →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            1. CHAIN RULE PROOF (CLEANING Δu = 0)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="f(u+\Delta u)-f(u) = \bigl[f'(u)+\eta(\Delta u)\bigr]\Delta u \implies \frac{\Delta y}{\Delta x} = \bigl[f'(u)+\eta\bigr]\frac{\Delta u}{\Delta x}"
              block
            />
          </div>
          <p>
            Writing <KaTeXMath math="\eta(\Delta u)\to 0" /> avoids dividing by{" "}
            <KaTeXMath math="\Delta u = g(x+h)-g(x)" />, keeping the proof valid even when{" "}
            <KaTeXMath math="g" /> flattens or oscillates infinitely near <KaTeXMath math="x" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. WORKED IMPLICIT FOLIUM: x³ + y³ = 6xy
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="3x^2 + 3y^2 y' = 6y + 6x y' \implies \frac{dy}{dx} = \frac{2y - x^2}{y^2 - 2x}"
              block
            />
          </div>
          <p>
            Treat <KaTeXMath math="y = y(x)" /> as an implicit function of <KaTeXMath math="x" />,
            apply the Chain Rule <KaTeXMath math="\frac{d}{dx}(y^3)=3y^2 y'" /> and Product Rule to{" "}
            <KaTeXMath math="6xy" />, then solve algebraically for <KaTeXMath math="y'" /> whenever{" "}
            <KaTeXMath math="y^2 \neq 2x" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. INVERSE FUNCTION REFLECTION DERIVATIVE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="f\bigl(f^{-1}(x)\bigr) = x \implies (f^{-1})'(x) = \frac{1}{f'\bigl(f^{-1}(x)\bigr)}"
              block
            />
          </div>
          <p>
            Reflecting a curve across <KaTeXMath math="y=x" /> swaps rise and run, inverting slope{" "}
            <KaTeXMath math="\Delta y/\Delta x" /> into <KaTeXMath math="\Delta x/\Delta y" />—deriving{" "}
            <KaTeXMath math="(\arcsin x)' = 1/\sqrt{1-x^2}" /> and{" "}
            <KaTeXMath math="(\ln x)' = 1/x" /> cleanly in two lines!
          </p>
        </div>
      </div>
    </section>
  );
}

export function TaylorCurvatureLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-upper)] block">
            Higher-Order Approximation &amp; Geometry • Ch. 1.2.4
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Taylor Coefficient Formula, Lagrange Remainder Bounds &amp; Osculating Circle Radius
          </h2>
        </div>
        <Link
          href="/formulas/taylor-expansions#general-taylor"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-upper)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-upper)] transition-colors shrink-0"
        >
          Open Taylor Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            1. WHY c_k = f⁽ᵏ⁾(a) / k!
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="P_n^{(k)}(a) = k!\,c_k = f^{(k)}(a) \implies c_k = \frac{f^{(k)}(a)}{k!}"
              block
            />
          </div>
          <p>
            Differentiating <KaTeXMath math="c_k(x-a)^k" /> <KaTeXMath math="k" /> times drops{" "}
            <KaTeXMath math="k(k-1)\cdots 1 = k!" /> while setting <KaTeXMath math="x=a" /> kills
            all higher terms—forcing an exact derivative-by-derivative match at <KaTeXMath math="a" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. LAGRANGE REMAINDER ERROR BOUND
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="R_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}(x-a)^{n+1}, \qquad \bigl|\sin(0.2) - 0.2\bigr| \le \frac{(0.2)^3}{3!} \approx 0.00133"
              block
            />
          </div>
          <p>
            Applied repeatedly via Cauchy&apos;s MVT, the truncation error behaves exactly like the
            next Taylor term evaluated at an interior point <KaTeXMath math="\xi" /> between{" "}
            <KaTeXMath math="a" /> and <KaTeXMath math="x" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. DERIVATION OF OSCULATING CURVATURE κ
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\kappa = \left|\frac{d\phi}{ds}\right| = \frac{\frac{d}{dx}(\arctan f')}{\sqrt{1+[f']^2}} = \frac{|f''(x)|}{\bigl(1+[f'(x)]^2\bigr)^{3/2}}"
              block
            />
          </div>
          <p>
            Dividing rate of tangent-angle turn <KaTeXMath math="d\phi/dx" /> by arc-length speed{" "}
            <KaTeXMath math="ds/dx = \sqrt{1+[f']^2}" /> defines geometric curvature{" "}
            <KaTeXMath math="\kappa = 1/R" />; at <KaTeXMath math="f''(a)=0" />, radius{" "}
            <KaTeXMath math="R \to \infty" />.
          </p>
        </div>
      </div>
    </section>
  );
}

export function RiemannSumsDefiniteIntegralLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Darboux Integration Theory • Ch. 1.3.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Darboux Squeezing Criteria, Signed vs. Geometric Area &amp; Quadrature Order
          </h2>
        </div>
        <Link
          href="/formulas/integrals#basic-properties"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open Integral Properties →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            1. DARBOUX INTEGRABILITY GAP U − L → 0
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="U(f,P) - L(f,P) = \sum_{i=1}^{N}(M_i - m_i)\,\Delta x_i \xrightarrow{\text{monotone } f} \bigl|f(b)-f(a)\bigr|\Delta x"
              block
            />
          </div>
          <p>
            For any monotone or piecewise continuous function on <KaTeXMath math="[a,b]" />, summing
            the height swings <KaTeXMath math="(M_i - m_i)" /> telescopes cleanly so the upper-lower
            rectangle gap vanishes linearly as <KaTeXMath math="\Delta x \to 0" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. NET SIGNED INTEGRAL VS. TOTAL AREA
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\int_{0}^{2\pi}\sin x\,dx = 0 \quad \text{vs.} \quad \int_{0}^{2\pi}|\sin x|\,dx = 4"
              block
            />
          </div>
          <p>
            Riemann sums add signed heights <KaTeXMath math="f(x_i^*)\Delta x" />, measuring net
            displacement or flux balance; computing unsigned paintable area requires integrating{" "}
            <KaTeXMath math="|f(x)|" /> by splitting at every sign-change root.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            3. WHY MIDPOINT &amp; TRAPEZOIDAL BEAT LEFT/RIGHT
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="|E_{\text{L/R}}| = \mathcal{O}\!\left(\frac{1}{N}\right), \qquad |E_{\text{Mid/Trap}}| = \mathcal{O}\!\left(\frac{1}{N^2}\right)"
              block
            />
          </div>
          <p>
            Left and right rectangles leave wedge errors on every sloped segment; Midpoint symmetry
            cancels linear slopes inside each strip, matching exact line integrals and cutting error{" "}
            <KaTeXMath math="4\times" /> whenever <KaTeXMath math="N" /> doubles.
          </p>
        </div>
      </div>
    </section>
  );
}

export function FundamentalTheoremCalculusLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Core Bridge of Calculus • Ch. 1.3.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Proof of FTC Parts 1 &amp; 2, Leibniz Variable-Limit Differentiation &amp; Singularity Trap
          </h2>
        </div>
        <Link
          href="/formulas/integrals#basic-properties"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open FTC &amp; Antiderivatives →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            1. SQUEEZE PROOF OF FTC PART 1 &amp; LEIBNIZ RULE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto space-y-1">
            <KaTeXMath math="m_h \le \frac{A(x+h)-A(x)}{h} = \frac{1}{h}\int_x^{x+h} f(t)\,dt \le M_h \xrightarrow{h\to 0} f(x)" block />
            <KaTeXMath math="\frac{d}{dx}\int_{u(x)}^{v(x)} f(t)\,dt = f(v(x))v'(x) - f(u(x))u'(x)" block />
          </div>
          <p>
            Continuity squeezes both strip bounds <KaTeXMath math="m_h, M_h \to f(x)" />. Even
            when <KaTeXMath math="\int_0^x e^{-t^2}\,dt" /> lacks any elementary formula, FTC still
            gives its exact slope <KaTeXMath math="e^{-x^2}" /> everywhere!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. DERIVATION OF FTC PART 2: F(b) − F(a)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="A'(x) = F'(x) \implies A(x) = F(x) + C;\quad A(a)=0 \implies C = -F(a)"
              block
            />
          </div>
          <p>
            By Lagrange&apos;s Mean Value Theorem, two functions with identical derivative on{" "}
            <KaTeXMath math="[a,b]" /> differ by a constant—evaluating at <KaTeXMath math="x=b" />{" "}
            reduces every Riemann limit to <KaTeXMath math="\int_a^b f(t)\,dt = F(b) - F(a)" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            3. BOUNDEDNESS TRAP: ∫₋₁¹ x⁻² dx ≠ −2!
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\left[-\frac{1}{x}\right]_{-1}^{1} = -2 \text{ (WRONG!) vs. } \int_{-1}^{1}\frac{dx}{x^2} = +\infty"
              block
            />
          </div>
          <p>
            Always check continuity before applying <KaTeXMath math="F(b)-F(a)" />: since{" "}
            <KaTeXMath math="1/x^2" /> blows up at interior point <KaTeXMath math="x=0" />, the
            positive integral diverges to <KaTeXMath math="+\infty" />, never <KaTeXMath math="-2" />.
          </p>
        </div>
      </div>
    </section>
  );
}

export function SubstitutionIbpLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)] block">
            Integration Techniques • Ch. 1.3.3
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Domain-Stretch Substitution, Product-Rule IBP Partition &amp; Worked Cyclic Loop
          </h2>
        </div>
        <Link
          href="/formulas/integrals#standard-techniques"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-y)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-y)] transition-colors shrink-0"
        >
          Open IBP &amp; Substitution Rules →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            1. DEFINITE u-SUB BOUND TRANSFORM
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\int_{0}^{1} x\,e^{x^2}\,dx \xrightarrow{u = x^2,\; du = 2x\,dx} \frac{1}{2}\int_{0}^{1} e^u\,du = \frac{e - 1}{2}"
              block
            />
          </div>
          <p>
            When transforming a definite integral into <KaTeXMath math="u" />, always map endpoints{" "}
            <KaTeXMath math="[a, b] \mapsto [g(a), g(b)]" /> simultaneously so you never mix{" "}
            <KaTeXMath math="x" /> limits onto a <KaTeXMath math="u" /> antiderivative.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. GEOMETRIC PRODUCT RULE &amp; LIATE ORDER
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="d(uv) = u\,dv + v\,du \implies \int_a^b u\,dv = [uv]_a^b - \int_a^b v\,du"
              block
            />
          </div>
          <p>
            Integrating the Product Rule splits a net rectangle change <KaTeXMath math="\Delta(uv)" />{" "}
            into two complementary regions. Pick <KaTeXMath math="u" /> using{" "}
            <strong>L-I-A-T-E</strong> (Logarithmic, Inverse trig, Algebraic, Trig, Exponential) so{" "}
            <KaTeXMath math="du" /> simplifies cleanly.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. WORKED CYCLIC IBP: ∫ eˣ cos x dx
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="I = e^x\sin x - \Bigl(-e^x\cos x + I\Bigr) \implies I = \frac{e^x(\sin x + \cos x)}{2} + C"
              block
            />
          </div>
          <p>
            Applying IBP twice reproduces the original integral <KaTeXMath math="I" /> with a minus
            sign—collect <KaTeXMath math="2I" /> algebraically on the left! Watch consistency: never
            swap <KaTeXMath math="u" /> and <KaTeXMath math="dv" /> roles on step 2 or you merely undo
            step 1 (<KaTeXMath math="I = I" />).
          </p>
        </div>
      </div>
    </section>
  );
}

export function SolidsOfRevolutionLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            3D Volume Decomposition • Ch. 1.3.4
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Washers vs. Cylindrical Shells Equivalence, Off-Axis Shifts &amp; Pappus&apos;s Theorem
          </h2>
        </div>
        <Link
          href="/formulas/integrals#basic-properties"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open Volume &amp; Integral Rules →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            1. WORKED EQUIVALENCE ON y = x² (0 ≤ x ≤ 1)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto space-y-1">
            <KaTeXMath math="V_{\text{shell}} = \int_0^1 2\pi x(1 - x^2)\,dx = \frac{\pi}{2} \quad \text{(around } y\text{-axis)}" block />
            <KaTeXMath math="V_{\text{disk}} = \int_0^1 \pi\bigl(\sqrt{y}\bigr)^2\,dy = \frac{\pi}{2}" block />
          </div>
          <p>
            Revolving the cup under <KaTeXMath math="y=1" /> and above <KaTeXMath math="y=x^2" />{" "}
            around the <KaTeXMath math="y" />-axis agrees identically across cylindrical shells and
            horizontal disks.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            2. RADIALLY SHIFTED AXES &amp; COMMON TRAP
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\pi(R^2 - r^2) \neq \pi(R - r)^2, \qquad r_{\text{shell}} = |x - x_{\text{axis}}|"
              block
            />
          </div>
          <p>
            Never square the gap <KaTeXMath math="(R - r)^2" /> instead of subtracting disk areas{" "}
            <KaTeXMath math="R^2 - r^2" />! For shifted axes like <KaTeXMath math="x = -1" />,
            measure both radii straight to the rotation axis itself.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            3. PAPPUS&apos;S CENTROID VOLUME THEOREM
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="V = 2\pi \bar{x}\,A = 2\pi \int_a^b x\,h(x)\,dx \quad \Bigl(\text{Torus: } 2\pi R \cdot \pi r^2\Bigr)"
              block
            />
          </div>
          <p>
            Notice <KaTeXMath math="\bar{x}A = \int x\,h(x)\,dx" /> makes Pappus&apos;s theorem
            algebraically identical to Cylindrical Shells—giving the torus volume{" "}
            <KaTeXMath math="2\pi^2 R r^2" /> effortlessly!
          </p>
        </div>
      </div>
    </section>
  );
}

export function SequencesPartialSumsLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-lower)] block">
            Infinite Series Convergence • Ch. 1.4.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Partial-Sum Telescoping, Integral p-Test Proof &amp; Alternating Leibniz Bounds
          </h2>
        </div>
        <Link
          href="/formulas/convergence-gamma-beta#series-decision-table"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-lower)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-lower)] transition-colors shrink-0"
        >
          Open Series Decision Table →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-lower)] block">
            1. SEQUENCE VS. PARTIAL SUM &amp; TELESCOPING
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\sum_{n=1}^{\infty}\frac{1}{n(n+1)} = \lim_{N\to\infty}\sum_{n=1}^{N}\left(\frac{1}{n}-\frac{1}{n+1}\right) = \lim_{N\to\infty}\left(1 - \frac{1}{N+1}\right) = 1"
              block
            />
          </div>
          <p>
            A series converges only when its running sum <KaTeXMath math="S_N = \sum_{n=1}^N a_n" />{" "}
            converges—not merely because individual terms <KaTeXMath math="a_n" /> shrink to zero.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            2. WHY HARMONIC ∑ 1/n DIVERGES DESPITE aₙ → 0
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\sum_{n=1}^{N}\frac{1}{n} > \int_{1}^{N+1}\frac{dx}{x} = \ln(N+1) \xrightarrow{N\to\infty} +\infty"
              block
            />
          </div>
          <p>
            Even though <KaTeXMath math="1/n \to 0" /> passes the nth-term screen, left-endpoint
            rectangles sit strictly above <KaTeXMath math="1/x" />, forcing partial sums past{" "}
            <KaTeXMath math="\ln(N+1) \to \infty" />!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            3. ALTERNATING SERIES &amp; LEIBNIZ ERROR BOUND
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\sum_{n=1}^{\infty}(-1)^{n-1}b_n \;\;(b_n\downarrow 0) \implies |S - S_N| \le b_{N+1}"
              block
            />
          </div>
          <p>
            Alternating harmonic <KaTeXMath math="\sum (-1)^{n-1}/n = \ln 2" /> converges{" "}
            <strong>conditionally</strong>: subtracting and adding brackets the true sum inside each
            successive step <KaTeXMath math="b_{N+1}" />, yet reordering terms can shift its sum!
          </p>
        </div>
      </div>
    </section>
  );
}

export function PowerSeriesConvergenceLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-lower)] block">
            Analytic Functions &amp; Convergence Disks • Ch. 1.4.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Ratio Test Radius Formula, Term-by-Term Integration &amp; Endpoint Verification
          </h2>
        </div>
        <Link
          href="/formulas/taylor-expansions#convergence-summary"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-lower)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-lower)] transition-colors shrink-0"
        >
          Open Convergence Intervals →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-lower)] block">
            1. RATIO TEST FOR RADIUS R &amp; COMPLEX POLES
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\lim_{n\to\infty}\left|\frac{c_{n+1}(x-a)^{n+1}}{c_n(x-a)^n}\right| = \frac{|x-a|}{R} < 1 \implies R = \lim_{n\to\infty}\left|\frac{c_n}{c_{n+1}}\right|"
              block
            />
          </div>
          <p>
            Every power series converges absolutely on <KaTeXMath math="(a-R, a+R)" /> and diverges
            for <KaTeXMath math="|x-a| &gt; R" />. Remember <KaTeXMath math="1/(1+x^2)" /> stops at{" "}
            <KaTeXMath math="R=1" /> solely due to its complex poles at <KaTeXMath math="x=\pm i" />!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. TERM-BY-TERM DIFFERENTIATION &amp; arctan x
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\frac{1}{1+t^2} = \sum_{n=0}^{\infty}(-1)^n t^{2n} \xrightarrow{\int_0^x dt} \arctan x = \sum_{n=0}^{\infty}\frac{(-1)^n x^{2n+1}}{2n+1}"
              block
            />
          </div>
          <p>
            Strictly inside <KaTeXMath math="(a-R, a+R)" />, term-by-term differentiation and
            integration preserve the exact same radius <KaTeXMath math="R" />—though endpoint behavior
            at <KaTeXMath math="x = a \pm R" /> can flip!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. ENDPOINT TESTING: SAME R=1, THREE INTERVALS
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\sum x^n \text{ on } (-1,1), \quad \sum \frac{x^n}{n} \text{ on } [-1,1), \quad \sum \frac{x^n}{n^2} \text{ on } [-1,1]"
              block
            />
          </div>
          <p>
            Ratio Test always equals <KaTeXMath math="1" /> at <KaTeXMath math="|x-a|=R" />, giving
            zero verdict at the boundary: plug <KaTeXMath math="x = a \pm R" /> in directly to test
            both endpoints individually!
          </p>
        </div>
      </div>
    </section>
  );
}
