"use client";

import React, { useMemo, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { SvgCoordinatePlane2D } from "@/components/visualizations/primitives/core2d";
import { getAdaptiveAccentInk } from "@/lib/accentInk";

const NODES_X = [-1.0, -0.5, 0.0, 0.5, 1.0];
const STEP_H = 0.5;

interface InterpPreset {
  id: string;
  label: string;
  formulaLatex: string;
  yRange: [number, number];
  maxFifthDerivBound: number;
  evaluate: (x: number) => number;
  note: string;
}

const PRESETS: InterpPreset[] = [
  {
    id: "sine",
    label: "sin(πx / 2)",
    formulaLatex: "f(x) = \\sin\\!\\left(\\frac{\\pi}{2}x\\right)",
    yRange: [-1.4, 1.4],
    maxFifthDerivBound: Math.pow(Math.PI / 2, 5),
    evaluate: (x) => Math.sin((Math.PI * x) / 2),
    note: "Smooth analytic wave: degree-4 Newton interpolation tracks sin(πx/2) closely across [−1, 1].",
  },
  {
    id: "cubic",
    label: "x³ − 2x² + 0.5x + 1 [Cubic]",
    formulaLatex: "f(x) = x^3 - 2x^2 + 0.5x + 1",
    yRange: [-2.8, 2.2],
    maxFifthDerivBound: 0,
    evaluate: (x) => x ** 3 - 2 * x ** 2 + 0.5 * x + 1,
    note: "For any degree-3 polynomial, Δ³y is constant (0.75) and Δ⁴y₀ = 0 identically — degree-3 gives zero remainder!",
  },
  {
    id: "exp",
    label: "e^(0.8x)",
    formulaLatex: "f(x) = e^{0.8x}",
    yRange: [0.0, 2.6],
    maxFifthDerivBound: Math.pow(0.8, 5) * Math.exp(0.8),
    evaluate: (x) => Math.exp(0.8 * x),
    note: "Truncated degree d < 4 shows Newton Forward hugging x₀ = −1 while Backward hugs x₄ = +1.",
  },
  {
    id: "runge",
    label: "1 / (1 + 8x²) [Runge]",
    formulaLatex: "f(x) = \\frac{1}{1 + 8x^2}",
    yRange: [-0.4, 1.3],
    maxFifthDerivBound: 120 * Math.pow(8, 2.5),
    evaluate: (x) => 1 / (1 + 8 * x * x),
    note: "Sharp central bell on uniform nodes exhibits classic polynomial overshoot between nodes near endpoints.",
  },
];

function fmt(n: number, digits = 4): string {
  const c = Math.abs(n) < 1e-10 ? 0 : n;
  return c.toFixed(digits);
}

function evalNewtonForward(table: number[][], degree: number, u: number): number {
  let sum = table[0][0];
  let uProd = 1;
  let fact = 1;
  for (let k = 1; k <= degree; k++) {
    uProd *= u - (k - 1);
    fact *= k;
    sum += (uProd / fact) * table[k][0];
  }
  return sum;
}

function evalNewtonBackward(table: number[][], degree: number, v: number): number {
  const n = table[0].length - 1;
  let sum = table[0][n];
  let vProd = 1;
  let fact = 1;
  for (let k = 1; k <= degree; k++) {
    vProd *= v + (k - 1);
    fact *= k;
    sum += (vProd / fact) * table[k][n - k];
  }
  return sum;
}

/**
 * Interactive Finite Differences & Newton Forward/Backward Interpolation Lab (6.2.3 Lab 1).
 * Builds live Δᵏ/∇ᵏ difference triangles, highlights Forward (x₀) vs. Backward (xₙ) diagonals
 * across truncated polynomial degrees d ∈ [1, 4], and tracks remainder error Rₙ(x).
 */
export function FiniteDifferenceNewtonLab() {
  const [presetId, setPresetId] = useState<string>(PRESETS[1].id);
  const [yValues, setYValues] = useState<number[]>(() =>
    NODES_X.map((x) => PRESETS[1].evaluate(x))
  );
  const [editedCustom, setEditedCustom] = useState<boolean>(false);
  const [method, setMethod] = useState<"forward" | "backward">("forward");
  const [degree, setDegree] = useState<number>(3);
  const [queryX, setQueryX] = useState<number>(-0.35);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const handleSelectPreset = (p: InterpPreset) => {
    setPresetId(p.id);
    setYValues(NODES_X.map((x) => p.evaluate(x)));
    setEditedCustom(false);
    setDegree(p.id === "cubic" ? 3 : 4);
  };

  // Build 5-column difference triangle: table[col][row]
  const diffTable = useMemo(() => {
    const cols: number[][] = [yValues.map((y) => y)];
    for (let k = 1; k < NODES_X.length; k++) {
      const prev = cols[k - 1];
      const next: number[] = [];
      for (let i = 0; i < prev.length - 1; i++) {
        next.push(prev[i + 1] - prev[i]);
      }
      cols.push(next);
    }
    return cols;
  }, [yValues]);

  const evalSummary = useMemo(() => {
    const u = (queryX - NODES_X[0]) / STEP_H;
    const v = (queryX - NODES_X[NODES_X.length - 1]) / STEP_H;
    const pVal =
      method === "forward"
        ? evalNewtonForward(diffTable, degree, u)
        : evalNewtonBackward(diffTable, degree, v);
    const fTrue = preset.evaluate(queryX);
    const omegaProd = NODES_X.reduce((acc, xi) => acc * (queryX - xi), 1);
    const remBound =
      degree === 4 && !editedCustom
        ? (Math.abs(omegaProd) / 120) * preset.maxFifthDerivBound
        : null;
    return {
      u,
      v,
      pVal,
      fTrue,
      actualErr: Math.abs(fTrue - pVal),
      remBound,
    };
  }, [diffTable, degree, editedCustom, method, preset, queryX]);

  const methodInk =
    getAdaptiveAccentInk(method === "forward" ? "#8D9FCE" : "#D35323") ??
    "var(--math-ink-x)";

  return (
    <section
      id="finite-difference-newton"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] overflow-hidden"
    >
      {/* Header & Controls */}
      <div className="p-5 border-b border-[var(--border-subtle)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
              Equispaced Interpolation • Lab 6.2.3A
            </span>
            <h2 className="font-math-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
              Finite Difference Table &amp; Newton Forward/Backward Lab
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ["forward", "Newton Forward (near x₀)"],
                ["backward", "Newton Backward (near x₄)"],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setMethod(m)}
                aria-pressed={method === m}
                className={`px-3 py-1.5 text-xs font-tabular-mono border ${
                  method === m
                    ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSelectPreset(p)}
              aria-pressed={p.id === presetId && !editedCustom}
              className={`px-3 py-1.5 text-xs font-tabular-mono border transition-colors ${
                p.id === presetId
                  ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-panel-elevated)] text-[var(--text-secondary)]"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <p className="text-xs font-math-serif text-[var(--text-secondary)]">
          {preset.note}
        </p>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Interpolant Curve + Query Controls */}
        <div className="lg:col-span-6 p-5 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-tabular-mono">
            <span className="text-[var(--math-ink-z)]">
              Click or scrub query x ∈ [−1.1, 1.1]
            </span>
            <span className="text-[var(--text-muted)]">
              Degree d = {degree} {degree < 4 ? "(Truncated)" : "(Exact 5-Node)"}
            </span>
          </div>

          <SvgCoordinatePlane2D
            xRange={[-1.2, 1.2]}
            yRange={preset.yRange}
            xLabel="x"
            yLabel="y"
            height={285}
            ariaLabel="Comparison of true curve f(x) and Newton finite-difference interpolant P_d(x)"
            onSelectPoint={(wx) =>
              setQueryX(Math.round(Math.max(-1.1, Math.min(1.1, wx)) * 20) / 20)
            }
          >
            {({ toSvgX, toSvgY }) => {
              const [yMin, yMax] = preset.yRange;
              const clampY = (y: number) => Math.max(yMin - 0.3, Math.min(yMax + 0.3, y));

              const truePts = Array.from({ length: 80 }, (_, i) => {
                const x = -1.1 + (i / 79) * 2.2;
                return `${toSvgX(x)},${toSvgY(clampY(preset.evaluate(x)))}`;
              }).join(" ");

              const polyPts = Array.from({ length: 80 }, (_, i) => {
                const x = -1.1 + (i / 79) * 2.2;
                const u = (x - NODES_X[0]) / STEP_H;
                const v = (x - NODES_X[4]) / STEP_H;
                const y =
                  method === "forward"
                    ? evalNewtonForward(diffTable, degree, u)
                    : evalNewtonBackward(diffTable, degree, v);
                return `${toSvgX(x)},${toSvgY(clampY(y))}`;
              }).join(" ");

              return (
                <g>
                  {!editedCustom && (
                    <polyline
                      fill="none"
                      stroke="var(--text-muted)"
                      strokeWidth={1.6}
                      strokeDasharray="4 3"
                      points={truePts}
                    />
                  )}
                  <polyline
                    fill="none"
                    stroke={method === "forward" ? "#8D9FCE" : "#D35323"}
                    strokeWidth={2.5}
                    points={polyPts}
                  />
                  {NODES_X.map((xi, idx) => (
                    <circle
                      key={idx}
                      cx={toSvgX(xi)}
                      cy={toSvgY(clampY(yValues[idx]))}
                      r={4.5}
                      fill="#029091"
                      stroke="#1E1F22"
                      strokeWidth={1.4}
                    />
                  ))}
                  <line
                    x1={toSvgX(queryX)}
                    y1={toSvgY(yMin)}
                    x2={toSvgX(queryX)}
                    y2={toSvgY(yMax)}
                    stroke="#AAA36D"
                    strokeWidth={1.3}
                    strokeDasharray="3 3"
                  />
                  <circle
                    cx={toSvgX(queryX)}
                    cy={toSvgY(clampY(evalSummary.pVal))}
                    r={5}
                    fill="var(--math-plot-diff)"
                    stroke="#1E1F22"
                    strokeWidth={1.5}
                  />
                </g>
              );
            }}
          </SvgCoordinatePlane2D>

          {/* Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
            <div>
              <div className="flex justify-between text-xs font-tabular-mono mb-1">
                <label htmlFor="newton-query-x">Query Point x</label>
                <span>{queryX.toFixed(2)}</span>
              </div>
              <input
                id="newton-query-x"
                type="range"
                min={-1.1}
                max={1.1}
                step={0.05}
                value={queryX}
                onChange={(e) => setQueryX(Number(e.target.value))}
                className="w-full accent-[#8D9FCE]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-tabular-mono mb-1">
                <label htmlFor="newton-degree">Polynomial Degree d</label>
                <span>d = {degree}</span>
              </div>
              <input
                id="newton-degree"
                type="range"
                min={1}
                max={4}
                step={1}
                value={degree}
                onChange={(e) => setDegree(Number(e.target.value))}
                className="w-full accent-[#D35323]"
              />
            </div>
          </div>
        </div>

        {/* Right: Editable Difference Triangle Table + Error Readout */}
        <div className="lg:col-span-6 p-5 space-y-4 bg-[var(--bg-panel)]">
          <div className="flex items-center justify-between text-xs font-tabular-mono">
            <span className="uppercase tracking-wider text-[var(--text-muted)]">
              Finite Difference Triangle (h = 0.5)
            </span>
            <span style={{ color: methodInk }} className="font-semibold">
              {method === "forward"
                ? `Top Diagonal Selected (u = ${evalSummary.u.toFixed(2)})`
                : `Bottom Diagonal Selected (v = ${evalSummary.v.toFixed(2)})`}
            </span>
          </div>

          <div className="overflow-x-auto border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
            <table className="w-full text-left border-collapse text-xs font-tabular-mono">
              <thead>
                <tr className="border-b border-[var(--border-strong)] bg-[var(--bg-panel)] text-[var(--text-muted)]">
                  <th scope="col" className="px-2.5 py-2">xᵢ</th>
                  <th scope="col" className="px-2.5 py-2">yᵢ</th>
                  <th scope="col" className="px-2.5 py-2">Δ¹ / ∇¹</th>
                  <th scope="col" className="px-2.5 py-2">Δ² / ∇²</th>
                  <th scope="col" className="px-2.5 py-2">Δ³ / ∇³</th>
                  <th scope="col" className="px-2.5 py-2">Δ⁴ / ∇⁴</th>
                </tr>
              </thead>
              <tbody>
                {NODES_X.map((xi, r) => (
                  <tr key={r} className="border-b border-[var(--border-subtle)] last:border-b-0">
                    <td className="px-2.5 py-1.5 text-[var(--text-muted)]">{xi.toFixed(1)}</td>
                    <td className="px-2 py-1">
                      <input
                        type="number"
                        step="0.1"
                        value={Number(yValues[r].toFixed(3))}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          if (Number.isFinite(v)) {
                            setEditedCustom(true);
                            setYValues((prev) => prev.map((old, idx) => (idx === r ? v : old)));
                          }
                        }}
                        aria-label={`Table value y_${r} at x = ${xi.toFixed(1)}`}
                        className="w-16 px-1.5 py-0.5 text-xs border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
                      />
                    </td>
                    {[1, 2, 3, 4].map((col) => {
                      const val = diffTable[col]?.[r];
                      if (val === undefined) {
                        return (
                          <td key={col} className="px-2.5 py-1.5 text-[var(--text-muted)]">
                            —
                          </td>
                        );
                      }
                      const isFwdDiag = method === "forward" && r === 0 && col <= degree;
                      const isBwdDiag =
                        method === "backward" && r === 4 - col && col <= degree;
                      return (
                        <td
                          key={col}
                          className="px-2.5 py-1.5"
                          style={{
                            color: isFwdDiag
                              ? "var(--math-ink-x)"
                              : isBwdDiag
                                ? "var(--math-ink-sweep)"
                                : "var(--text-secondary)",
                            fontWeight: isFwdDiag || isBwdDiag ? 700 : 400,
                          }}
                        >
                          {fmt(val, 3)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Evaluation & Remainder Bound */}
          <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2.5">
            <div className="overflow-x-auto">
              <KaTeXMath
                math={
                  method === "forward"
                    ? `u = \\frac{${queryX.toFixed(2)} - (-1.0)}{0.5} = ${evalSummary.u.toFixed(2)}, \\qquad P_{${degree}}(${queryX.toFixed(2)}) = ${evalSummary.pVal.toFixed(5)}`
                    : `v = \\frac{${queryX.toFixed(2)} - 1.0}{0.5} = ${evalSummary.v.toFixed(2)}, \\qquad P_{${degree}}(${queryX.toFixed(2)}) = ${evalSummary.pVal.toFixed(5)}`
                }
                block
              />
            </div>

            {!editedCustom && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-tabular-mono">
                <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                  <span className="text-[var(--text-muted)] block">True f(x)</span>
                  <span className="font-semibold text-[var(--math-ink-z)]">
                    {evalSummary.fTrue.toFixed(5)}
                  </span>
                </div>
                <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                  <span className="text-[var(--text-muted)] block">|f(x) − P_d(x)|</span>
                  <span className="font-semibold text-[var(--math-ink-sweep)]">
                    {evalSummary.actualErr.toExponential(2)}
                  </span>
                </div>
                <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                  <span className="text-[var(--text-muted)] block">Remainder Bound |R₄|</span>
                  <span className="font-semibold text-[var(--math-ink-x)]">
                    {evalSummary.remBound !== null
                      ? evalSummary.remBound.toExponential(2)
                      : "Set d = 4"}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
