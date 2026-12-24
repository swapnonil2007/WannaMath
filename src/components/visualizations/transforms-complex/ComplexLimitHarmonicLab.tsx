"use client";

import React, { useMemo, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import {
  SvgCoordinatePlane2D,
  extractLevelCurveSegments,
} from "@/components/visualizations/primitives/core2d";
import { getAdaptiveAccentInk } from "@/lib/accentInk";

interface Cplx {
  re: number;
  im: number;
}

const cAdd = (a: Cplx, b: Cplx): Cplx => ({ re: a.re + b.re, im: a.im + b.im });
const cSub = (a: Cplx, b: Cplx): Cplx => ({ re: a.re - b.re, im: a.im - b.im });
const cMul = (a: Cplx, b: Cplx): Cplx => ({
  re: a.re * b.re - a.im * b.im,
  im: a.re * b.im + a.im * b.re,
});
const cDiv = (a: Cplx, b: Cplx): Cplx => {
  const d = Math.max(1e-10, b.re * b.re + b.im * b.im);
  return { re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d };
};

function cFormat(z: Cplx, digits = 3): string {
  const r = Math.abs(z.re) < 1e-6 ? 0 : z.re;
  const i = Math.abs(z.im) < 1e-6 ? 0 : z.im;
  if (i === 0) return r.toFixed(digits);
  if (r === 0) return `${i.toFixed(digits)}i`;
  return `${r.toFixed(digits)} ${i < 0 ? "-" : "+"} ${Math.abs(i).toFixed(digits)}i`;
}

interface LimitPreset {
  id: string;
  label: string;
  formulaLatex: string;
  mode: "quotient" | "direct-limit";
  defaultZ0: Cplx;
  evalFn: (z: Cplx) => Cplx;
  verdict: string;
  analyticAtOrigin: boolean;
  note: string;
}

const LIMIT_PRESETS: LimitPreset[] = [
  {
    id: "z2-analytic",
    label: "f(z) = z² [Analytic Everywhere]",
    formulaLatex: "f(z) = z^2 \\implies f'(z_0) = 2z_0",
    mode: "quotient",
    defaultZ0: { re: 0.7, im: 0.5 },
    evalFn: (z) => cMul(z, z),
    verdict: "Differentiable & Analytic Everywhere (All angles θ converge to 2z₀)",
    analyticAtOrigin: true,
    note: "Every approach angle θ produces the exact same limit point 2z₀ — Cauchy–Riemann holds across all of ℂ.",
  },
  {
    id: "abs2-point-only",
    label: "f(z) = |z|² [Diff. at 0 Only!]",
    formulaLatex: "f(z) = |z|^2 = x^2 + y^2, \\quad \\frac{f(z_0+\\Delta z)-f(z_0)}{\\Delta z} \\to z_0\\,e^{-2i\\theta} + \\bar{z}_0",
    mode: "quotient",
    defaultZ0: { re: 0.7, im: 0.5 },
    evalFn: (z) => ({ re: z.re * z.re + z.im * z.im, im: 0 }),
    verdict: "Differentiable ONLY at z₀ = 0, Nowhere Analytic!",
    analyticAtOrigin: false,
    note: "At z₀ ≠ 0, rotating approach angle θ sweeps the quotient around a circle of radius |z₀|! Even at z₀ = 0, failing open-disk differentiability makes |z|² nowhere analytic.",
  },
  {
    id: "zbar-nowhere",
    label: "f(z) = z̄ [Nowhere Differentiable]",
    formulaLatex: "f(z) = \\bar{z} \\implies \\frac{\\Delta \\bar{z}}{\\Delta z} = e^{-2i\\theta}",
    mode: "quotient",
    defaultZ0: { re: 0.0, im: 0.0 },
    evalFn: (z) => ({ re: z.re, im: -z.im }),
    verdict: "Continuous Everywhere, Differentiable Nowhere (Sweeps Unit Circle)",
    analyticAtOrigin: false,
    note: "Whether approaching along real axis (ratio = +1) or imaginary axis (ratio = −1), Cauchy–Riemann uₓ = 1 ≠ −1 = vᵧ fails identically everywhere.",
  },
  {
    id: "zbar-over-z",
    label: "f(z) = z̄ / z [No Limit at 0]",
    formulaLatex: "f(r e^{i\\theta}) = \\frac{r e^{-i\\theta}}{r e^{i\\theta}} = e^{-2i\\theta}",
    mode: "direct-limit",
    defaultZ0: { re: 0.0, im: 0.0 },
    evalFn: (z) => cDiv({ re: z.re, im: -z.im }, z),
    verdict: "Limit Fails at z₀ = 0 (Value Jumps with Approach Angle θ)",
    analyticAtOrigin: false,
    note: "Even along straight rays approaching z₀ = 0, f(z) equals +1 on real axis, −1 on imaginary axis, and −i along y = x.",
  },
];

interface HarmonicPreset {
  id: string;
  label: string;
  uLatex: string;
  vLatex: string;
  fLatex: string;
  milneSteps: string;
  isHarmonic: boolean;
  uFn: (x: number, y: number) => number;
  vFn: (x: number, y: number) => number;
  uLevels: number[];
  vLevels: number[];
  note: string;
}

const HARMONIC_PRESETS: HarmonicPreset[] = [
  {
    id: "quad-harm",
    label: "u(x,y) = x² − y²",
    uLatex: "u(x,y) = x^2 - y^2",
    vLatex: "v(x,y) = 2xy + C",
    fLatex: "f(z) = z^2 + iC",
    milneSteps: "u_x = 2x,\\; u_y = -2y \\implies f'(z) = 2z - i(0) = 2z \\implies f(z) = z^2 + iC",
    isHarmonic: true,
    uFn: (x, y) => x * x - y * y,
    vFn: (x, y) => 2 * x * y,
    uLevels: [-2.0, -1.0, 0.0, 1.0, 2.0],
    vLevels: [-2.0, -1.0, 0.0, 1.0, 2.0],
    note: "Equipotential hyperbolas x² − y² = c intersect conjugate streamlines 2xy = k cleanly at 90° everywhere except z = 0.",
  },
  {
    id: "exp-harm",
    label: "u(x,y) = eˣ cos(y)",
    uLatex: "u(x,y) = e^x\\cos y",
    vLatex: "v(x,y) = e^x\\sin y + C",
    fLatex: "f(z) = e^z + iC",
    milneSteps: "u_x = e^x\\cos y,\\; u_y = -e^x\\sin y \\implies f'(z) = e^z - i(0) = e^z \\implies f(z) = e^z + iC",
    isHarmonic: true,
    uFn: (x, y) => Math.exp(x) * Math.cos(y),
    vFn: (x, y) => Math.exp(x) * Math.sin(y),
    uLevels: [-1.5, -0.5, 0.5, 1.5, 3.0],
    vLevels: [-1.5, -0.5, 0.0, 0.5, 1.5],
    note: "Laplacian u_xx + u_yy = eˣcos(y) − eˣcos(y) = 0; Milne–Thomson directly recovers eᶻ.",
  },
  {
    id: "cubic-harm",
    label: "u(x,y) = x³ − 3xy²",
    uLatex: "u(x,y) = x^3 - 3xy^2",
    vLatex: "v(x,y) = 3x^2 y - y^3 + C",
    fLatex: "f(z) = z^3 + iC",
    milneSteps: "u_x = 3(x^2-y^2),\\; u_y = -6xy \\implies f'(z) = 3z^2 \\implies f(z) = z^3 + iC",
    isHarmonic: true,
    uFn: (x, y) => x ** 3 - 3 * x * y * y,
    vFn: (x, y) => 3 * x * x * y - y ** 3,
    uLevels: [-2.5, -1.0, 0.0, 1.0, 2.5],
    vLevels: [-2.5, -1.0, 0.0, 1.0, 2.5],
    note: "Sixfold symmetric streamlines and equipotentials meeting at 90° everywhere away from origin critical point.",
  },
  {
    id: "nonharm",
    label: "u(x,y) = x² + y² [Non-Harmonic Trap]",
    uLatex: "u(x,y) = x^2 + y^2",
    vLatex: "\\text{None (}\\nabla^2 u = 4 \\neq 0\\text{)}",
    fLatex: "\\text{No analytic } f(z) = x^2 + y^2 + iv",
    milneSteps: "u_{xx} + u_{yy} = 2 + 2 = 4 \\neq 0 \\implies \\text{Fails Laplace's equation!}",
    isHarmonic: false,
    uFn: (x, y) => x * x + y * y,
    vFn: () => NaN,
    uLevels: [0.4, 1.0, 2.0, 3.2],
    vLevels: [],
    note: "Concentric circles u = x² + y² = c violate ∇²u = 0, so no harmonic conjugate v(x, y) can possibly exist.",
  },
];

/**
 * Interactive Complex Limits, Differentiability vs. Analyticity & Harmonic Conjugate Lab (5.1.2 Lab 1).
 * Tab 1 inspects directional ray limits and difference quotients across θ ∈ [0, 2π);
 * Tab 2 tests ∇²u = 0, orthogonal equipotential/streamline families, and Milne–Thomson reconstruction.
 */
export function ComplexLimitHarmonicLab() {
  const [tab, setTab] = useState<"limit" | "harmonic">("limit");

  // Tab 1 state
  const [limitId, setLimitId] = useState<string>(LIMIT_PRESETS[1].id);
  const [z0, setZ0] = useState<Cplx>(LIMIT_PRESETS[1].defaultZ0);
  const [thetaDeg, setThetaDeg] = useState<number>(35);
  const [radiusR, setRadiusR] = useState<number>(0.25);

  // Tab 2 state
  const [harmId, setHarmId] = useState<string>(HARMONIC_PRESETS[0].id);
  const [probeXY, setProbeXY] = useState<[number, number]>([1.0, 0.7]);

  const limitPreset = LIMIT_PRESETS.find((p) => p.id === limitId) ?? LIMIT_PRESETS[0];
  const harmPreset = HARMONIC_PRESETS.find((p) => p.id === harmId) ?? HARMONIC_PRESETS[0];

  const limitProbe = useMemo(() => {
    const thRad = (thetaDeg * Math.PI) / 180;
    const dz: Cplx = { re: radiusR * Math.cos(thRad), im: radiusR * Math.sin(thRad) };
    const zProbe = cAdd(z0, dz);
    const activeOut =
      limitPreset.mode === "direct-limit"
        ? limitPreset.evalFn(zProbe)
        : cDiv(cSub(limitPreset.evalFn(zProbe), limitPreset.evalFn(z0)), dz);

    const locus = Array.from({ length: 73 }, (_, i) => {
      const a = (i / 72) * 2 * Math.PI;
      const step: Cplx = { re: radiusR * Math.cos(a), im: radiusR * Math.sin(a) };
      const zp = cAdd(z0, step);
      return limitPreset.mode === "direct-limit"
        ? limitPreset.evalFn(zp)
        : cDiv(cSub(limitPreset.evalFn(zp), limitPreset.evalFn(z0)), step);
    });

    return { zProbe, activeOut, locus };
  }, [limitPreset, radiusR, thetaDeg, z0]);

  const harmonicData = useMemo(() => {
    const uSegs = harmPreset.uLevels.flatMap((lvl) =>
      extractLevelCurveSegments(harmPreset.uFn, -2.0, 2.0, -2.0, 2.0, lvl, 30, 30)
    );
    const vSegs = harmPreset.isHarmonic
      ? harmPreset.vLevels.flatMap((lvl) =>
          extractLevelCurveSegments(harmPreset.vFn, -2.0, 2.0, -2.0, 2.0, lvl, 30, 30)
        )
      : [];

    const [px, py] = probeXY;
    const h = 1e-4;
    const ux = (harmPreset.uFn(px + h, py) - harmPreset.uFn(px - h, py)) / (2 * h);
    const uy = (harmPreset.uFn(px, py + h) - harmPreset.uFn(px, py - h)) / (2 * h);
    const uxx = (harmPreset.uFn(px + h, py) - 2 * harmPreset.uFn(px, py) + harmPreset.uFn(px - h, py)) / (h * h);
    const uyy = (harmPreset.uFn(px, py + h) - 2 * harmPreset.uFn(px, py) + harmPreset.uFn(px, py - h)) / (h * h);
    const laplacian = uxx + uyy;

    let vx = NaN;
    let vy = NaN;
    let dotGrad = NaN;
    if (harmPreset.isHarmonic) {
      vx = (harmPreset.vFn(px + h, py) - harmPreset.vFn(px - h, py)) / (2 * h);
      vy = (harmPreset.vFn(px, py + h) - harmPreset.vFn(px, py - h)) / (2 * h);
      dotGrad = ux * vx + uy * vy;
    }

    return { uSegs, vSegs, ux, uy, vx, vy, laplacian, dotGrad };
  }, [harmPreset, probeXY]);

  return (
    <section
      id="complex-limit-harmonic"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] overflow-hidden"
    >
      {/* Header & Tabs */}
      <div className="p-5 border-b border-[var(--border-subtle)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-lower)] block">
              Complex Differentiability &amp; Harmonic Conjugates • Lab 5.1.2A
            </span>
            <h2 className="font-math-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
              Directional Complex Limits, Analyticity &amp; Milne–Thomson Lab
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ["limit", "1. Directional Limit & Differentiability"],
                ["harmonic", "2. Harmonic Conjugates & ∇²u = 0"],
              ] as const
            ).map(([t, lbl]) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                aria-pressed={tab === t}
                className={`px-3 py-1.5 text-xs font-tabular-mono border ${
                  tab === t
                    ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)]"
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {tab === "limit" ? (
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              {LIMIT_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setLimitId(p.id);
                    setZ0(p.defaultZ0);
                  }}
                  aria-pressed={p.id === limitId}
                  className={`px-3 py-1.5 text-xs font-tabular-mono border ${
                    p.id === limitId
                      ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                      : "border-[var(--border-subtle)] bg-[var(--bg-panel-elevated)] text-[var(--text-secondary)]"
                  }`}
                >
                  {p.label}
                </button>
              ))}
              {limitPreset.mode === "quotient" && (
                <button
                  type="button"
                  onClick={() => setZ0({ re: 0, im: 0 })}
                  className="px-3 py-1.5 text-xs font-tabular-mono border border-[var(--math-ink-sweep)] bg-[var(--bg-canvas)] text-[var(--math-ink-sweep)] font-semibold"
                >
                  Snap z₀ → 0
                </button>
              )}
            </div>
            <p className="text-xs font-math-serif text-[var(--text-secondary)]">
              {limitPreset.note}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              {HARMONIC_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setHarmId(p.id)}
                  aria-pressed={p.id === harmId}
                  className={`px-3 py-1.5 text-xs font-tabular-mono border ${
                    p.id === harmId
                      ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                      : "border-[var(--border-subtle)] bg-[var(--bg-panel-elevated)] text-[var(--text-secondary)]"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <p className="text-xs font-math-serif text-[var(--text-secondary)]">
              {harmPreset.note}
            </p>
          </div>
        )}
      </div>

      {tab === "limit" ? (
        <div className="p-5 space-y-5 bg-[var(--bg-canvas)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 [&>*]:min-w-0">
            {/* Left: Input z-plane approach ray */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-tabular-mono">
                <span className="text-[var(--math-ink-x)]">
                  z-Plane Approach z = z₀ + r e^(iθ) {limitPreset.mode === "quotient" ? "(Click to move z₀)" : ""}
                </span>
                <span className="text-[var(--text-muted)]">z₀ = {cFormat(z0, 2)}</span>
              </div>
              <SvgCoordinatePlane2D
                xRange={[-1.8, 1.8]}
                yRange={[-1.8, 1.8]}
                xLabel="Re(z)"
                yLabel="Im(z)"
                height={265}
                ariaLabel="Approach circle and directional ray around z0 in the complex z-plane"
                onSelectPoint={
                  limitPreset.mode === "quotient"
                    ? (wx, wy) => setZ0({ re: Math.round(wx * 10) / 10, im: Math.round(wy * 10) / 10 })
                    : undefined
                }
              >
                {({ toSvgX, toSvgY }) => (
                  <g>
                    <circle
                      cx={toSvgX(z0.re)}
                      cy={toSvgY(z0.im)}
                      r={Math.abs(toSvgX(z0.re + radiusR) - toSvgX(z0.re))}
                      fill="none"
                      stroke="#8D9FCE"
                      strokeWidth={1.3}
                      strokeDasharray="3 3"
                    />
                    <line
                      x1={toSvgX(z0.re)}
                      y1={toSvgY(z0.im)}
                      x2={toSvgX(limitProbe.zProbe.re)}
                      y2={toSvgY(limitProbe.zProbe.im)}
                      stroke="#D35323"
                      strokeWidth={2.2}
                    />
                    <circle cx={toSvgX(z0.re)} cy={toSvgY(z0.im)} r={5} fill="#029091" stroke="#1E1F22" strokeWidth={1.4} />
                    <circle
                      cx={toSvgX(limitProbe.zProbe.re)}
                      cy={toSvgY(limitProbe.zProbe.im)}
                      r={4.5}
                      fill="#D35323"
                    />
                  </g>
                )}
              </SvgCoordinatePlane2D>
            </div>

            {/* Right: Output quotient / limit locus across all angles */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-tabular-mono">
                <span className="text-[var(--math-ink-lower)]">
                  {limitPreset.mode === "direct-limit"
                    ? "Limit Locus f(z₀ + r e^(iθ)) across θ ∈ [0, 2π)"
                    : "Quotient Locus Δf / Δz across θ ∈ [0, 2π)"}
                </span>
                <span className="text-[var(--text-primary)] font-semibold">
                  {cFormat(limitProbe.activeOut, 3)}
                </span>
              </div>
              <SvgCoordinatePlane2D
                xRange={[-2.5, 2.5]}
                yRange={[-2.5, 2.5]}
                xLabel="Re"
                yLabel="Im"
                height={265}
                ariaLabel="Locus of difference quotient or complex limit values across all approach angles"
              >
                {({ toSvgX, toSvgY }) => {
                  const clamp = (v: number) => Math.max(-2.4, Math.min(2.4, v));
                  const pts = limitProbe.locus
                    .map((w) => `${toSvgX(clamp(w.re))},${toSvgY(clamp(w.im))}`)
                    .join(" ");
                  return (
                    <g>
                      <polyline fill="none" stroke="#D5658B" strokeWidth={2.2} points={pts} />
                      <circle
                        cx={toSvgX(clamp(limitProbe.activeOut.re))}
                        cy={toSvgY(clamp(limitProbe.activeOut.im))}
                        r={5.5}
                        fill="var(--math-plot-diff)"
                        stroke="#1E1F22"
                        strokeWidth={1.5}
                      />
                    </g>
                  );
                }}
              </SvgCoordinatePlane2D>
            </div>
          </div>

          {/* Sliders & Verdict */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-6 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
              <div>
                <div className="flex justify-between text-xs font-tabular-mono mb-1">
                  <label htmlFor="complex-limit-theta">Approach Angle θ</label>
                  <span>{thetaDeg}°</span>
                </div>
                <input
                  id="complex-limit-theta"
                  type="range"
                  min={0}
                  max={360}
                  step={5}
                  value={thetaDeg}
                  onChange={(e) => setThetaDeg(Number(e.target.value))}
                  className="w-full accent-[#D35323]"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-tabular-mono mb-1">
                  <label htmlFor="complex-limit-r">Step Radius r</label>
                  <span>{radiusR.toFixed(2)}</span>
                </div>
                <input
                  id="complex-limit-r"
                  type="range"
                  min={0.02}
                  max={0.8}
                  step={0.02}
                  value={radiusR}
                  onChange={(e) => setRadiusR(Number(e.target.value))}
                  className="w-full accent-[#8D9FCE]"
                />
              </div>
            </div>

            <div className="md:col-span-6 min-w-0 p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-1.5">
              <div
                className="text-xs font-tabular-mono font-semibold"
                style={{
                  color: getAdaptiveAccentInk(
                    limitPreset.analyticAtOrigin ||
                      (limitPreset.id === "abs2-point-only" && Math.hypot(z0.re, z0.im) < 1e-4)
                      ? "#029091"
                      : "#B95869"
                  ),
                }}
              >
                {limitPreset.id === "abs2-point-only" && Math.hypot(z0.re, z0.im) < 1e-4
                  ? "At z₀ = 0, quotient collapses to 0 — yet f fails C–R on every open disk!"
                  : limitPreset.verdict}
              </div>
              <div className="overflow-x-auto min-w-0">
                <KaTeXMath math={limitPreset.formulaLatex} block />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 min-w-0 p-5 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-3">
            <div className="flex justify-between text-xs font-tabular-mono">
              <span className="text-[var(--math-ink-x)]">Equipotentials u = c</span>
              <span className="text-[var(--math-ink-lower)]">Harmonic Conjugates v = k</span>
            </div>

            <SvgCoordinatePlane2D
              xRange={[-2.0, 2.0]}
              yRange={[-2.0, 2.0]}
              xLabel="x"
              yLabel="y"
              height={295}
              ariaLabel="Orthogonal harmonic level curves u(x,y) = c and harmonic conjugate streamlines v(x,y) = k"
              onSelectPoint={(wx, wy) =>
                setProbeXY([Math.round(wx * 20) / 20, Math.round(wy * 20) / 20])
              }
            >
              {({ toSvgX, toSvgY }) => (
                <g>
                  {harmonicData.uSegs.map((seg, i) => (
                    <line
                      key={`u-${i}`}
                      x1={toSvgX(seg.x1)}
                      y1={toSvgY(seg.y1)}
                      x2={toSvgX(seg.x2)}
                      y2={toSvgY(seg.y2)}
                      stroke="#8D9FCE"
                      strokeWidth={1.8}
                    />
                  ))}
                  {harmonicData.vSegs.map((seg, i) => (
                    <line
                      key={`v-${i}`}
                      x1={toSvgX(seg.x1)}
                      y1={toSvgY(seg.y1)}
                      x2={toSvgX(seg.x2)}
                      y2={toSvgY(seg.y2)}
                      stroke="#D5658B"
                      strokeWidth={1.8}
                      strokeDasharray="4 2"
                    />
                  ))}
                  <circle
                    cx={toSvgX(probeXY[0])}
                    cy={toSvgY(probeXY[1])}
                    r={5}
                    fill="var(--math-plot-diff)"
                    stroke="#1E1F22"
                    strokeWidth={1.5}
                  />
                </g>
              )}
            </SvgCoordinatePlane2D>
          </div>

          <div className="lg:col-span-6 min-w-0 p-5 space-y-4 bg-[var(--bg-panel)]">
            <div className="p-3.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] space-y-2">
              <div className="flex justify-between text-xs font-tabular-mono">
                <span className="text-[var(--text-muted)]">
                  Probe Point (x, y) = ({probeXY[0].toFixed(2)}, {probeXY[1].toFixed(2)})
                </span>
                <span
                  className="font-semibold"
                  style={{
                    color: getAdaptiveAccentInk(
                      Math.abs(harmonicData.laplacian) < 1e-2 ? "#029091" : "#B95869"
                    ),
                  }}
                >
                  ∇²u = {harmonicData.laplacian.toFixed(3)}{" "}
                  {Math.abs(harmonicData.laplacian) < 1e-2 ? "(Harmonic!)" : "(Non-Harmonic!)"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-tabular-mono">
                <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                  u_x = {harmonicData.ux.toFixed(3)} vs v_y ={" "}
                  {Number.isFinite(harmonicData.vy) ? harmonicData.vy.toFixed(3) : "—"}
                </div>
                <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                  u_y = {harmonicData.uy.toFixed(3)} vs −v_x ={" "}
                  {Number.isFinite(harmonicData.vx) ? (-harmonicData.vx).toFixed(3) : "—"}
                </div>
              </div>

              {Number.isFinite(harmonicData.dotGrad) && (
                <div className="text-xs font-tabular-mono text-[var(--math-ink-z)]">
                  ∇u · ∇v = {harmonicData.dotGrad.toFixed(5)} (Exact Orthogonal Intersection 90°)
                </div>
              )}
            </div>

            <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2 overflow-x-auto min-w-0">
              <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-lower)] block">
                Milne–Thomson Reconstruction
              </span>
              <KaTeXMath math={`${harmPreset.uLatex}, \\qquad ${harmPreset.vLatex}`} block />
              <KaTeXMath math={harmPreset.milneSteps} block />
              <KaTeXMath math={harmPreset.fLatex} block />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
