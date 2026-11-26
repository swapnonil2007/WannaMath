"use client";

import React, { useState, useMemo } from "react";
import { Sigma, AlertOctagon, Layers, Sparkles } from "lucide-react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { SvgCoordinatePlane2D } from "@/components/visualizations/primitives/core2d";

interface SeriesPreset {
  id: string;
  name: string;
  badge: string;
  pointType: "Ordinary Point" | "Regular Singular Point";
  odeLatex: string;
  indicialLatex: string;
  recurrenceLatex: string;
  exactLabelLatex: string;
  radiusLabel: string;
  finiteRadius: number | null;
  hasBranchToggle: boolean;
  branchLabels?: [string, string];
  xRange: [number, number];
  yRange: [number, number];
  errorWindow: [number, number];
  defaultOrder: number;
  getCoeffs: (branch: 0 | 1, maxN: number) => { exponentOffset: number; coeffs: number[] };
  evalExact: (branch: 0 | 1, x: number) => number;
  insight: string;
}

function airyCoeffs(branch: 0 | 1, maxN: number): { exponentOffset: number; coeffs: number[] } {
  const c = Array(maxN + 1).fill(0);
  c[0] = branch === 0 ? 1 : 0;
  if (maxN >= 1) c[1] = branch === 0 ? 0 : 1;
  if (maxN >= 2) c[2] = 0;
  for (let k = 3; k <= maxN; k++) {
    c[k] = c[k - 3] / (k * (k - 1));
  }
  return { exponentOffset: 0, coeffs: c };
}

function arctanCoeffs(maxN: number): { exponentOffset: number; coeffs: number[] } {
  const c = Array(maxN + 1).fill(0);
  for (let k = 0; k <= maxN; k++) {
    if (k % 2 === 1) {
      const m = (k - 1) / 2;
      c[k] = (m % 2 === 0 ? 1 : -1) / k;
    }
  }
  return { exponentOffset: 0, coeffs: c };
}

function frobeniusHalfCoeffs(
  branch: 0 | 1,
  maxN: number
): { exponentOffset: number; coeffs: number[] } {
  const r = branch === 0 ? 0.5 : 0;
  const c = Array(maxN + 1).fill(0);
  c[0] = 1;
  for (let n = 1; n <= maxN; n++) {
    c[n] = -c[n - 1] / (2 * (n + r) * (2 * n + 2 * r - 1));
  }
  return { exponentOffset: r, coeffs: c };
}

function besselJ0Coeffs(maxN: number): { exponentOffset: number; coeffs: number[] } {
  const c = Array(maxN + 1).fill(0);
  c[0] = 1;
  for (let k = 2; k <= maxN; k += 2) {
    c[k] = -c[k - 2] / (k * k);
  }
  return { exponentOffset: 0, coeffs: c };
}

function evalSeries(exponentOffset: number, coeffs: number[], x: number, order: number): number {
  if (x < 0 && Math.abs(exponentOffset - Math.round(exponentOffset)) > 1e-6) {
    return NaN;
  }
  const lead = exponentOffset === 0 ? 1 : Math.pow(x, exponentOffset);
  let poly = 0;
  let xp = 1;
  const limit = Math.min(order, coeffs.length - 1);
  for (let n = 0; n <= limit; n++) {
    poly += coeffs[n] * xp;
    xp *= x;
  }
  return lead * poly;
}

const SERIES_PRESETS: SeriesPreset[] = [
  {
    id: "airy-ordinary",
    name: "Airy's Equation: y'' − xy = 0",
    badge: "Ordinary Point • R = ∞",
    pointType: "Ordinary Point",
    odeLatex: "y'' - x y = 0, \\qquad x_0 = 0 \\text{ (entirely analytic)}",
    indicialLatex: "\\text{Ordinary Point: } a_0, a_1 \\text{ free}, \\quad a_2 = 0",
    recurrenceLatex: "a_{n+2} = \\frac{a_{n-1}}{(n+2)(n+1)} \\quad (n \\ge 1)",
    exactLabelLatex: "y(x) = \\sum_{k=0}^{\\infty} a_k x^k, \\quad R = \\infty",
    radiusLabel: "∞ (converges for all x ∈ ℝ)",
    finiteRadius: null,
    hasBranchToggle: true,
    branchLabels: ["Branch y₁ (a₀=1, a₁=0)", "Branch y₂ (a₀=0, a₁=1)"],
    xRange: [-4.2, 2.2],
    yRange: [-2.5, 3.5],
    errorWindow: [-4.0, 2.0],
    defaultOrder: 7,
    getCoeffs: (branch, maxN) => airyCoeffs(branch, maxN),
    evalExact: (branch, x) => {
      const ref = airyCoeffs(branch, 28);
      return evalSeries(ref.exponentOffset, ref.coeffs, x, 28);
    },
    insight:
      "Airy's equation governs turning-point wave functions in optics and quantum mechanics: solutions oscillate smoothly for x < 0 and turn exponential for x > 0, with infinite radius of convergence.",
  },
  {
    id: "complex-pole-wall",
    name: "Complex-Pole Wall: (1 + x²)y'' + 2xy' = 0",
    badge: "Ordinary Point • R = 1",
    pointType: "Ordinary Point",
    odeLatex: "(1 + x^2)y'' + 2xy' = 0, \\qquad y(0)=0,\\; y'(0)=1",
    indicialLatex:
      "\\text{Singularities of } P(x) = \\frac{2x}{1+x^2} \\text{ sit at } x = \\pm i",
    recurrenceLatex: "a_{2k} = 0, \\qquad a_{2k+1} = \\frac{(-1)^k}{2k + 1}",
    exactLabelLatex: "y(x) = \\arctan x = x - \\frac{x^3}{3} + \\frac{x^5}{5} - \\cdots",
    radiusLabel: "R = |0 ± i| = 1 (complex singularities block real series!)",
    finiteRadius: 1,
    hasBranchToggle: false,
    xRange: [-1.55, 1.55],
    yRange: [-2.0, 2.0],
    errorWindow: [-0.85, 0.85],
    defaultOrder: 5,
    getCoeffs: (_branch, maxN) => arctanCoeffs(maxN),
    evalExact: (_branch, x) => Math.atan(x),
    insight:
      "Even though arctan(x) looks completely smooth across all real numbers, the ODE's complex poles at x = ±i clamp the power series radius to R = 1! Watch S_N(x) violently explode outside (−1, 1) as N grows.",
  },
  {
    id: "frobenius-half",
    name: "Frobenius Half-Power: 4xy'' + 2y' + y = 0",
    badge: "Regular Singular • r = 1/2, 0",
    pointType: "Regular Singular Point",
    odeLatex: "4x y'' + 2y' + y = 0 \\quad (x_0 = 0 \\text{ regular singular})",
    indicialLatex: "I(r) = 4r(r-1) + 2r = 0 \\implies r_1 = \\tfrac{1}{2},\\; r_2 = 0",
    recurrenceLatex: "a_n = -\\frac{a_{n-1}}{2(n+r)(2n+2r-1)}, \\qquad y = x^r\\sum_{n=0}^{\\infty} a_n x^n",
    exactLabelLatex:
      "y_1(x) = \\sin\\sqrt{x} \\;\\;(r=\\tfrac{1}{2}), \\qquad y_2(x) = \\cos\\sqrt{x} \\;\\;(r=0)",
    radiusLabel: "∞ on x ≥ 0 (fractional √x cusp at origin for r₁ = 1/2)",
    finiteRadius: null,
    hasBranchToggle: true,
    branchLabels: ["r₁ = 1/2 → sin(√x)", "r₂ = 0 → cos(√x)"],
    xRange: [0, 12],
    yRange: [-1.5, 1.5],
    errorWindow: [0, 11],
    defaultOrder: 4,
    getCoeffs: (branch, maxN) => frobeniusHalfCoeffs(branch, maxN),
    evalExact: (branch, x) => (branch === 0 ? Math.sin(Math.sqrt(x)) : Math.cos(Math.sqrt(x))),
    insight:
      "Ordinary Taylor series around x₀ = 0 would completely miss y₁(x) = sin(√x) because its derivative blows up like x⁻¹/² at the origin! The Frobenius factor x^{1/2} captures the fractional singularity cleanly.",
  },
  {
    id: "bessel-j0",
    name: "Bessel Order 0: x²y'' + xy' + x²y = 0",
    badge: "Regular Singular • r = 0, 0",
    pointType: "Regular Singular Point",
    odeLatex: "x^2 y'' + x y' + x^2 y = 0 \\quad (\\text{repeated } r_1=r_2=0)",
    indicialLatex: "I(r) = r(r-1) + r = r^2 = 0 \\implies r_1 = r_2 = 0",
    recurrenceLatex: "a_{2k} = -\\frac{a_{2k-2}}{(2k)^2} \\implies J_0(x) = \\sum_{k=0}^{\\infty}\\frac{(-1)^k}{(k!)^2}\\left(\\frac{x}{2}\\right)^{2k}",
    exactLabelLatex: "y_1(x) = J_0(x), \\qquad y_2(x) = J_0(x)\\ln x + \\text{analytic}",
    radiusLabel: "∞ for J₀(x); logarithmic singularity ln x in second branch Y₀(x)",
    finiteRadius: null,
    hasBranchToggle: false,
    xRange: [0, 10],
    yRange: [-1.2, 1.4],
    errorWindow: [0, 9.5],
    defaultOrder: 8,
    getCoeffs: (_branch, maxN) => besselJ0Coeffs(maxN),
    evalExact: (_branch, x) => {
      const ref = besselJ0Coeffs(28);
      return evalSeries(ref.exponentOffset, ref.coeffs, x, 28);
    },
    insight:
      "Cylindrical drumhead modes satisfy Bessel's equation. Because r₁ = r₂ = 0 is a repeated indicial root, J₀(x) is bounded at x = 0 while its companion Y₀(x) carries an unavoidable ln x singularity.",
  },
];

export function PowerSeriesOdeLab() {
  const [presetId, setPresetId] = useState<string>("airy-ordinary");
  const [branch, setBranch] = useState<0 | 1>(0);
  const [order, setOrder] = useState<number>(SERIES_PRESETS[0].defaultOrder);

  const preset = useMemo(
    () => SERIES_PRESETS.find((p) => p.id === presetId) ?? SERIES_PRESETS[0],
    [presetId]
  );

  const handleSelectPreset = (p: SeriesPreset) => {
    setPresetId(p.id);
    setBranch(0);
    setOrder(p.defaultOrder);
  };

  const seriesData = useMemo(() => {
    const activeBranch = preset.hasBranchToggle ? branch : 0;
    const { exponentOffset, coeffs } = preset.getCoeffs(activeBranch, 14);
    const [xMin, xMax] = preset.xRange;
    const steps = 160;
    const dx = (xMax - xMin) / steps;

    const exactPts: [number, number][] = [];
    const approxPts: [number, number][] = [];

    for (let i = 0; i <= steps; i++) {
      const x = xMin + i * dx;
      const ye = preset.evalExact(activeBranch, x);
      const ya = evalSeries(exponentOffset, coeffs, x, order);
      if (Number.isFinite(ye)) exactPts.push([x, ye]);
      if (Number.isFinite(ya)) approxPts.push([x, ya]);
    }

    // Compute max error inside guaranteed safe window
    const [eMin, eMax] = preset.errorWindow;
    let maxErr = 0;
    for (let i = 0; i <= 50; i++) {
      const x = eMin + (i / 50) * (eMax - eMin);
      const diff = Math.abs(
        preset.evalExact(activeBranch, x) - evalSeries(exponentOffset, coeffs, x, order)
      );
      if (Number.isFinite(diff) && diff > maxErr) maxErr = diff;
    }

    const wallDivergeVal =
      preset.finiteRadius !== null
        ? Math.abs(
            preset.evalExact(activeBranch, 1.35) -
              evalSeries(exponentOffset, coeffs, 1.35, order)
          )
        : null;

    return {
      exponentOffset,
      coeffs,
      exactPts,
      approxPts,
      maxErr,
      wallDivergeVal,
    };
  }, [preset, branch, order]);

  const toPointsStr = (
    pts: [number, number][],
    toSvgX: (x: number) => number,
    toSvgY: (y: number) => number,
    yRange: [number, number]
  ) =>
    pts
      .map(([px, py]) => {
        const cy = Math.max(yRange[0] * 1.4, Math.min(yRange[1] * 1.4, py));
        return `${toSvgX(px).toFixed(1)},${toSvgY(cy).toFixed(1)}`;
      })
      .join(" ");

  return (
    <section
      id="power-series-frobenius-lab"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-6 space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
        <div className="space-y-1">
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
            Laboratory 4.2.6.1 • Taylor Recurrence, Radius Walls &amp; Frobenius Indicial Exponents
          </span>
          <h2 className="font-math-serif text-2xl font-semibold text-[var(--text-primary)]">
            Power Series Solutions &amp; Frobenius Method Lab
          </h2>
          <p className="text-sm font-math-serif text-[var(--text-secondary)]">
            Scrub the partial-sum order <KaTeXMath math="N" /> to watch series approximations lock
            onto analytic and Frobenius solutions—and collide with complex-plane convergence walls{" "}
            <KaTeXMath math="|x| = R" />.
          </p>
        </div>

        {preset.hasBranchToggle && preset.branchLabels && (
          <div className="flex flex-wrap gap-2 shrink-0">
            {[0, 1].map((idx) => {
              const active = branch === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setBranch(idx as 0 | 1)}
                  className={`px-3 py-1.5 text-xs font-tabular-mono border transition-colors ${
                    active
                      ? "border-[var(--math-ink-sweep)] bg-[#D35323]/15 text-[var(--math-ink-sweep)] font-semibold"
                      : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
                  }`}
                >
                  {preset.branchLabels?.[idx]}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Presets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {SERIES_PRESETS.map((p) => {
          const selected = presetId === p.id;
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={selected}
              onClick={() => handleSelectPreset(p)}
              className={`p-3 border text-left transition-colors ${
                selected
                  ? "border-[var(--math-ink-sweep)] bg-[var(--bg-canvas)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 hover:border-[var(--border-strong)]"
              }`}
            >
              <span className="text-[11px] font-tabular-mono text-[var(--math-ink-sweep)] font-semibold block mb-1">
                {p.badge}
              </span>
              <div className="text-xs font-math-serif text-[var(--text-primary)] leading-snug">
                {p.name}
              </div>
            </button>
          );
        })}
      </div>

      {/* Classification & Recurrence Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4 p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto space-y-1">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
            {preset.pointType} • Differential Equation
          </span>
          <KaTeXMath math={preset.odeLatex} block />
        </div>
        <div className="lg:col-span-4 p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto space-y-1">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
            Indicial Roots &amp; Recurrence Relation
          </span>
          <KaTeXMath math={`${preset.indicialLatex}, \\quad ${preset.recurrenceLatex}`} block />
        </div>
        <div className="lg:col-span-4 p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto space-y-1">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
            Series Form &amp; Convergence Radius
          </span>
          <KaTeXMath math={preset.exactLabelLatex} block />
        </div>
      </div>

      {/* Main Plot & Recurrence Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between text-xs font-tabular-mono text-[var(--text-muted)]">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[var(--math-ink-sweep)]" aria-hidden="true" />
              Exact Solution y(x) vs. Truncated Partial Sum S_N(x) (N = {order})
            </span>
            <span>Max Error on Window: {seriesData.maxErr.toExponential(2)}</span>
          </div>

          <SvgCoordinatePlane2D
            xRange={preset.xRange}
            yRange={preset.yRange}
            width={520}
            height={340}
            padding={38}
            xLabel="x"
            yLabel="y(x)"
            ariaLabel={`Power series partial sum comparison for ${preset.name}`}
            className="w-full h-[330px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] select-none"
          >
            {({ toSvgX, toSvgY }) => (
              <g>
                {/* Radius of convergence boundary walls if finite */}
                {preset.finiteRadius !== null && (
                  <g>
                    <line
                      x1={toSvgX(-preset.finiteRadius)}
                      y1={toSvgY(preset.yRange[0])}
                      x2={toSvgX(-preset.finiteRadius)}
                      y2={toSvgY(preset.yRange[1])}
                      stroke="#B95869"
                      strokeDasharray="5 4"
                      strokeWidth={1.8}
                    />
                    <line
                      x1={toSvgX(preset.finiteRadius)}
                      y1={toSvgY(preset.yRange[0])}
                      x2={toSvgX(preset.finiteRadius)}
                      y2={toSvgY(preset.yRange[1])}
                      stroke="#B95869"
                      strokeDasharray="5 4"
                      strokeWidth={1.8}
                    />
                    <text
                      x={toSvgX(preset.finiteRadius) + 5}
                      y={toSvgY(preset.yRange[1]) + 16}
                      fill="#B95869"
                      fontSize="10.5"
                      fontFamily="var(--font-mono)"
                    >
                      x = +R
                    </text>
                    <text
                      x={toSvgX(-preset.finiteRadius) - 36}
                      y={toSvgY(preset.yRange[1]) + 16}
                      fill="#B95869"
                      fontSize="10.5"
                      fontFamily="var(--font-mono)"
                    >
                      x = −R
                    </text>
                  </g>
                )}

                {/* Exact solution */}
                <polyline
                  fill="none"
                  stroke="#029091"
                  strokeWidth={2.5}
                  points={toPointsStr(seriesData.exactPts, toSvgX, toSvgY, preset.yRange)}
                />
                {/* Truncated partial sum S_N */}
                <polyline
                  fill="none"
                  stroke="#D35323"
                  strokeWidth={2.3}
                  strokeDasharray="6 3"
                  points={toPointsStr(seriesData.approxPts, toSvgX, toSvgY, preset.yRange)}
                />
              </g>
            )}
          </SvgCoordinatePlane2D>

          <div className="flex flex-wrap gap-4 text-xs font-tabular-mono text-[var(--text-secondary)]">
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-0.5 bg-[#029091]" />
              Exact Solution y(x)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-0.5 bg-[#D35323]" />
              Partial Sum S_{order}(x)
            </span>
            {preset.finiteRadius !== null && (
              <span className="flex items-center gap-1.5">
                <span className="inline-block w-3 h-0.5 bg-[#B95869]" />
                Convergence Boundary |x| = {preset.finiteRadius}
              </span>
            )}
          </div>
        </div>

        {/* Right Column: Order Slider & Live Coefficient Table */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-3">
            <div className="flex justify-between text-xs font-tabular-mono">
              <label
                htmlFor="power-series-order-slider"
                className="font-semibold text-[var(--text-primary)] flex items-center gap-1.5"
              >
                <Layers className="w-3.5 h-3.5 text-[var(--math-ink-sweep)]" aria-hidden="true" />
                Series Truncation Order N
              </label>
              <span className="text-[var(--math-ink-sweep)] font-semibold">N = {order}</span>
            </div>
            <input
              id="power-series-order-slider"
              type="range"
              min={1}
              max={14}
              step={1}
              value={order}
              onChange={(e) => setOrder(parseInt(e.target.value, 10))}
              className="w-full accent-[#D35323]"
            />

            <div className="grid grid-cols-2 gap-2.5 text-xs font-tabular-mono pt-1">
              <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                <span className="text-[var(--text-muted)] block">Convergence Radius</span>
                <span className="text-[var(--math-ink-z)] font-semibold">
                  {preset.finiteRadius !== null ? `R = ${preset.finiteRadius}` : "R = ∞"}
                </span>
              </div>
              <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                <span className="text-[var(--text-muted)] block">
                  {seriesData.wallDivergeVal !== null ? "Error Outside Wall (x=1.35)" : "Leading Power x^r"}
                </span>
                <span
                  className={
                    seriesData.wallDivergeVal !== null
                      ? "text-[var(--math-ink-upper)] font-semibold"
                      : "text-[var(--math-ink-x)] font-semibold"
                  }
                >
                  {seriesData.wallDivergeVal !== null
                    ? `|Δ| = ${seriesData.wallDivergeVal.toFixed(2)}`
                    : `r = ${seriesData.exponentOffset}`}
                </span>
              </div>
            </div>
          </div>

          {/* Live Coefficients */}
          <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2.5">
            <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-x)] flex items-center gap-1.5">
              <Sigma className="w-3.5 h-3.5" aria-hidden="true" />
              Generated Coefficients a_k (k = 0 … {order})
            </span>

            <div className="grid grid-cols-3 gap-1.5 max-h-48 overflow-y-auto text-[11px] font-tabular-mono">
              {seriesData.coeffs.slice(0, order + 1).map((ak, k) => (
                <div
                  key={k}
                  className={`px-2 py-1 border ${
                    Math.abs(ak) > 1e-10
                      ? "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-primary)]"
                      : "border-[var(--border-subtle)]/50 bg-[var(--bg-panel)]/40 text-[var(--text-muted)]"
                  }`}
                >
                  a_{k}: {Math.abs(ak) < 1e-12 ? "0" : ak.toPrecision(3)}
                </div>
              ))}
            </div>
          </div>

          {/* Insight */}
          <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex gap-2.5 items-start">
            <AlertOctagon
              className="w-4 h-4 text-[var(--math-ink-cage)] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
              {preset.insight}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
