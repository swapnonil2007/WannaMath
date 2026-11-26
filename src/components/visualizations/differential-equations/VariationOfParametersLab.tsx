"use client";

import React, { useState, useMemo } from "react";
import { Sliders, CheckCircle2, Sigma, FunctionSquare } from "lucide-react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { SvgCoordinatePlane2D } from "@/components/visualizations/primitives/core2d";

interface VopPreset {
  id: string;
  name: string;
  badge: string;
  odeLatex: string;
  standardFormLatex: string;
  basisLatex: string;
  wronskianLatex: string;
  parametersLatex: string;
  particularLatex: string;
  xRange: [number, number];
  uRange: [number, number];
  yRange: [number, number];
  defaultX0: number;
  y1: (x: number) => number;
  y2: (x: number) => number;
  y1p: (x: number) => number;
  y2p: (x: number) => number;
  g: (x: number) => number;
  W: (x: number) => number;
  u1p: (x: number) => number;
  u2p: (x: number) => number;
  u1: (x: number) => number;
  u2: (x: number) => number;
  yp: (x: number) => number;
  insight: string;
}

const VOP_PRESETS: VopPreset[] = [
  {
    id: "sec-harmonic",
    name: "Oscillator + sec x: y'' + y = sec x",
    badge: "Non-UC Forcing",
    odeLatex: "y'' + y = \\sec x",
    standardFormLatex: "a_2(x) = 1 \\implies g(x) = \\sec x",
    basisLatex: "y_1(x) = \\cos x,\\quad y_2(x) = \\sin x",
    wronskianLatex: "W(x) = \\cos^2 x + \\sin^2 x = 1",
    parametersLatex:
      "u_1'(x) = -\\tan x \\implies u_1 = \\ln|\\cos x|, \\qquad u_2'(x) = 1 \\implies u_2 = x",
    particularLatex: "y_p(x) = (\\cos x)\\ln|\\cos x| + x\\sin x",
    xRange: [-1.25, 1.25],
    uRange: [-1.8, 1.8],
    yRange: [-3.0, 3.0],
    defaultX0: 0.65,
    y1: (x) => Math.cos(x),
    y2: (x) => Math.sin(x),
    y1p: (x) => -Math.sin(x),
    y2p: (x) => Math.cos(x),
    g: (x) => 1 / Math.cos(x),
    W: () => 1,
    u1p: (x) => -Math.tan(x),
    u2p: () => 1,
    u1: (x) => Math.log(Math.cos(x)),
    u2: (x) => x,
    yp: (x) => Math.cos(x) * Math.log(Math.cos(x)) + x * Math.sin(x),
    insight:
      "No finite family of derivatives annihilates sec x, so Undetermined Coefficients fails completely. Variation of Parameters converts constants C₁, C₂ into dynamic integrals u₁(x) = ln|cos x| and u₂(x) = x.",
  },
  {
    id: "tan-harmonic",
    name: "Oscillator + tan x: y'' + y = tan x",
    badge: "Non-UC Forcing",
    odeLatex: "y'' + y = \\tan x",
    standardFormLatex: "a_2(x) = 1 \\implies g(x) = \\tan x",
    basisLatex: "y_1(x) = \\cos x,\\quad y_2(x) = \\sin x",
    wronskianLatex: "W(x) = 1",
    parametersLatex:
      "u_1'(x) = -\\sin x\\tan x \\implies u_1 = \\sin x - \\ln|\\sec x + \\tan x|, \\quad u_2 = -\\cos x",
    particularLatex: "y_p(x) = -(\\cos x)\\ln|\\sec x + \\tan x|",
    xRange: [-1.2, 1.2],
    uRange: [-2.2, 2.2],
    yRange: [-3.0, 3.0],
    defaultX0: 0.55,
    y1: (x) => Math.cos(x),
    y2: (x) => Math.sin(x),
    y1p: (x) => -Math.sin(x),
    y2p: (x) => Math.cos(x),
    g: (x) => Math.tan(x),
    W: () => 1,
    u1p: (x) => -Math.sin(x) * Math.tan(x),
    u2p: (x) => Math.sin(x),
    u1: (x) =>
      Math.sin(x) - Math.log(Math.abs(1 / Math.cos(x) + Math.tan(x))),
    u2: (x) => -Math.cos(x),
    yp: (x) =>
      -Math.cos(x) * Math.log(Math.abs(1 / Math.cos(x) + Math.tan(x))),
    insight:
      "Notice how u₁(x) and u₂(x) individually carry sin x cos x cross-terms that cancel identically when combined into y_p = u₁y₁ + u₂y₂!",
  },
  {
    id: "exp-over-x",
    name: "Repeated Root + eˣ/x: y'' − 2y' + y = eˣ/x",
    badge: "Rational-Exp Forcing",
    odeLatex: "y'' - 2y' + y = \\frac{e^x}{x}",
    standardFormLatex: "a_2(x) = 1 \\implies g(x) = \\frac{e^x}{x}",
    basisLatex: "y_1(x) = e^x,\\quad y_2(x) = x e^x",
    wronskianLatex: "W(x) = e^{2x}",
    parametersLatex:
      "u_1'(x) = -1 \\implies u_1 = -x, \\qquad u_2'(x) = \\frac{1}{x} \\implies u_2 = \\ln x",
    particularLatex: "y_p(x) = x e^x(\\ln x - 1)",
    xRange: [0.25, 2.8],
    uRange: [-3.0, 1.6],
    yRange: [-4.5, 14.0],
    defaultX0: 1.45,
    y1: (x) => Math.exp(x),
    y2: (x) => x * Math.exp(x),
    y1p: (x) => Math.exp(x),
    y2p: (x) => (1 + x) * Math.exp(x),
    g: (x) => Math.exp(x) / x,
    W: (x) => Math.exp(2 * x),
    u1p: () => -1,
    u2p: (x) => 1 / x,
    u1: (x) => -x,
    u2: (x) => Math.log(x),
    yp: (x) => x * Math.exp(x) * (Math.log(x) - 1),
    insight:
      "Even though the forcing eˣ/x collides in exponential growth rate with the repeated root r = 1, the Wronskian e^{2x} cleanly divides out the exponential factor inside u₁' and u₂'.",
  },
  {
    id: "cauchy-monic",
    name: "Variable Coeff: x²y'' − 2xy' + 2y = x³ ln x",
    badge: "Monic Normalization!",
    odeLatex: "x^2 y'' - 2x y' + 2y = x^3 \\ln x",
    standardFormLatex:
      "\\text{Divide by } x^2 \\implies y'' - \\frac{2}{x}y' + \\frac{2}{x^2}y = x\\ln x",
    basisLatex: "y_1(x) = x,\\quad y_2(x) = x^2",
    wronskianLatex: "W(x) = 2x^2 - x^2 = x^2",
    parametersLatex:
      "u_1'(x) = -x\\ln x \\implies u_1 = -\\frac{x^2}{2}\\ln x + \\frac{x^2}{4}, \\quad u_2 = x\\ln x - x",
    particularLatex: "y_p(x) = \\frac{1}{2}x^3\\ln x - \\frac{3}{4}x^3",
    xRange: [0.2, 2.6],
    uRange: [-2.2, 1.2],
    yRange: [-2.5, 7.5],
    defaultX0: 1.65,
    y1: (x) => x,
    y2: (x) => x * x,
    y1p: () => 1,
    y2p: (x) => 2 * x,
    g: (x) => x * Math.log(x),
    W: (x) => x * x,
    u1p: (x) => -x * Math.log(x),
    u2p: (x) => Math.log(x),
    u1: (x) => -0.5 * x * x * Math.log(x) + 0.25 * x * x,
    u2: (x) => x * Math.log(x) - x,
    yp: (x) => 0.5 * Math.pow(x, 3) * Math.log(x) - 0.75 * Math.pow(x, 3),
    insight:
      "Critical Trap: before plugging into the Wronskian formulas u₁' = −y₂g/W and u₂' = y₁g/W, you MUST divide by the leading coefficient a₂(x) = x² so g(x) = x ln x, not x³ ln x!",
  },
];

export function VariationOfParametersLab() {
  const [presetId, setPresetId] = useState<string>("sec-harmonic");
  const [showTotal, setShowTotal] = useState<boolean>(true);
  const [c1, setC1] = useState<number>(0.6);
  const [c2, setC2] = useState<number>(-0.4);
  const [x0, setX0] = useState<number>(VOP_PRESETS[0].defaultX0);

  const preset = useMemo(
    () => VOP_PRESETS.find((p) => p.id === presetId) ?? VOP_PRESETS[0],
    [presetId]
  );

  const handleSelectPreset = (p: VopPreset) => {
    setPresetId(p.id);
    setX0(p.defaultX0);
  };

  const labData = useMemo(() => {
    const [xMin, xMax] = preset.xRange;
    const steps = 150;
    const dx = (xMax - xMin) / steps;

    const u1Pts: [number, number][] = [];
    const u2Pts: [number, number][] = [];
    const ypPts: [number, number][] = [];
    const totalPts: [number, number][] = [];

    for (let i = 0; i <= steps; i++) {
      const x = xMin + i * dx;
      const u1v = preset.u1(x);
      const u2v = preset.u2(x);
      const ypv = preset.yp(x);
      const ytot = c1 * preset.y1(x) + c2 * preset.y2(x) + ypv;
      if (Number.isFinite(u1v)) u1Pts.push([x, u1v]);
      if (Number.isFinite(u2v)) u2Pts.push([x, u2v]);
      if (Number.isFinite(ypv)) ypPts.push([x, ypv]);
      if (Number.isFinite(ytot)) totalPts.push([x, ytot]);
    }

    const clampedX0 = Math.max(xMin, Math.min(xMax, x0));
    const u1pVal = preset.u1p(clampedX0);
    const u2pVal = preset.u2p(clampedX0);
    const y1Val = preset.y1(clampedX0);
    const y2Val = preset.y2(clampedX0);
    const y1pVal = preset.y1p(clampedX0);
    const y2pVal = preset.y2p(clampedX0);

    const lagrangeConstraint = u1pVal * y1Val + u2pVal * y2Val;
    const forcingRecovery = u1pVal * y1pVal + u2pVal * y2pVal;
    const gVal = preset.g(clampedX0);
    const wVal = preset.W(clampedX0);
    const u1Val = preset.u1(clampedX0);
    const u2Val = preset.u2(clampedX0);
    const ypVal = preset.yp(clampedX0);

    return {
      u1Pts,
      u2Pts,
      ypPts,
      totalPts,
      clampedX0,
      lagrangeConstraint,
      forcingRecovery,
      gVal,
      wVal,
      u1Val,
      u2Val,
      ypVal,
    };
  }, [preset, x0, c1, c2]);

  const toPointsStr = (
    pts: [number, number][],
    toSvgX: (x: number) => number,
    toSvgY: (y: number) => number,
    range: [number, number]
  ) =>
    pts
      .map(([px, py]) => {
        const cy = Math.max(range[0] * 1.2, Math.min(range[1] * 1.2, py));
        return `${toSvgX(px).toFixed(1)},${toSvgY(cy).toFixed(1)}`;
      })
      .join(" ");

  return (
    <section
      id="variation-of-parameters-lab"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-6 space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
        <div className="space-y-1">
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-lower)] block">
            Laboratory 4.2.4.1 • Varying Constants, Wronskians &amp; Lagrange Constraints
          </span>
          <h2 className="font-math-serif text-2xl font-semibold text-[var(--text-primary)]">
            Method of Variation of Parameters Explorer
          </h2>
          <p className="text-sm font-math-serif text-[var(--text-secondary)]">
            Promote constant weights <KaTeXMath math="C_1, C_2" /> into varying envelopes{" "}
            <KaTeXMath math="u_1(x), u_2(x)" />, impose Lagrange&apos;s auxiliary zero condition{" "}
            <KaTeXMath math="u_1'y_1 + u_2'y_2 = 0" />, and verify exact forcing recovery{" "}
            <KaTeXMath math="u_1'y_1' + u_2'y_2' = g(x)" /> across non-elementary inputs.
          </p>
        </div>

        <button
          type="button"
          aria-pressed={showTotal}
          onClick={() => setShowTotal((v) => !v)}
          className={`px-3 py-1.5 text-xs font-tabular-mono border transition-colors shrink-0 ${
            showTotal
              ? "border-[var(--math-ink-z)] bg-[#029091]/15 text-[var(--math-ink-z)]"
              : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)]"
          }`}
        >
          {showTotal ? "Full Solution y = y_h + y_p: ON" : "Particular y_p Only"}
        </button>
      </div>

      {/* Presets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {VOP_PRESETS.map((p) => {
          const selected = presetId === p.id;
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={selected}
              onClick={() => handleSelectPreset(p)}
              className={`p-3 border text-left transition-colors ${
                selected
                  ? "border-[var(--math-ink-lower)] bg-[var(--bg-canvas)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 hover:border-[var(--border-strong)]"
              }`}
            >
              <span className="text-[11px] font-tabular-mono text-[var(--math-ink-lower)] font-semibold block mb-1">
                {p.badge}
              </span>
              <div className="text-xs font-math-serif text-[var(--text-primary)] leading-snug">
                {p.name}
              </div>
            </button>
          );
        })}
      </div>

      {/* Symbolic Pipeline Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4 p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto space-y-1">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
            ODE &amp; Monic Normalization
          </span>
          <KaTeXMath math={`${preset.odeLatex} \\implies ${preset.standardFormLatex}`} block />
        </div>
        <div className="lg:col-span-4 p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto space-y-1">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
            Homogeneous Basis &amp; Wronskian
          </span>
          <KaTeXMath math={`${preset.basisLatex}, \\quad ${preset.wronskianLatex}`} block />
        </div>
        <div className="lg:col-span-4 p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto space-y-1">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
            Closed-Form Particular Solution
          </span>
          <KaTeXMath math={preset.particularLatex} block />
        </div>
      </div>

      {/* Dual Plots */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-tabular-mono text-[var(--text-muted)]">
            <span className="flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-[var(--math-ink-x)]" aria-hidden="true" />
              Varying Parameters u₁(x) &amp; u₂(x)
            </span>
            <span>x₀ = {labData.clampedX0.toFixed(2)}</span>
          </div>

          <SvgCoordinatePlane2D
            xRange={preset.xRange}
            yRange={preset.uRange}
            width={440}
            height={300}
            padding={36}
            xLabel="x"
            yLabel="u(x)"
            ariaLabel={`Varying parameter functions u1 and u2 for ${preset.name}`}
            onSelectPoint={(x) => setX0(x)}
            className="w-full h-[280px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] cursor-crosshair select-none"
          >
            {({ toSvgX, toSvgY }) => (
              <g>
                <line
                  x1={toSvgX(labData.clampedX0)}
                  y1={toSvgY(preset.uRange[0])}
                  x2={toSvgX(labData.clampedX0)}
                  y2={toSvgY(preset.uRange[1])}
                  stroke="#AAA36D"
                  strokeDasharray="4 4"
                  strokeWidth={1.3}
                />
                <polyline
                  fill="none"
                  stroke="#8D9FCE"
                  strokeWidth={2.2}
                  points={toPointsStr(labData.u1Pts, toSvgX, toSvgY, preset.uRange)}
                />
                <polyline
                  fill="none"
                  stroke="#96B898"
                  strokeWidth={2.2}
                  points={toPointsStr(labData.u2Pts, toSvgX, toSvgY, preset.uRange)}
                />
                <circle
                  cx={toSvgX(labData.clampedX0)}
                  cy={toSvgY(
                    Math.max(preset.uRange[0], Math.min(preset.uRange[1], labData.u1Val))
                  )}
                  r={4.5}
                  fill="#8D9FCE"
                />
                <circle
                  cx={toSvgX(labData.clampedX0)}
                  cy={toSvgY(
                    Math.max(preset.uRange[0], Math.min(preset.uRange[1], labData.u2Val))
                  )}
                  r={4.5}
                  fill="#96B898"
                />
              </g>
            )}
          </SvgCoordinatePlane2D>

          <div className="flex flex-wrap gap-4 text-xs font-tabular-mono text-[var(--text-secondary)]">
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-0.5 bg-[#8D9FCE]" />
              u₁(x) = {labData.u1Val.toFixed(3)}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-0.5 bg-[#96B898]" />
              u₂(x) = {labData.u2Val.toFixed(3)}
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-tabular-mono text-[var(--text-muted)]">
            <span className="flex items-center gap-1.5">
              <FunctionSquare className="w-3.5 h-3.5 text-[var(--math-ink-sweep)]" aria-hidden="true" />
              Particular y_p(x) &amp; General y(x) = y_h + y_p
            </span>
            <span>W(x₀) = {labData.wVal.toFixed(3)}</span>
          </div>

          <SvgCoordinatePlane2D
            xRange={preset.xRange}
            yRange={preset.yRange}
            width={440}
            height={300}
            padding={36}
            xLabel="x"
            yLabel="y(x)"
            ariaLabel={`Particular and general solution curves for ${preset.name}`}
            onSelectPoint={(x) => setX0(x)}
            className="w-full h-[280px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] cursor-crosshair select-none"
          >
            {({ toSvgX, toSvgY }) => (
              <g>
                <line
                  x1={toSvgX(labData.clampedX0)}
                  y1={toSvgY(preset.yRange[0])}
                  x2={toSvgX(labData.clampedX0)}
                  y2={toSvgY(preset.yRange[1])}
                  stroke="#AAA36D"
                  strokeDasharray="4 4"
                  strokeWidth={1.3}
                />
                {showTotal && (
                  <polyline
                    fill="none"
                    stroke="#029091"
                    strokeWidth={2}
                    strokeDasharray="5 3"
                    points={toPointsStr(labData.totalPts, toSvgX, toSvgY, preset.yRange)}
                  />
                )}
                <polyline
                  fill="none"
                  stroke="#D35323"
                  strokeWidth={2.5}
                  points={toPointsStr(labData.ypPts, toSvgX, toSvgY, preset.yRange)}
                />
                <circle
                  cx={toSvgX(labData.clampedX0)}
                  cy={toSvgY(
                    Math.max(preset.yRange[0], Math.min(preset.yRange[1], labData.ypVal))
                  )}
                  r={5}
                  fill="#D35323"
                />
              </g>
            )}
          </SvgCoordinatePlane2D>

          <div className="flex flex-wrap gap-4 text-xs font-tabular-mono text-[var(--text-secondary)]">
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-0.5 bg-[#D35323]" />
              Particular y_p(x₀) = {labData.ypVal.toFixed(3)}
            </span>
            {showTotal && (
              <span className="flex items-center gap-1.5">
                <span className="inline-block w-3 h-0.5 bg-[#029091]" />
                General y = C₁y₁ + C₂y₂ + y_p
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Lagrange Verification + Sliders */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-6 p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-y)] flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              Lagrange 2×2 System Verification at x₀ = {labData.clampedX0.toFixed(2)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs font-tabular-mono">
            <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
              <span className="text-[var(--text-muted)] block">u₁&apos;y₁ + u₂&apos;y₂ (Zero Constraint)</span>
              <span className="text-[var(--math-ink-y)] font-semibold">
                {labData.lagrangeConstraint.toFixed(6)}
              </span>
            </div>
            <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
              <span className="text-[var(--text-muted)] block">u₁&apos;y₁&apos; + u₂&apos;y₂&apos; vs g(x₀)</span>
              <span className="text-[var(--math-ink-sweep)] font-semibold">
                {labData.forcingRecovery.toFixed(4)} = {labData.gVal.toFixed(4)}
              </span>
            </div>
          </div>

          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto text-xs">
            <KaTeXMath math={preset.parametersLatex} block />
          </div>
        </div>

        <div className="lg:col-span-6 p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-3">
          <span className="text-xs font-tabular-mono font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
            <Sigma className="w-3.5 h-3.5 text-[var(--math-ink-sweep)]" aria-hidden="true" />
            Probe &amp; Homogeneous Weight Sliders
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-tabular-mono">
                <label htmlFor="vop-x0-slider" className="text-[var(--math-ink-cage)]">
                  Probe x₀
                </label>
                <span>{labData.clampedX0.toFixed(2)}</span>
              </div>
              <input
                id="vop-x0-slider"
                type="range"
                min={preset.xRange[0]}
                max={preset.xRange[1]}
                step={0.02}
                value={labData.clampedX0}
                onChange={(e) => setX0(parseFloat(e.target.value))}
                className="w-full accent-[#AAA36D]"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-tabular-mono">
                <label htmlFor="vop-c1-slider" className="text-[var(--math-ink-x)]">
                  Weight C₁
                </label>
                <span>{c1.toFixed(2)}</span>
              </div>
              <input
                id="vop-c1-slider"
                type="range"
                min={-2}
                max={2}
                step={0.1}
                value={c1}
                onChange={(e) => setC1(parseFloat(e.target.value))}
                className="w-full accent-[#8D9FCE]"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-tabular-mono">
                <label htmlFor="vop-c2-slider" className="text-[var(--math-ink-y)]">
                  Weight C₂
                </label>
                <span>{c2.toFixed(2)}</span>
              </div>
              <input
                id="vop-c2-slider"
                type="range"
                min={-2}
                max={2}
                step={0.1}
                value={c2}
                onChange={(e) => setC2(parseFloat(e.target.value))}
                className="w-full accent-[#96B898]"
              />
            </div>
          </div>

          <p className="text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
            {preset.insight}
          </p>
        </div>
      </div>
    </section>
  );
}
