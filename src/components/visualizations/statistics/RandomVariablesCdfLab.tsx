"use client";

import React, { useMemo, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";

type RvMode = "discrete" | "continuous" | "mixed";
type ContinuousPreset = "exponential" | "triangular";
type MixedPreset = "zero_inflated" | "two_jump_ramp";

interface JumpAtom {
  x: number;
  mass: number;
  cdfLeft: number;
  cdfRight: number;
}

function fmt(n: number, digits = 3): string {
  return (Math.abs(n) < 1e-8 ? 0 : n).toFixed(digits);
}

/**
 * S.3.1 — Discrete, Continuous & Mixed Random Variables: PMF, PDF & Right-Continuous CDF Jumps Lab.
 */
export function RandomVariablesCdfLab() {
  const [rvMode, setRvMode] = useState<RvMode>("mixed");
  const [contPreset, setContPreset] = useState<ContinuousPreset>("exponential");
  const [mixedPreset, setMixedPreset] = useState<MixedPreset>("zero_inflated");
  const [p0, setP0] = useState<number>(0.35);
  const [lambdaRate, setLambdaRate] = useState<number>(0.85);
  const [probeX, setProbeX] = useState<number>(0);
  const [intervalA, setIntervalA] = useState<number>(0);
  const [intervalB, setIntervalB] = useState<number>(2);

  const xMin = -0.8;
  const xMax = 4.8;

  const model = useMemo(() => {
    const discreteAtoms = [
      { x: 0, mass: 0.2 },
      { x: 1, mass: 0.35 },
      { x: 2, mass: 0.25 },
      { x: 4, mass: 0.2 },
    ];

    const jumps: JumpAtom[] = [];

    const pdf = (x: number): number => {
      if (rvMode === "discrete") return 0;
      if (rvMode === "continuous") {
        if (contPreset === "exponential") {
          return x < 0 ? 0 : lambdaRate * Math.exp(-lambdaRate * x);
        }
        // Triangular on [0, 4] peaking at 2
        if (x <= 0 || x >= 4) return 0;
        return x <= 2 ? x / 4 : (4 - x) / 4;
      }
      // Mixed
      if (mixedPreset === "zero_inflated") {
        return x <= 0 ? 0 : (1 - p0) * lambdaRate * Math.exp(-lambdaRate * x);
      }
      // two_jump_ramp: jump p0/2 at 0, ramp 0.6*(1-p0)*(x/2) on (0,2), jump p0/2 at 2, flat 0.2*(1-p0) on (2,4)
      if (x > 0 && x < 2) return 0.6 * (1 - p0) * (x / 2);
      if (x > 2 && x < 4) return 0.2 * (1 - p0);
      return 0;
    };

    const cdf = (x: number): number => {
      if (rvMode === "discrete") {
        let sum = 0;
        for (const a of discreteAtoms) {
          if (x >= a.x - 1e-9) sum += a.mass;
        }
        return Math.min(1, sum);
      }
      if (rvMode === "continuous") {
        if (contPreset === "exponential") {
          return x <= 0 ? 0 : 1 - Math.exp(-lambdaRate * x);
        }
        if (x <= 0) return 0;
        if (x >= 4) return 1;
        return x <= 2 ? (x * x) / 8 : 1 - ((4 - x) * (4 - x)) / 8;
      }
      if (mixedPreset === "zero_inflated") {
        if (x < -1e-9) return 0;
        if (x <= 1e-9) return p0;
        return p0 + (1 - p0) * (1 - Math.exp(-lambdaRate * x));
      }
      // two_jump_ramp
      if (x < -1e-9) return 0;
      const rampMass = 0.6 * (1 - p0);
      const tailMass = 0.4 * (1 - p0);
      if (x < 2 - 1e-9) {
        return 0.5 * p0 + rampMass * ((x * x) / 4);
      }
      if (x < 4) {
        return p0 + rampMass + tailMass * ((x - 2) / 2);
      }
      return 1;
    };

    const cdfLeftLimit = (x: number): number => {
      if (rvMode === "discrete") {
        let sum = 0;
        for (const a of discreteAtoms) {
          if (x > a.x + 1e-9) sum += a.mass;
        }
        return Math.min(1, sum);
      }
      if (rvMode === "continuous") {
        return cdf(x);
      }
      if (mixedPreset === "zero_inflated") {
        if (x <= 1e-9) return 0;
        return p0 + (1 - p0) * (1 - Math.exp(-lambdaRate * x));
      }
      // two_jump_ramp
      const rampMass = 0.6 * (1 - p0);
      const tailMass = 0.4 * (1 - p0);
      if (x <= 1e-9) return 0;
      if (x <= 2 + 1e-9) {
        const clamped = Math.min(2, x);
        return 0.5 * p0 + rampMass * ((clamped * clamped) / 4);
      }
      if (x < 4) {
        return p0 + rampMass + tailMass * ((x - 2) / 2);
      }
      return 1;
    };

    if (rvMode === "discrete") {
      let acc = 0;
      for (const a of discreteAtoms) {
        jumps.push({
          x: a.x,
          mass: a.mass,
          cdfLeft: acc,
          cdfRight: Math.min(1, acc + a.mass),
        });
        acc = Math.min(1, acc + a.mass);
      }
    } else if (rvMode === "mixed") {
      if (mixedPreset === "zero_inflated") {
        jumps.push({ x: 0, mass: p0, cdfLeft: 0, cdfRight: p0 });
      } else {
        const rampMass = 0.6 * (1 - p0);
        jumps.push({ x: 0, mass: 0.5 * p0, cdfLeft: 0, cdfRight: 0.5 * p0 });
        jumps.push({
          x: 2,
          mass: 0.5 * p0,
          cdfLeft: 0.5 * p0 + rampMass,
          cdfRight: p0 + rampMass,
        });
      }
    }

    const samplePdfPeak = (() => {
      let pk = 0.5;
      for (let i = 0; i <= 160; i++) {
        const x = xMin + (i / 160) * (xMax - xMin);
        pk = Math.max(pk, pdf(x));
      }
      for (const j of jumps) {
        pk = Math.max(pk, j.mass);
      }
      return Math.min(2.6, pk * 1.18);
    })();

    return { pdf, cdf, cdfLeftLimit, jumps, samplePdfPeak };
  }, [rvMode, contPreset, mixedPreset, p0, lambdaRate]);

  const aVal = Math.min(intervalA, intervalB);
  const bVal = Math.max(intervalA, intervalB);

  const probeLeft = model.cdfLeftLimit(probeX);
  const probeRight = model.cdf(probeX);
  const probePointMass = Math.max(0, probeRight - probeLeft);

  const probClosed = Math.max(0, model.cdf(bVal) - model.cdfLeftLimit(aVal));
  const probHalfOpen = Math.max(0, model.cdf(bVal) - model.cdf(aVal));
  const massAtA = Math.max(0, model.cdf(aVal) - model.cdfLeftLimit(aVal));

  // SVG dimensions
  const w = 470;
  const h = 235;
  const padL = 44;
  const padR = 18;
  const padT = 18;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const toX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const toYDensity = (val: number) =>
    padT + plotH - (Math.min(model.samplePdfPeak, val) / model.samplePdfPeak) * plotH;
  const toYCdf = (val: number) => padT + plotH - Math.max(0, Math.min(1, val)) * plotH;

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * w;
    const rawX = xMin + ((relX - padL) / plotW) * (xMax - xMin);
    let snapped = Math.max(xMin + 0.1, Math.min(xMax - 0.1, Math.round(rawX * 20) / 20));
    for (const j of model.jumps) {
      if (Math.abs(rawX - j.x) < 0.16) {
        snapped = j.x;
        break;
      }
    }
    setProbeX(snapped);
  };

  // Build continuous segments for PDF and CDF (breaking cleanly across jumps!)
  const { pdfPath, shadePath, cdfSegments } = useMemo(() => {
    const steps = 220;
    let pStr = "";
    const shadePts: string[] = [];

    if (rvMode !== "discrete") {
      let penDown = false;
      for (let i = 0; i <= steps; i++) {
        const x = xMin + (i / steps) * (xMax - xMin);
        const y = model.pdf(x);
        const px = toX(x);
        const py = toYDensity(y);
        // Break line at jump discontinuities so we don't draw vertical artifact slopes
        const nearJump = model.jumps.some((j) => Math.abs(x - j.x) < 0.035);
        if (nearJump) {
          penDown = false;
          continue;
        }
        pStr += `${!penDown ? "M" : "L"} ${px.toFixed(1)} ${py.toFixed(1)} `;
        penDown = true;
      }

      const xs = Math.max(xMin, aVal);
      const xe = Math.min(xMax, bVal);
      if (xe > xs) {
        shadePts.push(`${toX(xs).toFixed(1)},${toYDensity(0).toFixed(1)}`);
        for (let i = 0; i <= 90; i++) {
          const x = xs + (i / 90) * (xe - xs);
          const epsX = x === 0 ? 1e-4 : x === 2 ? 2.001 : x;
          shadePts.push(
            `${toX(x).toFixed(1)},${toYDensity(model.pdf(epsX)).toFixed(1)}`
          );
        }
        shadePts.push(`${toX(xe).toFixed(1)},${toYDensity(0).toFixed(1)}`);
      }
    }

    // Breakpoints for CDF segments at jump x-values
    const sortedJumps = [...model.jumps].map((j) => j.x).sort((u, v) => u - v);
    const bounds = [xMin, ...sortedJumps, xMax];
    const segs: string[] = [];
    for (let s = 0; s < bounds.length - 1; s++) {
      const segStart = bounds[s];
      const segEnd = bounds[s + 1];
      if (segEnd - segStart < 1e-5) continue;
      const N = 48;
      let d = "";
      for (let i = 0; i <= N; i++) {
        const t = i / N;
        const x = segStart + t * (segEnd - segStart);
        // Evaluate right-limit at segStart, left-limit at segEnd
        const val =
          i === 0
            ? model.cdf(segStart + 1e-6)
            : i === N
            ? model.cdfLeftLimit(segEnd - 1e-6)
            : model.cdf(x);
        d += `${i === 0 ? "M" : "L"} ${toX(x).toFixed(1)} ${toYCdf(val).toFixed(1)} `;
      }
      segs.push(d);
    }

    return {
      pdfPath: pStr,
      shadePath: shadePts.join(" "),
      cdfSegments: segs,
    };
  }, [rvMode, model, aVal, bVal]);

  return (
    <section
      aria-label="Discrete, Continuous and Mixed Random Variables CDF Laboratory"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 space-y-3.5"
    >
      {/* Header + Mode Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5">
        <div>
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Interactive Laboratory S.3.1 • PMF, PDF &amp; Right-Continuous CDF Jumps
          </span>
          <h2 className="font-math-serif text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
            Discrete, Continuous &amp; Mixed Random Variables (<KaTeXMath math="F_X(x) = P(X \le x)" />)
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "discrete" as const, label: "Discrete {0,1,2,4}" },
            { id: "continuous" as const, label: "Continuous" },
            { id: "mixed" as const, label: "Mixed (Jumps + Density)" },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={rvMode === m.id}
              onClick={() => {
                setRvMode(m.id);
                if (m.id === "discrete") setProbeX(1);
                else if (m.id === "mixed") setProbeX(0);
                else setProbeX(1.2);
              }}
              className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer transition-colors ${
                rvMode === m.id
                  ? "border-[var(--math-ink-z)] bg-[#029091]/20 text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sub-presets & Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1.5">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
            {rvMode === "discrete"
              ? "Discrete Jump Atoms"
              : rvMode === "continuous"
              ? "Continuous Law"
              : "Mixed Preset"}
          </span>
          {rvMode === "discrete" && (
            <div className="flex flex-wrap gap-1">
              {[0, 1, 2, 4].map((xVal) => (
                <button
                  key={xVal}
                  type="button"
                  aria-pressed={Math.abs(probeX - xVal) < 0.01}
                  onClick={() => setProbeX(xVal)}
                  className={`px-2 py-0.5 border text-[11px] font-tabular-mono cursor-pointer ${
                    Math.abs(probeX - xVal) < 0.01
                      ? "border-[var(--math-ink-sweep)] bg-[#D35323]/20 text-[var(--text-primary)] font-semibold"
                      : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]"
                  }`}
                >
                  x₀={xVal}
                </button>
              ))}
            </div>
          )}
          {rvMode === "continuous" && (
            <div className="flex flex-wrap gap-1">
              {[
                { id: "exponential" as const, label: "Exp(λ)" },
                { id: "triangular" as const, label: "Triangular[0,4]" },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={contPreset === p.id}
                  onClick={() => setContPreset(p.id)}
                  className={`px-2 py-0.5 border text-[11px] font-tabular-mono cursor-pointer ${
                    contPreset === p.id
                      ? "border-[var(--math-ink-x)] bg-[#8D9FCE]/20 text-[var(--text-primary)] font-semibold"
                      : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          )}
          {rvMode === "mixed" && (
            <div className="flex flex-wrap gap-1">
              {[
                { id: "zero_inflated" as const, label: "Zero-Inflated Exp" },
                { id: "two_jump_ramp" as const, label: "Two-Jump + Ramp" },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={mixedPreset === p.id}
                  onClick={() => setMixedPreset(p.id)}
                  className={`px-2 py-0.5 border text-[11px] font-tabular-mono cursor-pointer ${
                    mixedPreset === p.id
                      ? "border-[var(--math-ink-diff)] bg-[var(--math-plot-diff)]/20 text-[var(--text-primary)] font-semibold"
                      : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-sweep)] font-semibold">
              Probe Point x₀
            </span>
            <span className="font-semibold text-[var(--text-primary)]">
              x₀ = {fmt(probeX, 2)}
            </span>
          </div>
          <input
            type="range"
            min={-0.5}
            max={4.5}
            step={0.05}
            value={probeX}
            onChange={(e) => setProbeX(Number(e.target.value))}
            aria-label="Probe point x0"
            className="w-full accent-[#D35323] cursor-pointer"
          />
          <span className="text-[10px] font-tabular-mono text-[var(--text-muted)] block">
            Click either plot to snap x₀ onto a jump!
          </span>
        </label>

        {rvMode === "mixed" ? (
          <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
            <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
              <span className="text-[var(--math-ink-diff)] font-semibold">
                Point-Mass Weight p₀
              </span>
              <span className="font-semibold text-[var(--text-primary)]">
                p₀ = {p0.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min={0.1}
              max={0.7}
              step={0.05}
              value={p0}
              onChange={(e) => setP0(Number(e.target.value))}
              aria-label="Mixed distribution point mass weight p0"
              className="w-full accent-[var(--math-plot-diff)] cursor-pointer"
            />
            <span className="text-[10px] font-tabular-mono text-[var(--text-muted)] block">
              Continuous share = {(1 - p0).toFixed(2)}
            </span>
          </label>
        ) : (
          <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
            <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
              <span className="text-[var(--math-ink-x)] font-semibold">
                {rvMode === "continuous" && contPreset === "exponential"
                  ? "Exponential Rate λ"
                  : "Scale Reference"}
              </span>
              <span className="font-semibold text-[var(--text-primary)]">
                {rvMode === "continuous" && contPreset === "exponential"
                  ? `λ = ${lambdaRate.toFixed(2)}`
                  : "Fixed"}
              </span>
            </div>
            <input
              type="range"
              min={0.4}
              max={2.0}
              step={0.05}
              disabled={!(rvMode === "continuous" && contPreset === "exponential")}
              value={lambdaRate}
              onChange={(e) => setLambdaRate(Number(e.target.value))}
              aria-label="Exponential rate parameter lambda"
              className="w-full accent-[#8D9FCE] cursor-pointer disabled:opacity-40"
            />
          </label>
        )}

        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1">
          <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-y)] font-semibold">
              Interval [a, b]
            </span>
            <span className="font-semibold text-[var(--text-primary)]">
              [{fmt(aVal, 2)}, {fmt(bVal, 2)}]
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="range"
              min={-0.5}
              max={4.5}
              step={0.25}
              value={intervalA}
              onChange={(e) => setIntervalA(Number(e.target.value))}
              aria-label="Interval lower endpoint a"
              className="w-full accent-[#96B898] cursor-pointer"
            />
            <input
              type="range"
              min={-0.5}
              max={4.5}
              step={0.25}
              value={intervalB}
              onChange={(e) => setIntervalB(Number(e.target.value))}
              aria-label="Interval upper endpoint b"
              className="w-full accent-[var(--math-plot-diff)] cursor-pointer"
            />
          </div>
          <span className="text-[10px] font-tabular-mono text-[var(--text-muted)] block">
            Set a = 0 or a = 2 to compare [a, b] vs (a, b]!
          </span>
        </div>
      </div>

      {/* Dual Synchronized SVGs */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3.5">
        {/* Left: PMF / PDF */}
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
          <div className="flex items-center justify-between text-xs font-tabular-mono">
            <span className="text-[var(--math-ink-x)] font-semibold">
              1. {rvMode === "discrete" ? "PMF p(x)" : rvMode === "continuous" ? "PDF f(x)" : "Hybrid PMF Atoms + PDF Density"}
            </span>
            <span className="tabular-nums text-[var(--math-ink-sweep)] font-semibold">
              P(X = {fmt(probeX, 2)}) = {fmt(probePointMass, 3)}
            </span>
          </div>
          <svg
            viewBox={`0 0 ${w} ${h}`}
            role="img"
            onClick={handleSvgClick}
            aria-label={`Probability mass and density plot for ${rvMode} random variable with probe at x0=${fmt(probeX, 2)} where point mass P(X=x0)=${fmt(probePointMass, 3)}.`}
            className="w-full h-[240px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)] cursor-crosshair"
          >
            {/* Axis */}
            <line
              x1={padL}
              x2={w - padR}
              y1={toYDensity(0)}
              y2={toYDensity(0)}
              stroke="var(--border-strong)"
              strokeWidth={1.2}
            />
            {[0, 1, 2, 3, 4].map((xt) => (
              <g key={xt}>
                <line
                  x1={toX(xt)}
                  x2={toX(xt)}
                  y1={toYDensity(0)}
                  y2={toYDensity(0) + 4}
                  stroke="var(--border-strong)"
                />
                <text
                  x={toX(xt)}
                  y={toYDensity(0) + 16}
                  textAnchor="middle"
                  fontSize={10}
                  fontFamily="JetBrains Mono, monospace"
                  fill="var(--text-muted)"
                >
                  {xt}
                </text>
              </g>
            ))}

            {/* Shaded continuous interval mass */}
            {shadePath && (
              <polygon points={shadePath} fill="var(--math-plot-diff)" fillOpacity={0.3} />
            )}

            {/* Continuous PDF */}
            {pdfPath && (
              <path d={pdfPath} fill="none" stroke="#8D9FCE" strokeWidth={2.3} />
            )}

            {/* Discrete / Mixed point-mass stems */}
            {model.jumps.map((j) => {
              const jx = toX(j.x);
              const jyTop = toYDensity(j.mass);
              const inClosed = j.x >= aVal - 1e-6 && j.x <= bVal + 1e-6;
              return (
                <g key={j.x}>
                  <line
                    x1={jx}
                    x2={jx}
                    y1={toYDensity(0)}
                    y2={jyTop}
                    stroke={inClosed ? "var(--math-plot-diff)" : "#8D9FCE"}
                    strokeWidth={3}
                  />
                  <circle
                    cx={jx}
                    cy={jyTop}
                    r={4.5}
                    fill={inClosed ? "var(--math-plot-diff)" : "#8D9FCE"}
                  />
                  <text
                    x={jx}
                    y={jyTop - 8}
                    textAnchor="middle"
                    fontSize={9.5}
                    fontFamily="JetBrains Mono, monospace"
                    fill="var(--text-primary)"
                  >
                    Δ={j.mass.toFixed(2)}
                  </text>
                </g>
              );
            })}

            {/* Probe line */}
            <line
              x1={toX(probeX)}
              x2={toX(probeX)}
              y1={padT}
              y2={toYDensity(0)}
              stroke="#D35323"
              strokeWidth={1.6}
              strokeDasharray="4 3"
            />
          </svg>
        </div>

        {/* Right: Exact Right-Continuous CDF */}
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
          <div className="flex items-center justify-between text-xs font-tabular-mono">
            <span className="text-[var(--math-ink-y)] font-semibold">
              2. Right-Continuous CDF F_X(x) = P(X ≤ x)
            </span>
            <span className="tabular-nums text-[var(--text-primary)]">
              F({fmt(probeX, 2)}) = {fmt(probeRight, 3)} | F({fmt(probeX, 2)}⁻) = {fmt(probeLeft, 3)}
            </span>
          </div>
          <svg
            viewBox={`0 0 ${w} ${h}`}
            role="img"
            onClick={handleSvgClick}
            aria-label={`Right-continuous CDF plot showing filled dots at F(x0) and hollow circles at left-limits F(x0-) for jump points, with probe at x0=${fmt(probeX, 2)}.`}
            className="w-full h-[240px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)] cursor-crosshair"
          >
            {[0, 0.25, 0.5, 0.75, 1].map((yv) => (
              <g key={yv}>
                <line
                  x1={padL}
                  x2={w - padR}
                  y1={toYCdf(yv)}
                  y2={toYCdf(yv)}
                  stroke="var(--border-subtle)"
                  strokeDasharray="3 3"
                />
                <text
                  x={padL - 6}
                  y={toYCdf(yv) + 3}
                  textAnchor="end"
                  fontSize={9.5}
                  fontFamily="JetBrains Mono, monospace"
                  fill="var(--text-muted)"
                >
                  {yv.toFixed(2)}
                </text>
              </g>
            ))}

            {[0, 1, 2, 3, 4].map((xt) => (
              <text
                key={xt}
                x={toX(xt)}
                y={toYCdf(0) + 16}
                textAnchor="middle"
                fontSize={10}
                fontFamily="JetBrains Mono, monospace"
                fill="var(--text-muted)"
              >
                {xt}
              </text>
            ))}

            {/* Continuous CDF branches */}
            {cdfSegments.map((d, idx) => (
              <path key={idx} d={d} fill="none" stroke="#96B898" strokeWidth={2.4} />
            ))}

            {/* Jump discontinuities: hollow left-limit circle + filled right-continuous dot + jump gap */}
            {model.jumps.map((j) => {
              const jx = toX(j.x);
              const yLo = toYCdf(j.cdfLeft);
              const yHi = toYCdf(j.cdfRight);
              const isProbed = Math.abs(probeX - j.x) < 0.04;
              return (
                <g key={j.x}>
                  <line
                    x1={jx}
                    x2={jx}
                    y1={yLo}
                    y2={yHi}
                    stroke={isProbed ? "var(--math-plot-diff)" : "var(--border-strong)"}
                    strokeWidth={isProbed ? 3 : 1.2}
                    strokeDasharray={isProbed ? undefined : "2 2"}
                  />
                  {/* Hollow left limit F(x_0^-) */}
                  <circle
                    cx={jx}
                    cy={yLo}
                    r={4}
                    fill="var(--bg-panel)"
                    stroke="#96B898"
                    strokeWidth={1.8}
                  />
                  {/* Filled right-continuous value F(x_0) */}
                  <circle cx={jx} cy={yHi} r={4.5} fill="#96B898" />
                </g>
              );
            })}

            {/* Probe vertical & dot */}
            <line
              x1={toX(probeX)}
              x2={toX(probeX)}
              y1={padT}
              y2={toYCdf(0)}
              stroke="#D35323"
              strokeWidth={1.4}
              strokeDasharray="4 3"
            />
            <circle cx={toX(probeX)} cy={toYCdf(probeRight)} r={4.5} fill="#D35323" />
          </svg>
        </div>
      </div>

      {/* Bottom Readout Cards: Closed vs Half-Open Interval Mass + Jump Gap */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 text-xs font-tabular-mono tabular-nums">
        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1">
          <span className="text-[10px] uppercase tracking-wider text-[var(--math-ink-diff)] block font-semibold">
            Closed Interval P(a ≤ X ≤ b)
          </span>
          <div className="text-sm font-semibold text-[var(--text-primary)]">
            F({fmt(bVal, 2)}) − F({fmt(aVal, 2)}⁻) = {fmt(probClosed, 4)}
          </div>
          <div className="text-[11px] text-[var(--text-secondary)]">
            Includes left-endpoint atom P(X = {fmt(aVal, 2)}) = {fmt(massAtA, 3)}
          </div>
        </div>

        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1">
          <span className="text-[10px] uppercase tracking-wider text-[var(--math-ink-z)] block font-semibold">
            Half-Open Interval P(a &lt; X ≤ b)
          </span>
          <div className="text-sm font-semibold text-[var(--text-primary)]">
            F({fmt(bVal, 2)}) − F({fmt(aVal, 2)}) = {fmt(probHalfOpen, 4)}
          </div>
          <div className="text-[11px] text-[var(--text-secondary)]">
            Difference = {fmt(probClosed - probHalfOpen, 4)}{" "}
            {Math.abs(massAtA) > 1e-4 ? "(Jump at a!)" : "(Continuous at a)"}
          </div>
        </div>

        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex items-center">
          <div className="overflow-x-auto w-full">
            <KaTeXMath
              math={`P(X = x_0) = F_X(x_0) - F_X(x_0^-) = ${fmt(probeRight, 3)} - ${fmt(probeLeft, 3)} = ${fmt(probePointMass, 3)}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
