"use client";

import React, { useState, useMemo } from "react";
import { ArrowRightLeft, Activity, Compass } from "lucide-react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { SvgCoordinatePlane2D } from "@/components/visualizations/primitives/core2d";

interface CauchyEulerPreset {
  id: string;
  name: string;
  badge: string;
  b: number;
  c: number;
  insight: string;
}

const CAUCHY_PRESETS: CauchyEulerPreset[] = [
  {
    id: "distinct-real",
    name: "Distinct Real Powers: x²y'' − 2xy' + 2y = 0",
    badge: "m₁ = 2, m₂ = 1",
    b: -2,
    c: 2,
    insight:
      "When Δ = (b−1)² − 4c > 0, trial substitution y = xᵐ produces two distinct power laws x^{m₁} and x^{m₂}—straightening under x = eᵗ into standard real exponentials e^{m₁t} and e^{m₂t}.",
  },
  {
    id: "repeated-log",
    name: "Repeated Root (+ln x): x²y'' − xy' + y = 0",
    badge: "Double m = 1",
    b: -1,
    c: 1,
    insight:
      "At Δ = 0, constant-coefficient repeated root t e^{mt} translates backwards through t = ln x into xᵐ ln x—explaining the characteristic logarithmic factor near x = 0⁺.",
  },
  {
    id: "pure-log-osc",
    name: "Log-Periodic Wave: x²y'' + xy' + 4y = 0",
    badge: "m = ±2i",
    b: 1,
    c: 4,
    insight:
      "Notice b = 1 makes b − 1 = 0, zeroing out first-order damping in t = ln x! Waves oscillate forever in uniform log-time t, piling infinitely many oscillations into x → 0⁺.",
  },
  {
    id: "decay-log-osc",
    name: "Damped Log Spiral: x²y'' + 3xy' + 5y = 0",
    badge: "m = −1 ± 2i",
    b: 3,
    c: 5,
    insight:
      "Complex roots α ± iβ turn into power-envelope waves x^α cos(β ln x) and x^α sin(β ln x), governing radial Laplace potentials in cylindrical and spherical shells.",
  },
];

function fmtCoeff(val: number): string {
  return Number.isInteger(val) ? String(val) : val.toFixed(2);
}

export function CauchyEulerEquidimensionalLab() {
  const [presetId, setPresetId] = useState<string>("distinct-real");
  const [b, setB] = useState<number>(-2);
  const [c, setC] = useState<number>(2);
  const [c1, setC1] = useState<number>(1.0);
  const [c2, setC2] = useState<number>(0.7);
  const [t0, setT0] = useState<number>(0.35);
  const [showBasis, setShowBasis] = useState<boolean>(true);

  const handleSelectPreset = (p: CauchyEulerPreset) => {
    setPresetId(p.id);
    setB(p.b);
    setC(p.c);
  };

  const model = useMemo(() => {
    const bm1 = b - 1;
    const disc = bm1 * bm1 - 4 * c;
    let regime: "distinct" | "repeated" | "complex";
    if (disc > 1e-4) regime = "distinct";
    else if (Math.abs(disc) <= 1e-4) regime = "repeated";
    else regime = "complex";

    let m1 = 0;
    let m2 = 0;
    let alpha = -bm1 / 2;
    let beta = 0;

    if (regime === "distinct") {
      const sq = Math.sqrt(disc);
      m1 = (-bm1 + sq) / 2;
      m2 = (-bm1 - sq) / 2;
    } else if (regime === "repeated") {
      m1 = -bm1 / 2;
      m2 = m1;
    } else {
      beta = Math.sqrt(-disc) / 2;
    }

    const evalBasisT = (t: number): [number, number] => {
      if (regime === "distinct") {
        return [Math.exp(m1 * t), Math.exp(m2 * t)];
      }
      if (regime === "repeated") {
        const em = Math.exp(m1 * t);
        return [em, t * em];
      }
      const ea = Math.exp(alpha * t);
      return [ea * Math.cos(beta * t), ea * Math.sin(beta * t)];
    };

    // Physical x in [0.16, 4.8] <-> t in [-1.83, 1.57]
    const xRange: [number, number] = [0.16, 4.8];
    const tRange: [number, number] = [-1.83, 1.57];
    const yRange: [number, number] = [-4.5, 4.5];

    const steps = 160;
    const xPts1: [number, number][] = [];
    const xPts2: [number, number][] = [];
    const xPtsTot: [number, number][] = [];

    const dx = (xRange[1] - xRange[0]) / steps;
    for (let i = 0; i <= steps; i++) {
      const x = xRange[0] + i * dx;
      const t = Math.log(x);
      const [u1, u2] = evalBasisT(t);
      xPts1.push([x, c1 * u1]);
      xPts2.push([x, c2 * u2]);
      xPtsTot.push([x, c1 * u1 + c2 * u2]);
    }

    const tPts1: [number, number][] = [];
    const tPts2: [number, number][] = [];
    const tPtsTot: [number, number][] = [];
    const dt = (tRange[1] - tRange[0]) / steps;
    for (let i = 0; i <= steps; i++) {
      const t = tRange[0] + i * dt;
      const [u1, u2] = evalBasisT(t);
      tPts1.push([t, c1 * u1]);
      tPts2.push([t, c2 * u2]);
      tPtsTot.push([t, c1 * u1 + c2 * u2]);
    }

    const x0 = Math.exp(t0);
    const [b1Cursor, b2Cursor] = evalBasisT(t0);
    const y0 = c1 * b1Cursor + c2 * b2Cursor;

    const odeSignB = b >= 0 ? `+ ${fmtCoeff(b)}` : `- ${fmtCoeff(Math.abs(b))}`;
    const odeSignC = c >= 0 ? `+ ${fmtCoeff(c)}` : `- ${fmtCoeff(Math.abs(c))}`;
    const odeLatex = `x^2 y'' ${odeSignB}x y' ${odeSignC}y = 0`;

    const bm1Sign =
      bm1 >= 0 ? `+ ${fmtCoeff(bm1)}` : `- ${fmtCoeff(Math.abs(bm1))}`;
    const indicialLatex = `m(m-1) ${odeSignB}m ${odeSignC} = m^2 ${bm1Sign}m ${odeSignC} = 0`;

    let solXLatex = "";
    let solTLatex = "";
    if (regime === "distinct") {
      solXLatex = `y(x) = C_1 x^{${m1.toFixed(2)}} + C_2 x^{${m2.toFixed(2)}}`;
      solTLatex = `Y(t) = C_1 e^{${m1.toFixed(2)}t} + C_2 e^{${m2.toFixed(2)}t}`;
    } else if (regime === "repeated") {
      solXLatex = `y(x) = x^{${m1.toFixed(2)}}(C_1 + C_2 \\ln x)`;
      solTLatex = `Y(t) = e^{${m1.toFixed(2)}t}(C_1 + C_2 t)`;
    } else {
      solXLatex = `y(x) = x^{${alpha.toFixed(2)}}\\bigl(C_1\\cos(${beta.toFixed(2)}\\ln x) + C_2\\sin(${beta.toFixed(2)}\\ln x)\\bigr)`;
      solTLatex = `Y(t) = e^{${alpha.toFixed(2)}t}\\bigl(C_1\\cos(${beta.toFixed(2)}t) + C_2\\sin(${beta.toFixed(2)}t)\\bigr)`;
    }

    const matchedPreset = CAUCHY_PRESETS.find(
      (p) => Math.abs(p.b - b) < 1e-6 && Math.abs(p.c - c) < 1e-6
    );

    return {
      regime,
      disc,
      m1,
      m2,
      alpha,
      beta,
      xRange,
      tRange,
      yRange,
      xPts1,
      xPts2,
      xPtsTot,
      tPts1,
      tPts2,
      tPtsTot,
      x0,
      y0,
      odeLatex,
      indicialLatex,
      solXLatex,
      solTLatex,
      matchedPreset,
    };
  }, [b, c, c1, c2, t0]);

  const toPointsStr = (
    pts: [number, number][],
    toSvgX: (x: number) => number,
    toSvgY: (y: number) => number,
    yRange: [number, number]
  ) =>
    pts
      .map(([px, py]) => {
        const cy = Math.max(yRange[0] * 1.3, Math.min(yRange[1] * 1.3, py));
        return `${toSvgX(px).toFixed(1)},${toSvgY(cy).toFixed(1)}`;
      })
      .join(" ");

  return (
    <section
      id="cauchy-euler-equidimensional-lab"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-6 space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
        <div className="space-y-1">
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Laboratory 4.2.5.1 • Equidimensional Scaling &amp; x = eᵗ Straightening
          </span>
          <h2 className="font-math-serif text-2xl font-semibold text-[var(--text-primary)]">
            Cauchy–Euler Equations &amp; Log-Time Coordinate Equivalence Lab
          </h2>
          <p className="text-sm font-math-serif text-[var(--text-secondary)]">
            Tune parameters <KaTeXMath math="b" /> and <KaTeXMath math="c" /> in{" "}
            <KaTeXMath math="x^2y'' + bxy' + cy = 0" /> (<KaTeXMath math="x &gt; 0" />) to cross
            distinct-power, repeated-logarithm, and log-oscillatory regimes—and watch{" "}
            <KaTeXMath math="t = \ln x" /> flatten every curve into constant-coefficient waves.
          </p>
        </div>

        <button
          type="button"
          aria-pressed={showBasis}
          onClick={() => setShowBasis((v) => !v)}
          className={`px-3 py-1.5 text-xs font-tabular-mono border transition-colors shrink-0 ${
            showBasis
              ? "border-[var(--math-ink-x)] bg-[#8D9FCE]/15 text-[var(--math-ink-x)]"
              : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)]"
          }`}
        >
          {showBasis ? "Basis Modes y₁, y₂: ON" : "Combined y(x) Only"}
        </button>
      </div>

      {/* Presets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {CAUCHY_PRESETS.map((p) => {
          const selected =
            (model.matchedPreset?.id ?? presetId) === p.id &&
            Math.abs(b - p.b) < 1e-6 &&
            Math.abs(c - p.c) < 1e-6;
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

      {/* Formulas Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4 p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto space-y-1">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
            Equidimensional Equation &amp; Indicial Law
          </span>
          <KaTeXMath math={`${model.odeLatex} \\implies ${model.indicialLatex}`} block />
        </div>
        <div className="lg:col-span-4 p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto space-y-1">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
            Physical Solution y(x) on x &gt; 0
          </span>
          <KaTeXMath math={model.solXLatex} block />
        </div>
        <div className="lg:col-span-4 p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto space-y-1">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
            Constant-Coeff Equivalent Y(t) = y(eᵗ)
          </span>
          <KaTeXMath math={model.solTLatex} block />
        </div>
      </div>

      {/* Dual Synchronized Plots */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 space-y-2">
          <div className="flex items-center justify-between text-xs font-tabular-mono text-[var(--text-muted)]">
            <span className="flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-[var(--math-ink-sweep)]" aria-hidden="true" />
              Physical Domain x &gt; 0 (Click to Sync x₀ = eᵗ⁰)
            </span>
            <span>x₀ = {model.x0.toFixed(2)}</span>
          </div>

          <SvgCoordinatePlane2D
            xRange={model.xRange}
            yRange={model.yRange}
            width={440}
            height={300}
            padding={36}
            xLabel="x"
            yLabel="y(x)"
            ariaLabel="Cauchy Euler physical domain solution curve"
            onSelectPoint={(x) => setT0(Math.log(Math.max(0.16, x)))}
            className="w-full h-[280px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] cursor-crosshair select-none"
          >
            {({ toSvgX, toSvgY }) => (
              <g>
                {showBasis && (
                  <>
                    <polyline
                      fill="none"
                      stroke="#8D9FCE"
                      strokeWidth={1.5}
                      strokeDasharray="4 3"
                      points={toPointsStr(model.xPts1, toSvgX, toSvgY, model.yRange)}
                    />
                    <polyline
                      fill="none"
                      stroke="#96B898"
                      strokeWidth={1.5}
                      strokeDasharray="4 3"
                      points={toPointsStr(model.xPts2, toSvgX, toSvgY, model.yRange)}
                    />
                  </>
                )}
                <polyline
                  fill="none"
                  stroke="#D35323"
                  strokeWidth={2.6}
                  points={toPointsStr(model.xPtsTot, toSvgX, toSvgY, model.yRange)}
                />
                <line
                  x1={toSvgX(model.x0)}
                  y1={toSvgY(model.yRange[0])}
                  x2={toSvgX(model.x0)}
                  y2={toSvgY(model.yRange[1])}
                  stroke="#AAA36D"
                  strokeDasharray="3 3"
                  strokeWidth={1.2}
                />
                <circle
                  cx={toSvgX(model.x0)}
                  cy={toSvgY(
                    Math.max(model.yRange[0], Math.min(model.yRange[1], model.y0))
                  )}
                  r={5}
                  fill="#D35323"
                />
              </g>
            )}
          </SvgCoordinatePlane2D>
        </div>

        <div className="lg:col-span-6 space-y-2">
          <div className="flex items-center justify-between text-xs font-tabular-mono text-[var(--text-muted)]">
            <span className="flex items-center gap-1.5">
              <ArrowRightLeft className="w-3.5 h-3.5 text-[var(--math-ink-z)]" aria-hidden="true" />
              Log-Time Coordinate t = ln x (Straightened!)
            </span>
            <span>t₀ = {t0.toFixed(2)}</span>
          </div>

          <SvgCoordinatePlane2D
            xRange={model.tRange}
            yRange={model.yRange}
            width={440}
            height={300}
            padding={36}
            xLabel="t = ln x"
            yLabel="Y(t)"
            ariaLabel="Transformed constant-coefficient solution in log-time coordinate t"
            onSelectPoint={(t) => setT0(t)}
            className="w-full h-[280px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] cursor-crosshair select-none"
          >
            {({ toSvgX, toSvgY }) => (
              <g>
                {showBasis && (
                  <>
                    <polyline
                      fill="none"
                      stroke="#8D9FCE"
                      strokeWidth={1.5}
                      strokeDasharray="4 3"
                      points={toPointsStr(model.tPts1, toSvgX, toSvgY, model.yRange)}
                    />
                    <polyline
                      fill="none"
                      stroke="#96B898"
                      strokeWidth={1.5}
                      strokeDasharray="4 3"
                      points={toPointsStr(model.tPts2, toSvgX, toSvgY, model.yRange)}
                    />
                  </>
                )}
                <polyline
                  fill="none"
                  stroke="#029091"
                  strokeWidth={2.6}
                  points={toPointsStr(model.tPtsTot, toSvgX, toSvgY, model.yRange)}
                />
                <line
                  x1={toSvgX(t0)}
                  y1={toSvgY(model.yRange[0])}
                  x2={toSvgX(t0)}
                  y2={toSvgY(model.yRange[1])}
                  stroke="#AAA36D"
                  strokeDasharray="3 3"
                  strokeWidth={1.2}
                />
                <circle
                  cx={toSvgX(t0)}
                  cy={toSvgY(
                    Math.max(model.yRange[0], Math.min(model.yRange[1], model.y0))
                  )}
                  r={5}
                  fill="#029091"
                />
              </g>
            )}
          </SvgCoordinatePlane2D>
        </div>
      </div>

      {/* Controls & Regime Readout */}
      <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-tabular-mono">
          <span className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
            <Activity className="w-3.5 h-3.5 text-[var(--math-ink-sweep)]" aria-hidden="true" />
            Indicial Discriminant Δ = (b − 1)² − 4c = {model.disc.toFixed(2)}
          </span>
          <span className="text-[var(--math-ink-z)] font-semibold">
            {model.regime === "distinct" && "Distinct Real Roots (m₁ ≠ m₂)"}
            {model.regime === "repeated" && "Repeated Root (m₁ = m₂ → ln x Factor!)"}
            {model.regime === "complex" && "Complex Conjugate Roots (α ± iβ)"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-tabular-mono">
              <label htmlFor="ce-b-slider" className="text-[var(--math-ink-x)]">
                Coeff b (xy&apos;)
              </label>
              <span>{b.toFixed(2)}</span>
            </div>
            <input
              id="ce-b-slider"
              type="range"
              min={-3}
              max={5}
              step={0.25}
              value={b}
              onChange={(e) => setB(parseFloat(e.target.value))}
              className="w-full accent-[#8D9FCE]"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-tabular-mono">
              <label htmlFor="ce-c-slider" className="text-[var(--math-ink-y)]">
                Coeff c (y)
              </label>
              <span>{c.toFixed(2)}</span>
            </div>
            <input
              id="ce-c-slider"
              type="range"
              min={-4}
              max={6}
              step={0.25}
              value={c}
              onChange={(e) => setC(parseFloat(e.target.value))}
              className="w-full accent-[#96B898]"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-tabular-mono">
              <label htmlFor="ce-c1-slider" className="text-[var(--text-secondary)]">
                Weight C₁
              </label>
              <span>{c1.toFixed(2)}</span>
            </div>
            <input
              id="ce-c1-slider"
              type="range"
              min={-2}
              max={2}
              step={0.1}
              value={c1}
              onChange={(e) => setC1(parseFloat(e.target.value))}
              className="w-full accent-[#D35323]"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-tabular-mono">
              <label htmlFor="ce-c2-slider" className="text-[var(--text-secondary)]">
                Weight C₂
              </label>
              <span>{c2.toFixed(2)}</span>
            </div>
            <input
              id="ce-c2-slider"
              type="range"
              min={-2}
              max={2}
              step={0.1}
              value={c2}
              onChange={(e) => setC2(parseFloat(e.target.value))}
              className="w-full accent-[#029091]"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-tabular-mono">
              <label htmlFor="ce-t0-slider" className="text-[var(--math-ink-cage)]">
                Sync t₀ = ln x₀
              </label>
              <span>{t0.toFixed(2)}</span>
            </div>
            <input
              id="ce-t0-slider"
              type="range"
              min={-1.8}
              max={1.55}
              step={0.05}
              value={t0}
              onChange={(e) => setT0(parseFloat(e.target.value))}
              className="w-full accent-[#AAA36D]"
            />
          </div>
        </div>

        <p className="text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
          {model.matchedPreset
            ? model.matchedPreset.insight
            : "Adjust b and c freely: watch Δ = (b − 1)² − 4c cross zero, creating the logarithmic term xᵐ ln x when roots coalesce and log-frequency oscillations when Δ < 0."}
        </p>
      </div>
    </section>
  );
}
