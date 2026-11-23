"use client";

import React, { useMemo, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { SvgCoordinatePlane2D } from "@/components/visualizations/primitives/core2d";

interface BracketingPreset {
  id: string;
  label: string;
  formulaLatex: string;
  bracket: [number, number];
  yRange: [number, number];
  exactRoot: number;
  evaluate: (x: number) => number;
  note: string;
}

const PRESETS: BracketingPreset[] = [
  {
    id: "cubic",
    label: "x³ − x − 2",
    formulaLatex: "f(x) = x^3 - x - 2",
    bracket: [1.0, 2.0],
    yRange: [-2.5, 4.5],
    exactRoot: 1.5213797068,
    evaluate: (x) => x ** 3 - x - 2,
    note: "Classic algebraic cubic root near r ≈ 1.5214 inside [1, 2].",
  },
  {
    id: "cos-x",
    label: "cos(x) − x",
    formulaLatex: "f(x) = \\cos x - x",
    bracket: [0.0, 1.5],
    yRange: [-1.8, 1.4],
    exactRoot: 0.7390851332,
    evaluate: (x) => Math.cos(x) - x,
    note: "Dottie transcendental fixed point cos(r) = r at r ≈ 0.7391.",
  },
  {
    id: "exp-x",
    label: "e⁻ˣ − x",
    formulaLatex: "f(x) = e^{-x} - x",
    bracket: [0.0, 1.5],
    yRange: [-1.5, 1.5],
    exactRoot: 0.5671432904,
    evaluate: (x) => Math.exp(-x) - x,
    note: "Omega transcendental constant e⁻ʳ = r near r ≈ 0.5671.",
  },
  {
    id: "stall-quartic",
    label: "x⁴ − 0.4 (Regula Falsi Stall)",
    formulaLatex: "f(x) = x^4 - 0.4",
    bracket: [0.0, 1.6],
    yRange: [-1.0, 5.5],
    exactRoot: Math.pow(0.4, 0.25),
    evaluate: (x) => x ** 4 - 0.4,
    note: "Strictly convex on [0, 1.6]: watch Regula Falsi pin b = 1.6 fixed across all steps while Bisection halves reliably!",
  },
];

interface BracketStep {
  k: number;
  a: number;
  b: number;
  estimate: number;
  fEst: number;
  err: number;
}

/**
 * Interactive Bisection vs. Regula Falsi Bracketing Root-Finding Lab (6.2.2 Lab 1).
 * Compares interval halving against secant chord intercepts, illustrating guaranteed
 * (b₀−a₀)/2ᵏ convergence vs. convex Regula Falsi endpoint stagnation.
 */
export function BracketingRootFindingLab() {
  const [presetId, setPresetId] = useState<string>(PRESETS[3].id);
  const [methodView, setMethodView] = useState<"both" | "bisection" | "regula">("both");
  const [stepK, setStepK] = useState<number>(4);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const { bisectionSteps, regulaSteps } = useMemo(() => {
    const f = preset.evaluate;
    const bSteps: BracketStep[] = [];
    const rSteps: BracketStep[] = [];

    let ba = preset.bracket[0];
    let bb = preset.bracket[1];
    let ra = preset.bracket[0];
    let rb = preset.bracket[1];

    for (let k = 1; k <= 10; k++) {
      // Bisection
      const m = 0.5 * (ba + bb);
      const fm = f(m);
      bSteps.push({
        k,
        a: ba,
        b: bb,
        estimate: m,
        fEst: fm,
        err: Math.abs(m - preset.exactRoot),
      });
      if (f(ba) * fm <= 0) bb = m;
      else ba = m;

      // Regula Falsi
      const fa = f(ra);
      const fb = f(rb);
      const denom = fb - fa;
      const c = Math.abs(denom) > 1e-12 ? (ra * fb - rb * fa) / denom : 0.5 * (ra + rb);
      const fc = f(c);
      rSteps.push({
        k,
        a: ra,
        b: rb,
        estimate: c,
        fEst: fc,
        err: Math.abs(c - preset.exactRoot),
      });
      if (fa * fc <= 0) rb = c;
      else ra = c;
    }

    return { bisectionSteps: bSteps, regulaSteps: rSteps };
  }, [preset]);

  const curB = bisectionSteps[stepK - 1];
  const curR = regulaSteps[stepK - 1];
  const boundK = (preset.bracket[1] - preset.bracket[0]) / Math.pow(2, stepK);

  const curveSamples = useMemo(() => {
    const [xMin, xMax] = [preset.bracket[0] - 0.15, preset.bracket[1] + 0.15];
    const pts: Array<[number, number]> = [];
    for (let i = 0; i <= 90; i++) {
      const x = xMin + (i / 90) * (xMax - xMin);
      pts.push([x, preset.evaluate(x)]);
    }
    return { xMin, xMax, pts };
  }, [preset]);

  return (
    <section
      id="bracketing-root-finding"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] overflow-hidden"
    >
      {/* Header */}
      <div className="p-5 border-b border-[var(--border-subtle)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
              Bracketing Root Solvers • Lab 6.2.2A
            </span>
            <h2 className="font-math-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
              Bisection vs. Regula Falsi (False Position) Comparator
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ["both", "Compare Both"],
                ["bisection", "Bisection Only"],
                ["regula", "Regula Falsi Only"],
              ] as const
            ).map(([v, label]) => (
              <button
                key={v}
                type="button"
                onClick={() => setMethodView(v)}
                aria-pressed={methodView === v}
                className={`px-3 py-1.5 text-xs font-tabular-mono border ${
                  methodView === v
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
              onClick={() => {
                setPresetId(p.id);
                setStepK(4);
              }}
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

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6 p-5 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-4">
          <SvgCoordinatePlane2D
            xRange={[curveSamples.xMin, curveSamples.xMax]}
            yRange={preset.yRange}
            xLabel="x"
            yLabel="f(x)"
            height={290}
            ariaLabel="Plot of f(x) showing Bisection midpoint and Regula Falsi secant chord"
          >
            {({ toSvgX, toSvgY }) => {
              const path = curveSamples.pts
                .map(([x, y]) => `${toSvgX(x)},${toSvgY(y)}`)
                .join(" ");
              const fa = preset.evaluate(curR.a);
              const fb = preset.evaluate(curR.b);
              return (
                <g>
                  {/* Function curve */}
                  <polyline fill="none" stroke="var(--text-primary)" strokeWidth={2.2} points={path} />

                  {/* Bisection midpoint & active bracket */}
                  {methodView !== "regula" && (
                    <>
                      <rect
                        x={toSvgX(curB.a)}
                        y={toSvgY(preset.yRange[1])}
                        width={Math.max(2, toSvgX(curB.b) - toSvgX(curB.a))}
                        height={toSvgY(preset.yRange[0]) - toSvgY(preset.yRange[1])}
                        fill="#8D9FCE"
                        fillOpacity={0.12}
                      />
                      <line
                        x1={toSvgX(curB.estimate)}
                        y1={toSvgY(0)}
                        x2={toSvgX(curB.estimate)}
                        y2={toSvgY(curB.fEst)}
                        stroke="#8D9FCE"
                        strokeWidth={1.8}
                        strokeDasharray="3 3"
                      />
                      <circle
                        cx={toSvgX(curB.estimate)}
                        cy={toSvgY(0)}
                        r={5}
                        fill="#8D9FCE"
                        stroke="#1E1F22"
                        strokeWidth={1.4}
                      />
                    </>
                  )}

                  {/* Regula Falsi secant chord & x-intercept c_k */}
                  {methodView !== "bisection" && (
                    <>
                      <line
                        x1={toSvgX(curR.a)}
                        y1={toSvgY(fa)}
                        x2={toSvgX(curR.b)}
                        y2={toSvgY(fb)}
                        stroke="#D35323"
                        strokeWidth={2}
                      />
                      <circle cx={toSvgX(curR.a)} cy={toSvgY(fa)} r={3.5} fill="#D35323" />
                      <circle cx={toSvgX(curR.b)} cy={toSvgY(fb)} r={3.5} fill="#D35323" />
                      <circle
                        cx={toSvgX(curR.estimate)}
                        cy={toSvgY(0)}
                        r={5}
                        fill="#D35323"
                        stroke="#1E1F22"
                        strokeWidth={1.4}
                      />
                    </>
                  )}

                  {/* Exact Root */}
                  <circle
                    cx={toSvgX(preset.exactRoot)}
                    cy={toSvgY(0)}
                    r={4}
                    fill="#029091"
                    stroke="#1E1F22"
                    strokeWidth={1.2}
                  />
                </g>
              );
            }}
          </SvgCoordinatePlane2D>

          <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-2">
            <div className="flex items-center justify-between text-xs font-tabular-mono">
              <label htmlFor="bracket-step-slider">Iteration k = {stepK}</label>
              <span className="text-[var(--text-muted)]">
                Bisection Error Bound ≤ {boundK.toFixed(5)}
              </span>
            </div>
            <input
              id="bracket-step-slider"
              type="range"
              min={1}
              max={10}
              step={1}
              value={stepK}
              onChange={(e) => setStepK(Number(e.target.value))}
              className="w-full accent-[#8D9FCE]"
            />
          </div>
        </div>

        <div className="lg:col-span-6 p-5 space-y-4 bg-[var(--bg-panel)]">
          <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto">
            <KaTeXMath
              math={`${preset.formulaLatex}, \\qquad m_${stepK} = ${curB.estimate.toFixed(5)}, \\quad c_${stepK} = ${curR.estimate.toFixed(5)}`}
              block
            />
          </div>

          <div className="overflow-x-auto border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
            <table className="w-full text-left border-collapse text-xs font-tabular-mono">
              <thead>
                <tr className="border-b border-[var(--border-strong)] bg-[var(--bg-panel)] text-[var(--text-muted)]">
                  <th scope="col" className="px-2.5 py-2">k</th>
                  <th scope="col" className="px-2.5 py-2 text-[var(--math-ink-x)]">Bisection [a,b] → m</th>
                  <th scope="col" className="px-2.5 py-2 text-[var(--math-ink-sweep)]">Regula Falsi [a,b] → c</th>
                  <th scope="col" className="px-2.5 py-2">|Err| (B / RF)</th>
                </tr>
              </thead>
              <tbody>
                {bisectionSteps.slice(0, stepK).map((bRow, idx) => {
                  const rRow = regulaSteps[idx];
                  return (
                    <tr
                      key={bRow.k}
                      className="border-b border-[var(--border-subtle)] last:border-b-0"
                    >
                      <td className="px-2.5 py-1.5 font-semibold">{bRow.k}</td>
                      <td className="px-2.5 py-1.5">
                        [{bRow.a.toFixed(2)}, {bRow.b.toFixed(2)}] → {bRow.estimate.toFixed(4)}
                      </td>
                      <td className="px-2.5 py-1.5">
                        [{rRow.a.toFixed(2)}, {rRow.b.toFixed(2)}] → {rRow.estimate.toFixed(4)}
                      </td>
                      <td className="px-2.5 py-1.5">
                        {bRow.err.toFixed(4)} / {rRow.err.toFixed(4)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
