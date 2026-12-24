"use client";

import React, { useState, useMemo } from "react";
import { StepForward, FastForward, RotateCcw, AlertTriangle, CheckCircle2 } from "lucide-react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { MathExpressionInput } from "@/components/math/MathExpressionInput";
import { compileMathExpression } from "@/lib/mathParser";
import { SvgCoordinatePlane2D } from "@/components/visualizations/primitives/core2d";

interface IVTPreset {
  id: string;
  label: string;
  expr: string;
  defaultA: number;
  defaultB: number;
  defaultTargetN: number;
  xRange: [number, number];
  yRange: [number, number];
  isContinuous: boolean;
  discontinuityKind?: "jump" | "asymptote";
  jumpAt?: { xSplit: number; jumpAmount: number };
  note: string;
}

const IVT_PRESETS: IVTPreset[] = [
  {
    id: "golden-cubic",
    label: "x³ − 2x − 1",
    expr: "x^3 - 2*x - 1",
    defaultA: 1.0,
    defaultB: 2.2,
    defaultTargetN: 0.0,
    xRange: [0.0, 2.6],
    yRange: [-3.0, 4.5],
    isContinuous: true,
    note: "Continuous on [1, 2.2] with f(1) = -2 < 0 and f(2.2) ≈ 5.25 > 0. Bisection converges exponentially at rate 1/2^k to the golden ratio root φ ≈ 1.61803.",
  },
  {
    id: "dottie-cos",
    label: "cos(x) − x",
    expr: "cos(x) - x",
    defaultA: 0.0,
    defaultB: 1.5,
    defaultTargetN: 0.0,
    xRange: [-0.4, 2.0],
    yRange: [-2.0, 2.0],
    isContinuous: true,
    note: "Since cos(x) - x is continuous on [0, 1.5] and flips from +1 to -1.43, IVT guarantees a unique fixed point cos(c) = c at c ≈ 0.739085.",
  },
  {
    id: "multi-root",
    label: "sin(3x) − 0.15x",
    expr: "sin(3*x) - 0.15*x",
    defaultA: 0.2,
    defaultB: 2.6,
    defaultTargetN: 0.0,
    xRange: [0.0, 3.0],
    yRange: [-1.5, 1.5],
    isContinuous: true,
    note: "IVT guarantees AT LEAST one solution to f(c) = N, not uniqueness! Shifting a or b selects which crossing bisection homes in on.",
  },
  {
    id: "jump-counter",
    label: "Jump Trap (x=1.3)",
    expr: "x - 2",
    defaultA: 0.4,
    defaultB: 2.1,
    defaultTargetN: 0.0,
    xRange: [0.0, 2.6],
    yRange: [-2.5, 3.2],
    isContinuous: false,
    discontinuityKind: "jump",
    jumpAt: { xSplit: 1.3, jumpAmount: 2.5 },
    note: "CAREFUL! f(a) < 0 < f(b), yet f NEVER equals 0! Because f has a jump discontinuity at x = 1.3, bisection blindly narrows onto the jump—a classic false root!",
  },
  {
    id: "asymptote-counter",
    label: "Asymptote: 1/(x−1.2)",
    expr: "1 / (x - 1.2)",
    defaultA: 0.2,
    defaultB: 2.2,
    defaultTargetN: 0.0,
    xRange: [0.0, 2.6],
    yRange: [-4.5, 4.5],
    isContinuous: false,
    discontinuityKind: "asymptote",
    note: "Although f(0.2) = -1 < 0 < 1 = f(2.2), 1/(x - 1.2) diverges across a vertical asymptote at x = 1.2 and has NO root. Continuity on [a, b] is mandatory!",
  },
];

interface BisectionRow {
  iter: number;
  a: number;
  b: number;
  m: number;
  errVal: number;
  width: number;
}

export function IVTBisectionLab() {
  const [presetId, setPresetId] = useState<string>("golden-cubic");
  const preset = useMemo(
    () => IVT_PRESETS.find((p) => p.id === presetId) ?? IVT_PRESETS[0],
    [presetId]
  );

  const [expr, setExpr] = useState<string>(preset.expr);
  const [isCustom, setIsCustom] = useState<boolean>(false);
  const [leftA, setLeftA] = useState<number>(preset.defaultA);
  const [rightB, setRightB] = useState<number>(preset.defaultB);
  const [targetN, setTargetN] = useState<number>(preset.defaultTargetN);
  const [bisectionSteps, setBisectionSteps] = useState<number>(3);

  const handleSelectPreset = (p: IVTPreset) => {
    setPresetId(p.id);
    setExpr(p.expr);
    setLeftA(p.defaultA);
    setRightB(p.defaultB);
    setTargetN(p.defaultTargetN);
    setBisectionSteps(3);
    setIsCustom(false);
  };

  const compiled = useMemo(() => compileMathExpression(expr, ["x"]), [expr]);

  const evalF = useMemo(() => {
    return (x: number): number => {
      if (!isCustom && preset.jumpAt) {
        return x < preset.jumpAt.xSplit
          ? x - 2.0
          : x - 2.0 + preset.jumpAt.jumpAmount;
      }
      if (!compiled.valid) return NaN;
      return compiled.evaluate({ x });
    };
  }, [compiled, isCustom, preset]);

  const bisection = useMemo(() => {
    const a0 = Math.min(leftA, rightB);
    const b0 = Math.max(leftA, rightB);
    const fa0 = evalF(a0) - targetN;
    const fb0 = evalF(b0) - targetN;
    const hasSignFlip =
      Number.isFinite(fa0) && Number.isFinite(fb0) && fa0 * fb0 <= 0;

    const history: BisectionRow[] = [];
    let curA = a0;
    let curB = b0;

    if (hasSignFlip) {
      for (let k = 1; k <= bisectionSteps; k++) {
        const m = 0.5 * (curA + curB);
        const fm = evalF(m) - targetN;
        const fa = evalF(curA) - targetN;
        history.push({
          iter: k,
          a: curA,
          b: curB,
          m,
          errVal: fm,
          width: curB - curA,
        });
        if (!Number.isFinite(fm)) break;
        if (Math.abs(fm) < 1e-10) {
          curA = m;
          curB = m;
          break;
        }
        if (fa * fm <= 0) {
          curB = m;
        } else {
          curA = m;
        }
      }
    }

    const activeRow =
      history.length > 0 ? history[history.length - 1] : null;
    const mid = activeRow ? activeRow.m : 0.5 * (a0 + b0);

    // Sample curve segments (breaking across large jumps/asymptotes)
    const [xMin, xMax] = preset.xRange;
    const steps = 240;
    const segments: [number, number][][] = [];
    let currentSeg: [number, number][] = [];
    let prevY: number | null = null;

    for (let i = 0; i <= steps; i++) {
      const x = xMin + ((xMax - xMin) * i) / steps;
      const y = evalF(x);
      if (!Number.isFinite(y) || Math.abs(y) > 8.5) {
        if (currentSeg.length > 1) segments.push(currentSeg);
        currentSeg = [];
        prevY = null;
        continue;
      }
      if (prevY !== null && Math.abs(y - prevY) > 1.8) {
        if (currentSeg.length > 1) segments.push(currentSeg);
        currentSeg = [[x, y]];
      } else {
        currentSeg.push([x, y]);
      }
      prevY = y;
    }
    if (currentSeg.length > 1) segments.push(currentSeg);

    return {
      a0,
      b0,
      fa0,
      fb0,
      hasSignFlip,
      history,
      curA,
      curB,
      mid,
      segments,
    };
  }, [evalF, leftA, rightB, targetN, bisectionSteps, preset.xRange]);

  const toPoly = (
    pts: [number, number][],
    toSvgX: (x: number) => number,
    toSvgY: (y: number) => number,
    yR: [number, number]
  ) =>
    pts
      .map(([px, py]) => {
        const cy = Math.max(yR[0] - 0.4, Math.min(yR[1] + 0.4, py));
        return `${toSvgX(px).toFixed(1)},${toSvgY(cy).toFixed(1)}`;
      })
      .join(" ");

  return (
    <section
      id="ivt-bisection-bracketing"
      className="scroll-mt-24 border border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 space-y-3.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5">
        <div className="space-y-0.5 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)]">
            <span>Lab 1.1.3A</span>
            <span>•</span>
            <span>Continuity, IVT &amp; Bisection</span>
          </div>
          <h2 className="text-lg font-serif font-semibold text-[var(--text-primary)]">
            Intermediate Value Theorem &amp; Bisection Bracketing Lab
          </h2>
          <p className="text-xs text-[var(--text-secondary)] font-serif">
            Verify the three IVT conditions: (1){" "}
            <KaTeXMath math="f" /> is continuous on <KaTeXMath math="[a, b]" />,
            (2) <KaTeXMath math="\min(f(a), f(b)) < N < \max(f(a), f(b))" />,
            guaranteeing (3) <KaTeXMath math="c \in (a, b)" /> with{" "}
            <KaTeXMath math="f(c) = N" />—and see how jump/asymptote traps break
            bisection.
          </p>
        </div>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap gap-1.5">
        {IVT_PRESETS.map((p) => {
          const active = !isCustom && p.id === preset.id;
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={active}
              onClick={() => handleSelectPreset(p)}
              className={`px-2.5 py-1 text-xs font-sans border transition-colors ${
                active
                  ? "border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-[var(--math-ink-x)] font-medium"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] items-center">
        <div className="lg:col-span-1 min-w-0">
          <MathExpressionInput
            label="Function f(x)"
            prefixLatex="f(x) ="
            value={expr}
            onChange={(val) => {
              setExpr(val);
              setIsCustom(true);
            }}
            allowedVars={["x"]}
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs font-sans">
            <span className="text-[var(--text-secondary)]">Left Bracket a</span>
            <span className="font-tabular-mono text-[var(--math-ink-x)]">
              a = {leftA.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min={preset.xRange[0] + 0.05}
            max={rightB - 0.15}
            step={0.05}
            value={leftA}
            onChange={(e) => {
              setLeftA(Number(e.target.value));
              setBisectionSteps(1);
            }}
            aria-label="Left interval endpoint a"
            className="w-full accent-[#8D9FCE]"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs font-sans">
            <span className="text-[var(--text-secondary)]">Right Bracket b</span>
            <span className="font-tabular-mono text-[var(--math-ink-y)]">
              b = {rightB.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min={leftA + 0.15}
            max={preset.xRange[1] - 0.05}
            step={0.05}
            value={rightB}
            onChange={(e) => {
              setRightB(Number(e.target.value));
              setBisectionSteps(1);
            }}
            aria-label="Right interval endpoint b"
            className="w-full accent-[#96B898]"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs font-sans">
            <span className="text-[var(--text-secondary)]">Target Level N</span>
            <span className="font-tabular-mono text-[var(--math-ink-sweep)]">
              N = {targetN.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min={preset.yRange[0] * 0.5}
            max={preset.yRange[1] * 0.5}
            step={0.1}
            value={targetN}
            onChange={(e) => {
              setTargetN(Number(e.target.value));
              setBisectionSteps(1);
            }}
            aria-label="Intermediate target value N"
            className="w-full accent-[#D35323]"
          />
        </div>
      </div>

      {/* Attached Diagnostic + Transport Toolbar + Visual & Iteration Table */}
      <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        <div
          className={`px-3 py-2 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 ${
            !bisection.hasSignFlip
              ? "bg-[var(--bg-panel)]"
              : !isCustom && !preset.isContinuous
                ? "bg-[#B95869]/10"
                : "bg-[#029091]/10"
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-sans">
            {!bisection.hasSignFlip ? (
              <AlertTriangle className="w-4 h-4 text-[var(--math-ink-grid)] shrink-0" aria-hidden="true" />
            ) : !isCustom && !preset.isContinuous ? (
              <AlertTriangle className="w-4 h-4 text-[var(--math-ink-upper)] shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-[var(--math-ink-z)] shrink-0" aria-hidden="true" />
            )}
            <span className="font-semibold text-[var(--text-primary)]">
              {!bisection.hasSignFlip
                ? `No IVT Bracket: f(a)−N (${bisection.fa0.toFixed(
                    2
                  )}) and f(b)−N (${bisection.fb0.toFixed(2)}) share same sign.`
                : !isCustom && !preset.isContinuous
                  ? `DISCONTINUITY TRAP: Sign flips on [${bisection.a0.toFixed(
                      2
                    )}, ${bisection.b0.toFixed(2)}], but f has a ${
                      preset.discontinuityKind === "jump"
                        ? "jump discontinuity"
                        : "vertical asymptote"
                    }!`
                  : `IVT CROSSING: [${bisection.curA.toFixed(
                      4
                    )}, ${bisection.curB.toFixed(4)}], c ≈ ${bisection.mid.toFixed(
                      5
                    )} (Step ${bisectionSteps}, w=${(
                      bisection.curB - bisection.curA
                    ).toExponential(1)})`}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setBisectionSteps((s) => Math.min(12, s + 1))}
              disabled={!bisection.hasSignFlip || bisectionSteps >= 12}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-sans border border-[var(--math-ink-z)] bg-[var(--bg-panel)] text-[var(--math-ink-z)] disabled:opacity-40 cursor-pointer"
            >
              <StepForward className="w-3.5 h-3.5" aria-hidden="true" /> Step (+1)
            </button>
            <button
              type="button"
              onClick={() => setBisectionSteps(9)}
              disabled={!bisection.hasSignFlip}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-sans border border-[var(--border-strong)] bg-[var(--bg-panel)] text-[var(--text-primary)] disabled:opacity-40 cursor-pointer"
            >
              <FastForward className="w-3.5 h-3.5 text-[var(--math-ink-sweep)]" aria-hidden="true" /> Run 9 Steps
            </button>
            <button
              type="button"
              onClick={() => handleSelectPreset(preset)}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-sans border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Reset
            </button>
          </div>
        </div>

        {/* Visual + Iteration Table */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-3 min-w-0">
          <div className="lg:col-span-7 min-w-0 space-y-1">
            <span className="text-xs font-sans font-medium text-[var(--text-primary)] block">
              1. Curve, Target <KaTeXMath math={`y = ${targetN.toFixed(2)}`} />, and Active Bracket
            </span>
            <SvgCoordinatePlane2D
              xRange={preset.xRange}
              yRange={preset.yRange}
              width={500}
              height={295}
              xLabel="x"
              yLabel="f(x)"
              xColor="#8D9FCE"
              yColor="#96B898"
              ariaLabel="Intermediate Value Theorem function plot and bisection bracket"
              className="w-full h-[295px] border border-[var(--border-subtle)] bg-[var(--bg-panel)] select-none"
            >
              {({ toSvgX, toSvgY }) => {
                const bx1 = toSvgX(bisection.curA);
                const bx2 = toSvgX(bisection.curB);
                const mx = toSvgX(bisection.mid);
                const ny = toSvgY(targetN);

                return (
                  <>
                    {/* Active narrowed bracket highlight */}
                    {bisection.hasSignFlip && (
                      <rect
                        x={Math.min(bx1, bx2)}
                        y={32}
                        width={Math.max(2, Math.abs(bx2 - bx1))}
                        height={295 - 64}
                        fill="rgba(2, 144, 145, 0.16)"
                        stroke="#029091"
                        strokeWidth={1.2}
                      />
                    )}

                    {/* Target y = N horizontal line */}
                    <line
                      x1={32}
                      y1={ny}
                      x2={500 - 32}
                      y2={ny}
                      stroke="#D35323"
                      strokeWidth={1.6}
                      strokeDasharray="6 3"
                    />

                    {/* Discontinuity vertical indicator if applicable */}
                    {!isCustom && preset.discontinuityKind === "asymptote" && (
                      <line
                        x1={toSvgX(1.2)}
                        y1={32}
                        x2={toSvgX(1.2)}
                        y2={295 - 32}
                        stroke="#B95869"
                        strokeWidth={1.5}
                        strokeDasharray="3 3"
                      />
                    )}

                    {/* Curve segments */}
                    {bisection.segments.map((seg, idx) => (
                      <polyline
                        key={idx}
                        fill="none"
                        stroke="var(--math-plot-diff)"
                        strokeWidth={2.2}
                        points={toPoly(seg, toSvgX, toSvgY, preset.yRange)}
                      />
                    ))}

                    {/* Initial endpoints */}
                    {Number.isFinite(evalF(bisection.a0)) && (
                      <circle
                        cx={toSvgX(bisection.a0)}
                        cy={toSvgY(
                          Math.max(
                            preset.yRange[0],
                            Math.min(preset.yRange[1], evalF(bisection.a0))
                          )
                        )}
                        r={4.2}
                        fill="#8D9FCE"
                        stroke="#1E1F22"
                        strokeWidth={1.2}
                      />
                    )}
                    {Number.isFinite(evalF(bisection.b0)) && (
                      <circle
                        cx={toSvgX(bisection.b0)}
                        cy={toSvgY(
                          Math.max(
                            preset.yRange[0],
                            Math.min(preset.yRange[1], evalF(bisection.b0))
                          )
                        )}
                        r={4.2}
                        fill="#96B898"
                        stroke="#1E1F22"
                        strokeWidth={1.2}
                      />
                    )}

                    {/* Midpoint marker */}
                    {bisection.hasSignFlip && (
                      <line
                        x1={mx}
                        y1={32}
                        x2={mx}
                        y2={295 - 32}
                        stroke="#D35323"
                        strokeWidth={1.5}
                      />
                    )}
                  </>
                );
              }}
            </SvgCoordinatePlane2D>
          </div>

          {/* Iteration Table */}
          <div className="lg:col-span-5 min-w-0 space-y-1">
            <span className="text-xs font-sans font-medium text-[var(--text-primary)] block">
              2. Bisection Trace (<KaTeXMath math="\text{width} = \frac{b-a}{2^k}" />)
            </span>
            <div className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] h-[295px] overflow-auto">
              <table className="w-full text-left border-collapse text-xs font-tabular-mono">
                <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] sticky top-0">
                  <tr>
                    <th className="p-1.5">k</th>
                    <th className="p-1.5">a_k</th>
                    <th className="p-1.5">b_k</th>
                    <th className="p-1.5 text-[var(--math-ink-sweep)]">m_k</th>
                    <th className="p-1.5">f(m_k)-N</th>
                  </tr>
                </thead>
                <tbody>
                  {bisection.history.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="p-4 text-center font-sans text-[var(--text-secondary)]"
                      >
                        Adjust endpoints [a, b] or target N so f(a) - N and f(b) - N
                        have opposite signs.
                      </td>
                    </tr>
                  ) : (
                    bisection.history.map((row) => (
                      <tr
                        key={row.iter}
                        className="border-b border-[var(--border-subtle)] last:border-b-0"
                      >
                        <td className="p-1.5 text-[var(--text-secondary)]">{row.iter}</td>
                        <td className="p-1.5 text-[var(--math-ink-x)]">{row.a.toFixed(4)}</td>
                        <td className="p-1.5 text-[var(--math-ink-y)]">{row.b.toFixed(4)}</td>
                        <td className="p-1.5 text-[var(--math-ink-sweep)] font-semibold">
                          {row.m.toFixed(4)}
                        </td>
                        <td className="p-1.5 text-[var(--text-primary)]">
                          {row.errVal.toFixed(4)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {!isCustom && (
        <div className="px-3 py-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs text-[var(--text-secondary)] font-serif">
          <strong className="text-[var(--text-primary)] font-sans">
            Continuity Takeaway:
          </strong>{" "}
          {preset.note}
        </div>
      )}
    </section>
  );
}
