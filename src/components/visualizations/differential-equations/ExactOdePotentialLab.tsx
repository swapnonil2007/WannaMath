"use client";

import React, { useState, useMemo } from "react";
import {
  Compass,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Crosshair,
} from "lucide-react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import {
  SvgCoordinatePlane2D,
  extractLevelCurveSegments,
} from "@/components/visualizations/primitives/core2d";

interface ExactPreset {
  id: string;
  name: string;
  badge: string;
  odeLatex: string;
  isNaturallyExact: boolean;
  muLatex: string;
  exactOdeLatex: string;
  potentialLatex: string;
  step1Latex: string;
  step2Latex: string;
  step3Latex: string;
  insight: string;
  xRange: [number, number];
  yRange: [number, number];
  contourLevels: number[];
  defaultProbe: [number, number];
  rawM: (x: number, y: number) => number;
  rawN: (x: number, y: number) => number;
  rawMy: (x: number, y: number) => number;
  rawNx: (x: number, y: number) => number;
  mu: (x: number, y: number) => number;
  exactM: (x: number, y: number) => number;
  exactN: (x: number, y: number) => number;
  exactMy: (x: number, y: number) => number;
  exactNx: (x: number, y: number) => number;
  F: (x: number, y: number) => number;
}

const EXACT_PRESETS: ExactPreset[] = [
  {
    id: "exact-cubic",
    name: "Exact Cubic: (2xy + y²) dx + (x² + 2xy) dy = 0",
    badge: "Exact: M_y = N_x",
    odeLatex: "(2xy + y^2)\\,dx + (x^2 + 2xy)\\,dy = 0",
    isNaturallyExact: true,
    muLatex: "\\mu = 1 \\text{ (already exact)}",
    exactOdeLatex: "(2xy + y^2)\\,dx + (x^2 + 2xy)\\,dy = 0",
    potentialLatex: "F(x,y) = x^2 y + x y^2 = C",
    step1Latex: "\\frac{\\partial M}{\\partial y} = 2x + 2y = \\frac{\\partial N}{\\partial x}",
    step2Latex: "F(x,y) = \\int (2xy + y^2)\\,dx = x^2 y + x y^2 + h(y)",
    step3Latex:
      "\\frac{\\partial F}{\\partial y} = x^2 + 2xy + h'(y) = N \\implies h'(y) = 0",
    insight:
      "The symmetry M_y = N_x guarantees a single-valued scalar potential F(x,y) = x²y + xy². Along every solution curve, dF = M dx + N dy = 0 so trajectories track contour lines orthogonal to ∇F.",
    xRange: [-2.2, 2.2],
    yRange: [-2.2, 2.2],
    contourLevels: [-3, -1.5, -0.5, 0, 0.5, 1.5, 3],
    defaultProbe: [0.9, 0.7],
    rawM: (x, y) => 2 * x * y + y * y,
    rawN: (x, y) => x * x + 2 * x * y,
    rawMy: (x, y) => 2 * x + 2 * y,
    rawNx: (x, y) => 2 * x + 2 * y,
    mu: () => 1,
    exactM: (x, y) => 2 * x * y + y * y,
    exactN: (x, y) => x * x + 2 * x * y,
    exactMy: (x, y) => 2 * x + 2 * y,
    exactNx: (x, y) => 2 * x + 2 * y,
    F: (x, y) => x * x * y + x * y * y,
  },
  {
    id: "exact-trig-exp",
    name: "Exact Exp–Trig: (eˣ sin y + 2x) dx + (eˣ cos y + 2y) dy = 0",
    badge: "Exact: M_y = N_x",
    odeLatex: "(e^x \\sin y + 2x)\\,dx + (e^x \\cos y + 2y)\\,dy = 0",
    isNaturallyExact: true,
    muLatex: "\\mu = 1 \\text{ (already exact)}",
    exactOdeLatex: "(e^x \\sin y + 2x)\\,dx + (e^x \\cos y + 2y)\\,dy = 0",
    potentialLatex: "F(x,y) = e^x \\sin y + x^2 + y^2 = C",
    step1Latex:
      "\\frac{\\partial M}{\\partial y} = e^x\\cos y = \\frac{\\partial N}{\\partial x}",
    step2Latex: "F(x,y) = \\int (e^x\\sin y + 2x)\\,dx = e^x\\sin y + x^2 + h(y)",
    step3Latex:
      "\\frac{\\partial F}{\\partial y} = e^x\\cos y + h'(y) = e^x\\cos y + 2y \\implies h(y) = y^2",
    insight:
      "Integrating M with respect to x misses pure-y terms like y². Differentiating the partial antiderivative with respect to y and matching against N cleanly recovers h'(y) = 2y.",
    xRange: [-2.2, 2.2],
    yRange: [-2.2, 2.2],
    contourLevels: [-1, 0, 1, 2.5, 4.5, 7],
    defaultProbe: [0.5, 0.8],
    rawM: (x, y) => Math.exp(x) * Math.sin(y) + 2 * x,
    rawN: (x, y) => Math.exp(x) * Math.cos(y) + 2 * y,
    rawMy: (x, y) => Math.exp(x) * Math.cos(y),
    rawNx: (x, y) => Math.exp(x) * Math.cos(y),
    mu: () => 1,
    exactM: (x, y) => Math.exp(x) * Math.sin(y) + 2 * x,
    exactN: (x, y) => Math.exp(x) * Math.cos(y) + 2 * y,
    exactMy: (x, y) => Math.exp(x) * Math.cos(y),
    exactNx: (x, y) => Math.exp(x) * Math.cos(y),
    F: (x, y) => Math.exp(x) * Math.sin(y) + x * x + y * y,
  },
  {
    id: "if-mu-x",
    name: "Integrating Factor μ(x) = eˣ: (x²y + 2xy + y³) dx + (x² + 3y²) dy = 0",
    badge: "Non-Exact → μ(x) Rescue",
    odeLatex: "(x^2 y + 2xy + y^3)\\,dx + (x^2 + 3y^2)\\,dy = 0",
    isNaturallyExact: false,
    muLatex: "\\mu(x) = e^{\\int \\frac{M_y - N_x}{N}\\,dx} = e^{\\int 1\\,dx} = e^x",
    exactOdeLatex: "e^x(x^2 y + 2xy + y^3)\\,dx + e^x(x^2 + 3y^2)\\,dy = 0",
    potentialLatex: "F(x,y) = e^x(x^2 y + y^3) = C",
    step1Latex:
      "\\frac{M_y - N_x}{N} = \\frac{(x^2+2x+3y^2) - 2x}{x^2+3y^2} = 1 \\implies \\mu(x) = e^x",
    step2Latex:
      "F(x,y) = \\int e^x(x^2+3y^2)\\,dy = e^x(x^2 y + y^3) + g(x)",
    step3Latex:
      "\\frac{\\partial F}{\\partial x} = e^x(x^2 y + 2xy + y^3) + g'(x) = \\tilde{M} \\implies g'(x)=0",
    insight:
      "Notice M_y − N_x = x² + 3y² ≠ 0 at first! Dividing by N gives 1 (depends purely on x), so multiplying by μ(x) = eˣ kills the curl defect and unlocks the global potential F(x,y) = eˣ(x²y + y³).",
    xRange: [-2.0, 2.0],
    yRange: [-2.0, 2.0],
    contourLevels: [-6, -2.5, -0.7, 0, 0.7, 2.5, 6],
    defaultProbe: [0.6, 0.8],
    rawM: (x, y) => x * x * y + 2 * x * y + y * y * y,
    rawN: (x, y) => x * x + 3 * y * y,
    rawMy: (x, y) => x * x + 2 * x + 3 * y * y,
    rawNx: (x) => 2 * x,
    mu: (x) => Math.exp(x),
    exactM: (x, y) => Math.exp(x) * (x * x * y + 2 * x * y + y * y * y),
    exactN: (x, y) => Math.exp(x) * (x * x + 3 * y * y),
    exactMy: (x, y) => Math.exp(x) * (x * x + 2 * x + 3 * y * y),
    exactNx: (x, y) => Math.exp(x) * (x * x + 2 * x + 3 * y * y),
    F: (x, y) => Math.exp(x) * (x * x * y + y * y * y),
  },
  {
    id: "if-mu-y",
    name: "Integrating Factor μ(y) = y: y dx + (2x − 3y²) dy = 0",
    badge: "Non-Exact → μ(y) Rescue",
    odeLatex: "y\\,dx + (2x - 3y^2)\\,dy = 0",
    isNaturallyExact: false,
    muLatex: "\\mu(y) = e^{\\int \\frac{N_x - M_y}{M}\\,dy} = e^{\\int \\frac{1}{y}\\,dy} = y",
    exactOdeLatex: "y^2\\,dx + (2xy - 3y^3)\\,dy = 0",
    potentialLatex: "F(x,y) = x y^2 - \\tfrac{3}{4} y^4 = C",
    step1Latex:
      "\\frac{N_x - M_y}{M} = \\frac{2 - 1}{y} = \\frac{1}{y} \\implies \\mu(y) = y",
    step2Latex:
      "F(x,y) = \\int y^2\\,dx = x y^2 + h(y)",
    step3Latex:
      "\\frac{\\partial F}{\\partial y} = 2xy + h'(y) = 2xy - 3y^3 \\implies h(y) = -\\tfrac{3}{4} y^4",
    insight:
      "Here (M_y − N_x)/N depends on both x and y, whereas (N_x − M_y)/M = 1/y depends purely on y. Multiplying by μ(y) = y balances ∂(μM)/∂y = 2y = ∂(μN)/∂x while preserving every integral curve.",
    xRange: [-2.2, 2.2],
    yRange: [-2.2, 2.2],
    contourLevels: [-3, -1.2, -0.3, 0, 0.3, 1.2, 3],
    defaultProbe: [1.0, 0.9],
    rawM: (_x, y) => y,
    rawN: (x, y) => 2 * x - 3 * y * y,
    rawMy: () => 1,
    rawNx: () => 2,
    mu: (_x, y) => y,
    exactM: (_x, y) => y * y,
    exactN: (x, y) => 2 * x * y - 3 * y * y * y,
    exactMy: (_x, y) => 2 * y,
    exactNx: (_x, y) => 2 * y,
    F: (x, y) => x * y * y - 0.75 * Math.pow(y, 4),
  },
];

export function ExactOdePotentialLab() {
  const [presetId, setPresetId] = useState<string>("exact-cubic");
  const [applyMu, setApplyMu] = useState<boolean>(true);
  const [showGradientField, setShowGradientField] = useState<boolean>(true);
  const [showTangentField, setShowTangentField] = useState<boolean>(true);
  const [probe, setProbe] = useState<[number, number]>(
    EXACT_PRESETS[0].defaultProbe
  );

  const preset = useMemo(
    () => EXACT_PRESETS.find((p) => p.id === presetId) ?? EXACT_PRESETS[0],
    [presetId]
  );

  const handleSelectPreset = (p: ExactPreset) => {
    setPresetId(p.id);
    setProbe(p.defaultProbe);
    setApplyMu(true);
  };

  const effectivelyExact = preset.isNaturallyExact || applyMu;

  const evalField = useMemo(() => {
    const M = effectivelyExact ? preset.exactM : preset.rawM;
    const N = effectivelyExact ? preset.exactN : preset.rawN;
    const My = effectivelyExact ? preset.exactMy : preset.rawMy;
    const Nx = effectivelyExact ? preset.exactNx : preset.rawNx;
    return { M, N, My, Nx };
  }, [preset, effectivelyExact]);

  const diagnostics = useMemo(() => {
    const [px, py] = probe;
    const mVal = evalField.M(px, py);
    const nVal = evalField.N(px, py);
    const myVal = evalField.My(px, py);
    const nxVal = evalField.Nx(px, py);
    const curlDefect = myVal - nxVal;
    const muVal = preset.mu(px, py);
    const activeC = preset.F(px, py);

    const familyCurves = effectivelyExact
      ? preset.contourLevels.map((lvl) => ({
          level: lvl,
          segments: extractLevelCurveSegments(
            preset.F,
            preset.xRange[0],
            preset.xRange[1],
            preset.yRange[0],
            preset.yRange[1],
            lvl,
            40,
            40
          ),
        }))
      : [];

    const activeCurveSegments = effectivelyExact
      ? extractLevelCurveSegments(
          preset.F,
          preset.xRange[0],
          preset.xRange[1],
          preset.yRange[0],
          preset.yRange[1],
          activeC,
          48,
          48
        )
      : [];

    // Sample arrows over an 8x8 grid
    const [xMin, xMax] = preset.xRange;
    const [yMin, yMax] = preset.yRange;
    const gridArrows: {
      x: number;
      y: number;
      gx: number;
      gy: number;
      tx: number;
      ty: number;
    }[] = [];
    const nGrid = 7;
    for (let i = 0; i < nGrid; i++) {
      const gxPos = xMin + ((i + 0.5) / nGrid) * (xMax - xMin);
      for (let j = 0; j < nGrid; j++) {
        const gyPos = yMin + ((j + 0.5) / nGrid) * (yMax - yMin);
        const m = evalField.M(gxPos, gyPos);
        const n = evalField.N(gxPos, gyPos);
        const mag = Math.hypot(m, n);
        if (mag > 1e-6 && Number.isFinite(mag)) {
          const ux = m / mag;
          const uy = n / mag;
          gridArrows.push({
            x: gxPos,
            y: gyPos,
            gx: ux,
            gy: uy,
            tx: -uy,
            ty: ux,
          });
        }
      }
    }

    const probeMag = Math.hypot(mVal, nVal);
    const probeUnitGrad: [number, number] =
      probeMag > 1e-6 ? [mVal / probeMag, nVal / probeMag] : [0, 0];
    const probeUnitTan: [number, number] =
      probeMag > 1e-6 ? [-nVal / probeMag, mVal / probeMag] : [0, 0];

    return {
      px,
      py,
      mVal,
      nVal,
      myVal,
      nxVal,
      curlDefect,
      muVal,
      activeC,
      familyCurves,
      activeCurveSegments,
      gridArrows,
      probeUnitGrad,
      probeUnitTan,
    };
  }, [preset, probe, effectivelyExact, evalField]);

  return (
    <section
      id="exact-ode-potential-explorer"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-6 space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
        <div className="space-y-1">
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Laboratory 4.1.3.1 • Potential Surfaces, Curl Test &amp; Integrating Factors
          </span>
          <h2 className="font-math-serif text-2xl font-semibold text-[var(--text-primary)]">
            Exact Differential Equations &amp; Integrating Factor Explorer
          </h2>
          <p className="text-sm font-math-serif text-[var(--text-secondary)]">
            Click anywhere in the <KaTeXMath math="(x, y)" /> plane to pin an initial condition{" "}
            <KaTeXMath math="(x_0, y_0)" />, inspect the exactness curl test{" "}
            <KaTeXMath math="M_y - N_x" />, and see how integrating factor{" "}
            <KaTeXMath math="\mu" /> turns a twisted 1-form into conservative potential contours{" "}
            <KaTeXMath math="F(x,y) = C" />.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          {!preset.isNaturallyExact && (
            <button
              type="button"
              aria-pressed={applyMu}
              onClick={() => setApplyMu((v) => !v)}
              className={`px-3 py-1.5 text-xs font-tabular-mono border transition-colors ${
                applyMu
                  ? "border-[var(--math-ink-y)] bg-[#96B898]/15 text-[var(--math-ink-y)]"
                  : "border-[var(--math-ink-upper)] bg-[#B95869]/15 text-[var(--math-ink-upper)]"
              }`}
            >
              {applyMu ? "Integrating Factor μ: APPLIED" : "Raw Non-Exact Form (μ = 1)"}
            </button>
          )}
          <button
            type="button"
            aria-pressed={showGradientField}
            onClick={() => setShowGradientField((v) => !v)}
            className={`px-3 py-1.5 text-xs font-tabular-mono border transition-colors ${
              showGradientField
                ? "border-[var(--math-ink-y)] bg-[#96B898]/15 text-[var(--math-ink-y)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)]"
            }`}
          >
            ∇F = ⟨M, N⟩ Vectors
          </button>
          <button
            type="button"
            aria-pressed={showTangentField}
            onClick={() => setShowTangentField((v) => !v)}
            className={`px-3 py-1.5 text-xs font-tabular-mono border transition-colors ${
              showTangentField
                ? "border-[var(--math-ink-x)] bg-[#8D9FCE]/15 text-[var(--math-ink-x)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)]"
            }`}
          >
            Tangent Field ⟨−N, M⟩
          </button>
        </div>
      </div>

      {/* Presets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {EXACT_PRESETS.map((p) => {
          const selected = presetId === p.id;
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={selected}
              onClick={() => handleSelectPreset(p)}
              className={`p-3 border text-left transition-colors ${
                selected
                  ? "border-[var(--math-ink-z)] bg-[var(--bg-canvas)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 hover:border-[var(--border-strong)]"
              }`}
            >
              <span className="text-[11px] font-tabular-mono text-[var(--math-ink-z)] font-semibold block mb-1">
                {p.badge}
              </span>
              <div className="text-xs font-math-serif text-[var(--text-primary)] leading-snug">
                {p.name}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active ODE & Potential Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-6 p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto space-y-1.5">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
            {effectivelyExact
              ? "Active Exact Differential Form"
              : "Original Non-Exact Form (Before Multiplying by μ)"}
          </span>
          <KaTeXMath
            math={effectivelyExact ? preset.exactOdeLatex : preset.odeLatex}
            block
          />
        </div>

        <div className="lg:col-span-6 p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto space-y-1.5">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
            {preset.isNaturallyExact
              ? "Scalar Potential Family F(x, y) = C"
              : "Integrating Factor & Recovered Potential"}
          </span>
          <KaTeXMath
            math={
              preset.isNaturallyExact
                ? preset.potentialLatex
                : `${preset.muLatex}, \\qquad ${preset.potentialLatex}`
            }
            block
          />
        </div>
      </div>

      {/* Main Canvas & Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between text-xs font-tabular-mono text-[var(--text-muted)]">
            <span className="flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-[var(--math-ink-z)]" aria-hidden="true" />
              Potential Contours F(x,y) = C &amp; Orthogonality (∇F ⊥ Tangent)
            </span>
            <span>Click canvas to move (x₀, y₀)</span>
          </div>

          <SvgCoordinatePlane2D
            xRange={preset.xRange}
            yRange={preset.yRange}
            width={520}
            height={420}
            padding={38}
            xLabel="x"
            yLabel="y"
            ariaLabel={`Exact ODE contour and vector field plane for ${preset.name}`}
            onSelectPoint={(x, y) => setProbe([x, y])}
            className="w-full h-[380px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] cursor-crosshair select-none"
          >
            {({ toSvgX, toSvgY }) => (
              <g>
                {/* Background family of level curves */}
                {effectivelyExact &&
                  diagnostics.familyCurves.map((grp) =>
                    grp.segments.map((seg, idx) => (
                      <line
                        key={`fam-${grp.level}-${idx}`}
                        x1={toSvgX(seg.x1)}
                        y1={toSvgY(seg.y1)}
                        x2={toSvgX(seg.x2)}
                        y2={toSvgY(seg.y2)}
                        stroke="#029091"
                        strokeOpacity={0.45}
                        strokeWidth={1.35}
                      />
                    ))
                  )}

                {/* Tangent Field <-N, M> & Gradient Field <M, N> */}
                {diagnostics.gridArrows.map((a, idx) => {
                  const cx = toSvgX(a.x);
                  const cy = toSvgY(a.y);
                  const len = 14;
                  // SVG y is inverted relative to world y
                  const gdx = a.gx * len;
                  const gdy = -a.gy * len;
                  const tdx = a.tx * len * 0.85;
                  const tdy = -a.ty * len * 0.85;
                  return (
                    <g key={`vec-${idx}`}>
                      {showTangentField && (
                        <line
                          x1={cx - tdx * 0.5}
                          y1={cy - tdy * 0.5}
                          x2={cx + tdx * 0.5}
                          y2={cy + tdy * 0.5}
                          stroke="#8D9FCE"
                          strokeWidth={1.3}
                          strokeOpacity={0.75}
                          strokeLinecap="round"
                        />
                      )}
                      {showGradientField && (
                        <g>
                          <line
                            x1={cx}
                            y1={cy}
                            x2={cx + gdx}
                            y2={cy + gdy}
                            stroke="#96B898"
                            strokeWidth={1.35}
                            strokeOpacity={0.8}
                            strokeLinecap="round"
                          />
                          <circle
                            cx={cx + gdx}
                            cy={cy + gdy}
                            r={1.6}
                            fill="#96B898"
                            fillOpacity={0.85}
                          />
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Active Solution Contour F(x, y) = F(x0, y0) */}
                {effectivelyExact &&
                  diagnostics.activeCurveSegments.map((seg, idx) => (
                    <line
                      key={`act-${idx}`}
                      x1={toSvgX(seg.x1)}
                      y1={toSvgY(seg.y1)}
                      x2={toSvgX(seg.x2)}
                      y2={toSvgY(seg.y2)}
                      stroke="#D35323"
                      strokeWidth={2.7}
                      strokeLinecap="round"
                    />
                  ))}

                {/* Prominent Orthogonality Frame at Probe */}
                {(() => {
                  const pxSvg = toSvgX(diagnostics.px);
                  const pySvg = toSvgY(diagnostics.py);
                  const [gx, gy] = diagnostics.probeUnitGrad;
                  const [tx, ty] = diagnostics.probeUnitTan;
                  const probeLen = 32;
                  return (
                    <g>
                      {showGradientField && (gx !== 0 || gy !== 0) && (
                        <line
                          x1={pxSvg}
                          y1={pySvg}
                          x2={pxSvg + gx * probeLen}
                          y2={pySvg - gy * probeLen}
                          stroke="#96B898"
                          strokeWidth={2.6}
                          strokeLinecap="round"
                        />
                      )}
                      {showTangentField && (tx !== 0 || ty !== 0) && (
                        <line
                          x1={pxSvg - tx * probeLen * 0.7}
                          y1={pySvg + ty * probeLen * 0.7}
                          x2={pxSvg + tx * probeLen * 0.7}
                          y2={pySvg - ty * probeLen * 0.7}
                          stroke="#8D9FCE"
                          strokeWidth={2.4}
                          strokeLinecap="round"
                        />
                      )}
                      <circle
                        cx={pxSvg}
                        cy={pySvg}
                        r={6}
                        fill="#D35323"
                        stroke="#FFFBE4"
                        strokeWidth={1.8}
                      />
                    </g>
                  );
                })()}
              </g>
            )}
          </SvgCoordinatePlane2D>

          {/* Legend */}
          <div className="flex flex-wrap gap-4 text-xs font-tabular-mono text-[var(--text-secondary)]">
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-0.5 bg-[#D35323]" />
              Active Solution F(x,y) = C
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-0.5 bg-[#029091]" />
              Level Family F(x,y) = C_k
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-0.5 bg-[#96B898]" />
              Normal Gradient ∇F = ⟨M, N⟩
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-0.5 bg-[#8D9FCE]" />
              Integral Tangent ⟨−N, M⟩
            </span>
          </div>
        </div>

        {/* Right Column: Diagnostics & Sliders */}
        <div className="lg:col-span-5 space-y-4">
          {/* Exactness Status Card */}
          <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-tabular-mono font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
                <Crosshair className="w-3.5 h-3.5 text-[var(--math-ink-sweep)]" aria-hidden="true" />
                Live Exactness Probe at (x₀, y₀)
              </span>
              {Math.abs(diagnostics.curlDefect) < 1e-6 ? (
                <span className="px-2 py-0.5 text-[11px] font-tabular-mono border border-[var(--math-ink-y)] bg-[#96B898]/15 text-[var(--math-ink-y)] flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                  EXACT (Curl = 0)
                </span>
              ) : (
                <span className="px-2 py-0.5 text-[11px] font-tabular-mono border border-[var(--math-ink-upper)] bg-[#B95869]/15 text-[var(--math-ink-upper)] flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" aria-hidden="true" />
                  NON-EXACT (Curl ≠ 0)
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs font-tabular-mono">
              <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                <span className="text-[var(--text-muted)] block">Probe (x₀, y₀)</span>
                <span className="text-[var(--math-ink-sweep)] font-semibold">
                  ({diagnostics.px.toFixed(2)}, {diagnostics.py.toFixed(2)})
                </span>
              </div>
              <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                <span className="text-[var(--text-muted)] block">Level Constant C</span>
                <span className="text-[var(--math-ink-z)] font-semibold">
                  {effectivelyExact ? diagnostics.activeC.toFixed(3) : "No global F"}
                </span>
              </div>
              <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                <span className="text-[var(--text-muted)] block">
                  {effectivelyExact ? "(μM)_y vs (μN)_x" : "M_y vs N_x"}
                </span>
                <span className="text-[var(--text-primary)] font-semibold">
                  {diagnostics.myVal.toFixed(3)} vs {diagnostics.nxVal.toFixed(3)}
                </span>
              </div>
              <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                <span className="text-[var(--text-muted)] block">Curl Defect Δ</span>
                <span
                  className={
                    Math.abs(diagnostics.curlDefect) < 1e-6
                      ? "text-[var(--math-ink-y)] font-semibold"
                      : "text-[var(--math-ink-upper)] font-semibold"
                  }
                >
                  {diagnostics.curlDefect.toFixed(4)}
                </span>
              </div>
            </div>

            {/* Sliders for x0, y0 */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-tabular-mono">
                  <label htmlFor="exact-x0-slider" className="text-[var(--math-ink-x)]">
                    x₀
                  </label>
                  <span>{diagnostics.px.toFixed(2)}</span>
                </div>
                <input
                  id="exact-x0-slider"
                  type="range"
                  min={preset.xRange[0]}
                  max={preset.xRange[1]}
                  step={0.05}
                  value={diagnostics.px}
                  onChange={(e) => setProbe([parseFloat(e.target.value), diagnostics.py])}
                  className="w-full accent-[#8D9FCE]"
                />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-tabular-mono">
                  <label htmlFor="exact-y0-slider" className="text-[var(--math-ink-y)]">
                    y₀
                  </label>
                  <span>{diagnostics.py.toFixed(2)}</span>
                </div>
                <input
                  id="exact-y0-slider"
                  type="range"
                  min={preset.yRange[0]}
                  max={preset.yRange[1]}
                  step={0.05}
                  value={diagnostics.py}
                  onChange={(e) => setProbe([diagnostics.px, parseFloat(e.target.value)])}
                  className="w-full accent-[#96B898]"
                />
              </div>
            </div>
          </div>

          {/* Step-by-Step Potential Reconstruction */}
          <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2.5">
            <span className="text-xs font-tabular-mono font-semibold text-[var(--math-ink-cage)] flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              Step-by-Step Potential Reconstruction
            </span>
            <div className="space-y-2 text-xs overflow-x-auto">
              <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                <span className="text-[11px] font-tabular-mono text-[var(--text-muted)] block mb-1">
                  1. {preset.isNaturallyExact ? "Exactness Test" : "Integrating Factor Check"}
                </span>
                <KaTeXMath math={preset.step1Latex} />
              </div>
              <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                <span className="text-[11px] font-tabular-mono text-[var(--text-muted)] block mb-1">
                  2. Partial Integration
                </span>
                <KaTeXMath math={preset.step2Latex} />
              </div>
              <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                <span className="text-[11px] font-tabular-mono text-[var(--text-muted)] block mb-1">
                  3. Match Complementary Partial Derivative
                </span>
                <KaTeXMath math={preset.step3Latex} />
              </div>
            </div>
          </div>

          {/* Insight */}
          <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
            <p className="text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
              {preset.insight}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
