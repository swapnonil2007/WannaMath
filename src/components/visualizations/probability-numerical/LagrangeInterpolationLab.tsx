"use client";

import React, { useMemo, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { SvgCoordinatePlane2D } from "@/components/visualizations/primitives/core2d";
import { getAdaptiveAccentInk } from "@/lib/accentInk";

interface LagrangePreset {
  id: string;
  label: string;
  nodes: Array<{ x: number; y: number }>;
  xRange: [number, number];
  yRange: [number, number];
  evaluate?: (x: number) => number;
  note: string;
}

const PRESETS: LagrangePreset[] = [
  {
    id: "sin-nonuniform",
    label: "sin(x) Non-Uniform",
    nodes: [
      { x: 0.0, y: Math.sin(0.0) },
      { x: 0.4, y: Math.sin(0.4) },
      { x: 1.3, y: Math.sin(1.3) },
      { x: 2.5, y: Math.sin(2.5) },
    ],
    xRange: [-0.2, 2.8],
    yRange: [-0.7, 1.5],
    evaluate: (x) => Math.sin(x),
    note: "Non-uniform spacings (0, 0.4, 1.3, 2.5) prevent finite-difference tables — Lagrange works directly with exact L_k(x).",
  },
  {
    id: "ln-nonuniform",
    label: "ln(1 + x) Non-Uniform",
    nodes: [
      { x: 0.0, y: Math.log(1 + 0.0) },
      { x: 0.5, y: Math.log(1 + 0.5) },
      { x: 1.7, y: Math.log(1 + 1.7) },
      { x: 2.9, y: Math.log(1 + 2.9) },
    ],
    xRange: [-0.2, 3.2],
    yRange: [-0.6, 1.8],
    evaluate: (x) => (x > -0.95 ? Math.log(1 + x) : 0),
    note: "Toggle L₀..L₃ to see each cardinal basis polynomial hit 1 at x_k while passing through 0 at every other node x_j!",
  },
  {
    id: "bell-nonuniform",
    label: "2 / (1 + x²)",
    nodes: [
      { x: -1.4, y: 2 / (1 + 1.4 ** 2) },
      { x: -0.3, y: 2 / (1 + 0.3 ** 2) },
      { x: 0.6, y: 2 / (1 + 0.6 ** 2) },
      { x: 1.6, y: 2 / (1 + 1.6 ** 2) },
    ],
    xRange: [-1.7, 1.9],
    yRange: [-0.8, 2.3],
    evaluate: (x) => 2 / (1 + x * x),
    note: "Notice partition of unity: at EVERY x, L₀(x) + L₁(x) + L₂(x) + L₃(x) = 1 identically.",
  },
];

const BASIS_COLORS = ["#8D9FCE", "#96B898", "#029091", "#D35323"];

function lagrangeBasis(nodes: Array<{ x: number; y: number }>, k: number, x: number): number {
  let prod = 1;
  const xk = nodes[k].x;
  for (let j = 0; j < nodes.length; j++) {
    if (j === k) continue;
    const denom = xk - nodes[j].x;
    if (Math.abs(denom) < 1e-6) return NaN;
    prod *= (x - nodes[j].x) / denom;
  }
  return prod;
}

/**
 * Interactive Arbitrary-Node Lagrange Interpolation & Basis Polynomial Lab (6.2.3 Lab 2).
 * Inspects non-uniform nodes (xₖ, yₖ), highlights Kronecker-delta cardinal polynomials
 * Lₖ(xⱼ) = δₖⱼ, and checks partition of unity Σ Lₖ(x) = 1.
 */
export function LagrangeInterpolationLab() {
  const [presetId, setPresetId] = useState<string>(PRESETS[0].id);
  const [nodes, setNodes] = useState<Array<{ x: number; y: number }>>(() =>
    PRESETS[0].nodes.map((n) => ({ ...n }))
  );
  const [editedCustom, setEditedCustom] = useState<boolean>(false);
  const [focusIdx, setFocusIdx] = useState<number | "all">(0);
  const [queryX, setQueryX] = useState<number>(0.85);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const handleSelectPreset = (p: LagrangePreset) => {
    setPresetId(p.id);
    setNodes(p.nodes.map((n) => ({ ...n })));
    setEditedCustom(false);
    setQueryX(0.5 * (p.xRange[0] + p.xRange[1]));
  };

  const hasDuplicateX = useMemo(() => {
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (Math.abs(nodes[i].x - nodes[j].x) < 1e-3) return true;
      }
    }
    return false;
  }, [nodes]);

  const evalData = useMemo(() => {
    if (hasDuplicateX) {
      return { lk: [0, 0, 0, 0], sumL: 0, pVal: NaN, fTrue: null as number | null };
    }
    const lk = nodes.map((_, k) => lagrangeBasis(nodes, k, queryX));
    const sumL = lk.reduce((a, b) => a + b, 0);
    const pVal = lk.reduce((acc, w, k) => acc + nodes[k].y * w, 0);
    const fTrue = !editedCustom && preset.evaluate ? preset.evaluate(queryX) : null;
    return { lk, sumL, pVal, fTrue };
  }, [editedCustom, hasDuplicateX, nodes, preset, queryX]);

  return (
    <section
      id="lagrange-interpolation"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] overflow-hidden"
    >
      {/* Header */}
      <div className="p-5 border-b border-[var(--border-subtle)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
              Non-Uniform Interpolation • Lab 6.2.3B
            </span>
            <h2 className="font-math-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
              Lagrange Basis Polynomials Lₖ(x) &amp; Arbitrary-Node Interpolant
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {([0, 1, 2, 3, "all"] as const).map((idx) => (
              <button
                key={String(idx)}
                type="button"
                onClick={() => setFocusIdx(idx)}
                aria-pressed={focusIdx === idx}
                className={`px-2.5 py-1 text-xs font-tabular-mono border ${
                  focusIdx === idx
                    ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)]"
                }`}
              >
                {idx === "all" ? "Show All L_k" : `Focus L_${idx}`}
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
              className={`px-3 py-1.5 text-xs font-tabular-mono border ${
                p.id === presetId
                  ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-panel-elevated)] text-[var(--text-secondary)]"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <p className="text-xs font-math-serif text-[var(--text-secondary)]">{preset.note}</p>
      </div>

      {/* Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6 p-5 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-4">
          {hasDuplicateX && (
            <div className="p-2.5 border border-[var(--math-ink-upper)] bg-[var(--bg-panel)] text-xs font-tabular-mono text-[var(--math-ink-upper)]">
              Duplicate node xᵢ detected — all interpolation nodes x₀..x₃ must be distinct.
            </div>
          )}

          <SvgCoordinatePlane2D
            xRange={preset.xRange}
            yRange={preset.yRange}
            xLabel="x"
            yLabel="y"
            height={295}
            ariaLabel="Lagrange interpolant P_3(x) and cardinal basis curves L_k(x)"
            onSelectPoint={(wx) => setQueryX(Math.round(wx * 20) / 20)}
          >
            {({ toSvgX, toSvgY }) => {
              const [xMin, xMax] = preset.xRange;
              const [yMin, yMax] = preset.yRange;
              const clampY = (y: number) => Math.max(yMin - 0.35, Math.min(yMax + 0.35, y));
              const xs = Array.from({ length: 85 }, (_, i) => xMin + (i / 84) * (xMax - xMin));

              const truePts =
                !editedCustom && preset.evaluate
                  ? xs.map((x) => `${toSvgX(x)},${toSvgY(clampY(preset.evaluate!(x)))}`).join(" ")
                  : "";

              const polyPts = !hasDuplicateX
                ? xs
                    .map((x) => {
                      const val = nodes.reduce((a, nd, k) => a + nd.y * lagrangeBasis(nodes, k, x), 0);
                      return `${toSvgX(x)},${toSvgY(clampY(val))}`;
                    })
                    .join(" ")
                : "";

              return (
                <g>
                  {/* Reference line y = 1 for Kronecker delta L_k(x_k) = 1 */}
                  <line
                    x1={toSvgX(xMin)}
                    y1={toSvgY(1)}
                    x2={toSvgX(xMax)}
                    y2={toSvgY(1)}
                    stroke="var(--border-subtle)"
                    strokeWidth={1.1}
                    strokeDasharray="3 3"
                  />

                  {/* Focus basis curve(s) L_k */}
                  {!hasDuplicateX &&
                    nodes.map((_, k) => {
                      if (focusIdx !== "all" && focusIdx !== k) return null;
                      const pts = xs
                        .map((x) => `${toSvgX(x)},${toSvgY(clampY(lagrangeBasis(nodes, k, x)))}`)
                        .join(" ");
                      return (
                        <polyline
                          key={k}
                          fill="none"
                          stroke={BASIS_COLORS[k]}
                          strokeWidth={focusIdx === k ? 2.2 : 1.4}
                          strokeOpacity={focusIdx === k ? 0.95 : 0.65}
                          strokeDasharray="4 2"
                          points={pts}
                        />
                      );
                    })}

                  {truePts && (
                    <polyline
                      fill="none"
                      stroke="var(--text-muted)"
                      strokeWidth={1.5}
                      strokeDasharray="4 3"
                      points={truePts}
                    />
                  )}

                  {polyPts && (
                    <polyline
                      fill="none"
                      stroke="var(--text-primary)"
                      strokeWidth={2.5}
                      points={polyPts}
                    />
                  )}

                  {/* Data nodes & Kronecker markers */}
                  {nodes.map((nd, k) => (
                    <g key={k}>
                      <circle
                        cx={toSvgX(nd.x)}
                        cy={toSvgY(clampY(nd.y))}
                        r={5}
                        fill={BASIS_COLORS[k]}
                        stroke="#1E1F22"
                        strokeWidth={1.5}
                      />
                      {focusIdx === k && (
                        <circle
                          cx={toSvgX(nd.x)}
                          cy={toSvgY(1)}
                          r={4}
                          fill="none"
                          stroke={BASIS_COLORS[k]}
                          strokeWidth={1.8}
                        />
                      )}
                    </g>
                  ))}

                  {!hasDuplicateX && (
                    <circle
                      cx={toSvgX(queryX)}
                      cy={toSvgY(clampY(evalData.pVal))}
                      r={5}
                      fill="var(--math-plot-diff)"
                      stroke="#1E1F22"
                      strokeWidth={1.5}
                    />
                  )}
                </g>
              );
            }}
          </SvgCoordinatePlane2D>

          <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-1.5">
            <div className="flex justify-between text-xs font-tabular-mono">
              <label htmlFor="lagrange-query-x">Query x</label>
              <span>{queryX.toFixed(2)}</span>
            </div>
            <input
              id="lagrange-query-x"
              type="range"
              min={preset.xRange[0]}
              max={preset.xRange[1]}
              step={0.05}
              value={Math.max(preset.xRange[0], Math.min(preset.xRange[1], queryX))}
              onChange={(e) => setQueryX(Number(e.target.value))}
              className="w-full accent-[#029091]"
            />
          </div>
        </div>

        {/* Right: Editable Non-Uniform Nodes + Basis Weights Table */}
        <div className="lg:col-span-6 p-5 space-y-4 bg-[var(--bg-panel)]">
          <div className="overflow-x-auto border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
            <table className="w-full text-left border-collapse text-xs font-tabular-mono">
              <thead>
                <tr className="border-b border-[var(--border-strong)] bg-[var(--bg-panel)] text-[var(--text-muted)]">
                  <th scope="col" className="px-2.5 py-2">k</th>
                  <th scope="col" className="px-2.5 py-2">Node xₖ</th>
                  <th scope="col" className="px-2.5 py-2">Value yₖ</th>
                  <th scope="col" className="px-2.5 py-2">Basis Lₖ(x)</th>
                </tr>
              </thead>
              <tbody>
                {nodes.map((nd, k) => (
                  <tr key={k} className="border-b border-[var(--border-subtle)] last:border-b-0">
                    <td
                      className="px-2.5 py-1.5 font-semibold"
                      style={{ color: getAdaptiveAccentInk(BASIS_COLORS[k]) }}
                    >
                      k={k}
                    </td>
                    <td className="px-2 py-1">
                      <input
                        type="number"
                        step="0.1"
                        value={Number(nd.x.toFixed(2))}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          if (Number.isFinite(v)) {
                            setEditedCustom(true);
                            setNodes((prev) =>
                              prev.map((old, idx) => (idx === k ? { ...old, x: v } : old))
                            );
                          }
                        }}
                        aria-label={`Node x_${k}`}
                        className="w-20 px-1.5 py-0.5 text-xs border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
                      />
                    </td>
                    <td className="px-2 py-1">
                      <input
                        type="number"
                        step="0.1"
                        value={Number(nd.y.toFixed(3))}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          if (Number.isFinite(v)) {
                            setEditedCustom(true);
                            setNodes((prev) =>
                              prev.map((old, idx) => (idx === k ? { ...old, y: v } : old))
                            );
                          }
                        }}
                        aria-label={`Node y_${k}`}
                        className="w-20 px-1.5 py-0.5 text-xs border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
                      />
                    </td>
                    <td className="px-2.5 py-1.5">
                      {hasDuplicateX ? "—" : evalData.lk[k].toFixed(4)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2.5">
            <div className="overflow-x-auto">
              <KaTeXMath
                math={
                  hasDuplicateX
                    ? "x_i \\neq x_j \\text{ required for } L_k(x)"
                    : `P_3(${queryX.toFixed(2)}) = \\sum_{k=0}^3 y_k L_k(${queryX.toFixed(2)}) = ${evalData.pVal.toFixed(5)}, \\qquad \\sum_{k=0}^3 L_k(x) = ${evalData.sumL.toFixed(5)}`
                }
                block
              />
            </div>

            {evalData.fTrue !== null && !hasDuplicateX && (
              <div className="grid grid-cols-2 gap-2 text-xs font-tabular-mono">
                <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                  <span className="text-[var(--text-muted)] block">True f({queryX.toFixed(2)})</span>
                  <span className="font-semibold text-[var(--math-ink-z)]">
                    {evalData.fTrue.toFixed(5)}
                  </span>
                </div>
                <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                  <span className="text-[var(--text-muted)] block">Absolute Error |f − P₃|</span>
                  <span className="font-semibold text-[var(--math-ink-sweep)]">
                    {Math.abs(evalData.fTrue - evalData.pVal).toExponential(2)}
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
