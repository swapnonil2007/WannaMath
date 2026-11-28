import React from "react";
import Link from "next/link";
import { KaTeXMath } from "@/components/math/KaTeXMath";

export function SurfacesLevelCurvesLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            First-Principles Geometry &amp; Surface Classification
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Reading 3D Surfaces <KaTeXMath math="z = f(x, y)" /> from Vertical Traces &amp; Contour Maps
          </h2>
        </div>
        <Link
          href="/multivariable-calculus/differential-calculus/partial-derivatives-tangent-planes"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-y)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-y)] transition-colors shrink-0"
        >
          Continue to Ch. 3.1.2 (Partials &amp; Planes) →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. VERTICAL TRACES (x = c OR y = c)
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="z = f(c, y) \quad \text{and} \quad z = f(x, c)"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            Freezing <KaTeXMath math="x = c" /> or <KaTeXMath math="y = c" /> intersects{" "}
            <KaTeXMath math="S" /> with a vertical coordinate curtain, turning the 3D surface into
            1D profile curves whose tangent slopes later become the partial derivatives{" "}
            <KaTeXMath math="f_y" /> and <KaTeXMath math="f_x" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. HORIZONTAL LEVEL CURVES &amp; STEEPNESS
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="C_k = \{(x, y) : f(x, y) = k\}, \quad \Delta s \approx \frac{\Delta k}{\|\nabla f\|}"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            For equal height steps <KaTeXMath math="\Delta k" />, horizontal distance{" "}
            <KaTeXMath math="\Delta s" /> between adjacent contours is inversely proportional to{" "}
            <KaTeXMath math="\|\nabla f\|" />: crowded rings signify steep cliffs while wide gaps
            indicate flat plateaus.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. TOPOGRAPHIC PEAKS, BOWLS &amp; SADDLES
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="z = x^2 + y^2 \text{ (ellipses)} \quad \text{vs.} \quad z = x^2 - y^2 \text{ (hyperbolas)}"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            Nested closed ellipses around a point signal a local bowl or dome, whereas level
            curves forming hyperbolic arms meeting at an X-shaped crossing indicate a saddle pass.
          </p>
        </div>
      </div>

      <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 overflow-x-auto space-y-2">
        <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
          Standard Quadric Surface Reference
        </span>
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[var(--border-strong)] text-[var(--text-muted)] font-tabular-mono uppercase">
              <th scope="col" className="py-2 pr-4">Quadric Surface</th>
              <th scope="col" className="py-2 pr-4">Canonical Equation</th>
              <th scope="col" className="py-2 pr-4">Horizontal Contours (z = k)</th>
              <th scope="col" className="py-2">Vertical Traces</th>
            </tr>
          </thead>
          <tbody className="font-math-serif text-[var(--text-secondary)]">
            <tr className="border-b border-[var(--border-subtle)]">
              <td className="py-2 pr-4 font-medium text-[var(--text-primary)]">Elliptic Paraboloid</td>
              <td className="py-2 pr-4"><KaTeXMath math="\frac{z}{c} = \frac{x^2}{a^2} + \frac{y^2}{b^2}" /></td>
              <td className="py-2 pr-4">Ellipses for <KaTeXMath math="z/c > 0" />; point at origin</td>
              <td className="py-2">Upward/downward parabolas</td>
            </tr>
            <tr className="border-b border-[var(--border-subtle)]">
              <td className="py-2 pr-4 font-medium text-[var(--text-primary)]">Hyperbolic Paraboloid (Saddle)</td>
              <td className="py-2 pr-4"><KaTeXMath math="\frac{z}{c} = \frac{x^2}{a^2} - \frac{y^2}{b^2}" /></td>
              <td className="py-2 pr-4">Hyperbolas; crossing lines at <KaTeXMath math="z = 0" /></td>
              <td className="py-2">Parabolas opening oppositely</td>
            </tr>
            <tr className="border-b border-[var(--border-subtle)]">
              <td className="py-2 pr-4 font-medium text-[var(--text-primary)]">Elliptic Cone</td>
              <td className="py-2 pr-4"><KaTeXMath math="\frac{z^2}{c^2} = \frac{x^2}{a^2} + \frac{y^2}{b^2}" /></td>
              <td className="py-2 pr-4">Ellipses expanding linearly with <KaTeXMath math="|z|" /></td>
              <td className="py-2">V-shaped line pairs (<KaTeXMath math="x=0" /> or <KaTeXMath math="y=0" />)</td>
            </tr>
            <tr className="border-b border-[var(--border-subtle)]">
              <td className="py-2 pr-4 font-medium text-[var(--text-primary)]">Ellipsoid</td>
              <td className="py-2 pr-4"><KaTeXMath math="\frac{x^2}{a^2} + \frac{y^2}{b^2} + \frac{z^2}{c^2} = 1" /></td>
              <td className="py-2 pr-4">Bounded ellipses for <KaTeXMath math="|z| < c" /></td>
              <td className="py-2">Bounded ellipses on all coordinate planes</td>
            </tr>
            <tr className="border-b border-[var(--border-subtle)]">
              <td className="py-2 pr-4 font-medium text-[var(--text-primary)]">Hyperboloid of One Sheet</td>
              <td className="py-2 pr-4"><KaTeXMath math="\frac{x^2}{a^2} + \frac{y^2}{b^2} - \frac{z^2}{c^2} = 1" /></td>
              <td className="py-2 pr-4">Ellipses for every <KaTeXMath math="z \in \mathbb{R}" /> (waist at <KaTeXMath math="z=0" />)</td>
              <td className="py-2">Hyperbolas (connected single sheet)</td>
            </tr>
            <tr>
              <td className="py-2 pr-4 font-medium text-[var(--text-primary)]">Hyperboloid of Two Sheets</td>
              <td className="py-2 pr-4"><KaTeXMath math="\frac{z^2}{c^2} - \frac{x^2}{a^2} - \frac{y^2}{b^2} = 1" /></td>
              <td className="py-2 pr-4">Ellipses for <KaTeXMath math="|z| > c" />; empty for <KaTeXMath math="|z| < c" /></td>
              <td className="py-2">Hyperbolas separated across <KaTeXMath math="z = \pm c" /></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function PartialDerivativesTangentPlanesLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)] block">
            First-Principles Derivation &amp; Mixed-Partial Rigor
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Tangent Plane Spanning, Clairaut Symmetry &amp; Implicit Slopes
          </h2>
        </div>
        <Link
          href="/formulas/multivariable-derivatives"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-y)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-y)] transition-colors shrink-0"
        >
          Open Multivariable Derivative Sheet →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. SPANNING THE TANGENT PLANE
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="\mathbf{T}_x \times \mathbf{T}_y = \langle 1, 0, f_x \rangle \times \langle 0, 1, f_y \rangle = \langle -f_x, -f_y, 1 \rangle"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            Taking the cross product of the <KaTeXMath math="x" />-slice tangent and{" "}
            <KaTeXMath math="y" />-slice tangent directly yields the surface normal{" "}
            <KaTeXMath math="\mathbf{n} = \langle -f_x, -f_y, 1 \rangle" />, producing the tangent
            plane <KaTeXMath math="z - z_0 = f_x(x_0, y_0)(x - x_0) + f_y(x_0, y_0)(y - y_0)" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            2. CLAIRAUT SYMMETRY &amp; PEANO&apos;S TRAP
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="f_{xy}(0,0) = -1 \neq +1 = f_{yx}(0,0) \quad \text{for } \frac{xy(x^2 - y^2)}{x^2 + y^2}"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            Clairaut&apos;s Theorem guarantees <KaTeXMath math="f_{xy} = f_{yx}" /> whenever both mixed
            second partials exist and are <strong>continuous</strong> at{" "}
            <KaTeXMath math="(x_0, y_0)" />. Without continuity at <KaTeXMath math="(0,0)" />,
            differentiation order can disagree!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. CHAIN RULE &amp; IMPLICIT SHORTCUT
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="\frac{dz}{dt} = f_x x'(t) + f_y y'(t), \qquad \frac{\partial z}{\partial x} = -\frac{F_x}{F_z} \;(F_z \neq 0)"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            Multiply derivatives down every path from <KaTeXMath math="z" /> to an independent
            variable and sum the branches. For an implicit level surface <KaTeXMath math="F(x,y,z)=0" />,
            setting <KaTeXMath math="dF = 0" /> with <KaTeXMath math="dy = 0" /> isolates{" "}
            <KaTeXMath math="\partial z / \partial x = -F_x / F_z" /> instantly.
          </p>
        </div>
      </div>
    </section>
  );
}

export function LagrangeMultipliersLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-4">
      <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
        Contour-Tangency Proof, Sensitivity <KaTeXMath math="\lambda" /> &amp; Cusp Pitfalls
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            1. TANGENCY PROOF ALONG g(r(t)) = c
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="\left.\frac{d}{dt}f\bigl(\mathbf{r}(t)\bigr)\right|_{t^*} = \nabla f(\mathbf{p}^*) \cdot \mathbf{r}'(t^*) = 0"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            Any smooth curve <KaTeXMath math="\mathbf{r}(t)" /> on the constraint{" "}
            <KaTeXMath math="g = c" /> satisfies <KaTeXMath math="\nabla g \cdot \mathbf{r}' = 0" />. At
            a constrained extremum <KaTeXMath math="\mathbf{p}^*" />,{" "}
            <KaTeXMath math="\nabla f" /> is also orthogonal to every constraint tangent, forcing{" "}
            <KaTeXMath math="\nabla f(\mathbf{p}^*) = \lambda\nabla g(\mathbf{p}^*)" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. ECONOMIC SHADOW PRICE λ = df*/dc
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="\frac{df^*}{dc} = \nabla f \cdot \frac{d\mathbf{p}^*}{dc} = \lambda\left(\nabla g \cdot \frac{d\mathbf{p}^*}{dc}\right) = \lambda"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            Because <KaTeXMath math="g(\mathbf{p}^*(c)) = c" /> gives{" "}
            <KaTeXMath math="\nabla g \cdot \frac{d\mathbf{p}^*}{dc} = 1" />, the multiplier{" "}
            <KaTeXMath math="\lambda" /> measures the exact marginal rate of change of the optimal
            objective when relaxing constraint <KaTeXMath math="c" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            3. REGULARITY GUARD (∇g ≠ 0) &amp; 2 CONSTRAINTS
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="\nabla g(\mathbf{p}^*) = \mathbf{0} \text{ cusp trap}, \qquad \nabla f = \lambda\nabla g + \mu\nabla h"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            On <KaTeXMath math="g(x,y) = y^2 - x^3 = 0" />, minimizing <KaTeXMath math="f(x,y) = x" />{" "}
            hits <KaTeXMath math="(0,0)" /> where <KaTeXMath math="\nabla g(0,0) = \mathbf{0}" /> so no{" "}
            <KaTeXMath math="\lambda" /> solves <KaTeXMath math="\nabla f = \lambda\nabla g" />! Always
            check <KaTeXMath math="\nabla g = \mathbf{0}" /> points and boundary endpoints.
          </p>
        </div>
      </div>
    </section>
  );
}

export function HomogeneousEulerLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="border-b border-[var(--border-subtle)] pb-3">
        <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
          Chain-Rule Proof &amp; Disguised Composite Strategy
        </span>
        <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
          Proof of Euler&apos;s First- and Second-Order Theorems &amp; Composite Deductions
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. PROOF OF 1ST &amp; 2ND ORDER EULER IDENTITIES
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto space-y-1.5">
            <KaTeXMath
              math="\frac{d}{dt}\bigl[f(tx, ty)\bigr] = x f_x(tx, ty) + y f_y(tx, ty) = n t^{n-1} f(x, y)"
              block
            />
            <KaTeXMath
              math="t = 1 \implies x f_x + y f_y = n f, \qquad \left(x\frac{\partial}{\partial x} + y\frac{\partial}{\partial y}\right)(x f_x + y f_y) = n(x f_x + y f_y)"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            Applying <KaTeXMath math="x\partial_x + y\partial_y" /> again to{" "}
            <KaTeXMath math="x f_x + y f_y = nf" /> yields{" "}
            <KaTeXMath math="x f_x + x^2 f_{xx} + x y f_{xy} + y f_y + y x f_{yx} + y^2 f_{yy} = n^2 f" />;
            using Clairaut symmetry (<KaTeXMath math="f_{xy} = f_{yx}" />) and subtracting{" "}
            <KaTeXMath math="x f_x + y f_y = nf" /> isolates{" "}
            <KaTeXMath math="x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy} = n(n - 1)f" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            2. COMPOSITE HOMOGENEOUS DEDUCTION g(u) = fₙ
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto space-y-1.5">
            <KaTeXMath
              math="g(u) \text{ homogeneous of degree } n \implies x u_x + y u_y = n\frac{g(u)}{g'(u)} =: \varphi(u)"
              block
            />
            <KaTeXMath
              math="x^2 u_{xx} + 2xy u_{xy} + y^2 u_{yy} = \varphi(u)\bigl(\varphi'(u) - 1\bigr)"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            Example: <KaTeXMath math="u = \tan^{-1}\!\left(\frac{x^3 + y^3}{x - y}\right)" /> is not
            homogeneous directly, yet <KaTeXMath math="g(u) = \tan u = \frac{x^3+y^3}{x-y}" /> is
            homogeneous of degree <KaTeXMath math="n = 3 - 1 = 2" />! Hence{" "}
            <KaTeXMath math="\varphi(u) = 2\frac{\tan u}{\sec^2 u} = \sin(2u)" /> immediately gives{" "}
            <KaTeXMath math="x u_x + y u_y = \sin(2u)" /> and{" "}
            <KaTeXMath math="x^2 u_{xx} + 2xy u_{xy} + y^2 u_{yy} = \sin(2u)\bigl(2\cos(2u) - 1\bigr)" />.
          </p>
        </div>
      </div>
    </section>
  );
}

export function MaximaMinimaExtremaLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="border-b border-[var(--border-subtle)] pb-3">
        <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-upper)] block">
          Completing the Square on T₂ &amp; Degenerate D = 0 Analysis
        </span>
        <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
          Why <KaTeXMath math="D = rt - s^2" /> Classifies Extrema &amp; How Peano&apos;s Saddle Breaks Lines
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. QUADRATIC COMPLETING-THE-SQUARE
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="\Delta f \approx \frac{1}{2r}\Bigl[(rh + sk)^2 + (rt - s^2)k^2\Bigr] \quad (r \neq 0)"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            Since <KaTeXMath math="(rh + sk)^2 \ge 0" />, when <KaTeXMath math="D = rt - s^2 > 0" />{" "}
            the bracket stays strictly positive for all <KaTeXMath math="(h,k) \neq (0,0)" />—so{" "}
            <KaTeXMath math="\Delta f" /> carries the exact sign of <KaTeXMath math="r = f_{xx}" />. When{" "}
            <KaTeXMath math="D < 0" />, choosing <KaTeXMath math="rh + sk = 0" /> flips the sign relative
            to <KaTeXMath math="k = 0" />, proving a saddle!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            2. PEANO&apos;S D = 0 COUNTEREXAMPLE
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="f(x, y) = (y - x^2)(y - 2x^2) \implies f\!\left(x, \tfrac{3}{2}x^2\right) = -\frac{1}{4}x^4 < 0"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            Along every straight line <KaTeXMath math="y = mx" /> through <KaTeXMath math="(0,0)" />,{" "}
            <KaTeXMath math="f(x, mx)" /> has a strict local minimum at <KaTeXMath math="x = 0" />! Yet
            between the two zero parabolas along <KaTeXMath math="y = \frac{3}{2}x^2" />,{" "}
            <KaTeXMath math="f" /> dips strictly negative—proving lines alone can mislead when{" "}
            <KaTeXMath math="D = 0" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            3. GLOBAL EXTREMA ON COMPACT REGIONS
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="\max_{K} f = \max\bigl\{f(\mathbf{p}_{\text{int}}),\; f(\mathbf{p}_{\partial K})\bigr\}"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            By the Extreme Value Theorem, a continuous <KaTeXMath math="f" /> on a closed bounded
            domain <KaTeXMath math="K \subset \mathbb{R}^2" /> attains absolute extrema either at
            interior critical points (<KaTeXMath math="\nabla f = \mathbf{0}" /> or undefined) or on
            boundary curves and corners <KaTeXMath math="\partial K" />.
          </p>
        </div>
      </div>
    </section>
  );
}

export function DoubleIntegralsLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            Slicing Architecture &amp; Fubini Order Reversal
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Type I vs. Type II Slicing, Fubini Hypotheses &amp; Order-Reversal Rescues
          </h2>
        </div>
        <Link
          href="/formulas/multiple-integrals-jacobians"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open Multiple Integrals Sheet →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. CHOOSING TYPE I vs. TYPE II ORDER
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="\text{Type I: } \int_a^b\!\int_{g_1(x)}^{g_2(x)} f\,dy\,dx \quad vs. \quad \text{Type II: } \int_c^d\!\int_{h_1(y)}^{h_2(y)} f\,dx\,dy"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            Shoot vertical arrows bottom-to-top for Type I; if the top or bottom curve formula splits
            midway across <KaTeXMath math="x" />, switch to horizontal left-to-right Type II arrows so
            the region sweeps cleanly in a single integral.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            2. ORDER REVERSAL WORKED EXAMPLE
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="\int_0^1 \int_x^1 e^{y^2}\,dy\,dx = \int_0^1 \int_0^y e^{y^2}\,dx\,dy = \frac{e - 1}{2}"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            <KaTeXMath math="e^{y^2}" /> has no elementary antiderivative in <KaTeXMath math="y" />,
            yet describing the same upper triangle as <KaTeXMath math="0 \le x \le y \le 1" />{" "}
            produces an extra factor of <KaTeXMath math="y" /> from <KaTeXMath math="\int_0^y dx" />{" "}
            that unlocks direct <KaTeXMath math="u = y^2" /> substitution!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            3. FUBINI HYPOTHESIS &amp; SINGULARITY GUARD
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="\iint_R |f(x, y)|\,dA < \infty \implies \text{Iterated integrals agree}"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            Swapping order fails if <KaTeXMath math="f" /> is not absolutely integrable—on{" "}
            <KaTeXMath math="[0,1]^2" />, <KaTeXMath math="\int_0^1\int_0^1 \frac{x^2-y^2}{(x^2+y^2)^2}\,dy\,dx = -\frac{\pi}{4}" />{" "}
            whereas swapping <KaTeXMath math="dx\,dy" /> yields <KaTeXMath math="+\frac{\pi}{4}" />!
          </p>
        </div>
      </div>
    </section>
  );
}

export function TripleIntegralsLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            3-Stage Geometric Collapse &amp; Physical Applications
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Ray → Curtain → Solid Slicing, Coordinate-Wall Shadows &amp; Mass Moments
          </h2>
        </div>
        <Link
          href="/formulas/multiple-integrals-jacobians"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          View All 6 Orders &amp; Moment Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            STAGE 1: INNER 1D ENTRY-TO-EXIT RAY
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="z_{\text{entry}}(x, y) \le z \le z_{\text{exit}}(x, y)"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            Pick one axis (e.g., <KaTeXMath math="z" />) where a ray pierces solid{" "}
            <KaTeXMath math="E" /> cleanly through a single lower surface and exits through a single
            upper surface; those two surfaces become your inner limits.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            STAGE 2: WALL SHADOWS FOR ALL 6 ORDERS
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="\pi_{xy}(E) \to dy\,dx \text{ or } dx\,dy, \quad \pi_{xz}(E), \quad \pi_{yz}(E)"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            Collapse <KaTeXMath math="E" /> flat onto the coordinate plane perpendicular to your inner
            ray (setting the integrated variable to zero or intersecting entry/exit surfaces). Two 2D
            slicing orders on each of 3 walls generate all 6 permutations.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            STAGE 3: MASS, CENTROID &amp; INERTIA
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
            <KaTeXMath
              math="M = \iiint_E \rho\,dV, \quad \bar{z} = \frac{1}{M}\iiint_E z\rho\,dV, \quad I_z = \iiint_E (x^2+y^2)\rho\,dV"
              block
            />
          </div>
          <p className="text-xs text-[var(--text-secondary)] font-math-serif leading-relaxed">
            Each tiny voxel contributes <KaTeXMath math="\Delta m = \rho(x,y,z)\,\Delta V" />; if
            spherical or cylindrical symmetry produces awkward square-root bounds in Cartesian, switch
            to Chapter 3.2.3 Curvilinear Coordinates!
          </p>
        </div>
      </div>
    </section>
  );
}

export function GradientDirectionalDerivativesLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-lower)] block">
            Directional Geometry &amp; Steepest Ascent • Ch. 3.1.3
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Cauchy–Schwarz Steepest Ascent, Level-Set Orthogonality &amp; Tangent Normals
          </h2>
        </div>
        <Link
          href="/formulas/vector-calculus#directional-normals"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-lower)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-lower)] transition-colors shrink-0"
        >
          Open Gradient &amp; Normal Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. STEEPEST ASCENT VIA CAUCHY–SCHWARZ
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="D_{\mathbf{u}} f = \nabla f \cdot \mathbf{u} = \|\nabla f\|\cos\theta" block />
          </div>
          <p>
            For any unit compass direction <KaTeXMath math="\|\mathbf{u}\|=1" />, <KaTeXMath math="\cos\theta" />{" "}
            peaks at <KaTeXMath math="+1" /> (<KaTeXMath math="\theta=0" /> along <KaTeXMath math="\nabla f" />),
            hits <KaTeXMath math="-1" /> (<KaTeXMath math="\theta=\pi" /> along steepest descent{" "}
            <KaTeXMath math="-\nabla f" />), and vanishes when moving orthogonally (<KaTeXMath math="\theta=\pi/2" />).
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. LEVEL-SET ORTHOGONALITY PROOF
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="f(\mathbf{r}(t)) = k \implies \nabla f(\mathbf{r}(t)) \cdot \mathbf{r}'(t) = 0" block />
          </div>
          <p>
            Differentiating along any smooth trajectory <KaTeXMath math="\mathbf{r}(t)" /> embedded inside a contour
            or level surface <KaTeXMath math="f=k" /> proves the gradient <KaTeXMath math="\nabla f" /> is always
            perpendicular to every tangent vector <KaTeXMath math="\mathbf{r}'(t)" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-lower)] block">
            3. NORMAL LINE &amp; UNIT-VECTOR TRAP
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\nabla F(P)\cdot(\mathbf{r}-\mathbf{r}_0)=0,\qquad \mathbf{u}=\frac{\mathbf{v}}{\|\mathbf{v}\|}" block />
          </div>
          <p>
            The tangent plane to implicit surface <KaTeXMath math="F(x,y,z)=k" /> at <KaTeXMath math="P" /> uses{" "}
            <KaTeXMath math="\nabla F(P)" /> directly as its normal vector. When computing directional slopes from a
            non-unit vector <KaTeXMath math="\mathbf{v}" />, normalize by <KaTeXMath math="\|\mathbf{v}\|" /> first!
          </p>
        </div>
      </div>
    </section>
  );
}

export function LimitsDifferentiabilityLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            Continuity &amp; Total Differentiability • Ch. 3.1.5
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Path-Test Disproofs, Polar Squeeze Bounds &amp; Fréchet Differentiability
          </h2>
        </div>
        <Link
          href="/formulas/multivariable-derivatives#partials-tangent-plane"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-x)] transition-colors shrink-0"
        >
          Open Partials &amp; Differentiability Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. PATH DISPROOF VS. POLAR SQUEEZE
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="|f(r\cos\theta, r\sin\theta) - L| \le g(r) \xrightarrow{r\to 0} 0" block />
          </div>
          <p>
            Matching limits along rays <KaTeXMath math="y=mx" /> and parabolas <KaTeXMath math="y=kx^2" /> can only
            disprove existence when two curves disagree. Proving a 2D limit exists requires bounding the radial error{" "}
            <KaTeXMath math="g(r)" /> cleanly independent of angle <KaTeXMath math="\theta" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. FRÉCHET ERROR-CONE CRITERION
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\lim_{(h,k)\to(0,0)} \frac{f(a+h,b+k)-f(a,b)-f_x h-f_y k}{\sqrt{h^2+k^2}} = 0" block />
          </div>
          <p>
            Total differentiability demands more than finite partials: the residual error <KaTeXMath math="E(h,k)" />{" "}
            between surface and tangent plane must shrink strictly faster than Euclidean distance{" "}
            <KaTeXMath math="\sqrt{h^2+k^2}" /> from every approach direction.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. IMPLICATION HIERARCHY TRAP
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="C^1 \implies \text{Differentiable} \implies \text{Continuous}" block />
          </div>
          <p>
            A function can have both partials <KaTeXMath math="f_x, f_y" /> (and even all directional derivatives) at
            the origin while failing continuity along curved valleys! Continuous partials (<KaTeXMath math="C^1" />)
            prevent such pathologies and guarantee tangent-plane fit.
          </p>
        </div>
      </div>
    </section>
  );
}

export function MultivariableTaylorLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-upper)] block">
            Quadratic Approximation &amp; Remainder • Ch. 3.1.6
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Quadratic Hessian Forms, Lagrange Remainder &amp; Local Error Decay
          </h2>
        </div>
        <Link
          href="/formulas/multivariable-derivatives#taylor-hessian-extrema"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-upper)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-upper)] transition-colors shrink-0"
        >
          Open Taylor &amp; Hessian Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            1. MATRIX QUADRATIC TAYLOR EXPANSION
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="f(\mathbf{a}+\mathbf{h}) = f(\mathbf{a}) + \nabla f(\mathbf{a})\cdot\mathbf{h} + \frac{1}{2}\mathbf{h}^T H_f(\mathbf{a})\mathbf{h} + R_2(\mathbf{h})" block />
          </div>
          <p>
            Packaging mixed second partials into the symmetric Hessian <KaTeXMath math="H_f" /> upgrades flat
            linear tangent planes into curved osculating paraboloids that capture bowls, domes, and saddles cleanly.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. LAGRANGE REMAINDER &amp; ORDER O(||h||^{"{k+1}"})
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="|R_k(\mathbf{h})| = O\!\left(\|\mathbf{h}\|^{k+1}\right)" block />
          </div>
          <p>
            Halving step size <KaTeXMath math="\|\mathbf{h}\|" /> shrinks linear error by <KaTeXMath math="4\times" />{" "}
            and quadratic Taylor error by <KaTeXMath math="8\times" /> whenever <KaTeXMath math="f \in C^{k+1}" /> on
            the neighborhood, within radius bounded by nearest complex or domain singularities.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. BRIDGE TO CRITICAL-POINT CURVATURE
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\nabla f(\mathbf{a})=\mathbf{0} \implies \Delta f \approx \frac{1}{2}\mathbf{h}^T H_f(\mathbf{a})\mathbf{h}" block />
          </div>
          <p>
            At stationary points where linear slope vanishes, local sign behavior reduces directly to the definiteness
            of <KaTeXMath math="H_f(\mathbf{a})" />—which drives Chapter 3.1.8&apos;s Second Derivative Test unless{" "}
            <KaTeXMath math="\det H_f = 0" />.
          </p>
        </div>
      </div>
    </section>
  );
}

export function FirstOrderLdeBernoulliLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)] block">
            First-Order Linear &amp; Bernoulli ODEs • Ch. 3.1.9
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Integrating-Factor Product Collapse, Standard Form &amp; Bernoulli Equilibria
          </h2>
        </div>
        <Link
          href="/formulas/ode-methods#first-order-ode"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-y)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-y)] transition-colors shrink-0"
        >
          Open First-Order ODE Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. STANDARD FORM &amp; PRODUCT COLLAPSE
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="y' + P(x)y = Q(x),\quad \mu(x) = e^{\int P(x)\,dx} \implies \frac{d}{dx}[\mu y] = \mu Q" block />
          </div>
          <p>
            Always divide out any leading coefficient <KaTeXMath math="a_1(x)" /> first so <KaTeXMath math="P(x)" />{" "}
            carries the exact ratio! Because <KaTeXMath math="\mu' = P\mu" />, multiplying collapses the left side
            into a single derivative ready for direct quadrature.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            2. BERNOULLI POWER REDUCTION
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="v = y^{1-n} \implies \frac{dv}{dx} + (1-n)P(x)v = (1-n)Q(x)" block />
          </div>
          <p>
            Substituting <KaTeXMath math="v = y^{1-n}" /> removes the nonlinear <KaTeXMath math="y^n" /> factor
            cleanly, converting logistic and fluid drag laws into linear constant/variable-coefficient first-order
            ODEs in <KaTeXMath math="v" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. EQUILIBRIUM CAVEAT &amp; DOMAIN
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="n > 0 \implies y \equiv 0 \;\text{is always an equilibrium}" block />
          </div>
          <p>
            Dividing through by <KaTeXMath math="y^n" /> can silently discard the trivial zero curve{" "}
            <KaTeXMath math="y \equiv 0" /> when <KaTeXMath math="n > 0" />; always inspect endpoints and restrict
            solutions to the largest interval where <KaTeXMath math="P, Q" /> remain continuous.
          </p>
        </div>
      </div>
    </section>
  );
}

export function LinearOdesWronskianRootsLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Linear Solution Structure &amp; Roots • Ch. 3.1.10
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Wronskian Independence, Abel–Liouville Phase Area &amp; Root Regimes
          </h2>
        </div>
        <Link
          href="/formulas/ode-methods#wronskian-abel"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open Wronskian &amp; Roots Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            1. WRONSKIAN &amp; SUPERPOSITION BASIS
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="W(y_1, y_2) = y_1 y_2' - y_1' y_2 \neq 0" block />
          </div>
          <p>
            A nonzero Wronskian guarantees that two phase-plane state vectors <KaTeXMath math="(y_1,y_1')" /> and{" "}
            <KaTeXMath math="(y_2,y_2')" /> span <KaTeXMath math="\mathbb{R}^2" />, so every IVP uniquely solves for{" "}
            <KaTeXMath math="c_1 y_1 + c_2 y_2" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. ABEL–LIOUVILLE CONSERVATION LAW
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="W(x) = W(x_0)\exp\!\left(-\int_{x_0}^{x} p(t)\,dt\right)" block />
          </div>
          <p>
            Without even knowing <KaTeXMath math="y_1, y_2" /> explicitly, Abel&apos;s identity determines{" "}
            <KaTeXMath math="W(x)" /> up to a scale factor—proving two homogeneous solutions are either dependent
            everywhere or independent on the entire interval.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. CHARACTERISTIC ROOT MULTIPLICITIES
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="y_k \in \{e^{r x},\; x^m e^{r x},\; e^{\alpha x}\cos\beta x,\; e^{\alpha x}\sin\beta x\}" block />
          </div>
          <p>
            Distinct real roots decay or grow purely exponentially; multiplicity <KaTeXMath math="m" /> forces factors{" "}
            <KaTeXMath math="1, x, \dots, x^{m-1}" /> to restore linear independence; complex roots{" "}
            <KaTeXMath math="\alpha \pm i\beta" /> spin out oscillating waves.
          </p>
        </div>
      </div>
    </section>
  );
}

export function OperatorVariationCauchyEulerLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-upper)] block">
            Forced Solvers &amp; Equidimensional Scaling • Ch. 3.1.11
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Inverse D-Operator Shortcuts, Monic Variation of Parameters &amp; Cauchy–Euler
          </h2>
        </div>
        <Link
          href="/formulas/ode-methods#inverse-operators"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-upper)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-upper)] transition-colors shrink-0"
        >
          Open Operator &amp; VOP Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            1. INVERSE D-OPERATOR &amp; RESONANCE
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\frac{1}{f(D)}e^{ax} = \frac{e^{ax}}{f(a)}\;(f(a)\neq 0),\quad \frac{1}{f(D)}[e^{ax}V] = e^{ax}\frac{1}{f(D+a)}V" block />
          </div>
          <p>
            Exponential inputs evaluate directly at <KaTeXMath math="D=a" />; when <KaTeXMath math="f(a)=0" />,
            shift <KaTeXMath math="D \to D+a" /> or replace <KaTeXMath math="f(D)" /> by{" "}
            <KaTeXMath math="f'(a)/x" /> to capture secular <KaTeXMath math="x^k e^{ax}" /> resonance cleanly.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. MONIC VARIATION OF PARAMETERS
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="g(x) = \frac{R(x)}{a_2(x)},\qquad u_1' = -\frac{y_2 g}{W},\quad u_2' = \frac{y_1 g}{W}" block />
          </div>
          <p>
            Unlike Undetermined Coefficients, Variation of Parameters handles arbitrary forcings like{" "}
            <KaTeXMath math="\sec x" /> or <KaTeXMath math="\ln x" />—just divide by leading{" "}
            <KaTeXMath math="a_2(x)" /> first so the normalized forcing <KaTeXMath math="g(x)" /> matches unit{" "}
            <KaTeXMath math="y''" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-diff)] block">
            3. CAUCHY–EULER LOG STRAIGHTENING
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="x = e^t\;(x>0),\qquad [\theta(\theta-1)+a\theta+b]y=0" block />
          </div>
          <p>
            Restricting to <KaTeXMath math="x > 0" /> and setting <KaTeXMath math="t = \ln x" /> replaces{" "}
            <KaTeXMath math="x y'" /> with <KaTeXMath math="\theta y" /> (<KaTeXMath math="\theta = d/dt" />),
            producing power modes <KaTeXMath math="x^r" />, repeated logs <KaTeXMath math="x^r\ln x" />, and{" "}
            <KaTeXMath math="\cos(\beta\ln x)" /> waves.
          </p>
        </div>
      </div>
    </section>
  );
}

export function CurvilinearCoordinatesLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Polar, Cylindrical &amp; Spherical Scaling • Ch. 3.2.3
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Metric Scale Factors, Colatitude Bounds &amp; Spherical Element Geometry
          </h2>
        </div>
        <Link
          href="/formulas/multiple-integrals-jacobians#curvilinear-coordinates"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open Curvilinear Coordinate Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. POLAR &amp; CYLINDRICAL ARC STRETCH
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="dA = r\,dr\,d\theta,\qquad dV = r\,dz\,dr\,d\theta" block />
          </div>
          <p>
            An angular wedge subtending <KaTeXMath math="d\theta" /> widens linearly with radial distance{" "}
            <KaTeXMath math="r" /> (arc <KaTeXMath math="ds_\theta = r\,d\theta" />). Forgetting the scale factor{" "}
            <KaTeXMath math="r" /> severely undercounts outer annuli on disks, cones, and circular cylinders.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. SPHERICAL ELEMENT &amp; COLATITUDE TRAP
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="dV = \rho^2 \sin\phi\,d\rho\,d\phi\,d\theta,\qquad 0 \le \phi \le \pi" block />
          </div>
          <p>
            Here <KaTeXMath math="\phi" /> measures colatitude downward from the <KaTeXMath math="+z" />-axis (so{" "}
            <KaTeXMath math="r = \rho\sin\phi \ge 0" /> across <KaTeXMath math="[0,\pi]" />), not geographic
            elevation from the equator. Cones become constant slices <KaTeXMath math="\phi = c" />!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            3. COORDINATE SELECTION RULE
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="x^2+y^2=r^2\;\text{(Cyl.)},\qquad x^2+y^2+z^2=\rho^2\;\text{(Sph.)}" block />
          </div>
          <p>
            Match symmetry to the coordinate frame: circular <KaTeXMath math="(x,y)" /> boundaries with vertical walls
            or paraboloids belong in Cylindrical; radial balls and central cones belong in Spherical; flat polyhedral
            faces stay Cartesian.
          </p>
        </div>
      </div>
    </section>
  );
}

export function JacobianPullbackLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-upper)] block">
            Change of Variables &amp; Local Distortion • Ch. 3.2.4
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Differential Area Stretch, Inverse Jacobian Shortcut &amp; Boundary Collapse
          </h2>
        </div>
        <Link
          href="/formulas/multiple-integrals-jacobians#jacobians"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-upper)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-upper)] transition-colors shrink-0"
        >
          Open Jacobian Pullback Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            1. TANGENT PARALLELOGRAM MEASURE
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="dA = \|\mathbf{T}_u \times \mathbf{T}_v\|\,du\,dv = \left|\det\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv" block />
          </div>
          <p>
            Smooth maps locally behave like their linear tangent transformation, stretching each tiny{" "}
            <KaTeXMath math="du\times dv" /> tile into a parallelogram of area <KaTeXMath math="|\det J_T|\,du\,dv" />.
            Taking the absolute value keeps unsigned measure positive even when orientation flips.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. INVERSE JACOBIAN SHORTCUT
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\frac{\partial(x,y)}{\partial(u,v)} = \left(\frac{\partial(u,v)}{\partial(x,y)}\right)^{-1}" block />
          </div>
          <p>
            When the substitution curves read naturally as <KaTeXMath math="u = g(x,y)" /> and{" "}
            <KaTeXMath math="v = h(x,y)" /> (e.g., <KaTeXMath math="u = xy,\; v = y/x" />), differentiate directly
            with respect to <KaTeXMath math="(x,y)" /> and take the reciprocal rather than inverting algebraically.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. INJECTIVITY &amp; SINGULAR BOUNDARY GUARD
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="T \in C^1 \;\text{bijective on }\operatorname{int}(S),\quad \det J_T = 0\;\text{allowed on }\partial S" block />
          </div>
          <p>
            Changing variables requires <KaTeXMath math="T" /> to be <KaTeXMath math="C^1" /> and one-to-one on the
            open interior so regions do not double-cover. Isolated zero-Jacobian creases along boundaries (such as{" "}
            <KaTeXMath math="r = 0" /> or <KaTeXMath math="\phi \in \{0, \pi\}" />) carry measure zero.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ImproperIntegralsSeriesLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-lower)] block">
            Improper Benchmarks &amp; Series Tests • Ch. 3.2.5
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Flipped Type I vs. Type II p-Tests, Comparison &amp; Series Decision Guards
          </h2>
        </div>
        <Link
          href="/formulas/convergence-gamma-beta#improper-integrals"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-lower)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-lower)] transition-colors shrink-0"
        >
          Open Convergence &amp; Series Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-lower)] block">
            1. FLIPPED TYPE I VS. TYPE II p-TESTS
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\int_1^\infty x^{-p}\,dx < \infty \iff p > 1,\qquad \int_0^1 x^{-p}\,dx < \infty \iff p < 1" block />
          </div>
          <p>
            Tail integrals (<KaTeXMath math="[1,\infty)" />) require fast decay <KaTeXMath math="p > 1" />, whereas
            pole integrals near <KaTeXMath math="0^+" /> require mild blow-up <KaTeXMath math="p < 1" />. Because{" "}
            <KaTeXMath math="p=1" /> (<KaTeXMath math="\ln x" />) diverges at both ends, split{" "}
            <KaTeXMath math="(0,\infty)" /> at <KaTeXMath math="x=1" /> first!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. INTEGRAL TEST HYPOTHESIS GUARD
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="f \text{ positive, continuous, decreasing on } [N,\infty)" block />
          </div>
          <p>
            <KaTeXMath math="\sum a_n" /> and <KaTeXMath math="\int_N^\infty f(x)\,dx" /> share convergence only when{" "}
            <KaTeXMath math="f" /> is eventually non-increasing and non-negative. Oscillating or spiking functions
            where <KaTeXMath math="f(n)=0" /> can violate comparison completely.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. RATIO, ROOT &amp; CONDITIONAL CONVERGENCE
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="L < 1 \;\text{(Abs. Conv.)},\quad L > 1 \;\text{(Div.)},\quad L = 1 \;\text{(Inconclusive)}" block />
          </div>
          <p>
            Ratio and Root tests hit <KaTeXMath math="L = 1" /> on every rational/algebraic{" "}
            <KaTeXMath math="p" />-series and must be replaced by Limit Comparison. Alternating tails with{" "}
            <KaTeXMath math="|a_n| \downarrow 0" /> converge conditionally whenever <KaTeXMath math="\sum|a_n|=\infty" />.
          </p>
        </div>
      </div>
    </section>
  );
}

export function GammaBetaFunctionsLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Eulerian Integrals &amp; Analytic Extension • Ch. 3.2.6
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Gamma Recurrence, Reflection Poles, Beta Unification &amp; Wallis Reductions
          </h2>
        </div>
        <Link
          href="/formulas/convergence-gamma-beta#gamma-function"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open Gamma &amp; Beta Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. GAMMA RECURRENCE &amp; SIMPLE POLES
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\Gamma(z+1)=z\Gamma(z),\quad \Gamma(n+1)=n!,\quad \Gamma\!\left(\tfrac{1}{2}\right)=\sqrt{\pi}" block />
          </div>
          <p>
            Solving backward via <KaTeXMath math="\Gamma(z) = \Gamma(z+1)/z" /> analytically extends{" "}
            <KaTeXMath math="\Gamma" /> to negative non-integers, revealing simple poles at{" "}
            <KaTeXMath math="z = 0, -1, -2, \dots" /> where alternating sign branches flip.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. EULER REFLECTION &amp; DUPLICATION
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\Gamma(z)\Gamma(1-z)=\frac{\pi}{\sin(\pi z)},\quad \Gamma(z)\Gamma\!\left(z+\tfrac{1}{2}\right)=\frac{\sqrt{\pi}}{2^{2z-1}}\Gamma(2z)" block />
          </div>
          <p>
            Reflection links complementary arguments cleanly—giving{" "}
            <KaTeXMath math="\Gamma(\tfrac{1}{4})\Gamma(\tfrac{3}{4})=\pi\sqrt{2}" /> at a glance—while Legendre
            duplication shifts half-step products onto double arguments.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            3. BETA–GAMMA &amp; WALLIS REDUCTIONS
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\mathrm{B}(p,q)=\frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}=2\int_0^{\pi/2}\sin^{2p-1}\theta\cos^{2q-1}\theta\,d\theta" block />
          </div>
          <p>
            For any <KaTeXMath math="p, q > 0" />, Beta–Gamma collapses trigonometric Wallis integrals, polynomial{" "}
            <KaTeXMath math="t^{p-1}(1-t)^{q-1}" /> shapes, and algebraic infinity tails into one closed ratio of{" "}
            <KaTeXMath math="\Gamma" /> values.
          </p>
        </div>
      </div>
    </section>
  );
}

export function GradientScalarFieldsLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Curvilinear Del &amp; Level Normals • Ch. 3.3.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Scale-Factor Gradient Forms, Surface Tangency &amp; Coordinate Invariance
          </h2>
        </div>
        <Link
          href="/formulas/vector-calculus#del-coordinates"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open Del &amp; Coordinate Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. SCALE-FACTOR GRADIENT IN ANY FRAME
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\nabla\phi = \sum_{i=1}^3 \frac{1}{h_i}\frac{\partial\phi}{\partial q_i}\hat{\mathbf{e}}_i" block />
          </div>
          <p>
            Orthogonal curvilinear gradients divide coordinate derivatives by metric scale factors{" "}
            <KaTeXMath math="h_i" />, inserting <KaTeXMath math="1/r" /> for cylindrical{" "}
            <KaTeXMath math="\partial_\theta" /> and <KaTeXMath math="1/\rho,\; 1/(\rho\sin\phi)" /> for spherical
            angles.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. NORMAL &amp; TANGENT PLANE GEOMETRY
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\nabla\phi(P)\cdot(\mathbf{r}-\mathbf{r}_0)=0" block />
          </div>
          <p>
            Because <KaTeXMath math="d\phi = 0" /> along any curve confined to a level surface{" "}
            <KaTeXMath math="\phi(x,y,z)=c" />, <KaTeXMath math="\nabla\phi(P)" /> stands purely perpendicular to
            the surface and converts surface-intersection angles into simple dot products.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-lower)] block">
            3. COORDINATE-FREE INVARIANCE
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="d\phi = \nabla\phi \cdot d\mathbf{r}" block />
          </div>
          <p>
            Defining <KaTeXMath math="\nabla\phi" /> as the dual vector mapping displacement{" "}
            <KaTeXMath math="d\mathbf{r}" /> to scalar change <KaTeXMath math="d\phi" /> proves the physical
            steepest-ascent arrow is invariant under all rotations of axes.
          </p>
        </div>
      </div>
    </section>
  );
}

export function DirectionalDerivativesVectorLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-lower)] block">
            Unit Ray Rates &amp; Differentiability • Ch. 3.3.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Unit Normalization Trap, Gâteaux vs. Fréchet Limits &amp; 3D Ascent Cones
          </h2>
        </div>
        <Link
          href="/formulas/vector-calculus#directional-normals"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-lower)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-lower)] transition-colors shrink-0"
        >
          Open Directional Rate Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            1. MANDATORY UNIT NORMALIZATION
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\hat{\mathbf{u}} = \frac{\mathbf{v}}{\|\mathbf{v}\|},\qquad D_{\hat{\mathbf{u}}}\phi = \nabla\phi \cdot \hat{\mathbf{u}}" block />
          </div>
          <p>
            Directional derivatives measure spatial rate per unit arc length! Dotting <KaTeXMath math="\nabla\phi" />{" "}
            directly with an unnormalized vector <KaTeXMath math="\mathbf{v}" /> silently inflates the slope by{" "}
            <KaTeXMath math="\|\mathbf{v}\|" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. GÂTEAUX SLICE VS. FRÉCHET LINEARITY
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="D_{\hat{\mathbf{u}}}\phi(P) = \lim_{s\to 0}\frac{\phi(P+s\hat{\mathbf{u}})-\phi(P)}{s}" block />
          </div>
          <p>
            The 1D Gâteaux ray limit defines the true directional rate everywhere along line{" "}
            <KaTeXMath math="P + s\hat{\mathbf{u}}" />; replacing it by <KaTeXMath math="\nabla\phi\cdot\hat{\mathbf{u}}" />{" "}
            requires total Fréchet differentiability of <KaTeXMath math="\phi" /> at <KaTeXMath math="P" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            3. 3D STEEPEST-ASCENT CONE
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="D_{\hat{\mathbf{u}}}\phi = c \iff \cos\theta = \frac{c}{\|\nabla\phi\|}" block />
          </div>
          <p>
            Holding a constant directional slope <KaTeXMath math="c" /> traces out a circular cone of unit vectors
            tilted at angle <KaTeXMath math="\theta" /> around <KaTeXMath math="+\nabla\phi" />, flattening onto the
            level-surface tangent plane when <KaTeXMath math="c = 0" />.
          </p>
        </div>
      </div>
    </section>
  );
}

export function VectorFieldsDivCurlLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)] block">
            Sources, Vorticity &amp; Helmholtz Anatomy • Ch. 3.3.3
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Micro-Flux Divergence, Paddle-Wheel Curl, C² Identities &amp; Helmholtz Split
          </h2>
        </div>
        <Link
          href="/formulas/vector-calculus#vector-identities"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-y)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-y)] transition-colors shrink-0"
        >
          Open Vector Identities Table →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            1. LIMIT DEFINITIONS OF DIV &amp; CURL
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\nabla\cdot\mathbf{F} = \lim_{|V|\to 0}\frac{1}{|V|}\iint_{\partial V}\mathbf{F}\cdot d\mathbf{S},\quad (\nabla\times\mathbf{F})\cdot\hat{\mathbf{n}} = \lim_{|A|\to 0}\frac{1}{|A|}\oint_{\partial A}\mathbf{F}\cdot d\mathbf{r}" block />
          </div>
          <p>
            Coordinate-free integral limits define divergence as outward micro-flux per unit volume (sources/sinks) and
            curl as circulation density per unit loop area (infinitesimal paddle-wheel spin).
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. C² EXACTNESS ANNIHILATORS
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\nabla\times(\nabla\phi)=\mathbf{0},\qquad \nabla\cdot(\nabla\times\mathbf{A})=0" block />
          </div>
          <p>
            By Clairaut symmetry (<KaTeXMath math="\partial_i\partial_j = \partial_j\partial_i" /> on{" "}
            <KaTeXMath math="C^2" /> fields), every gradient field is automatically curl-free and every curl field is
            solenoidal (divergence-free)—enforcing conservation laws across fluid mechanics and electromagnetism.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-lower)] block">
            3. HELMHOLTZ DECOMPOSITION
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\mathbf{F} = -\nabla\phi + \nabla\times\mathbf{A}" block />
          </div>
          <p>
            Any smooth rapidly decaying 3D vector field splits orthogonally into an irrotational scalar-potential source
            part (<KaTeXMath math="-\nabla\phi" />) plus a divergence-free vector-potential eddy part (
            <KaTeXMath math="\nabla\times\mathbf{A}" />).
          </p>
        </div>
      </div>
    </section>
  );
}

export function LineIntegralsWorkLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            Arc Length, Work &amp; Conservative Fields • Ch. 3.3.4
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Scalar ds vs. Oriented Work, FTLI Potentials &amp; The Punctured-Plane Trap
          </h2>
        </div>
        <Link
          href="/formulas/vector-calculus#line-integrals"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-x)] transition-colors shrink-0"
        >
          Open Line Integral Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. SCALAR ds VS. ORIENTED WORK
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\int_C f\,ds = \int_a^b f(\mathbf{r}(t))\|\mathbf{r}'(t)\|\,dt,\qquad \int_C \mathbf{F}\cdot d\mathbf{r} = \int_a^b \mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt" block />
          </div>
          <p>
            Scalar wire mass uses speed <KaTeXMath math="\|\mathbf{r}'(t)\|" /> and stays unchanged under curve
            reversal; vector work omits speed normalization so tracing <KaTeXMath math="-C" /> negates the sign.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. FUNDAMENTAL THEOREM FOR LINE INTEGRALS
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\mathbf{F}=\nabla\phi \implies \int_C \mathbf{F}\cdot d\mathbf{r} = \phi(\mathbf{r}(b)) - \phi(\mathbf{r}(a))" block />
          </div>
          <p>
            For any conservative gradient field, intermediate curve twists cancel by the chain rule—evaluating work
            solely from potential values at start and end points.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. SIMPLY CONNECTED PUNCTURE CAVEAT
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\mathbf{F}=\frac{\langle -y,\, x\rangle}{x^2+y^2} \implies Q_x - P_y = 0,\;\text{yet }\oint_{|r|=1} \mathbf{F}\cdot d\mathbf{r} = 2\pi" block />
          </div>
          <p>
            Zero curl only implies path independence on <em>simply connected</em> domains without holes! Puncturing
            the origin traps topological circulation <KaTeXMath math="2\pi" /> around any enclosing loop.
          </p>
        </div>
      </div>
    </section>
  );
}

export function GreensTheoremLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)] block">
            2D Boundary-Interior Duality • Ch. 3.3.5
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Circulation vs. Flux Forms, Planimeter Area &amp; Multiply Connected Holes
          </h2>
        </div>
        <Link
          href="/formulas/vector-calculus#integral-theorems"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-y)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-y)] transition-colors shrink-0"
        >
          Open Big Integral Theorems →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            1. CIRCULATION–CURL &amp; OUTWARD FLUX
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\oint_{\partial D}(P\,dx+Q\,dy)=\iint_D(Q_x-P_y)\,dA" block />
          </div>
          <p>
            Adjacent interior loop edges cancel pairwise, equating total macroscopic boundary circulation (or outward
            flux <KaTeXMath math="\oint P\,dy-Q\,dx = \iint (P_x+Q_y)\,dA" />) to the accumulated interior spin or
            expansion.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. PLANIMETER BOUNDARY AREA
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="A(D) = \oint_{\partial D} x\,dy = -\oint_{\partial D} y\,dx = \frac{1}{2}\oint_{\partial D}(x\,dy - y\,dx)" block />
          </div>
          <p>
            Picking <KaTeXMath math="(P,Q)=(-y/2, x/2)" /> forces unit curl <KaTeXMath math="Q_x - P_y = 1" />,
            measuring enclosed 2D region area solely by walking once around its positively oriented rim.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. MULTIPLY CONNECTED ORIENTATION RULE
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\oint_{C_{\text{outer}}\;(\text{CCW})} + \oint_{C_{\text{hole}}\;(\text{CW})} = \iint_D (Q_x - P_y)\,dA" block />
          </div>
          <p>
            Keep the shaded interior <KaTeXMath math="D" /> strictly on your left: outer perimeters run counterclockwise
            while inner hole boundaries run clockwise, letting contours deform cleanly around isolated singularities.
          </p>
        </div>
      </div>
    </section>
  );
}

export function SurfaceIntegralsFluxLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Parametric Surfaces &amp; Oriented Flux • Ch. 3.3.6
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Cross-Product Area Cancellation, Graph Normals &amp; Orientability Guards
          </h2>
        </div>
        <Link
          href="/formulas/vector-calculus#surface-integrals-flux"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open Surface Flux Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            1. NORMAL VECTOR CANCELLATION
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\iint_S \mathbf{F}\cdot\hat{\mathbf{n}}\,dS = \iint_D \mathbf{F}(\mathbf{r}(u,v))\cdot(\mathbf{r}_u\times\mathbf{r}_v)\,du\,dv" block />
          </div>
          <p>
            The unit-normal denominator <KaTeXMath math="\|\mathbf{r}_u\times\mathbf{r}_v\|" /> cancels the surface-area
            Jacobian exactly—eliminating square roots from vector flux calculations!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. EXPLICIT GRAPH SHORTCUT
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="z=g(x,y) \implies \mathbf{r}_x\times\mathbf{r}_y = \langle -g_x,\, -g_y,\, 1\rangle\;\text{(upward)}" block />
          </div>
          <p>
            Parametrizing <KaTeXMath math="\langle x,y,g(x,y)\rangle" /> automatically points{" "}
            <KaTeXMath math="+k" /> upward, reducing flux directly to{" "}
            <KaTeXMath math="\iint_D(-Pg_x - Qg_y + R)\,dA" /> (negate if problem specifies downward normal).
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. ORIENTABILITY &amp; PIECEWISE SHELLS
          </span>
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath math="\Phi_{\text{closed}} = \sum_{k} \iint_{S_k} \mathbf{F}\cdot\hat{\mathbf{n}}_{\text{out}}\,dS" block />
          </div>
          <p>
            Flux requires a globally consistent two-sided normal field <KaTeXMath math="\hat{\mathbf{n}}" /> across{" "}
            <KaTeXMath math="S" /> (impossible on a one-sided Möbius strip). Multi-face boxes and cylinders sum each
            smooth piece with consistent outward normals.
          </p>
        </div>
      </div>
    </section>
  );
}
