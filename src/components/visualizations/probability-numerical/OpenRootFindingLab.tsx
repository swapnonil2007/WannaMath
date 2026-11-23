"use client";

import React, { useMemo, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { MathExpressionInput } from "@/components/math/MathExpressionInput";
import { compileMathExpression } from "@/lib/mathParser";
import { SvgCoordinatePlane2D } from "@/components/visualizations/primitives/core2d";
import { getAdaptiveAccentInk } from "@/lib/accentInk";

type OpenMode = "fixed-point" | "newton";

interface FixedPointPreset {
  id: string;
  label: string;
  latex: string;
  range: [number, number];
  defaultX0: number;
  g: (x: number) => number;
  dg: (x: number) => number;
  note: string;
}

const FP_PRESETS: FixedPointPreset[] = [
  {
    id: "cubic-conv",
    label: "(x + 2)^(1/3) [Convergent]",
    latex: "g(x) = (x + 2)^{1/3}",
    range: [-0.5, 2.8],
    defaultX0: 0.4,
    g: (x) => Math.cbrt(x + 2),
    dg: (x) => 1 / (3 * Math.pow(Math.max(0.05, Math.abs(x + 2)), 2 / 3)),
    note: "Near r ≈ 1.5214, |g'(r)| ≈ 0.14 < 1 — every cobweb step shrinks monotonically into the fixed point!",
  },
  {
    id: "cubic-div",
    label: "x³ − 2 [Same Equation, Divergent!]",
    latex: "g(x) = x^3 - 2",
    range: [-1.0, 2.8],
    defaultX0: 1.65,
    g: (x) => x ** 3 - 2,
    dg: (x) => 3 * x * x,
    note: "Rewriting x³ − x − 2 = 0 as x = x³ − 2 gives |g'(r)| ≈ 6.94 > 1, spinning the cobweb violently outward!",
  },
  {
    id: "cos-spiral",
    label: "cos(x) [Oscillating Cobweb]",
    latex: "g(x) = \\cos x",
    range: [-0.2, 1.6],
    defaultX0: 0.1,
    g: (x) => Math.cos(x),
    dg: (x) => -Math.sin(x),
    note: "Since g'(r) ≈ −0.67 ∈ (−1, 0), successive iterations spiral inward alternately around r ≈ 0.7391.",
  },
];

const NEWTON_PRESETS = [
  { id: "cos", label: "cos(x) − x", expr: "cos(x) - x", x0: 0.2 },
  { id: "cubic", label: "x³ − x − 2", expr: "x^3 - x - 2", x0: 1.0 },
  { id: "exp", label: "exp(-x) − x", expr: "exp(-x) - x", x0: 0.0 },
  { id: "double", label: "(x - 1)^2 [Double Root]", expr: "(x - 1)^2", x0: 2.2 },
];

/**
 * Interactive Fixed-Point Iteration (Cobweb) & Newton–Raphson Open Root-Finding Lab (6.2.2 Lab 2).
 * Contrasts convergent vs. divergent fixed-point rearrangements and demonstrates quadratic
 * Newton–Raphson convergence + flat-tangent zero-derivative failure guards.
 */
export function OpenRootFindingLab() {
  const [mode, setMode] = useState<OpenMode>("fixed-point");
  const [fpId, setFpId] = useState<string>(FP_PRESETS[0].id);
  const [x0, setX0] = useState<number>(FP_PRESETS[0].defaultX0);
  const [newtonExpr, setNewtonExpr] = useState<string>(NEWTON_PRESETS[0].expr);

  const fpPreset = FP_PRESETS.find((p) => p.id === fpId) ?? FP_PRESETS[0];

  const compiledNewton = useMemo(
    () => compileMathExpression(newtonExpr, ["x"]),
    [newtonExpr]
  );

  // Fixed-point trajectory
  const fpRun = useMemo(() => {
    const rows: Array<{ n: number; xn: number; gxn: number; slopeAbs: number }> = [];
    let cur = x0;
    let diverged = false;
    for (let n = 0; n < 8; n++) {
      const next = fpPreset.g(cur);
      const slopeAbs = Math.abs(fpPreset.dg(cur));
      rows.push({ n, xn: cur, gxn: next, slopeAbs });
      if (!Number.isFinite(next) || Math.abs(next) > 20) {
        diverged = true;
        break;
      }
      cur = next;
    }
    return { rows, diverged };
  }, [fpPreset, x0]);

  // Newton trajectory
  const newtonRun = useMemo(() => {
    const f = (x: number) => compiledNewton.evaluate({ x });
    const h = 1e-5;
    const df = (x: number) => (f(x + h) - f(x - h)) / (2 * h);
    const rows: Array<{ n: number; xn: number; fxn: number; dfxn: number; next: number | null }> = [];
    let cur = x0;
    let flatStop = false;

    for (let n = 0; n < 7; n++) {
      const fx = f(cur);
      const dfx = df(cur);
      if (Math.abs(dfx) < 1e-7 || !Number.isFinite(dfx)) {
        rows.push({ n, xn: cur, fxn: fx, dfxn: dfx, next: null });
        flatStop = true;
        break;
      }
      const next = cur - fx / dfx;
      rows.push({ n, xn: cur, fxn: fx, dfxn: dfx, next });
      if (!Number.isFinite(next) || Math.abs(next) > 100) {
        flatStop = true;
        break;
      }
      cur = next;
    }
    return { rows, flatStop, f };
  }, [compiledNewton, x0]);

  const xBounds: [number, number] =
    mode === "fixed-point" ? fpPreset.range : [-1.5, 3.0];

  const statusText =
    mode === "fixed-point"
      ? fpRun.diverged || (fpRun.rows[0]?.slopeAbs ?? 0) >= 1
        ? "Contraction Violated (|g'(x)| ≥ 1)"
        : "Convergent Contraction (|g'(x)| < 1)"
      : newtonRun.flatStop
        ? "Stopped: Flat Tangent f'(xₙ) ≈ 0"
        : "Newton Tangent Descent Active";

  const statusInk = getAdaptiveAccentInk(
    statusText.includes("Violated") || statusText.includes("Stopped") ? "#B95869" : "#029091"
  );

  return (
    <section
      id="open-root-finding"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] overflow-hidden"
    >
      {/* Header */}
      <div className="p-5 border-b border-[var(--border-subtle)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
              Open Iterative Root Solvers • Lab 6.2.2B
            </span>
            <h2 className="font-math-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
              Fixed-Point Cobweb Diagrams &amp; Newton–Raphson Tangent Explorer
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ["fixed-point", "Fixed-Point (x = g(x))"],
                ["newton", "Newton–Raphson (f(x) = 0)"],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m);
                  if (m === "fixed-point") setX0(fpPreset.defaultX0);
                  else setX0(NEWTON_PRESETS[0].x0);
                }}
                aria-pressed={mode === m}
                className={`px-3 py-1.5 text-xs font-tabular-mono border ${
                  mode === m
                    ? "border-[var(--math-ink-sweep)] bg-[var(--bg-canvas)] text-[var(--math-ink-sweep)] font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {mode === "fixed-point" ? (
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              {FP_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setFpId(p.id);
                    setX0(p.defaultX0);
                  }}
                  aria-pressed={p.id === fpId}
                  className={`px-3 py-1.5 text-xs font-tabular-mono border ${
                    p.id === fpId
                      ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                      : "border-[var(--border-subtle)] bg-[var(--bg-panel-elevated)] text-[var(--text-secondary)]"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <p className="text-xs font-math-serif text-[var(--text-secondary)]">{fpPreset.note}</p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {NEWTON_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setNewtonExpr(p.expr);
                    setX0(p.x0);
                  }}
                  aria-pressed={newtonExpr === p.expr}
                  className={`px-3 py-1.5 text-xs font-tabular-mono border ${
                    newtonExpr === p.expr
                      ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                      : "border-[var(--border-subtle)] bg-[var(--bg-panel-elevated)] text-[var(--text-secondary)]"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <MathExpressionInput
              label="Custom f(x) = 0 Equation"
              value={newtonExpr}
              onChange={setNewtonExpr}
              allowedVars={["x"]}
              prefixLatex="f(x) ="
              accentHex="#D35323"
              quickTokens={[
                { label: "x³", insert: "x^3" },
                { label: "x²", insert: "x^2" },
                { label: "cos(x)", insert: "cos(x)" },
                { label: "exp(-x)", insert: "exp(-x)" },
              ]}
              compact
            />
          </div>
        )}
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6 p-5 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-4">
          <div className="flex items-center justify-between text-xs font-tabular-mono">
            <span className="text-[var(--text-muted)]">
              {mode === "fixed-point" ? "Cobweb Plot y = g(x) vs y = x" : "Newton Tangent Drops y = f(x)"}
            </span>
            <span style={{ color: statusInk }} className="font-semibold">
              {statusText}
            </span>
          </div>

          <SvgCoordinatePlane2D
            xRange={xBounds}
            yRange={mode === "fixed-point" ? xBounds : [-2.5, 3.0]}
            xLabel="x"
            yLabel="y"
            height={295}
            ariaLabel={
              mode === "fixed-point"
                ? "Fixed-point cobweb staircase plot comparing g(x) against y=x"
                : "Newton-Raphson tangent drops toward roots of f(x)"
            }
          >
            {({ toSvgX, toSvgY }) => {
              const [xMin, xMax] = xBounds;
              const yMin = mode === "fixed-point" ? xBounds[0] : -2.5;
              const yMax = mode === "fixed-point" ? xBounds[1] : 3.0;
              const clampY = (y: number) => Math.max(yMin - 0.5, Math.min(yMax + 0.5, y));
              const clampX = (x: number) => Math.max(xMin, Math.min(xMax, x));

              const curvePts = Array.from({ length: 85 }, (_, i) => {
                const x = xMin + (i / 84) * (xMax - xMin);
                const y = mode === "fixed-point" ? fpPreset.g(x) : newtonRun.f(x);
                return `${toSvgX(x)},${toSvgY(clampY(y))}`;
              }).join(" ");

              if (mode === "fixed-point") {
                const cobwebPts: string[] = [];
                if (fpRun.rows.length > 0) {
                  cobwebPts.push(`${toSvgX(clampX(fpRun.rows[0].xn))},${toSvgY(clampY(0))}`);
                  for (const r of fpRun.rows) {
                    cobwebPts.push(`${toSvgX(clampX(r.xn))},${toSvgY(clampY(r.gxn))}`);
                    cobwebPts.push(`${toSvgX(clampX(r.gxn))},${toSvgY(clampY(r.gxn))}`);
                  }
                }
                return (
                  <g>
                    <line
                      x1={toSvgX(xMin)}
                      y1={toSvgY(xMin)}
                      x2={toSvgX(xMax)}
                      y2={toSvgY(xMax)}
                      stroke="var(--text-muted)"
                      strokeWidth={1.5}
                      strokeDasharray="4 3"
                    />
                    <polyline fill="none" stroke="#8D9FCE" strokeWidth={2.4} points={curvePts} />
                    <polyline fill="none" stroke="#D35323" strokeWidth={1.9} points={cobwebPts.join(" ")} />
                  </g>
                );
              }

              return (
                <g>
                  <polyline fill="none" stroke="#8D9FCE" strokeWidth={2.4} points={curvePts} />
                  {newtonRun.rows.slice(0, 4).map((r) => (
                    <g key={r.n}>
                      <line
                        x1={toSvgX(clampX(r.xn))}
                        y1={toSvgY(0)}
                        x2={toSvgX(clampX(r.xn))}
                        y2={toSvgY(clampY(r.fxn))}
                        stroke="var(--border-strong)"
                        strokeWidth={1.2}
                        strokeDasharray="3 2"
                      />
                      {r.next !== null && (
                        <line
                          x1={toSvgX(clampX(r.xn))}
                          y1={toSvgY(clampY(r.fxn))}
                          x2={toSvgX(clampX(r.next))}
                          y2={toSvgY(0)}
                          stroke="#D35323"
                          strokeWidth={1.9}
                        />
                      )}
                      <circle
                        cx={toSvgX(clampX(r.xn))}
                        cy={toSvgY(0)}
                        r={4}
                        fill="#D35323"
                      />
                    </g>
                  ))}
                </g>
              );
            }}
          </SvgCoordinatePlane2D>

          <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-1.5">
            <div className="flex justify-between text-xs font-tabular-mono">
              <label htmlFor="open-x0-slider">Initial Guess x₀</label>
              <span>{x0.toFixed(2)}</span>
            </div>
            <input
              id="open-x0-slider"
              type="range"
              min={xBounds[0] + 0.1}
              max={xBounds[1] - 0.1}
              step={0.05}
              value={Math.max(xBounds[0] + 0.1, Math.min(xBounds[1] - 0.1, x0))}
              onChange={(e) => setX0(Number(e.target.value))}
              className="w-full accent-[#D35323]"
            />
          </div>
        </div>

        {/* Right: Iteration Readout Table */}
        <div className="lg:col-span-6 p-5 space-y-4 bg-[var(--bg-panel)]">
          <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto">
            <KaTeXMath
              math={
                mode === "fixed-point"
                  ? `${fpPreset.latex}, \\qquad x_{n+1} = g(x_n)`
                  : `x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}, \\quad f(x) = ${compiledNewton.tex}`
              }
              block
            />
          </div>

          <div className="overflow-x-auto border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
            <table className="w-full text-left border-collapse text-xs font-tabular-mono">
              <thead>
                <tr className="border-b border-[var(--border-strong)] bg-[var(--bg-panel)] text-[var(--text-muted)]">
                  <th scope="col" className="px-3 py-2">n</th>
                  <th scope="col" className="px-3 py-2">xₙ</th>
                  <th scope="col" className="px-3 py-2">
                    {mode === "fixed-point" ? "xₙ₊₁ = g(xₙ)" : "f(xₙ)"}
                  </th>
                  <th scope="col" className="px-3 py-2">
                    {mode === "fixed-point" ? "|g'(xₙ)|" : "xₙ₊₁ (Next)"}
                  </th>
                </tr>
              </thead>
              <tbody>
                {mode === "fixed-point"
                  ? fpRun.rows.map((r) => (
                      <tr key={r.n} className="border-b border-[var(--border-subtle)] last:border-b-0">
                        <td className="px-3 py-2 font-semibold">{r.n}</td>
                        <td className="px-3 py-2">{r.xn.toFixed(5)}</td>
                        <td className="px-3 py-2">
                          {Number.isFinite(r.gxn) ? r.gxn.toFixed(5) : "Diverged"}
                        </td>
                        <td
                          className="px-3 py-2 font-semibold"
                          style={{
                            color: getAdaptiveAccentInk(r.slopeAbs < 1 ? "#029091" : "#B95869"),
                          }}
                        >
                          {r.slopeAbs.toFixed(3)}
                        </td>
                      </tr>
                    ))
                  : newtonRun.rows.map((r) => (
                      <tr key={r.n} className="border-b border-[var(--border-subtle)] last:border-b-0">
                        <td className="px-3 py-2 font-semibold">{r.n}</td>
                        <td className="px-3 py-2">{r.xn.toFixed(5)}</td>
                        <td className="px-3 py-2">{r.fxn.toExponential(2)}</td>
                        <td className="px-3 py-2">
                          {r.next !== null ? r.next.toFixed(5) : "Stopped (f' ≈ 0)"}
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
