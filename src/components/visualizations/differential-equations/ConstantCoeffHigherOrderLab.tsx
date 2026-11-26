"use client";

import React, { useState, useMemo } from "react";
import { Activity, GitCommitHorizontal, Sparkles } from "lucide-react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { SvgCoordinatePlane2D } from "@/components/visualizations/primitives/core2d";

interface RootSpec {
  re: number;
  im: number;
  multiplicity: number;
  label: string;
}

interface BasisMode {
  labelLatex: string;
  color: string;
  evalFn: (t: number) => number;
}

interface ConstantCoeffPreset {
  id: string;
  name: string;
  badge: string;
  order: 3 | 4;
  odeLatex: string;
  factoredPolyLatex: string;
  roots: RootSpec[];
  basis: BasisMode[];
  defaultWeights: number[];
  wronskianZero: number;
  abelLatex: string;
  tRange: [number, number];
  yRange: [number, number];
  /** Multiplicity s of each trial forcing family in P(r) */
  multiplicities: {
    expNeg1: number; // e^{-t} -> lambda = -1
    expPos2: number; // e^{2t} -> lambda = 2
    cos1: number; // cos(t) -> lambda = +- i
    poly2: number; // t^2 -> lambda = 0
  };
  insight: string;
}

interface ForcingChoice {
  id: "expNeg1" | "expPos2" | "cos1" | "poly2";
  label: string;
  gLatex: string;
  lambdaCoords: [number, number][];
  lambdaLatex: string;
  naiveTrialLatex: string;
}

const FORCING_CHOICES: ForcingChoice[] = [
  {
    id: "expNeg1",
    label: "e⁻ᵗ  (λ = −1)",
    gLatex: "g(t) = 5e^{-t}",
    lambdaCoords: [[-1, 0]],
    lambdaLatex: "\\lambda = -1",
    naiveTrialLatex: "A e^{-t}",
  },
  {
    id: "expPos2",
    label: "e²ᵗ  (λ = 2)",
    gLatex: "g(t) = 3e^{2t}",
    lambdaCoords: [[2, 0]],
    lambdaLatex: "\\lambda = 2",
    naiveTrialLatex: "A e^{2t}",
  },
  {
    id: "cos1",
    label: "cos t  (λ = ±i)",
    gLatex: "g(t) = 4\\cos t",
    lambdaCoords: [
      [0, 1],
      [0, -1],
    ],
    lambdaLatex: "\\lambda = \\pm i",
    naiveTrialLatex: "A\\cos t + B\\sin t",
  },
  {
    id: "poly2",
    label: "t²  (λ = 0)",
    gLatex: "g(t) = t^2",
    lambdaCoords: [[0, 0]],
    lambdaLatex: "\\lambda = 0",
    naiveTrialLatex: "A t^2 + B t + C",
  },
];

const CONSTANT_COEFF_PRESETS: ConstantCoeffPreset[] = [
  {
    id: "distinct-real-3rd",
    name: "Distinct Real (3rd Order): y''' + 2y'' − y' − 2y = 0",
    badge: "3 Distinct Roots",
    order: 3,
    odeLatex: "y''' + 2y'' - y' - 2y = 0",
    factoredPolyLatex: "P(r) = (r + 2)(r + 1)(r - 1) = 0",
    roots: [
      { re: -2, im: 0, multiplicity: 1, label: "r₁=−2" },
      { re: -1, im: 0, multiplicity: 1, label: "r₂=−1" },
      { re: 1, im: 0, multiplicity: 1, label: "r₃=1" },
    ],
    basis: [
      { labelLatex: "e^{-2t}", color: "#8D9FCE", evalFn: (t) => Math.exp(-2 * t) },
      { labelLatex: "e^{-t}", color: "#96B898", evalFn: (t) => Math.exp(-t) },
      { labelLatex: "e^{t}", color: "#029091", evalFn: (t) => Math.exp(t) },
    ],
    defaultWeights: [0.6, 1.0, 0.5],
    wronskianZero: 6,
    abelLatex: "W(t) = 6e^{-2t} \\neq 0",
    tRange: [-1.0, 2.2],
    yRange: [-5, 5],
    multiplicities: { expNeg1: 1, expPos2: 0, cos1: 0, poly2: 0 },
    insight:
      "Three distinct real roots yield three purely exponential basis functions. Because r₃ = +1 lies in the right half-plane, eᵗ dominates forward growth unless C₃ = 0.",
  },
  {
    id: "repeated-real-3rd",
    name: "Triple Repeated Root: y''' + 3y'' + 3y' + y = 0",
    badge: "Multiplicity m = 3",
    order: 3,
    odeLatex: "y''' + 3y'' + 3y' + y = 0",
    factoredPolyLatex: "P(r) = (r + 1)^3 = 0",
    roots: [{ re: -1, im: 0, multiplicity: 3, label: "r=−1 (×3)" }],
    basis: [
      { labelLatex: "e^{-t}", color: "#8D9FCE", evalFn: (t) => Math.exp(-t) },
      { labelLatex: "t e^{-t}", color: "#96B898", evalFn: (t) => t * Math.exp(-t) },
      { labelLatex: "t^2 e^{-t}", color: "#029091", evalFn: (t) => t * t * Math.exp(-t) },
    ],
    defaultWeights: [1.0, 1.2, 0.8],
    wronskianZero: 2,
    abelLatex: "W(t) = 2e^{-3t} \\neq 0",
    tRange: [0, 5.0],
    yRange: [-2.5, 2.5],
    multiplicities: { expNeg1: 3, expPos2: 0, cos1: 0, poly2: 0 },
    insight:
      "When (D + 1)³ annihilates y, multiplying e⁻ᵗ by 1, t, and t² creates three independent solutions. Even though t² grows algebraically, e⁻ᵗ eventually wins as t → ∞.",
  },
  {
    id: "mixed-real-complex-3rd",
    name: "Mixed Real + Complex Pair: y''' + y'' + y' + y = 0",
    badge: "Real + Conjugate Pair",
    order: 3,
    odeLatex: "y''' + y'' + y' + y = 0",
    factoredPolyLatex: "P(r) = (r + 1)(r^2 + 1) = 0",
    roots: [
      { re: -1, im: 0, multiplicity: 1, label: "r₁=−1" },
      { re: 0, im: 1, multiplicity: 1, label: "+i" },
      { re: 0, im: -1, multiplicity: 1, label: "−i" },
    ],
    basis: [
      { labelLatex: "e^{-t}", color: "#8D9FCE", evalFn: (t) => Math.exp(-t) },
      { labelLatex: "\\cos t", color: "#96B898", evalFn: (t) => Math.cos(t) },
      { labelLatex: "\\sin t", color: "#029091", evalFn: (t) => Math.sin(t) },
    ],
    defaultWeights: [1.4, 1.0, 0.6],
    wronskianZero: 2,
    abelLatex: "W(t) = 2e^{-t} \\neq 0",
    tRange: [0, 8.0],
    yRange: [-3.5, 3.5],
    multiplicities: { expNeg1: 1, expPos2: 0, cos1: 1, poly2: 0 },
    insight:
      "Euler's formula turns conjugate imaginary roots ±i into real sinusoids cos t and sin t. The transient e⁻ᵗ decays while the ±i modes sustain permanent oscillation.",
  },
  {
    id: "repeated-complex-4th",
    name: "Repeated Complex (4th Order): y⁽⁴⁾ + 2y'' + y = 0",
    badge: "Resonant Double Pair",
    order: 4,
    odeLatex: "y^{(4)} + 2y'' + y = 0",
    factoredPolyLatex: "P(r) = (r^2 + 1)^2 = 0",
    roots: [
      { re: 0, im: 1, multiplicity: 2, label: "+i (×2)" },
      { re: 0, im: -1, multiplicity: 2, label: "−i (×2)" },
    ],
    basis: [
      { labelLatex: "\\cos t", color: "#8D9FCE", evalFn: (t) => Math.cos(t) },
      { labelLatex: "\\sin t", color: "#96B898", evalFn: (t) => Math.sin(t) },
      { labelLatex: "t\\cos t", color: "#029091", evalFn: (t) => t * Math.cos(t) },
      { labelLatex: "t\\sin t", color: "#AAA36D", evalFn: (t) => t * Math.sin(t) },
    ],
    defaultWeights: [1.0, 0.5, 0.4, -0.3],
    wronskianZero: 4,
    abelLatex: "W(t) = 4 \\neq 0",
    tRange: [0, 6.5],
    yRange: [-6, 6],
    multiplicities: { expNeg1: 0, expPos2: 0, cos1: 2, poly2: 0 },
    insight:
      "Repeated roots ±i of multiplicity 2 on the imaginary axis generate secular oscillations t cos t and t sin t whose envelope grows linearly without bound.",
  },
];

export function ConstantCoeffHigherOrderLab() {
  const [presetId, setPresetId] = useState<string>("distinct-real-3rd");
  const [weights, setWeights] = useState<number[]>(
    CONSTANT_COEFF_PRESETS[0].defaultWeights
  );
  const [showBasis, setShowBasis] = useState<boolean>(true);
  const [forcingId, setForcingId] = useState<ForcingChoice["id"]>("expNeg1");

  const preset = useMemo(
    () =>
      CONSTANT_COEFF_PRESETS.find((p) => p.id === presetId) ??
      CONSTANT_COEFF_PRESETS[0],
    [presetId]
  );

  const forcing = useMemo(
    () => FORCING_CHOICES.find((f) => f.id === forcingId) ?? FORCING_CHOICES[0],
    [forcingId]
  );

  const handleSelectPreset = (p: ConstantCoeffPreset) => {
    setPresetId(p.id);
    setWeights(p.defaultWeights);
  };

  const resonanceOrder = preset.multiplicities[forcing.id];

  const adjustedTrialLatex = useMemo(() => {
    if (resonanceOrder === 0) return `y_p(t) = ${forcing.naiveTrialLatex}`;
    if (resonanceOrder === 1) return `y_p(t) = t\\bigl(${forcing.naiveTrialLatex}\\bigr)`;
    return `y_p(t) = t^{${resonanceOrder}}\\bigl(${forcing.naiveTrialLatex}\\bigr)`;
  }, [forcing, resonanceOrder]);

  const timeSeries = useMemo(() => {
    const [tMin, tMax] = preset.tRange;
    const steps = 160;
    const dt = (tMax - tMin) / steps;

    const basisPolylines: { color: string; points: [number, number][] }[] =
      preset.basis.map((b, idx) => {
        const w = weights[idx] ?? 0;
        const pts: [number, number][] = [];
        for (let i = 0; i <= steps; i++) {
          const t = tMin + i * dt;
          pts.push([t, w * b.evalFn(t)]);
        }
        return { color: b.color, points: pts };
      });

    const totalPolyline: [number, number][] = [];
    for (let i = 0; i <= steps; i++) {
      const t = tMin + i * dt;
      let sum = 0;
      preset.basis.forEach((b, idx) => {
        sum += (weights[idx] ?? 0) * b.evalFn(t);
      });
      totalPolyline.push([t, sum]);
    }

    return { basisPolylines, totalPolyline };
  }, [preset, weights]);

  return (
    <section
      id="constant-coeff-higher-order-lab"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-6 space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
        <div className="space-y-1">
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-cage)] block">
            Laboratory 4.2.3.1 • Characteristic Polynomials, Wronskians &amp; Resonance Shift
          </span>
          <h2 className="font-math-serif text-2xl font-semibold text-[var(--text-primary)]">
            Higher-Order Constant-Coefficient ODE &amp; Undetermined Coefficients Lab
          </h2>
          <p className="text-sm font-math-serif text-[var(--text-secondary)]">
            Explore how root multiplicities in <KaTeXMath math="P(r) = 0" /> construct the{" "}
            <KaTeXMath math="n" />-dimensional fundamental solution basis, verify{" "}
            <KaTeXMath math="W(t) \neq 0" />, and watch root collisions force the{" "}
            <KaTeXMath math="t^s" /> shift rule.
          </p>
        </div>

        <button
          type="button"
          aria-pressed={showBasis}
          onClick={() => setShowBasis((v) => !v)}
          className={`px-3 py-1.5 text-xs font-tabular-mono border transition-colors shrink-0 ${
            showBasis
              ? "border-[var(--math-ink-x)] bg-[#8D9FCE]/15 text-[var(--math-ink-x)]"
              : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)]"
          }`}
        >
          {showBasis ? "Individual Basis Modes: ON" : "Total y_h(t) Only"}
        </button>
      </div>

      {/* Presets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {CONSTANT_COEFF_PRESETS.map((p) => {
          const selected = presetId === p.id;
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={selected}
              onClick={() => handleSelectPreset(p)}
              className={`p-3 border text-left transition-colors ${
                selected
                  ? "border-[var(--math-ink-cage)] bg-[var(--bg-canvas)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 hover:border-[var(--border-strong)]"
              }`}
            >
              <span className="text-[11px] font-tabular-mono text-[var(--math-ink-cage)] font-semibold block mb-1">
                {p.badge}
              </span>
              <div className="text-xs font-math-serif text-[var(--text-primary)] leading-snug">
                {p.name}
              </div>
            </button>
          );
        })}
      </div>

      {/* Equation & Wronskian Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto space-y-1">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
            Order-{preset.order} Homogeneous Equation
          </span>
          <KaTeXMath math={preset.odeLatex} block />
        </div>
        <div className="lg:col-span-4 p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto space-y-1">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
            Characteristic Polynomial P(r)
          </span>
          <KaTeXMath math={preset.factoredPolyLatex} block />
        </div>
        <div className="lg:col-span-3 p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto space-y-1">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
            Abel Wronskian Identity
          </span>
          <KaTeXMath math={preset.abelLatex} block />
        </div>
      </div>

      {/* Dual Plots: Complex Root Plane + Solution Superposition */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Complex Root Plane */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-tabular-mono text-[var(--text-muted)]">
            <span className="flex items-center gap-1.5">
              <GitCommitHorizontal className="w-3.5 h-3.5 text-[var(--math-ink-cage)]" aria-hidden="true" />
              Characteristic Root Plane (Re r, Im r)
            </span>
            <span>Dashed line: Re(r) = 0</span>
          </div>

          <SvgCoordinatePlane2D
            xRange={[-2.8, 2.5]}
            yRange={[-1.8, 1.8]}
            width={380}
            height={300}
            padding={34}
            xLabel="Re(r)"
            yLabel="Im(r)"
            ariaLabel={`Complex characteristic root plane for ${preset.name}`}
            className="w-full h-[290px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] select-none"
          >
            {({ toSvgX, toSvgY }) => (
              <g>
                {/* Stability line Re(r) = 0 highlighted */}
                <line
                  x1={toSvgX(0)}
                  y1={toSvgY(-1.8)}
                  x2={toSvgX(0)}
                  y2={toSvgY(1.8)}
                  stroke="#AAA36D"
                  strokeDasharray="5 4"
                  strokeWidth={1.6}
                />

                {/* Characteristic Roots */}
                {preset.roots.map((rt, idx) => {
                  const cx = toSvgX(rt.re);
                  const cy = toSvgY(rt.im);
                  return (
                    <g key={`root-${idx}`}>
                      <circle
                        cx={cx}
                        cy={cy}
                        r={5 + rt.multiplicity * 2.5}
                        fill="#029091"
                        fillOpacity={0.22}
                        stroke="#029091"
                        strokeWidth={2}
                      />
                      <circle cx={cx} cy={cy} r={3.5} fill="#029091" />
                      <text
                        x={cx}
                        y={cy - 13}
                        textAnchor="middle"
                        fill="var(--text-primary)"
                        fontSize="10.5"
                        fontFamily="var(--font-mono)"
                      >
                        {rt.label}
                      </text>
                    </g>
                  );
                })}

                {/* Forcing Frequency Lambda Markers */}
                {forcing.lambdaCoords.map(([lr, li], idx) => {
                  const fx = toSvgX(lr);
                  const fy = toSvgY(li);
                  return (
                    <g key={`force-${idx}`}>
                      <circle
                        cx={fx}
                        cy={fy}
                        r={12}
                        fill="none"
                        stroke="#D35323"
                        strokeWidth={2}
                        strokeDasharray={resonanceOrder > 0 ? undefined : "3 3"}
                      />
                      <text
                        x={fx + 14}
                        y={fy + 4}
                        fill="#D35323"
                        fontSize="10"
                        fontFamily="var(--font-mono)"
                      >
                        λ
                      </text>
                    </g>
                  );
                })}
              </g>
            )}
          </SvgCoordinatePlane2D>

          {/* Undetermined Coefficients Collision Panel */}
          <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-3">
            <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-sweep)] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Undetermined Coefficients: Choose Forcing g(t)
            </span>

            <div className="grid grid-cols-2 gap-2">
              {FORCING_CHOICES.map((fc) => {
                const active = forcingId === fc.id;
                return (
                  <button
                    key={fc.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setForcingId(fc.id)}
                    className={`px-2.5 py-1.5 text-xs font-tabular-mono border text-left transition-colors ${
                      active
                        ? "border-[var(--math-ink-sweep)] bg-[#D35323]/15 text-[var(--math-ink-sweep)] font-semibold"
                        : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {fc.label}
                  </button>
                );
              })}
            </div>

            <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-1.5 text-xs overflow-x-auto">
              <div className="flex items-center justify-between font-tabular-mono">
                <span className="text-[var(--text-muted)]">
                  Root Multiplicity s of {forcing.lambdaCoords[0][0] === 0 && forcing.lambdaCoords[0][1] === 1 ? "±i" : forcing.lambdaCoords[0][0]} in P(r):
                </span>
                <span
                  className={
                    resonanceOrder > 0
                      ? "text-[var(--math-ink-sweep)] font-semibold"
                      : "text-[var(--math-ink-y)] font-semibold"
                  }
                >
                  s = {resonanceOrder} {resonanceOrder > 0 ? "(RESONANCE SHIFT!)" : "(No collision)"}
                </span>
              </div>
              <KaTeXMath math={adjustedTrialLatex} block />
            </div>
          </div>
        </div>

        {/* Time-Domain Superposition & Coefficient Sliders */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between text-xs font-tabular-mono text-[var(--text-muted)]">
            <span className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-[var(--math-ink-sweep)]" aria-hidden="true" />
              Time-Domain Superposition y_h(t) = Σ C_k y_k(t)
            </span>
            <span>W(0) = {preset.wronskianZero}</span>
          </div>

          <SvgCoordinatePlane2D
            xRange={preset.tRange}
            yRange={preset.yRange}
            width={520}
            height={320}
            padding={36}
            xLabel="t"
            yLabel="y"
            ariaLabel={`Time-domain superposition graph for ${preset.name}`}
            className="w-full h-[290px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] select-none"
          >
            {({ toSvgX, toSvgY }) => {
              const toPointsStr = (pts: [number, number][]) =>
                pts
                  .map(([tx, ty]) => {
                    const clampedY = Math.max(
                      preset.yRange[0] * 1.4,
                      Math.min(preset.yRange[1] * 1.4, ty)
                    );
                    return `${toSvgX(tx).toFixed(1)},${toSvgY(clampedY).toFixed(1)}`;
                  })
                  .join(" ");

              return (
                <g>
                  {showBasis &&
                    timeSeries.basisPolylines.map((bp, idx) => (
                      <polyline
                        key={`basis-${idx}`}
                        fill="none"
                        stroke={bp.color}
                        strokeWidth={1.5}
                        strokeDasharray="4 3"
                        strokeOpacity={0.85}
                        points={toPointsStr(bp.points)}
                      />
                    ))}
                  <polyline
                    fill="none"
                    stroke="#D35323"
                    strokeWidth={2.7}
                    points={toPointsStr(timeSeries.totalPolyline)}
                  />
                </g>
              );
            }}
          </SvgCoordinatePlane2D>

          {/* Coefficient Sliders */}
          <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-tabular-mono">
              <span className="text-[var(--text-primary)] font-semibold">
                Fundamental Basis Weights (General Solution)
              </span>
              <span className="text-[var(--math-ink-sweep)]">Combined Curve: y_h(t)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {preset.basis.map((b, idx) => {
                const sliderId = `const-coeff-c-${idx + 1}`;
                const val = weights[idx] ?? 0;
                return (
                  <div
                    key={sliderId}
                    className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs font-tabular-mono">
                      <label htmlFor={sliderId} className="flex items-center gap-1.5">
                        <span
                          className="inline-block w-2.5 h-2.5"
                          style={{ backgroundColor: b.color }}
                        />
                        <span>
                          C_{idx + 1} (<KaTeXMath math={b.labelLatex} />)
                        </span>
                      </label>
                      <span className="font-semibold text-[var(--text-primary)]">
                        {val.toFixed(2)}
                      </span>
                    </div>
                    <input
                      id={sliderId}
                      type="range"
                      min={-2}
                      max={2}
                      step={0.1}
                      value={val}
                      onChange={(e) => {
                        const next = [...weights];
                        next[idx] = parseFloat(e.target.value);
                        setWeights(next);
                      }}
                      className="w-full accent-[#D35323]"
                    />
                  </div>
                );
              })}
            </div>

            <p className="text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed pt-1">
              {preset.insight}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
