"use client";

import React, { useMemo, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { SvgCoordinatePlane2D } from "@/components/visualizations/primitives/core2d";
import { getAdaptiveAccentInk } from "@/lib/accentInk";

interface IterativePreset {
  id: string;
  label: string;
  size: 2 | 3;
  A: number[][];
  b: number[];
  x0: number[];
  exact: number[];
  note: string;
}

const PRESETS: IterativePreset[] = [
  {
    id: "dom-2x2",
    label: "Diagonally Dominant 2×2",
    size: 2,
    A: [
      [4, 1],
      [1, 3],
    ],
    b: [5, 7],
    x0: [0, 0],
    exact: [8 / 11, 23 / 11],
    note: "|a₁₁|=4 > 1 and |a₂₂|=3 > 1: both Jacobi and Gauss–Seidel spiral steadily into (0.727, 2.091).",
  },
  {
    id: "dom-3x3",
    label: "Diagonally Dominant 3×3",
    size: 3,
    A: [
      [4, -1, 1],
      [-1, 5, -1],
      [1, -1, 4],
    ],
    b: [1, 10, -5],
    x0: [0, 0, 0],
    exact: [1, 2, -1],
    note: "Exact integer root (1, 2, −1): watch Gauss–Seidel drop residual error roughly 2× faster per iteration than Jacobi.",
  },
  {
    id: "swap-2x2",
    label: "Non-Dominant (Row-Swap Fixable)",
    size: 2,
    A: [
      [1, 4],
      [5, 1],
    ],
    b: [9, 7],
    x0: [0.5, 0.5],
    exact: [1, 2],
    note: "Current row order violates |aᵢᵢ| > Σ|aᵢⱼ| (1 < 4, 1 < 5) and diverges! Click Swap Rows to restore diagonal dominance.",
  },
  {
    id: "div-2x2",
    label: "Non-Dominant Divergent 2×2",
    size: 2,
    A: [
      [1, 3],
      [2, 1],
    ],
    b: [4, 3],
    x0: [0.4, 0.4],
    exact: [1, 1],
    note: "No row swap can make both rows diagonally dominant (1 < 3, 1 < 2), so spectral radius exceeds 1 and errors blow up.",
  },
];

function fmt(n: number, digits = 4): string {
  if (!Number.isFinite(n)) return "∞";
  if (Math.abs(n) > 1e5) return n.toExponential(2);
  const c = Math.abs(n) < 1e-10 ? 0 : n;
  return c.toFixed(digits);
}

function infResidual(A: number[][], b: number[], x: number[]): number {
  let maxErr = 0;
  for (let i = 0; i < A.length; i++) {
    let sum = 0;
    for (let j = 0; j < x.length; j++) sum += A[i][j] * x[j];
    const r = Math.abs(sum - b[i]);
    if (!Number.isFinite(r)) return 1e9;
    if (r > maxErr) maxErr = r;
  }
  return maxErr;
}

interface IterRow {
  k: number;
  jacobi: number[];
  gs: number[];
  resJ: number;
  resGS: number;
}

/**
 * Interactive Jacobi vs. Gauss–Seidel Iterative Linear Solver Lab (6.2.1).
 * Tests row-by-row strict diagonal dominance, visualizes 2D staircase convergence vs.
 * divergence, and plots log₁₀ residual decay across 12 iterations.
 */
export function JacobiGaussSeidelLab() {
  const [presetId, setPresetId] = useState<string>(PRESETS[0].id);
  const [A, setA] = useState<number[][]>(() => PRESETS[0].A.map((r) => [...r]));
  const [b, setB] = useState<number[]>(() => [...PRESETS[0].b]);
  const [x0, setX0] = useState<number[]>(() => [...PRESETS[0].x0]);
  const [maxStep, setMaxStep] = useState<number>(8);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const handleSelectPreset = (p: IterativePreset) => {
    setPresetId(p.id);
    setA(p.A.map((r) => [...r]));
    setB([...p.b]);
    setX0([...p.x0]);
    setMaxStep(8);
  };

  const handleSwapRows2x2 = () => {
    if (A.length !== 2) return;
    setA([
      [...A[1]],
      [...A[0]],
    ]);
    setB([b[1], b[0]]);
  };

  const dominance = useMemo(() => {
    const rows = A.map((row, i) => {
      const diag = Math.abs(row[i]);
      const offSum = row.reduce((acc, val, j) => (i === j ? acc : acc + Math.abs(val)), 0);
      return { row: i + 1, diag, offSum, strict: diag > offSum };
    });
    const allStrict = rows.every((r) => r.strict);
    return { rows, allStrict };
  }, [A]);

  const iterations = useMemo<IterRow[]>(() => {
    const n = A.length;
    const out: IterRow[] = [
      {
        k: 0,
        jacobi: [...x0],
        gs: [...x0],
        resJ: infResidual(A, b, x0),
        resGS: infResidual(A, b, x0),
      },
    ];

    let xJ = [...x0];
    let xGS = [...x0];

    for (let k = 1; k <= 12; k++) {
      const nextJ = new Array<number>(n).fill(0);
      for (let i = 0; i < n; i++) {
        let rhs = b[i];
        for (let j = 0; j < n; j++) {
          if (i !== j) rhs -= A[i][j] * xJ[j];
        }
        nextJ[i] = Math.abs(A[i][i]) > 1e-12 ? Math.max(-1e6, Math.min(1e6, rhs / A[i][i])) : NaN;
      }

      const nextGS = [...xGS];
      for (let i = 0; i < n; i++) {
        let rhs = b[i];
        for (let j = 0; j < n; j++) {
          if (i !== j) rhs -= A[i][j] * nextGS[j];
        }
        nextGS[i] = Math.abs(A[i][i]) > 1e-12 ? Math.max(-1e6, Math.min(1e6, rhs / A[i][i])) : NaN;
      }

      xJ = nextJ;
      xGS = nextGS;
      out.push({
        k,
        jacobi: xJ,
        gs: xGS,
        resJ: infResidual(A, b, xJ),
        resGS: infResidual(A, b, xGS),
      });
    }
    return out;
  }, [A, b, x0]);

  const visibleRows = iterations.slice(0, maxStep + 1);
  const currentRow = visibleRows[visibleRows.length - 1];
  const domInk = getAdaptiveAccentInk(dominance.allStrict ? "#029091" : "#B95869");

  return (
    <section
      id="jacobi-gauss-seidel"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] overflow-hidden"
    >
      {/* Header & Presets */}
      <div className="p-5 border-b border-[var(--border-subtle)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
              Iterative Linear Systems • Lab 6.2.1
            </span>
            <h2 className="font-math-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
              Jacobi vs. Gauss–Seidel Convergence &amp; Diagonal Dominance Lab
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {A.length === 2 && (
              <button
                type="button"
                onClick={handleSwapRows2x2}
                className="px-3 py-1.5 text-xs font-tabular-mono border border-[var(--math-ink-sweep)] bg-[var(--bg-canvas)] text-[var(--math-ink-sweep)] hover:bg-[var(--bg-panel-elevated)] font-semibold"
              >
                Swap Rows R₁ ↔ R₂
              </button>
            )}
            <span
              className="px-2.5 py-1 text-xs font-tabular-mono border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-semibold"
              style={{ color: domInk }}
            >
              {dominance.allStrict
                ? "Strictly Diagonally Dominant"
                : "Not Diagonally Dominant"}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSelectPreset(p)}
              aria-pressed={p.id === presetId}
              className={`px-3 py-1.5 text-xs font-tabular-mono border transition-colors ${
                p.id === presetId
                  ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-panel-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <p className="text-xs font-math-serif text-[var(--text-secondary)]">{preset.note}</p>
      </div>

      {/* Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Plot (2D staircase or 3x3 log10 residual) + Controls */}
        <div className="lg:col-span-6 p-5 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-4">
          <div className="flex items-center justify-between text-xs font-tabular-mono">
            <span className="text-[var(--math-ink-x)]">
              {A.length === 2
                ? "2D Iteration Trajectory (Jacobi vs. Gauss–Seidel)"
                : "log₁₀‖Ax⁽ᵏ⁾ − b‖∞ Residual Decay"}
            </span>
            <span className="text-[var(--text-muted)]">Exact x* = ({preset.exact.map((v) => fmt(v, 2)).join(", ")})</span>
          </div>

          {A.length === 2 ? (
            <SvgCoordinatePlane2D
              xRange={[-3, 4.5]}
              yRange={[-3, 4.5]}
              xLabel="x₁"
              yLabel="x₂"
              height={295}
              ariaLabel="2D comparison of Jacobi and Gauss-Seidel iterates toward the intersection point"
            >
              {({ toSvgX, toSvgY }) => {
                const linePts = (row: number[], rhs: number) => {
                  const [a1, a2] = row;
                  if (Math.abs(a2) > 1e-6) {
                    return [
                      [-3, (rhs - a1 * -3) / a2],
                      [4.5, (rhs - a1 * 4.5) / a2],
                    ];
                  }
                  const xv = rhs / a1;
                  return [
                    [xv, -3],
                    [xv, 4.5],
                  ];
                };
                const l1 = linePts(A[0], b[0]);
                const l2 = linePts(A[1], b[1]);
                const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
                const polyJ = visibleRows
                  .map((r) => `${toSvgX(clamp(r.jacobi[0], -3, 4.5))},${toSvgY(clamp(r.jacobi[1], -3, 4.5))}`)
                  .join(" ");
                const polyGS = visibleRows
                  .map((r) => `${toSvgX(clamp(r.gs[0], -3, 4.5))},${toSvgY(clamp(r.gs[1], -3, 4.5))}`)
                  .join(" ");
                return (
                  <g>
                    <line
                      x1={toSvgX(l1[0][0])}
                      y1={toSvgY(l1[0][1])}
                      x2={toSvgX(l1[1][0])}
                      y2={toSvgY(l1[1][1])}
                      stroke="var(--border-strong)"
                      strokeWidth={1.3}
                      strokeDasharray="4 3"
                    />
                    <line
                      x1={toSvgX(l2[0][0])}
                      y1={toSvgY(l2[0][1])}
                      x2={toSvgX(l2[1][0])}
                      y2={toSvgY(l2[1][1])}
                      stroke="var(--border-strong)"
                      strokeWidth={1.3}
                      strokeDasharray="4 3"
                    />
                    <polyline fill="none" stroke="#8D9FCE" strokeWidth={2.2} points={polyJ} />
                    <polyline fill="none" stroke="#D35323" strokeWidth={2.4} points={polyGS} />
                    {visibleRows.map((r) => (
                      <g key={r.k}>
                        <circle
                          cx={toSvgX(clamp(r.jacobi[0], -3, 4.5))}
                          cy={toSvgY(clamp(r.jacobi[1], -3, 4.5))}
                          r={3.2}
                          fill="#8D9FCE"
                        />
                        <circle
                          cx={toSvgX(clamp(r.gs[0], -3, 4.5))}
                          cy={toSvgY(clamp(r.gs[1], -3, 4.5))}
                          r={3.5}
                          fill="#D35323"
                        />
                      </g>
                    ))}
                    <circle
                      cx={toSvgX(preset.exact[0])}
                      cy={toSvgY(preset.exact[1])}
                      r={5.5}
                      fill="#029091"
                      stroke="#1E1F22"
                      strokeWidth={1.5}
                    />
                  </g>
                );
              }}
            </SvgCoordinatePlane2D>
          ) : (
            <SvgCoordinatePlane2D
              xRange={[0, 12]}
              yRange={[-7, 2]}
              xLabel="k"
              yLabel="log₁₀|res|"
              height={295}
              ariaLabel="Logarithmic residual decay chart comparing Jacobi vs Gauss-Seidel on a 3x3 system"
            >
              {({ toSvgX, toSvgY }) => {
                const logY = (res: number) => Math.max(-6.8, Math.min(1.8, Math.log10(Math.max(1e-7, res))));
                const polyJ = visibleRows.map((r) => `${toSvgX(r.k)},${toSvgY(logY(r.resJ))}`).join(" ");
                const polyGS = visibleRows.map((r) => `${toSvgX(r.k)},${toSvgY(logY(r.resGS))}`).join(" ");
                return (
                  <g>
                    <polyline fill="none" stroke="#8D9FCE" strokeWidth={2.4} points={polyJ} />
                    <polyline fill="none" stroke="#D35323" strokeWidth={2.4} points={polyGS} />
                    {visibleRows.map((r) => (
                      <g key={r.k}>
                        <circle cx={toSvgX(r.k)} cy={toSvgY(logY(r.resJ))} r={3.5} fill="#8D9FCE" />
                        <circle cx={toSvgX(r.k)} cy={toSvgY(logY(r.resGS))} r={3.8} fill="#D35323" />
                      </g>
                    ))}
                  </g>
                );
              }}
            </SvgCoordinatePlane2D>
          )}

          {/* Legend & Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
            <div className="flex items-center gap-4 text-xs font-tabular-mono">
              <span className="text-[var(--math-ink-x)]">● Jacobi</span>
              <span className="text-[var(--math-ink-sweep)]">● Gauss–Seidel</span>
              <span className="text-[var(--math-ink-z)]">● Exact Root</span>
            </div>
            <div className="flex items-center gap-2 flex-1 max-w-xs">
              <label htmlFor="iter-k-slider" className="text-xs font-tabular-mono shrink-0">
                k = {maxStep}
              </label>
              <input
                id="iter-k-slider"
                type="range"
                min={1}
                max={12}
                step={1}
                value={maxStep}
                onChange={(e) => setMaxStep(Number(e.target.value))}
                className="w-full accent-[#D35323]"
              />
            </div>
          </div>

          {/* Initial Guess x^(0) */}
          <div className="grid grid-cols-3 gap-2 p-3 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs font-tabular-mono">
            {x0.map((val, i) => (
              <label key={i} className="space-y-1">
                <span className="text-[var(--text-muted)] block">Initial x_{i + 1}⁽⁰⁾</span>
                <input
                  type="number"
                  step="0.5"
                  value={val}
                  onChange={(e) => {
                    const next = Number(e.target.value);
                    if (Number.isFinite(next)) {
                      setX0((prev) => prev.map((v, idx) => (idx === i ? next : v)));
                    }
                  }}
                  className="w-full px-2 py-1 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                />
              </label>
            ))}
          </div>
        </div>

        {/* Right: Row Dominance Check + Side-by-Side Table */}
        <div className="lg:col-span-6 p-5 space-y-4 bg-[var(--bg-panel)]">
          {/* Diagonal Dominance Audit */}
          <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
              Row-by-Row Strict Diagonal Dominance Check (|aᵢᵢ| &gt; Σ |aᵢⱼ|)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-tabular-mono">
              {dominance.rows.map((r) => (
                <div
                  key={r.row}
                  className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] flex justify-between"
                >
                  <span>
                    R{r.row}: {r.diag} vs {r.offSum}
                  </span>
                  <span style={{ color: getAdaptiveAccentInk(r.strict ? "#029091" : "#B95869") }}>
                    {r.strict ? "PASS" : "FAIL"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Current Sweep Readout */}
          <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto">
            <KaTeXMath
              math={`\\mathbf{x}_{\\text{J}}^{(${maxStep})} = (${currentRow.jacobi.map((v) => fmt(v, 3)).join(",\\;")}), \\qquad \\mathbf{x}_{\\text{GS}}^{(${maxStep})} = (${currentRow.gs.map((v) => fmt(v, 3)).join(",\\;")})`}
              block
            />
          </div>

          {/* Side-by-Side Iteration Table */}
          <div className="overflow-x-auto border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
            <table className="w-full text-left border-collapse text-xs font-tabular-mono">
              <thead>
                <tr className="border-b border-[var(--border-strong)] bg-[var(--bg-panel)] text-[var(--text-muted)]">
                  <th scope="col" className="px-3 py-2">k</th>
                  <th scope="col" className="px-3 py-2 text-[var(--math-ink-x)]">Jacobi x⁽ᵏ⁾</th>
                  <th scope="col" className="px-3 py-2 text-[var(--math-ink-sweep)]">Gauss–Seidel x⁽ᵏ⁾</th>
                  <th scope="col" className="px-3 py-2">‖Res‖∞ (J / GS)</th>
                </tr>
              </thead>
              <tbody>
                {visibleRows.slice(-6).map((r) => (
                  <tr key={r.k} className="border-b border-[var(--border-subtle)] last:border-b-0">
                    <td className="px-3 py-2 font-semibold">{r.k}</td>
                    <td className="px-3 py-2">({r.jacobi.map((v) => fmt(v, 3)).join(", ")})</td>
                    <td className="px-3 py-2">({r.gs.map((v) => fmt(v, 3)).join(", ")})</td>
                    <td className="px-3 py-2">
                      {fmt(r.resJ, 4)} / {fmt(r.resGS, 4)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
