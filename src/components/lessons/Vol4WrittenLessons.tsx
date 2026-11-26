import React from "react";
import Link from "next/link";
import { KaTeXMath } from "@/components/math/KaTeXMath";

export function DirectionFieldsPicardLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
            First-Principles Derivation • Ch. 4.1.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Picard Integral Iteration, Lipschitz Uniqueness &amp; Numerical Step Error
          </h2>
        </div>
        <Link
          href="/formulas/differential-equations-odes#first-order-exact-odes"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-sweep)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-sweep)] transition-colors shrink-0"
        >
          Open ODE Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. PICARD INTEGRAL EQUIVALENCE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="y_{k+1}(t) = y_0 + \int_{t_0}^{t} f\bigl(s,\, y_k(s)\bigr)\,ds"
              block
            />
          </div>
          <p>
            Integrating <KaTeXMath math="y'(t)=f(t,y)" /> with <KaTeXMath math="y(t_0)=y_0" /> turns
            differentiation into a fixed-point operator <KaTeXMath math="y = T[y]" />. When{" "}
            <KaTeXMath math="|\partial f/\partial y| \le L" /> on a compact box around{" "}
            <KaTeXMath math="(t_0,y_0)" />, Banach contraction guarantees convergence to one unique
            curve.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            2. PEANO VS. PICARD TRAP (WORKED EXAMPLE)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="y' = y^{2/3},\; y(0)=0 \implies y(t)=0 \;\text{ or }\; y(t)=\Bigl(\frac{t}{3}\Bigr)^3"
              block
            />
          </div>
          <p>
            Here <KaTeXMath math="f(t,y)=y^{2/3}" /> is continuous everywhere (so Peano guarantees
            existence), yet <KaTeXMath math="\partial f/\partial y = \tfrac{2}{3}y^{-1/3} \to \infty" />{" "}
            along <KaTeXMath math="y=0" />. Trajectories may sit on <KaTeXMath math="y=0" /> until
            any wait time <KaTeXMath math="c \ge 0" /> and peel off along <KaTeXMath math="(t-c)^3/27" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-lower)] block">
            3. EULER O(h) VS. RK4 O(h⁴) SCALING
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="y(t+h) = y(t) + h y'(t) + \frac{h^2}{2}y''(t) + \cdots"
              block
            />
          </div>
          <p>
            Euler matches only the first derivative, incurring <KaTeXMath math="\mathcal{O}(h^2)" />{" "}
            local error per step and <KaTeXMath math="\mathcal{O}(h)" /> global drift over fixed
            intervals. RK4 combines four slope probes inside <KaTeXMath math="[t, t+h]" /> to match
            Taylor series through <KaTeXMath math="h^4" /> without computing analytic partials.
          </p>
        </div>
      </div>
    </section>
  );
}

export function SeparableAutonomousBifurcationLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)] block">
            Analytical Quadrature &amp; Bifurcations • Ch. 4.1.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Separable Quadrature, Integrating Factors &amp; Autonomous Equilibrium Collapse
          </h2>
        </div>
        <Link
          href="/formulas/differential-equations-odes#first-order-exact-odes"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-y)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-y)] transition-colors shrink-0"
        >
          Open First-Order Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. SEPARATION &amp; LOST EQUILIBRIA GUARD
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\frac{dy}{dt} = g(y)h(t) \implies \int \frac{dy}{g(y)} = \int h(t)\,dt + C"
              block
            />
          </div>
          <p>
            Dividing by <KaTeXMath math="g(y)" /> requires checking every root{" "}
            <KaTeXMath math="g(y^*)=0" /> separately: each constant curve <KaTeXMath math="y(t)\equiv y^*" />{" "}
            is a genuine solution that algebraic division can erase (singular solution guard).
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            2. FIRST-ORDER LINEAR WORKED DERIVATION
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="y' + \frac{2}{t}y = t \xrightarrow{\mu = t^2} (t^2 y)' = t^3 \implies y = \frac{t^2}{4} + \frac{C}{t^2}"
              block
            />
          </div>
          <p>
            Multiplying <KaTeXMath math="y' + P(t)y = Q(t)" /> by{" "}
            <KaTeXMath math="\mu(t) = \exp\bigl(\int P\,dt\bigr)" /> forces the left-hand side to
            collapse via the reverse product rule <KaTeXMath math="(\mu y)' = \mu Q" /> before one
            final integration.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-diff)] block">
            3. NON-HYPERBOLIC BIFURCATION CONDITION
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="f(y^*; r_c) = 0 \;\text{ and }\; \frac{\partial f}{\partial y}(y^*; r_c) = 0"
              block
            />
          </div>
          <p>
            Linear stability breaks down only when a root touches the horizontal axis tangentially.
            For logistic harvesting <KaTeXMath math="\dot{y} = y(1-y) - h" />, roots collide at{" "}
            <KaTeXMath math="y^* = 1/2" /> when <KaTeXMath math="h_c = 1/4" />, triggering sudden
            population collapse for <KaTeXMath math="h > 1/4" />.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ExactDifferentialEquationsLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Conservative 1-Forms &amp; Integrating Factors • Ch. 4.1.3
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            First-Order Exact ODEs, Potential Recovery &amp; Integrating Factor Derivations
          </h2>
        </div>
        <Link
          href="/formulas/differential-equations-odes#first-order-exact-odes"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open Exact ODE Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            1. CONSERVATIVE POTENTIAL &amp; TOPOLOGY TRAP
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="dF = F_x\,dx + F_y\,dy = 0 \implies M_y = F_{xy} = F_{yx} = N_x"
              block
            />
          </div>
          <p>
            If <KaTeXMath math="M, N \in C^1" /> on a simply connected rectangle,{" "}
            <KaTeXMath math="M_y = N_x" /> is both necessary and sufficient for a global potential{" "}
            <KaTeXMath math="F(x,y)=C" />. On a punctured plane around <KaTeXMath math="(0,0)" />,
            the vortex form <KaTeXMath math="\frac{-y\,dx + x\,dy}{x^2+y^2}" /> has{" "}
            <KaTeXMath math="M_y = N_x" /> yet winds by <KaTeXMath math="2\pi" /> per loop!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. STEP-BY-STEP WORKED RECOVERY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto space-y-1">
            <KaTeXMath math="(e^x\sin y + 2x)\,dx + (e^x\cos y + 2y)\,dy = 0" block />
            <KaTeXMath math="F = e^x\sin y + x^2 + h(y), \;\; F_y = e^x\cos y + h'(y) = N" block />
          </div>
          <p>
            Verify <KaTeXMath math="M_y = e^x\cos y = N_x" />. Integrating <KaTeXMath math="M" /> in{" "}
            <KaTeXMath math="x" /> introduces an arbitrary function <KaTeXMath math="h(y)" /> (not a
            constant!). Equating <KaTeXMath math="F_y = N" /> gives{" "}
            <KaTeXMath math="h'(y)=2y \implies h(y)=y^2" />, yielding{" "}
            <KaTeXMath math="e^x\sin y + x^2 + y^2 = C" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            3. DERIVING INTEGRATING FACTORS μ(x), μ(y)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto space-y-1">
            <KaTeXMath math="(\mu M)_y = (\mu N)_x \implies \mu_y M - \mu_x N = \mu(N_x - M_y)" block />
            <KaTeXMath math="\mu=\mu(x) \implies \frac{\mu'}{\mu} = \frac{M_y - N_x}{N}" block />
          </div>
          <p>
            If <KaTeXMath math="\mu" /> depends only on <KaTeXMath math="x" />, then{" "}
            <KaTeXMath math="\mu_y = 0" />, collapsing the PDE into{" "}
            <KaTeXMath math="(M_y-N_x)/N = p(x)" />; symmetrically,{" "}
            <KaTeXMath math="(N_x-M_y)/M = q(y)" /> gives <KaTeXMath math="\mu(y)=e^{\int q\,dy}" />.
            Always check whether roots <KaTeXMath math="\mu(x,y)=0" /> correspond to dropped
            equilibrium lines!
          </p>
        </div>
      </div>
    </section>
  );
}

export function DampedHarmonicOscillatorLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            Second-Order Free Vibrations • Ch. 4.2.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Dimensionless Damping Ratio, Root Locus Geometry &amp; Initial-Value Comparison
          </h2>
        </div>
        <Link
          href="/formulas/dynamical-systems-pdes#harmonic-oscillators-resonance"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-x)] transition-colors shrink-0"
        >
          Open Oscillator Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. NORMALIZING TIME TO τ = ωₙ t
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\ddot{x} + 2\zeta\omega_n\dot{x} + \omega_n^2 x = 0, \quad \zeta = \frac{c}{2\sqrt{mk}}"
              block
            />
          </div>
          <p>
            Dividing by mass <KaTeXMath math="m" /> reveals two universal invariants: undamped
            frequency <KaTeXMath math="\omega_n = \sqrt{k/m}" /> (and <KaTeXMath math="1/\sqrt{LC}" />{" "}
            in RLC loops) and damping ratio <KaTeXMath math="\zeta" />, separating fast ringing from
            aperiodic decay cleanly at <KaTeXMath math="\zeta = 1" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. SEMICIRCULAR ROOT LOCUS |s| = ωₙ
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="|\!-\zeta\omega_n \pm i\omega_n\sqrt{1-\zeta^2}|^2 = \omega_n^2(\zeta^2 + 1 - \zeta^2) = \omega_n^2"
              block
            />
          </div>
          <p>
            For <KaTeXMath math="0 \le \zeta \le 1" />, roots sweep along a circle of radius{" "}
            <KaTeXMath math="\omega_n" /> at angle <KaTeXMath math="\cos\theta = \zeta" />. Above{" "}
            <KaTeXMath math="\zeta = 1" />, one root slides toward <KaTeXMath math="-\infty" />{" "}
            while the dominant slow pole <KaTeXMath math="s_1 \approx -\omega_n/(2\zeta)" /> drifts
            close to zero, lengthening settling time.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. CRITICAL DAMPING WORKED IVP
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="x''+4x'+4x=0,\; x(0)=1,\; x'(0)=0 \implies x(t)=(1+2t)e^{-2t}"
              block
            />
          </div>
          <p>
            With double root <KaTeXMath math="s = -2" />, setting{" "}
            <KaTeXMath math="x(0)=c_1=1" /> and <KaTeXMath math="x'(0)=-2c_1+c_2=0" /> forces{" "}
            <KaTeXMath math="c_2=2" />. Note <KaTeXMath math="(1+2t)e^{-2t} &gt; 0" /> for all{" "}
            <KaTeXMath math="t \ge 0" />: at most one zero crossing is possible when{" "}
            <KaTeXMath math="\zeta \ge 1" />.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ForcedResonanceBeatsLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-upper)] block">
            Harmonic Forcing &amp; Frequency Response • Ch. 4.2.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Complex Phasor Transfer Function, Undamped Beats &amp; Resonance Peak Shift
          </h2>
        </div>
        <Link
          href="/formulas/dynamical-systems-pdes#harmonic-oscillators-resonance"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-upper)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-upper)] transition-colors shrink-0"
        >
          Open Resonance Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            1. COMPLEX PHASOR DERIVATION
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\tilde{x}_p = \operatorname{Re}\!\left[\frac{F_0 e^{i\omega t}}{k - m\omega^2 + i c\omega}\right] = \frac{F_0}{m}\frac{\cos(\omega t - \phi)}{\sqrt{(\omega_n^2-\omega^2)^2 + 4\zeta^2\omega_n^2\omega^2}}"
              block
            />
          </div>
          <p>
            Complexifying <KaTeXMath math="F_0\cos\omega t = \operatorname{Re}(F_0 e^{i\omega t})" />{" "}
            turns differentiation into multiplication by <KaTeXMath math="i\omega" />. Exactly at{" "}
            <KaTeXMath math="\omega = \omega_n" />, spring and inertial terms cancel so forcing acts
            purely against drag at <KaTeXMath math="90^\circ" /> phase lag.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-diff)] block">
            2. FROM BEATS TO SECULAR RESONANCE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\lim_{\omega \to \omega_n}\frac{\cos(\omega t)-\cos(\omega_n t)}{\omega_n^2-\omega^2} = \frac{t\sin(\omega_n t)}{2\omega_n}"
              block
            />
          </div>
          <p>
            Applying L&apos;Hôpital&apos;s rule as <KaTeXMath math="\omega \to \omega_n" /> proves
            that pure resonance is the infinite-period limit of acoustic beating envelopes, pumping
            mechanical energy linearly-squared into the undamped oscillator.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            3. CALCULUS OF PEAK AMPLITUDE SHIFT
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\frac{d}{d(r^2)}\bigl[(1-r^2)^2 + 4\zeta^2 r^2\bigr] = 0 \implies r_{\text{res}}^2 = 1 - 2\zeta^2"
              block
            />
          </div>
          <p>
            Because viscous drag grows linearly with <KaTeXMath math="\omega" />, shifting slightly
            left of <KaTeXMath math="\omega_n" /> reduces damping loss faster than elastic detuning.
            For <KaTeXMath math="\zeta \ge 1/\sqrt{2}" />, <KaTeXMath math="r_{\text{res}}^2 \le 0" />{" "}
            and gain decreases monotonically!
          </p>
        </div>
      </div>
    </section>
  );
}

export function GeneralLinearConstantCoeffLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-cage)] block">
            Higher-Order Constant-Coefficient Theory • Ch. 4.2.3
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Exponential Shift Theorem, Abel&apos;s Wronskian &amp; Undetermined Coefficients
          </h2>
        </div>
        <Link
          href="/formulas/differential-equations-odes#constant-coeff-linear-odes"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-cage)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-cage)] transition-colors shrink-0"
        >
          Open Linear ODE Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-cage)] block">
            1. WHY REPEATED ROOTS SPAWN tᵏ eʳᵗ
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="(D - r_0)^m\bigl[e^{r_0 t} u(t)\bigr] = e^{r_0 t}\, D^m u(t)"
              block
            />
          </div>
          <p>
            Since <KaTeXMath math="(D-r_0)[e^{r_0 t}u] = e^{r_0 t}u'" />, induction maps{" "}
            <KaTeXMath math="(D-r_0)^m[e^{r_0 t}u]=0" /> directly to{" "}
            <KaTeXMath math="u^{(m)}(t)=0" />—whose complete polynomial kernel is spanned by{" "}
            <KaTeXMath math="\{1, t, \dots, t^{m-1}\}" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. WRONSKIAN &amp; ABEL–LIOUVILLE PROOF
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="W'(t) = -\frac{a_{n-1}(t)}{a_n(t)}W(t) \implies W(t) = W(t_0)e^{-\int_{t_0}^t (a_{n-1}/a_n)\,du}"
              block
            />
          </div>
          <p>
            Differentiating an <KaTeXMath math="n\times n" /> Wronskian row-by-row collapses every
            row except the last, where substituting the ODE replaces <KaTeXMath math="y^{(n)}" />{" "}
            with <KaTeXMath math="-(a_{n-1}/a_n)y^{(n-1)}" />. Thus linear independence at one
            point <KaTeXMath math="t_0" /> persists everywhere!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. WORKED 3RD-ORDER RESONANCE SHIFT
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto space-y-1">
            <KaTeXMath math="(D+1)^3 y = 6e^{-t} \implies y_p(t) = A t^3 e^{-t}" block />
            <KaTeXMath math="(D+1)^3\bigl[t^3 e^{-t}\bigr] = e^{-t}D^3(t^3) = 6e^{-t} \implies A = 1" block />
          </div>
          <p>
            Because <KaTeXMath math="\lambda = -1" /> is a triple root (<KaTeXMath math="s=3" />)
            of <KaTeXMath math="P(r)=(r+1)^3" />, trials <KaTeXMath math="e^{-t}, te^{-t}, t^2e^{-t}" />{" "}
            all vanish; only <KaTeXMath math="t^3 e^{-t}" /> survives the exponential shift to
            match <KaTeXMath math="6e^{-t}" /> with <KaTeXMath math="y_p(t)=t^3 e^{-t}" />.
          </p>
        </div>
      </div>
    </section>
  );
}

export function VariationOfParametersLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-lower)] block">
            Universal Nonhomogeneous Solver • Ch. 4.2.4
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Variation of Parameters Derivation, Monic Trap, Green&apos;s Kernel &amp; Worked Proof
          </h2>
        </div>
        <Link
          href="/formulas/differential-equations-odes#variation-of-parameters"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-lower)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-lower)] transition-colors shrink-0"
        >
          Open Variation Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-lower)] block">
            1. FULL LAGRANGE DERIVATION (2ND TO nth ORDER)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto space-y-1">
            <KaTeXMath math="y_p' = (u_1 y_1' + u_2 y_2') + \underbrace{(u_1' y_1 + u_2' y_2)}_{=\,0}" block />
            <KaTeXMath math="y_p'' + p y_p' + q y_p = u_1' y_1' + u_2' y_2' = g(x)" block />
          </div>
          <p>
            Substituting <KaTeXMath math="y_p=u_1 y_1+u_2 y_2" /> into{" "}
            <KaTeXMath math="y''+py'+qy=g" /> eliminates both homogeneous operators{" "}
            <KaTeXMath math="L[y_1]=L[y_2]=0" /> once Lagrange sets{" "}
            <KaTeXMath math="u_1'y_1+u_2'y_2=0" />. For order <KaTeXMath math="n" />, impose{" "}
            <KaTeXMath math="n-1" /> zero rows and solve <KaTeXMath math="u_k' = W_k/W" /> via
            Cramer&apos;s rule.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. WORKED EXAMPLE: y'' + y = sec x
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto space-y-1">
            <KaTeXMath math="W = \det\begin{bmatrix}\cos x & \sin x \\ -\sin x & \cos x\end{bmatrix} = 1" block />
            <KaTeXMath math="u_1' = -\sin x\sec x = -\tan x,\;\; u_2' = \cos x\sec x = 1" block />
          </div>
          <p>
            Integrating gives <KaTeXMath math="u_1 = \ln|\cos x|" /> and{" "}
            <KaTeXMath math="u_2 = x" /> (omitting constants already captured by{" "}
            <KaTeXMath math="y_h" />), yielding{" "}
            <KaTeXMath math="y_p(x) = (\cos x)\ln|\cos x| + x\sin x" /> on{" "}
            <KaTeXMath math="(-\pi/2,\pi/2)" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. MONIC NORMALIZATION &amp; GREEN&apos;S KERNEL
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="y_p(x) = \int_{x_0}^{x} \frac{y_1(s)y_2(x) - y_2(s)y_1(x)}{W(s)}\,\frac{h(s)}{a_2(s)}\,ds"
              block
            />
          </div>
          <p>
            Packing both integrals together exposes the causal <strong>Green&apos;s function</strong>{" "}
            <KaTeXMath math="G(x,s)" />. Always divide first by <KaTeXMath math="a_2(x)" />: in{" "}
            <KaTeXMath math="x^2y'' - 2xy' + 2y = x^3\ln x" />, setting{" "}
            <KaTeXMath math="g = x^3\ln x" /> instead of <KaTeXMath math="g = x\ln x" /> produces
            an invalid extra <KaTeXMath math="x^2" /> factor!
          </p>
        </div>
      </div>
    </section>
  );
}

export function CauchyEulerEquationsLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Equidimensional &amp; Log-Time Theory • Ch. 4.2.5
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Cauchy–Euler Operator Algebra, Three Indicial Cases &amp; Nonhomogeneous Solution
          </h2>
        </div>
        <Link
          href="/formulas/differential-equations-odes#cauchy-euler-equations"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open Cauchy–Euler Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            1. LOG-TIME OPERATOR BRIDGE (x = eᵗ)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto space-y-1">
            <KaTeXMath math="\theta = x\frac{d}{dx} = \frac{d}{dt} \implies x^k \frac{d^k}{dx^k} = \theta(\theta-1)\cdots(\theta-k+1)" block />
            <KaTeXMath math="a\theta(\theta-1) + b\theta + c = a\theta^2 + (b-a)\theta + c" block />
          </div>
          <p>
            By the chain rule, <KaTeXMath math="x\frac{d}{dx}" /> becomes constant differentiation{" "}
            <KaTeXMath math="\frac{d}{dt}" /> under <KaTeXMath math="t=\ln|x|" />. That single
            identity converts every order-<KaTeXMath math="n" /> Cauchy–Euler equation into a
            constant-coefficient ODE in <KaTeXMath math="t" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. THREE INDICIAL REGIMES (x ≠ 0)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="y(x) = \begin{cases} C_1|x|^{m_1}+C_2|x|^{m_2} & \Delta > 0 \\ |x|^m(C_1+C_2\ln|x|) & \Delta = 0 \\ |x|^\alpha\bigl[C_1\cos(\beta\ln|x|)+C_2\sin(\beta\ln|x|)\bigr] & \Delta < 0 \end{cases}"
              block
            />
          </div>
          <p>
            Be careful with signs in the indicial quadratic:{" "}
            <KaTeXMath math="ax^2y''+bxy'+cy=0" /> yields <KaTeXMath math="am^2+(b-a)m+c=0" />,{" "}
            <em>not</em> <KaTeXMath math="am^2+bm+c=0" />! On <KaTeXMath math="x &lt; 0" />,
            absolute values <KaTeXMath math="|x|" /> keep powers and logarithms real-valued.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. WORKED NONHOMOGENEOUS CAUCHY–EULER
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto space-y-1">
            <KaTeXMath math="x^2y'' - 2xy' + 2y = x^3\ln x \xrightarrow{x=e^t} Y'' - 3Y' + 2Y = t e^{3t}" block />
            <KaTeXMath math="y_p(x) = \frac{1}{2}x^3\ln x - \frac{3}{4}x^3" block />
          </div>
          <p>
            You can either substitute <KaTeXMath math="x=e^t" /> and use Undetermined Coefficients on{" "}
            <KaTeXMath math="t e^{3t}" /> (<KaTeXMath math="Y_p = (At+B)e^{3t}" /> gives{" "}
            <KaTeXMath math="A=1/2, B=-3/4" />), OR normalize to{" "}
            <KaTeXMath math="y''-(2/x)y'+(2/x^2)y = x\ln x" /> and apply Variation of Parameters!
          </p>
        </div>
      </div>
    </section>
  );
}

export function PowerSeriesFrobeniusLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
            Series Solutions &amp; Frobenius Theory • Ch. 4.2.6
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Point Classification, Index-Shifting Recurrences, Complex Radius Walls &amp; Frobenius Branches
          </h2>
        </div>
        <Link
          href="/formulas/differential-equations-odes#power-series-frobenius"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-sweep)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-sweep)] transition-colors shrink-0"
        >
          Open Power Series Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. POINT CLASSIFICATION &amp; RADIUS WALLS
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="y'' + P(x)y' + Q(x)y = 0, \qquad p_0=\lim_{x\to x_0}(x-x_0)P,\;\; q_0=\lim_{x\to x_0}(x-x_0)^2Q"
              block
            />
          </div>
          <p>
            If <KaTeXMath math="P,Q" /> are analytic at <KaTeXMath math="x_0" /> (
            <strong>ordinary point</strong>), Taylor series converge at least out to the distance{" "}
            <KaTeXMath math="R" /> to the nearest complex-plane pole—so{" "}
            <KaTeXMath math="(1+x^2)y''+2xy'=0" /> stops at <KaTeXMath math="R = |0\pm i| = 1" />.
            If <KaTeXMath math="(x-x_0)P" /> and <KaTeXMath math="(x-x_0)^2Q" /> are analytic,{" "}
            <KaTeXMath math="x_0" /> is a <strong>regular singular point</strong>; otherwise{" "}
            <strong>irregular singular</strong>.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            2. WORKED INDEX SHIFT: AIRY&apos;S EQUATION
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto space-y-1">
            <KaTeXMath math="y'' - x y = \sum_{k=0}^{\infty}(k+2)(k+1)a_{k+2}x^k - \sum_{k=1}^{\infty} a_{k-1} x^k = 0" block />
            <KaTeXMath math="a_2 = 0, \qquad a_{k+2} = \frac{a_{k-1}}{(k+2)(k+1)} \;\;(k \ge 1)" block />
          </div>
          <p>
            Pulling out the <KaTeXMath math="k=0" /> term <KaTeXMath math="2a_2 = 0" /> aligns both
            sums at <KaTeXMath math="x^k" /> for <KaTeXMath math="k \ge 1" />. Setting{" "}
            <KaTeXMath math="(a_0,a_1)=(1,0)" /> gives{" "}
            <KaTeXMath math="y_1 = 1 + \frac{x^3}{6} + \frac{x^6}{180} + \cdots" />;{" "}
            <KaTeXMath math="(0,1)" /> gives{" "}
            <KaTeXMath math="y_2 = x + \frac{x^4}{12} + \frac{x^7}{504} + \cdots" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            3. FROBENIUS INDICIAL ROOTS r₁ ≥ r₂
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto space-y-1">
            <KaTeXMath math="I(r) = r(r-1) + p_0 r + q_0 = 0, \qquad y_1 = x^{r_1}\sum_{n=0}^{\infty} a_n x^n" block />
            <KaTeXMath math="4xy'' + 2y' + y = 0 \implies I(r)=4r^2-2r=0 \implies r=\tfrac{1}{2},\,0" block />
          </div>
          <p>
            (a) <KaTeXMath math="r_1-r_2 \notin \mathbb{Z}_{\ge 0}" /> (like{" "}
            <KaTeXMath math="1/2-0=1/2" />): both roots yield clean Frobenius series{" "}
            <KaTeXMath math="\sin\sqrt{x}" /> and <KaTeXMath math="\cos\sqrt{x}" />. (b){" "}
            <KaTeXMath math="r_1=r_2" /> (Bessel <KaTeXMath math="J_0" />): second solution always
            has <KaTeXMath math="y_1\ln x" />. (c) <KaTeXMath math="r_1-r_2 \in \mathbb{Z}^+" />:
            second branch carries <KaTeXMath math="C\,y_1\ln x" /> (<KaTeXMath math="C=0" /> if the
            recurrence self-consistently clears).
          </p>
        </div>
      </div>
    </section>
  );
}

export function LinearPhasePortraitsLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Linear Dynamical Systems • Ch. 4.3.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Matrix Exponential eᴬᵗ, Defective Jordan Nodes &amp; Phase-Area Conservation
          </h2>
        </div>
        <Link
          href="/formulas/dynamical-systems-pdes#linear-phase-portraits-poincare"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open Phase-Plane Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            1. MATRIX EXPONENTIAL PROPAGATOR
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="e^{At} = \sum_{k=0}^{\infty}\frac{t^k}{k!}A^k = P\,e^{Dt}P^{-1} \quad (\text{if diagonalizable})"
              block
            />
          </div>
          <p>
            Every autonomous linear flow obeys <KaTeXMath math="\mathbf{x}(t)=e^{At}\mathbf{x}_0" />.
            Complex eigenvalues <KaTeXMath math="\alpha\pm i\beta" /> factor via Euler&apos;s
            identity into radial scaling <KaTeXMath math="e^{\alpha t}" /> times rigid elliptical
            rotation at frequency <KaTeXMath math="\beta" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            2. DEFECTIVE PARABOLA (Δ = τ²/4)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="(A - \lambda I)\mathbf{w} = \mathbf{v} \implies \mathbf{x}(t) = e^{\lambda t}\bigl[c_1\mathbf{v} + c_2(\mathbf{w}+t\mathbf{v})\bigr]"
              block
            />
          </div>
          <p>
            When <KaTeXMath math="\Delta = \tau^2/4" /> and <KaTeXMath math="A" /> has only a 1D
            eigenspace (degenerate node), a generalized eigenvector <KaTeXMath math="\mathbf{w}" />{" "}
            produces the characteristic S-turn tangential to <KaTeXMath math="\mathbf{v}" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            3. LIOUVILLE PHASE-VOLUME THEOREM
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\det\bigl(e^{At}\bigr) = e^{\operatorname{tr}(A)\,t} = e^{\tau t}"
              block
            />
          </div>
          <p>
            Any ensemble patch of area <KaTeXMath math="A_0" /> evolves cleanly as{" "}
            <KaTeXMath math="A_0 e^{\tau t}" />! Zero-trace matrices (<KaTeXMath math="\tau = 0" />
            , including Hamiltonian saddles and centers) preserve phase-space area exactly.
          </p>
        </div>
      </div>
    </section>
  );
}

export function NonlinearNullclinesCyclesLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-upper)] block">
            Nonlinear Dynamics &amp; Stability • Ch. 4.3.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Hartman–Grobman Validity, Lyapunov Energy &amp; Poincaré–Bendixson Criteria
          </h2>
        </div>
        <Link
          href="/formulas/dynamical-systems-pdes#nonlinear-stability-limit-cycles"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-upper)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-upper)] transition-colors shrink-0"
        >
          Open Nonlinear Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. HYPERBOLIC VS. CENTER FRAGILITY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\dot{r} = \epsilon r^3,\; \dot{\theta} = 1 \implies J(0) = \begin{bmatrix}0 & -1 \\ 1 & 0\end{bmatrix}"
              block
            />
          </div>
          <p>
            Although the Jacobian predicts a linear center (<KaTeXMath math="\tau=0, \Delta=1" />),
            tiny cubic terms turn the origin into a nonlinear spiral whenever{" "}
            <KaTeXMath math="\epsilon \neq 0" />. Hartman–Grobman guarantees topological equivalence
            strictly when <KaTeXMath math="\operatorname{Re}(\lambda_i) \neq 0" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            2. LYAPUNOV DIRECT ENERGY TEST
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\dot{V}(\mathbf{x}) = \nabla V(\mathbf{x})\cdot \mathbf{f}(\mathbf{x}) \le 0 \quad (V(\mathbf{x}^*) = 0,\; V &gt; 0)"
              block
            />
          </div>
          <p>
            If a positive-definite bowl <KaTeXMath math="V" /> never increases along trajectories,{" "}
            <KaTeXMath math="\mathbf{x}^*" /> is Lyapunov stable; strict dissipation{" "}
            <KaTeXMath math="\dot{V} &lt; 0" /> guarantees asymptotic convergence even across
            non-hyperbolic equilibria.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-diff)] block">
            3. LIMIT CYCLES VS. BENDIXSON EXCLUSION
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\nabla \cdot \mathbf{f} = \frac{\partial f}{\partial x} + \frac{\partial g}{\partial y} \neq 0 \text{ (constant sign)} \implies \text{No Closed Orbits}"
              block
            />
          </div>
          <p>
            By Green&apos;s theorem, a periodic orbit encloses zero net divergence flux, so constant
            nonzero divergence rules out limit cycles (Bendixson–Dulac). Conversely, a closed orbit
            trapped inside an equilibrium-free annulus guarantees a cycle (Poincaré–Bendixson).
          </p>
        </div>
      </div>
    </section>
  );
}

export function HeatEquationDiffusionLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-upper)] block">
            Parabolic PDE Theory • Ch. 4.4.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Fourier Conservation Law, Sturm–Liouville Modes &amp; Maximum Principle
          </h2>
        </div>
        <Link
          href="/formulas/dynamical-systems-pdes#heat-wave-pdes"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-upper)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-upper)] transition-colors shrink-0"
        >
          Open Heat &amp; Wave Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            1. CONSERVATION + FOURIER&apos;S FLUX LAW
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\rho c_p u_t = -\partial_x(-K u_x) \implies u_t = \alpha u_{xx}, \quad \alpha = \frac{K}{\rho c_p}"
              block
            />
          </div>
          <p>
            Heat flows down temperature gradients (<KaTeXMath math="\phi = -K u_x" />). Net flux
            convergence <KaTeXMath math="-\phi_x" /> links temporal cooling directly to spatial
            concavity <KaTeXMath math="u_{xx}" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. FOURIER SEPARATION &amp; ORTHOGONALITY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="b_n = \frac{2}{L}\int_0^L f(x)\sin\!\left(\frac{n\pi x}{L}\right)dx, \quad \lambda_n = \left(\frac{n\pi}{L}\right)^2"
              block
            />
          </div>
          <p>
            Separating <KaTeXMath math="u=X(x)T(t)" /> splits the PDE into harmonic eigenvalues{" "}
            <KaTeXMath math="\lambda_n" />. Orthogonality projects initial heat profiles{" "}
            <KaTeXMath math="f(x)" /> cleanly onto sine modes (Dirichlet) or cosine modes (Neumann).
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            3. SMOOTHING &amp; MAXIMUM PRINCIPLE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\min_{\partial_p D} u \le u(x,t) \le \max_{\partial_p D} u \quad \text{(Parabolic Max Principle)}"
              block
            />
          </div>
          <p>
            No new interior hotspot can ever spontaneously form above the initial/boundary maximum,
            and <KaTeXMath math="n^2" /> exponential damping renders <KaTeXMath math="u(x,t)" />{" "}
            infinitely smooth for every <KaTeXMath math="t &gt; 0" />—making backward time reversal
            ill-posed!
          </p>
        </div>
      </div>
    </section>
  );
}

export function WaveEquationModesLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Hyperbolic Wave Theory • Ch. 4.4.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Full d&apos;Alembert Formula, Domain of Dependence &amp; Acoustic Energy Conservation
          </h2>
        </div>
        <Link
          href="/formulas/dynamical-systems-pdes#heat-wave-pdes"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open Wave Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            1. FULL d&apos;ALEMBERT FORMULA (WITH uₜ(x,0)=g)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="u(x,t) = \frac{f(x-ct)+f(x+ct)}{2} + \frac{1}{2c}\int_{x-ct}^{x+ct} g(s)\,ds"
              block
            />
          </div>
          <p>
            Unlike heat diffusion, disturbances propagate at finite speed <KaTeXMath math="c" />:
            the displacement at <KaTeXMath math="(x,t)" /> depends strictly on initial shape at{" "}
            <KaTeXMath math="x\pm ct" /> and initial velocity integrated over the characteristic
            interval <KaTeXMath math="[x-ct, x+ct]" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            2. CONSERVED ACOUSTIC ENERGY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="E(t) = \frac{1}{2}\int_0^L \bigl(u_t^2 + c^2 u_x^2\bigr)\,dx \implies \frac{dE}{dt} = \bigl[c^2 u_x u_t\bigr]_0^L = 0"
              block
            />
          </div>
          <p>
            Integrating by parts shows total kinetic plus elastic tension energy stays strictly
            constant under either pinned Dirichlet (<KaTeXMath math="u_t=0" />) or free Neumann (
            <KaTeXMath math="u_x=0" />) ends—guaranteeing uniqueness and time reversibility.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-diff)] block">
            3. DEGENERATE 2D CHLADNI MODES
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="u(x,y,t) = \bigl(\alpha\sin m\pi x\sin n\pi y + \beta\sin n\pi x\sin m\pi y\bigr)\cos(\omega_{mn}t)"
              block
            />
          </div>
          <p>
            Whenever distinct integer pairs <KaTeXMath math="(m,n) \neq (n,m)" /> share{" "}
            <KaTeXMath math="m^2+n^2" /> (or Pythagorean coincidences like{" "}
            <KaTeXMath math="1^2+7^2 = 5^2+5^2 = 50" />), superpositions form rich curved nodal
            geometries where sand settles cleanly at rest.
          </p>
        </div>
      </div>
    </section>
  );
}
