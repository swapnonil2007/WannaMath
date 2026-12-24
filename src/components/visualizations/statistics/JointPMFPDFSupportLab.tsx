"use client";

import React, { useMemo, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { integrate1DGaussLegendre } from "@/components/visualizations/primitives";

type JointMode = "discrete" | "continuous";
type DiscretePresetId = "independent" | "coupled" | "anti";
type ContinuousPresetId =
  | "triangular_simplex"
  | "unit_disk"
  | "parabolic_wedge"
  | "independent_rect";

interface ContinuousPresetSpec {
  id: ContinuousPresetId;
  label: string;
  formulaLatex: string;
  supportLatex: string;
  xDomain: [number, number];
  yDomain: [number, number];
  yBoundsAtX: (x: number) => [number, number] | null;
  pdf: (x: number, y: number) => number;
  marginalX: (x: number) => number;
  marginalY: (y: number) => number;
  isIndependent: boolean;
  note: string;
}

const DISCRETE_PRESETS: Record<
  DiscretePresetId,
  { label: string; grid: number[][] }
> = {
  independent: {
    label: "Independent (p_X · p_Y)",
    grid: [
      [0.08, 0.12, 0.2],
      [0.06, 0.09, 0.15],
      [0.06, 0.09, 0.15],
    ],
  },
  coupled: {
    label: "Positive Coupling",
    grid: [
      [0.24, 0.08, 0.02],
      [0.06, 0.22, 0.06],
      [0.02, 0.08, 0.22],
    ],
  },
  anti: {
    label: "Upper-Triangular (0 ≤ x ≤ y)",
    grid: [
      [0.15, 0.15, 0.2],
      [0.0, 0.15, 0.15],
      [0.0, 0.0, 0.2],
    ],
  },
};

const CONTINUOUS_PRESETS: Record<ContinuousPresetId, ContinuousPresetSpec> = {
  triangular_simplex: {
    id: "triangular_simplex",
    label: "Triangular Simplex (0 < x < y < 1)",
    formulaLatex: "f(x,y) = 2",
    supportLatex: "0 < x < y < 1",
    xDomain: [0, 1],
    yDomain: [0, 1],
    yBoundsAtX: (x) => (x > 0 && x < 1 ? [x, 1] : null),
    pdf: (x, y) => (x > 0 && y > x && y < 1 ? 2 : 0),
    marginalX: (x) => (x >= 0 && x <= 1 ? 2 * (1 - x) : 0),
    marginalY: (y) => (y >= 0 && y <= 1 ? 2 * y : 0),
    isIndependent: false,
    note: "Constant f(x,y)=2 looks 'factored', yet the slanted boundary y > x couples X and Y so they are DEPENDENT!",
  },
  unit_disk: {
    id: "unit_disk",
    label: "Unit Disk (x² + y² ≤ 1)",
    formulaLatex: "f(x,y) = \\frac{1}{\\pi}",
    supportLatex: "x^2 + y^2 \\le 1",
    xDomain: [-1, 1],
    yDomain: [-1, 1],
    yBoundsAtX: (x) => {
      if (Math.abs(x) >= 1) return null;
      const r = Math.sqrt(1 - x * x);
      return [-r, r];
    },
    pdf: (x, y) => (x * x + y * y <= 1 ? 1 / Math.PI : 0),
    marginalX: (x) =>
      Math.abs(x) <= 1 ? (2 / Math.PI) * Math.sqrt(Math.max(0, 1 - x * x)) : 0,
    marginalY: (y) =>
      Math.abs(y) <= 1 ? (2 / Math.PI) * Math.sqrt(Math.max(0, 1 - y * y)) : 0,
    isIndependent: false,
    note: "Circular support forces Y's range [-√(1−x²), √(1−x²)] to shrink as |x| grows—guaranteeing dependence.",
  },
  parabolic_wedge: {
    id: "parabolic_wedge",
    label: "Parabolic Wedge (0 ≤ y ≤ x² ≤ 1)",
    formulaLatex: "f(x,y) = 4x",
    supportLatex: "0 \\le y \\le x^2 \\le 1",
    xDomain: [0, 1],
    yDomain: [0, 1],
    yBoundsAtX: (x) => (x > 0 && x <= 1 ? [0, x * x] : null),
    pdf: (x, y) => (x >= 0 && x <= 1 && y >= 0 && y <= x * x ? 4 * x : 0),
    marginalX: (x) => (x >= 0 && x <= 1 ? 4 * x * x * x : 0),
    marginalY: (y) => (y >= 0 && y <= 1 ? 2 * (1 - y) : 0),
    isIndependent: false,
    note: "Exact normalization: ∫₀¹ ∫₀^{x²} 4x dy dx = ∫₀¹ 4x³ dx = 1. Marginal f_X(x)=4x³ while f_Y(y)=2(1−y).",
  },
  independent_rect: {
    id: "independent_rect",
    label: "Independent Box ([0,1]², 4xy)",
    formulaLatex: "f(x,y) = 4xy = (2x)(2y)",
    supportLatex: "0 \\le x \\le 1,\\; 0 \\le y \\le 1",
    xDomain: [0, 1],
    yDomain: [0, 1],
    yBoundsAtX: (x) => (x >= 0 && x <= 1 ? [0, 1] : null),
    pdf: (x, y) => (x >= 0 && x <= 1 && y >= 0 && y <= 1 ? 4 * x * y : 0),
    marginalX: (x) => (x >= 0 && x <= 1 ? 2 * x : 0),
    marginalY: (y) => (y >= 0 && y <= 1 ? 2 * y : 0),
    isIndependent: true,
    note: "Rectangular box + factored f(x,y)=g(x)h(y): sliding x₀ leaves the conditional slice f_{Y|X}(y|x₀)=2y completely unchanged!",
  },
};

function fmt(n: number, digits = 3): string {
  return (Math.abs(n) < 1e-8 ? 0 : n).toFixed(digits);
}

/**
 * S.6.1 — Joint PMF Tables, Non-Rectangular Joint PDFs & Marginal/Conditional Distributions Lab.
 */
export function JointPMFPDFSupportLab() {
  const [mode, setMode] = useState<JointMode>("continuous");

  // Discrete 3x3 PMF table state
  const [rawWeights, setRawWeights] = useState<number[][]>(
    DISCRETE_PRESETS.coupled.grid
  );
  const [autoNormalize, setAutoNormalize] = useState<boolean>(true);
  const [selectedRowX, setSelectedRowX] = useState<number>(0);

  // Continuous joint PDF state
  const [contPresetId, setContPresetId] =
    useState<ContinuousPresetId>("parabolic_wedge");
  const [sliceX0, setSliceX0] = useState<number>(0.65);
  const [queryMaxX, setQueryMaxX] = useState<number>(0.8);
  const [queryMaxY, setQueryMaxY] = useState<number>(0.5);

  const contSpec = CONTINUOUS_PRESETS[contPresetId];

  // Discrete analysis
  const discreteStats = useMemo(() => {
    const rawSum = rawWeights.reduce(
      (s, row) => s + row.reduce((rs, v) => rs + v, 0),
      0
    );
    const divisor = autoNormalize && rawSum > 1e-8 ? rawSum : 1;
    const probs = rawWeights.map((row) => row.map((v) => v / divisor));
    const totalProb = probs.reduce(
      (s, row) => s + row.reduce((rs, v) => rs + v, 0),
      0
    );
    const pX = probs.map((row) => row.reduce((s, v) => s + v, 0));
    const pY = [0, 1, 2].map((j) =>
      probs.reduce((s, row) => s + row[j], 0)
    );
    let maxIndepDiff = 0;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        maxIndepDiff = Math.max(
          maxIndepDiff,
          Math.abs(probs[i][j] - pX[i] * pY[j])
        );
      }
    }
    const rowSum = pX[selectedRowX];
    const condYGivenX = [0, 1, 2].map((j) =>
      rowSum > 1e-8 ? probs[selectedRowX][j] / rowSum : 0
    );
    return {
      rawSum,
      probs,
      totalProb,
      pX,
      pY,
      maxIndepDiff,
      isIndependent: maxIndepDiff < 1e-3 && Math.abs(totalProb - 1) < 1e-3,
      condYGivenX,
    };
  }, [rawWeights, autoNormalize, selectedRowX]);

  // Continuous integration & conditional slice computation
  const contStats = useMemo(() => {
    const [xLo, xHi] = contSpec.xDomain;
    const [yLo, yHi] = contSpec.yDomain;
    const clampedX0 = Math.max(xLo + 0.05, Math.min(xHi - 0.05, sliceX0));
    const qx = Math.max(xLo, Math.min(xHi, queryMaxX));
    const qy = Math.max(yLo, Math.min(yHi, queryMaxY));

    // Total integral verification via Gauss-Legendre on inner marginal
    const totalIntegral = integrate1DGaussLegendre(
      (x) => {
        const b = contSpec.yBoundsAtX(x);
        if (!b) return 0;
        return integrate1DGaussLegendre((y) => contSpec.pdf(x, y), b[0], b[1], 10);
      },
      xLo,
      xHi,
      16
    );

    // Query probability P(X <= qx, Y <= qy)
    const queryProb = integrate1DGaussLegendre(
      (x) => {
        if (x > qx) return 0;
        const b = contSpec.yBoundsAtX(x);
        if (!b) return 0;
        const upperY = Math.min(b[1], qy);
        if (upperY <= b[0]) return 0;
        return integrate1DGaussLegendre((y) => contSpec.pdf(x, y), b[0], upperY, 10);
      },
      xLo,
      qx,
      16
    );

    // Marginal f_X(x0) via numerical slice integral & conditional f_{Y|X}(y | x0)
    const b0 = contSpec.yBoundsAtX(clampedX0);
    const numFx0 = b0
      ? integrate1DGaussLegendre((y) => contSpec.pdf(clampedX0, y), b0[0], b0[1], 12)
      : 0;
    const condPdfAtX0 = (y: number) => {
      if (!b0 || y < b0[0] || y > b0[1] || numFx0 <= 1e-8) return 0;
      return contSpec.pdf(clampedX0, y) / numFx0;
    };

    return {
      xLo,
      xHi,
      yLo,
      yHi,
      clampedX0,
      qx,
      qy,
      totalIntegral,
      queryProb,
      numFx0,
      b0,
      condPdfAtX0,
    };
  }, [contSpec, sliceX0, queryMaxX, queryMaxY]);

  const handlePresetSwitch = (id: ContinuousPresetId) => {
    setContPresetId(id);
    if (id === "unit_disk") {
      setSliceX0(0.4);
      setQueryMaxX(0.35);
      setQueryMaxY(0.4);
    } else if (id === "triangular_simplex") {
      setSliceX0(0.35);
      setQueryMaxX(0.75);
      setQueryMaxY(0.8);
    } else {
      setSliceX0(0.65);
      setQueryMaxX(0.8);
      setQueryMaxY(0.5);
    }
  };

  return (
    <section
      aria-label="Joint PMF Tables and Non-Rectangular Joint PDF Support Laboratory"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 space-y-3.5"
    >
      {/* Header + Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5">
        <div>
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-grid)] block">
            Interactive Laboratory S.6.1 • Joint PMF Tables, Non-Rectangular Supports &amp; Marginals
          </span>
          <h2 className="font-math-serif text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
            Joint Distributions <KaTeXMath math="f(x,y)" />, Marginals &amp; Conditional Slices
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            aria-pressed={mode === "continuous"}
            onClick={() => setMode("continuous")}
            className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer ${
              mode === "continuous"
                ? "border-[var(--math-ink-z)] bg-[#029091]/20 text-[var(--text-primary)] font-semibold"
                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
            }`}
          >
            Continuous Non-Rectangular PDFs
          </button>
          <button
            type="button"
            aria-pressed={mode === "discrete"}
            onClick={() => setMode("discrete")}
            className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer ${
              mode === "discrete"
                ? "border-[var(--math-ink-x)] bg-[#8D9FCE]/20 text-[var(--text-primary)] font-semibold"
                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
            }`}
          >
            Discrete 3×3 Joint PMF Table
          </button>
        </div>
      </div>

      {mode === "continuous" ? (
        <>
          {/* Presets & Sliders */}
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(CONTINUOUS_PRESETS) as ContinuousPresetId[]).map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={contPresetId === id}
                onClick={() => handlePresetSwitch(id)}
                className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer ${
                  contPresetId === id
                    ? "border-[var(--math-ink-sweep)] bg-[#D35323]/18 text-[var(--text-primary)] font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
                }`}
              >
                {CONTINUOUS_PRESETS[id].label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-sweep)] font-semibold">Conditional Slice x₀</span>
                <span>x₀ = {fmt(contStats.clampedX0, 2)}</span>
              </div>
              <input
                type="range"
                min={contStats.xLo + 0.08}
                max={contStats.xHi - 0.08}
                step={0.02}
                value={contStats.clampedX0}
                onChange={(e) => setSliceX0(Number(e.target.value))}
                aria-label="Conditional slice x0"
                className="w-full accent-[#D35323] cursor-pointer"
              />
            </label>

            <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-x)] font-semibold">CDF Query Upper X</span>
                <span>X ≤ {fmt(contStats.qx, 2)}</span>
              </div>
              <input
                type="range"
                min={contStats.xLo}
                max={contStats.xHi}
                step={0.02}
                value={contStats.qx}
                onChange={(e) => setQueryMaxX(Number(e.target.value))}
                aria-label="CDF query upper bound for X"
                className="w-full accent-[#8D9FCE] cursor-pointer"
              />
            </label>

            <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-y)] font-semibold">CDF Query Upper Y</span>
                <span>Y ≤ {fmt(contStats.qy, 2)}</span>
              </div>
              <input
                type="range"
                min={contStats.yLo}
                max={contStats.yHi}
                step={0.02}
                value={contStats.qy}
                onChange={(e) => setQueryMaxY(Number(e.target.value))}
                aria-label="CDF query upper bound for Y"
                className="w-full accent-[#96B898] cursor-pointer"
              />
            </label>
          </div>

          {/* Dual SVG: Left Support D + Query + Slice, Right Marginals & Conditional */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-3.5">
            <div className="xl:col-span-6 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
              <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-z)] font-semibold">
                  2D Support Domain D &amp; Query Region
                </span>
                <span className="text-[var(--text-secondary)]">
                  ∬_D f = {fmt(contStats.totalIntegral, 4)}
                </span>
              </div>

              <svg
                viewBox="0 0 360 300"
                role="img"
                aria-label={`2D support region for ${contSpec.label} with active slice at x0=${fmt(contStats.clampedX0, 2)} and query probability ${fmt(contStats.queryProb, 3)}.`}
                className="w-full h-[275px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
              >
                {(() => {
                  const pad = 42;
                  const size = 216;
                  const mapX = (x: number) =>
                    pad +
                    ((x - contStats.xLo) / (contStats.xHi - contStats.xLo)) *
                      size;
                  const mapY = (y: number) =>
                    pad +
                    size -
                    ((y - contStats.yLo) / (contStats.yHi - contStats.yLo)) *
                      size;

                  // Build shaded support polygon
                  const polyPts: string[] = [];
                  const steps = 60;
                  const upperPts: string[] = [];
                  const lowerPts: string[] = [];
                  for (let i = 0; i <= steps; i++) {
                    const xv =
                      contStats.xLo +
                      (i / steps) * (contStats.xHi - contStats.xLo);
                    const b = contSpec.yBoundsAtX(
                      Math.min(contStats.xHi - 1e-4, Math.max(contStats.xLo + 1e-4, xv))
                    );
                    if (b) {
                      upperPts.push(`${mapX(xv).toFixed(1)},${mapY(b[1]).toFixed(1)}`);
                      lowerPts.unshift(`${mapX(xv).toFixed(1)},${mapY(b[0]).toFixed(1)}`);
                    }
                  }
                  polyPts.push(...upperPts, ...lowerPts);

                  // Query intersection rectangle
                  const qxPx = mapX(contStats.qx);
                  const qyPx = mapY(contStats.qy);

                  return (
                    <>
                      {/* Support D */}
                      {polyPts.length > 2 && (
                        <polygon
                          points={polyPts.join(" ")}
                          fill="#029091"
                          fillOpacity={0.22}
                          stroke="#029091"
                          strokeWidth={2}
                        />
                      )}

                      {/* Query box */}
                      <rect
                        x={mapX(contStats.xLo)}
                        y={qyPx}
                        width={Math.max(0, qxPx - mapX(contStats.xLo))}
                        height={Math.max(0, mapY(contStats.yLo) - qyPx)}
                        fill="var(--math-plot-diff)"
                        fillOpacity={0.22}
                        stroke="#AAA36D"
                        strokeDasharray="4 2"
                        strokeWidth={1.3}
                      />

                      {/* Axes */}
                      <line
                        x1={pad}
                        x2={pad + size}
                        y1={mapY(0)}
                        y2={mapY(0)}
                        stroke="var(--border-strong)"
                        strokeWidth={1.1}
                      />
                      <line
                        x1={mapX(0)}
                        x2={mapX(0)}
                        y1={pad}
                        y2={pad + size}
                        stroke="var(--border-strong)"
                        strokeWidth={1.1}
                      />

                      {/* Conditional Slice x = x0 */}
                      <line
                        x1={mapX(contStats.clampedX0)}
                        x2={mapX(contStats.clampedX0)}
                        y1={pad}
                        y2={pad + size}
                        stroke="#D35323"
                        strokeDasharray="4 3"
                        strokeWidth={1.5}
                      />
                      {contStats.b0 && (
                        <line
                          x1={mapX(contStats.clampedX0)}
                          x2={mapX(contStats.clampedX0)}
                          y1={mapY(contStats.b0[0])}
                          y2={mapY(contStats.b0[1])}
                          stroke="#D35323"
                          strokeWidth={3.5}
                        />
                      )}

                      <text
                        x={pad + size / 2}
                        y={pad + size + 24}
                        textAnchor="middle"
                        fontSize={10}
                        fontFamily="JetBrains Mono, monospace"
                        fill="var(--math-ink-x)"
                      >
                        x ∈ [{contStats.xLo}, {contStats.xHi}]
                      </text>
                      <text
                        x={16}
                        y={pad + size / 2}
                        textAnchor="middle"
                        transform={`rotate(-90 16 ${pad + size / 2})`}
                        fontSize={10}
                        fontFamily="JetBrains Mono, monospace"
                        fill="var(--math-ink-y)"
                      >
                        y ∈ [{contStats.yLo}, {contStats.yHi}]
                      </text>
                    </>
                  );
                })()}
              </svg>

              <div className="grid grid-cols-2 gap-2 text-xs font-tabular-mono tabular-nums">
                <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                  <span className="text-[10px] text-[var(--text-muted)] block">
                    Joint CDF F(x_q, y_q)
                  </span>
                  <span className="font-semibold text-[var(--math-ink-diff)]">
                    P(X≤{fmt(contStats.qx, 2)}, Y≤{fmt(contStats.qy, 2)}) = {fmt(contStats.queryProb, 3)}
                  </span>
                </div>
                <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                  <span className="text-[10px] text-[var(--text-muted)] block">
                    Independence Verdict
                  </span>
                  <span
                    className={`font-semibold ${
                      contSpec.isIndependent
                        ? "text-[var(--math-ink-y)]"
                        : "text-[var(--math-ink-upper)]"
                    }`}
                  >
                    {contSpec.isIndependent ? "INDEPENDENT" : "DEPENDENT"}
                  </span>
                </div>
              </div>
            </div>

            <div className="xl:col-span-6 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
              <div className="flex items-center justify-between text-xs font-tabular-mono">
                <span className="text-[var(--math-ink-sweep)] font-semibold">
                  Marginals f_X(x), f_Y(y) &amp; Conditional f_&#123;Y|X&#125;(y | x₀={fmt(contStats.clampedX0, 2)})
                </span>
              </div>

              <svg
                viewBox="0 0 420 235"
                role="img"
                aria-label={`Projected marginal densities and conditional density f(y | x0=${fmt(contStats.clampedX0, 2)}) for ${contSpec.label}.`}
                className="w-full h-[225px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
              >
                {(() => {
                  const steps = 100;
                  const xSpan = contStats.xHi - contStats.xLo;
                  const ySpan = contStats.yHi - contStats.yLo;
                  const fxVals: Array<{ x: number; d: number }> = [];
                  const fyVals: Array<{ y: number; d: number }> = [];
                  const condVals: Array<{ y: number; d: number }> = [];
                  let maxD = 1.0;

                  for (let i = 0; i <= steps; i++) {
                    const x = contStats.xLo + (i / steps) * xSpan;
                    const y = contStats.yLo + (i / steps) * ySpan;
                    const fx = contSpec.marginalX(x);
                    const fy = contSpec.marginalY(y);
                    const cy = contStats.condPdfAtX0(y);
                    fxVals.push({ x, d: fx });
                    fyVals.push({ y, d: fy });
                    condVals.push({ y, d: cy });
                    maxD = Math.max(maxD, fx, fy, Math.min(6, cy));
                  }
                  const cap = Math.min(6, maxD * 1.12);
                  const toPX = (u: number, lo: number, hi: number) =>
                    42 + ((u - lo) / (hi - lo)) * 356;
                  const toPY = (d: number) => 195 - (Math.min(cap, d) / cap) * 165;

                  const pFx = fxVals
                    .map((p, i) => `${i === 0 ? "M" : "L"} ${toPX(p.x, contStats.xLo, contStats.xHi).toFixed(1)} ${toPY(p.d).toFixed(1)}`)
                    .join(" ");
                  const pFy = fyVals
                    .map((p, i) => `${i === 0 ? "M" : "L"} ${toPX(p.y, contStats.yLo, contStats.yHi).toFixed(1)} ${toPY(p.d).toFixed(1)}`)
                    .join(" ");
                  const pCond = condVals
                    .map((p, i) => `${i === 0 ? "M" : "L"} ${toPX(p.y, contStats.yLo, contStats.yHi).toFixed(1)} ${toPY(p.d).toFixed(1)}`)
                    .join(" ");

                  return (
                    <>
                      <line x1={42} x2={398} y1={195} y2={195} stroke="var(--border-strong)" strokeWidth={1.1} />
                      <path d={pFx} fill="none" stroke="#8D9FCE" strokeWidth={2} strokeDasharray="4 3" />
                      <path d={pFy} fill="none" stroke="#96B898" strokeWidth={2} />
                      <path d={pCond} fill="none" stroke="#D35323" strokeWidth={2.4} />
                      <text x={50} y={20} fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--math-ink-x)">
                        -- f_X(x)
                      </text>
                      <text x={135} y={20} fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--math-ink-y)">
                        — f_Y(y)
                      </text>
                      <text x={225} y={20} fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--math-ink-sweep)">
                        — f_&#123;Y|X&#125;(y | x₀)
                      </text>
                      <text x={220} y={218} textAnchor="middle" fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">
                        Active slice: f_X({fmt(contStats.clampedX0, 2)}) = {fmt(contStats.numFx0, 3)}
                      </text>
                    </>
                  );
                })()}
              </svg>

              <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-1.5">
                <div className="overflow-x-auto text-xs">
                  <KaTeXMath math={`${contSpec.formulaLatex}, \\quad ${contSpec.supportLatex}`} />
                </div>
                <p className="text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
                  {contSpec.note}
                </p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-3.5">
          {/* Left 7 Cols: Editable 3x3 Joint PMF Matrix */}
          <div className="xl:col-span-7 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(DISCRETE_PRESETS) as DiscretePresetId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={false}
                    onClick={() => setRawWeights(DISCRETE_PRESETS[id].grid.map((r) => [...r]))}
                    className="px-2 py-1 border border-[var(--border-subtle)] bg-[var(--bg-panel)] hover:border-[var(--math-ink-x)] text-[11px] font-tabular-mono cursor-pointer"
                  >
                    {DISCRETE_PRESETS[id].label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                aria-pressed={autoNormalize}
                onClick={() => setAutoNormalize((v) => !v)}
                className={`px-2 py-1 border text-[11px] font-tabular-mono cursor-pointer ${
                  autoNormalize
                    ? "border-[var(--math-ink-y)] bg-[#96B898]/18 font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-muted)]"
                }`}
              >
                Auto-Normalize: {autoNormalize ? "ON" : "OFF"}
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs font-tabular-mono tabular-nums">
                <thead>
                  <tr className="border-b border-[var(--border-strong)] text-[var(--text-secondary)]">
                    <th className="p-2 text-left">X \ Y</th>
                    {[0, 1, 2].map((yVal) => (
                      <th key={yVal} className="p-2 text-center text-[var(--math-ink-y)]">
                        Y = {yVal}
                      </th>
                    ))}
                    <th className="p-2 text-right text-[var(--math-ink-x)]">Marginal p_X(x)</th>
                  </tr>
                </thead>
                <tbody>
                  {[0, 1, 2].map((i) => (
                    <tr
                      key={i}
                      className={`border-b border-[var(--border-subtle)] ${
                        selectedRowX === i ? "bg-[#D35323]/8" : ""
                      }`}
                    >
                      <td className="p-2 font-semibold">
                        <button
                          type="button"
                          aria-pressed={selectedRowX === i}
                          onClick={() => setSelectedRowX(i)}
                          className={`px-2 py-0.5 border text-xs cursor-pointer ${
                            selectedRowX === i
                              ? "border-[var(--math-ink-sweep)] bg-[#D35323]/18 text-[var(--math-ink-sweep)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-panel)]"
                          }`}
                        >
                          X = {i}
                        </button>
                      </td>
                      {[0, 1, 2].map((j) => (
                        <td key={j} className="p-2 text-center">
                          <div className="font-semibold text-[var(--text-primary)]">
                            {fmt(discreteStats.probs[i][j], 3)}
                          </div>
                          <input
                            type="range"
                            min={0}
                            max={0.5}
                            step={0.01}
                            value={rawWeights[i][j]}
                            onChange={(e) => {
                              const next = rawWeights.map((r) => [...r]);
                              next[i][j] = Number(e.target.value);
                              setRawWeights(next);
                            }}
                            aria-label={`Joint weight for X=${i}, Y=${j}`}
                            className="w-16 accent-[#029091] cursor-pointer"
                          />
                        </td>
                      ))}
                      <td className="p-2 text-right font-semibold text-[var(--math-ink-x)]">
                        {fmt(discreteStats.pX[i], 3)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="text-[var(--math-ink-y)] font-semibold">
                    <td className="p-2">p_Y(y)</td>
                    {[0, 1, 2].map((j) => (
                      <td key={j} className="p-2 text-center">
                        {fmt(discreteStats.pY[j], 3)}
                      </td>
                    ))}
                    <td className="p-2 text-right text-[var(--text-primary)]">
                      Σ = {fmt(discreteStats.totalProb, 3)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Right 5 Cols: Conditional PMF & Independence Diagnostic */}
          <div className="xl:col-span-5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2.5 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-tabular-mono">
                <span className="text-[var(--math-ink-sweep)] font-semibold">
                  Conditional PMF p_&#123;Y|X&#125;(y | X = {selectedRowX})
                </span>
                <span
                  className={`font-semibold ${
                    discreteStats.isIndependent
                      ? "text-[var(--math-ink-y)]"
                      : "text-[var(--math-ink-upper)]"
                  }`}
                >
                  {discreteStats.isIndependent ? "INDEPENDENT" : "DEPENDENT"}
                </span>
              </div>

              <svg
                viewBox="0 0 320 175"
                role="img"
                aria-label={`Conditional PMF bar chart for Y given X=${selectedRowX}.`}
                className="w-full h-[175px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
              >
                <line x1={32} x2={296} y1={142} y2={142} stroke="var(--border-strong)" strokeWidth={1.1} />
                {[0, 1, 2].map((j) => {
                  const pCond = discreteStats.condYGivenX[j];
                  const pMarg = discreteStats.pY[j];
                  const bx = 56 + j * 82;
                  const hCond = Math.min(1, pCond) * 112;
                  const hMarg = Math.min(1, pMarg) * 112;
                  return (
                    <g key={j}>
                      <rect x={bx} y={142 - hMarg} width={22} height={hMarg} fill="#96B898" fillOpacity={0.35} stroke="#96B898" strokeWidth={1} />
                      <rect x={bx + 26} y={142 - hCond} width={22} height={hCond} fill="#D35323" fillOpacity={0.55} stroke="#D35323" strokeWidth={1.2} />
                      <text x={bx + 24} y={158} textAnchor="middle" fontSize={10} fontFamily="JetBrains Mono, monospace" fill="var(--text-secondary)">
                        Y={j}
                      </text>
                      <text x={bx + 37} y={136 - hCond} textAnchor="middle" fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--math-ink-sweep)">
                        {fmt(pCond, 2)}
                      </text>
                    </g>
                  );
                })}
                <text x={38} y={18} fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--math-ink-y)">
                  Sage = Marginal p_Y(y)
                </text>
                <text x={180} y={18} fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--math-ink-sweep)">
                  Orange = p(y | X={selectedRowX})
                </text>
              </svg>
            </div>

            <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-1 text-xs font-tabular-mono tabular-nums">
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)]">max |p(x,y) − p_X(x)p_Y(y)|:</span>
                <span className="font-semibold text-[var(--text-primary)]">
                  {fmt(discreteStats.maxIndepDiff, 4)}
                </span>
              </div>
              <p className="text-[11px] font-math-serif text-[var(--text-secondary)]">
                Click any <strong>X = 0, 1, 2</strong> row button on the left to compare conditional bars (orange) against marginal bars (sage). Independence holds iff they match for every row!
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
