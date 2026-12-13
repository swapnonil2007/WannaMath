"use client";

import React, { useMemo, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import {
  buildHistogramBins,
  createSeededRng,
  normalPdf,
  sampleNormal,
} from "./statMath";

type TransformId =
  | "affine"
  | "exp"
  | "cubic"
  | "square"
  | "abs"
  | "sin"
  | "discrete_quad";

interface PreimageRoot {
  x: number;
  slopeAbs: number;
  fx: number;
  contribution: number;
}

function fmt(n: number, digits = 3): string {
  if (!Number.isFinite(n)) return "∞";
  return (Math.abs(n) < 1e-8 ? 0 : n).toFixed(digits);
}

/**
 * S.5.1 — Distribution of Y = g(X): CDF Method, Monotone & Many-to-One Branch Jacobian Lab.
 */
export function FunctionOfRandomVariableLab() {
  const [transformId, setTransformId] = useState<TransformId>("square");
  const [inputMu, setInputMu] = useState<number>(0.0);
  const [affineA, setAffineA] = useState<number>(1.5);
  const [affineB, setAffineB] = useState<number>(0.5);
  const [sinDomain, setSinDomain] = useState<"sym" | "pos">("sym");
  const [yProbe, setYProbe] = useState<number>(1.0);

  const safeAffineA = Math.abs(affineA) < 0.35 ? (affineA >= 0 ? 0.5 : -0.5) : affineA;

  const model = useMemo(() => {
    const isDiscrete = transformId === "discrete_quad";
    const discretePx = [
      { x: 0, p: 0.15 },
      { x: 1, p: 0.25 },
      { x: 2, p: 0.2 },
      { x: 3, p: 0.3 },
      { x: 4, p: 0.1 },
    ];

    let xMin = -3.4;
    let xMax = 3.4;
    let yMin = -0.3;
    let yMax = 5.5;
    let yPeakPdf = 1.6;
    let gLatex = "";

    if (transformId === "affine") {
      xMin = -3.5;
      xMax = 3.5;
      yMin = -5.5;
      yMax = 5.5;
      yPeakPdf = 0.7;
      gLatex = `Y = ${safeAffineA.toFixed(1)}X + (${affineB.toFixed(1)})`;
    } else if (transformId === "exp") {
      xMin = -2.8;
      xMax = 2.8;
      yMin = -0.3;
      yMax = 6.5;
      yPeakPdf = 1.1;
      gLatex = "Y = e^X \\; (X \\sim \\mathcal{N}(\\mu, 0.55^2))";
    } else if (transformId === "cubic") {
      xMin = -2.6;
      xMax = 2.6;
      yMin = -6.0;
      yMax = 6.0;
      yPeakPdf = 1.4;
      gLatex = "Y = X^3 \\; (g'(0)=0 \\text{ spike})";
    } else if (transformId === "square") {
      xMin = -3.2;
      xMax = 3.2;
      yMin = -0.3;
      yMax = 5.5;
      yPeakPdf = 1.45;
      gLatex = "Y = X^2 \\; (2\\text{ branches: } \\pm\\sqrt{y})";
    } else if (transformId === "abs") {
      xMin = -3.2;
      xMax = 3.2;
      yMin = -0.3;
      yMax = 3.8;
      yPeakPdf = 1.1;
      gLatex = "Y = |X| \\; (2\\text{ branches: } \\pm y)";
    } else if (transformId === "sin") {
      xMin = sinDomain === "sym" ? -Math.PI : 0;
      xMax = sinDomain === "sym" ? Math.PI : 2 * Math.PI;
      yMin = -1.25;
      yMax = 1.25;
      yPeakPdf = 1.6;
      gLatex =
        sinDomain === "sym"
          ? "Y = \\sin(X),\\; X \\sim \\mathcal{U}(-\\pi, \\pi)"
          : "Y = \\sin(X),\\; X \\sim \\mathcal{U}(0, 2\\pi)";
    } else {
      xMin = -0.5;
      xMax = 4.5;
      yMin = -0.4;
      yMax = 4.5;
      yPeakPdf = 0.7;
      gLatex = "Y = (X - 2)^2,\\; X \\in \\{0, 1, 2, 3, 4\\}";
    }

    const g = (x: number): number => {
      switch (transformId) {
        case "affine":
          return safeAffineA * x + affineB;
        case "exp":
          return Math.exp(x);
        case "cubic":
          return x * x * x;
        case "square":
          return x * x;
        case "abs":
          return Math.abs(x);
        case "sin":
          return Math.sin(x);
        case "discrete_quad":
          return (x - 2) * (x - 2);
      }
    };

    const fx = (x: number): number => {
      if (transformId === "exp") return normalPdf(x, inputMu, 0.55);
      if (transformId === "sin") {
        return x >= xMin && x <= xMax ? 1 / (xMax - xMin) : 0;
      }
      if (transformId === "discrete_quad") {
        const hit = discretePx.find((d) => Math.abs(d.x - x) < 1e-6);
        return hit ? hit.p : 0;
      }
      return normalPdf(x, inputMu, 1);
    };

    const getPreimages = (y: number): PreimageRoot[] => {
      if (transformId === "affine") {
        const x = (y - affineB) / safeAffineA;
        const slopeAbs = Math.abs(safeAffineA);
        const f = fx(x);
        return [{ x, slopeAbs, fx: f, contribution: f / slopeAbs }];
      }
      if (transformId === "exp") {
        if (y <= 1e-4) return [];
        const x = Math.log(y);
        const slopeAbs = y;
        const f = fx(x);
        return [{ x, slopeAbs, fx: f, contribution: f / slopeAbs }];
      }
      if (transformId === "cubic") {
        const x = Math.cbrt(y);
        // Clamp Jacobian singularity near y = 0
        const slopeAbs = Math.max(0.08, 3 * x * x);
        const f = fx(x);
        return [{ x, slopeAbs, fx: f, contribution: f / slopeAbs }];
      }
      if (transformId === "square") {
        if (y <= 1e-3) return [];
        const r = Math.sqrt(y);
        // Clamp Jacobian singularity 2*sqrt(y) near y -> 0+
        const slopeAbs = Math.max(0.14, 2 * r);
        return [-r, r].map((x) => {
          const f = fx(x);
          return { x, slopeAbs, fx: f, contribution: f / slopeAbs };
        });
      }
      if (transformId === "abs") {
        if (y < 0) return [];
        if (y === 0) {
          const f = fx(0);
          return [{ x: 0, slopeAbs: 1, fx: f, contribution: 2 * f }];
        }
        return [-y, y].map((x) => {
          const f = fx(x);
          return { x, slopeAbs: 1, fx: f, contribution: f };
        });
      }
      if (transformId === "sin") {
        if (y <= -1 || y >= 1) return [];
        const base = Math.asin(y);
        // Clamp singularity sqrt(1 - y^2) near y -> +/-1
        const slopeAbs = Math.max(0.16, Math.sqrt(Math.max(0, 1 - y * y)));
        const candidates: number[] = [];
        for (let k = -6; k <= 6; k++) {
          const r1 = base + 2 * Math.PI * k;
          const r2 = Math.PI - base + 2 * Math.PI * k;
          if (r1 >= xMin - 1e-7 && r1 <= xMax + 1e-7) candidates.push(r1);
          if (r2 >= xMin - 1e-7 && r2 <= xMax + 1e-7) candidates.push(r2);
        }
        // Deduplicate close roots
        const uniq: number[] = [];
        for (const c of candidates.sort((a, b) => a - b)) {
          if (uniq.every((u) => Math.abs(u - c) > 1e-4)) uniq.push(c);
        }
        return uniq.map((x) => {
          const f = fx(x);
          return { x, slopeAbs, fx: f, contribution: f / slopeAbs };
        });
      }
      // discrete_quad
      const matches = discretePx.filter((d) => Math.abs(g(d.x) - y) < 1e-6);
      return matches.map((d) => ({
        x: d.x,
        slopeAbs: 1,
        fx: d.p,
        contribution: d.p,
      }));
    };

    const fy = (y: number): number => {
      if (transformId === "sin" && Math.abs(y) >= 1) return 0;
      if ((transformId === "square" || transformId === "abs" || transformId === "exp") && y <= 0)
        return 0;
      const roots = getPreimages(y);
      const sum = roots.reduce((s, r) => s + r.contribution, 0);
      return Math.min(yPeakPdf * 1.15, sum);
    };

    // 2,000 deterministic Monte Carlo draws
    const rng = createSeededRng(20260501);
    const yDraws: number[] = [];
    const discreteYCounts: Record<number, number> = { 0: 0, 1: 0, 4: 0 };

    for (let i = 0; i < 2000; i++) {
      let x = 0;
      if (transformId === "exp") {
        x = sampleNormal(rng, inputMu, 0.55);
      } else if (transformId === "sin") {
        x = xMin + rng() * (xMax - xMin);
      } else if (transformId === "discrete_quad") {
        const u = rng();
        let acc = 0;
        for (const item of discretePx) {
          acc += item.p;
          if (u <= acc) {
            x = item.x;
            break;
          }
        }
      } else {
        x = sampleNormal(rng, inputMu, 1);
      }
      const y = g(x);
      yDraws.push(y);
      if (isDiscrete) {
        discreteYCounts[y] = (discreteYCounts[y] ?? 0) + 1;
      }
    }

    const hist = isDiscrete
      ? null
      : buildHistogramBins(yDraws, 26, yMin, yMax);

    return {
      isDiscrete,
      discretePx,
      discreteYCounts,
      xMin,
      xMax,
      yMin,
      yMax,
      yPeakPdf,
      gLatex,
      g,
      fx,
      fy,
      getPreimages,
      hist,
    };
  }, [transformId, inputMu, safeAffineA, affineB, sinDomain]);

  const clampedYProbe = Math.max(
    model.yMin + 0.05,
    Math.min(model.yMax - 0.05, yProbe)
  );
  const activeProbeY = model.isDiscrete
    ? ([0, 1, 4].reduce((best, cand) =>
        Math.abs(cand - clampedYProbe) < Math.abs(best - clampedYProbe) ? cand : best
      ))
    : clampedYProbe;

  const probeRoots = model.getPreimages(activeProbeY);
  const fyAtProbe = model.fy(activeProbeY);

  // SVG layout helpers (3 cards: 320x215 each)
  const w = 320;
  const h = 215;
  const padL = 38;
  const padR = 14;
  const padT = 16;
  const padB = 28;
  const pw = w - padL - padR;
  const ph = h - padT - padB;

  const toX = (x: number) =>
    padL + ((x - model.xMin) / (model.xMax - model.xMin)) * pw;
  const toY = (y: number) =>
    padT + ph - ((y - model.yMin) / (model.yMax - model.yMin)) * ph;

  const xPeak = transformId === "exp" ? 0.85 : transformId === "sin" ? 0.35 : 0.48;
  const toXPdfY = (val: number) =>
    padT + ph - (Math.min(xPeak, val) / xPeak) * ph;
  const toYPdfY = (val: number) =>
    padT + ph - (Math.min(model.yPeakPdf, val) / model.yPeakPdf) * ph;

  const { fxPath, gPath, fyPath } = useMemo(() => {
    const steps = 160;
    let fxp = "";
    let gp = "";
    let fyp = "";

    if (!model.isDiscrete) {
      for (let i = 0; i <= steps; i++) {
        const x = model.xMin + (i / steps) * (model.xMax - model.xMin);
        fxp += `${i === 0 ? "M" : "L"} ${toX(x).toFixed(1)} ${toXPdfY(model.fx(x)).toFixed(1)} `;
        gp += `${i === 0 ? "M" : "L"} ${toX(x).toFixed(1)} ${toY(model.g(x)).toFixed(1)} `;
      }
      let penDown = false;
      for (let i = 0; i <= steps; i++) {
        const y = model.yMin + (i / steps) * (model.yMax - model.yMin);
        const density = model.fy(y);
        const outOfRange =
          (transformId === "sin" && Math.abs(y) >= 0.995) ||
          ((transformId === "square" || transformId === "abs" || transformId === "exp") &&
            y <= 0.01);
        if (outOfRange) {
          penDown = false;
          continue;
        }
        fyp += `${!penDown ? "M" : "L"} ${
          (padL + ((y - model.yMin) / (model.yMax - model.yMin)) * pw).toFixed(1)
        } ${toYPdfY(density).toFixed(1)} `;
        penDown = true;
      }
    }
    return { fxPath: fxp, gPath: gp, fyPath: fyp };
  }, [model, transformId]);

  const toYAxisX = (y: number) =>
    padL + ((y - model.yMin) / (model.yMax - model.yMin)) * pw;

  return (
    <section
      aria-label="Functions of a Random Variable and Branch Jacobian Laboratory"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 space-y-3.5"
    >
      {/* Header + Transformation Presets */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5">
        <div>
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-lower)] block">
            Interactive Laboratory S.5.1 • CDF Method &amp; Many-to-One Branch Jacobian
          </span>
          <h2 className="font-math-serif text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
            Distribution of <KaTeXMath math="Y = g(X)" />: Monotone &amp; Non-Monotone Preimages
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "affine" as const, label: "aX + b", defY: 0.8 },
            { id: "exp" as const, label: "e^X", defY: 1.4 },
            { id: "cubic" as const, label: "X³", defY: 1.2 },
            { id: "square" as const, label: "X² (2-to-1)", defY: 1.0 },
            { id: "abs" as const, label: "|X| (2-to-1)", defY: 0.9 },
            { id: "sin" as const, label: "sin(X)", defY: 0.5 },
            { id: "discrete_quad" as const, label: "Discrete (X−2)²", defY: 1.0 },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={transformId === t.id}
              onClick={() => {
                setTransformId(t.id);
                setYProbe(t.defY);
              }}
              className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer transition-colors ${
                transformId === t.id
                  ? "border-[var(--math-ink-lower)] bg-[#D5658B]/20 text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {transformId === "affine" ? (
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1">
            <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
              <span className="text-[var(--math-ink-grid)] font-semibold">
                Slope a &amp; Shift b
              </span>
              <span>
                a={safeAffineA.toFixed(1)}, b={affineB.toFixed(1)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="range"
                min={-2.0}
                max={2.0}
                step={0.1}
                value={affineA}
                onChange={(e) => setAffineA(Number(e.target.value))}
                aria-label="Affine transformation slope a"
                className="w-full accent-[#AAA36D] cursor-pointer"
              />
              <input
                type="range"
                min={-2.0}
                max={2.0}
                step={0.2}
                value={affineB}
                onChange={(e) => setAffineB(Number(e.target.value))}
                aria-label="Affine transformation intercept b"
                className="w-full accent-[#8D9FCE] cursor-pointer"
              />
            </div>
          </div>
        ) : transformId === "sin" ? (
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1.5">
            <span className="text-[11px] font-tabular-mono text-[var(--math-ink-x)] font-semibold block">
              Bounded Uniform Support for sin(X)
            </span>
            <div className="flex gap-1.5">
              <button
                type="button"
                aria-pressed={sinDomain === "sym"}
                onClick={() => setSinDomain("sym")}
                className={`px-2 py-0.5 border text-xs font-tabular-mono cursor-pointer ${
                  sinDomain === "sym"
                    ? "border-[var(--math-ink-x)] bg-[#8D9FCE]/20 font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]"
                }`}
              >
                [-π, π]
              </button>
              <button
                type="button"
                aria-pressed={sinDomain === "pos"}
                onClick={() => setSinDomain("pos")}
                className={`px-2 py-0.5 border text-xs font-tabular-mono cursor-pointer ${
                  sinDomain === "pos"
                    ? "border-[var(--math-ink-x)] bg-[#8D9FCE]/20 font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]"
                }`}
              >
                [0, 2π]
              </button>
            </div>
          </div>
        ) : (
          <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
            <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
              <span className="text-[var(--math-ink-x)] font-semibold">
                Input Mean μ (Shift X)
              </span>
              <span className="font-semibold text-[var(--text-primary)]">
                {transformId === "discrete_quad" ? "Discrete" : `μ = ${inputMu.toFixed(2)}`}
              </span>
            </div>
            <input
              type="range"
              min={-1.5}
              max={1.5}
              step={0.1}
              disabled={transformId === "discrete_quad"}
              value={inputMu}
              onChange={(e) => setInputMu(Number(e.target.value))}
              aria-label="Input Normal mean mu"
              className="w-full accent-[#8D9FCE] cursor-pointer disabled:opacity-40"
            />
          </label>
        )}

        <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-sweep)] font-semibold">
              Horizontal Probe y₀
            </span>
            <span className="font-semibold text-[var(--text-primary)]">
              y₀ = {fmt(activeProbeY, 2)}
            </span>
          </div>
          <input
            type="range"
            min={model.yMin + 0.05}
            max={model.yMax - 0.05}
            step={model.isDiscrete ? 0.5 : 0.05}
            value={activeProbeY}
            onChange={(e) => setYProbe(Number(e.target.value))}
            aria-label="Output probe value y0"
            className="w-full accent-[#D35323] cursor-pointer"
          />
        </label>

        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex items-center">
          <div className="overflow-x-auto w-full text-xs">
            <KaTeXMath math={model.gLatex} />
          </div>
        </div>
      </div>

      {/* Triple Synchronized SVG Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* 1. Input Distribution f_X(x) */}
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-tabular-mono">
            <span className="text-[var(--math-ink-x)] font-semibold">
              1. Input {model.isDiscrete ? "PMF p_X(x)" : "PDF f_X(x)"}
            </span>
            <span className="text-[var(--math-ink-sweep)] tabular-nums">
              {probeRoots.length} root{probeRoots.length === 1 ? "" : "s"}
            </span>
          </div>
          <svg
            viewBox={`0 0 ${w} ${h}`}
            role="img"
            aria-label={`Input distribution f_X(x) highlighting ${probeRoots.length} preimage roots for y0=${fmt(activeProbeY, 2)}.`}
            className="w-full h-[215px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
          >
            <line
              x1={padL}
              x2={w - padR}
              y1={toXPdfY(0)}
              y2={toXPdfY(0)}
              stroke="var(--border-strong)"
              strokeWidth={1.1}
            />
            {model.isDiscrete ? (
              model.discretePx.map((d) => {
                const px = toX(d.x);
                const py = toXPdfY(d.p);
                const matched = probeRoots.some((r) => Math.abs(r.x - d.x) < 1e-4);
                return (
                  <g key={d.x}>
                    <line
                      x1={px}
                      x2={px}
                      y1={toXPdfY(0)}
                      y2={py}
                      stroke={matched ? "#D35323" : "#8D9FCE"}
                      strokeWidth={3.2}
                    />
                    <circle cx={px} cy={py} r={4.5} fill={matched ? "#D35323" : "#8D9FCE"} />
                    <text x={px} y={toXPdfY(0) + 14} textAnchor="middle" fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">
                      {d.x}
                    </text>
                  </g>
                );
              })
            ) : (
              <>
                <path d={fxPath} fill="none" stroke="#8D9FCE" strokeWidth={2.2} />
                {probeRoots.map((r, idx) => (
                  <g key={idx}>
                    <line
                      x1={toX(r.x)}
                      x2={toX(r.x)}
                      y1={toXPdfY(0)}
                      y2={toXPdfY(r.fx)}
                      stroke="#D35323"
                      strokeWidth={1.8}
                      strokeDasharray="3 2"
                    />
                    <circle cx={toX(r.x)} cy={toXPdfY(r.fx)} r={4} fill="#D35323" />
                  </g>
                ))}
              </>
            )}
          </svg>
        </div>

        {/* 2. Mapping y = g(x) */}
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-tabular-mono">
            <span className="text-[var(--math-ink-grid)] font-semibold">
              2. Mapping Curve y = g(x)
            </span>
            <span className="text-[var(--text-muted)]">Preimage Slice y₀</span>
          </div>
          <svg
            viewBox={`0 0 ${w} ${h}`}
            role="img"
            aria-label={`Mapping curve y=g(x) with horizontal slice at y0=${fmt(activeProbeY, 2)}.`}
            className="w-full h-[215px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
          >
            <line
              x1={padL}
              x2={w - padR}
              y1={toY(0)}
              y2={toY(0)}
              stroke="var(--border-subtle)"
              strokeDasharray="3 3"
            />
            {model.isDiscrete ? (
              model.discretePx.map((d) => {
                const y = model.g(d.x);
                const matched = Math.abs(y - activeProbeY) < 1e-4;
                return (
                  <circle
                    key={d.x}
                    cx={toX(d.x)}
                    cy={toY(y)}
                    r={matched ? 5.5 : 4}
                    fill={matched ? "#D35323" : "#AAA36D"}
                  />
                );
              })
            ) : (
              <path d={gPath} fill="none" stroke="#AAA36D" strokeWidth={2.2} />
            )}

            {/* Horizontal slice y = y0 */}
            <line
              x1={padL}
              x2={w - padR}
              y1={toY(activeProbeY)}
              y2={toY(activeProbeY)}
              stroke="#D35323"
              strokeWidth={1.6}
              strokeDasharray="4 3"
            />
            {probeRoots.map((r, idx) => (
              <g key={idx}>
                <line
                  x1={toX(r.x)}
                  x2={toX(r.x)}
                  y1={toY(activeProbeY)}
                  y2={padT + ph}
                  stroke="#D35323"
                  strokeWidth={1.1}
                  strokeDasharray="2 2"
                />
                <circle cx={toX(r.x)} cy={toY(activeProbeY)} r={4.2} fill="#D35323" />
              </g>
            ))}
          </svg>
        </div>

        {/* 3. Output PDF/PMF f_Y(y) + 2,000 Monte Carlo Histogram */}
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-tabular-mono">
            <span className="text-[var(--math-ink-z)] font-semibold">
              3. Output {model.isDiscrete ? "PMF p_Y(y)" : "PDF f_Y(y)"} + 2,000 Sim
            </span>
            <span className="tabular-nums text-[var(--math-ink-z)] font-semibold">
              f_Y({fmt(activeProbeY, 2)}) = {fmt(fyAtProbe, 3)}
            </span>
          </div>
          <svg
            viewBox={`0 0 ${w} ${h}`}
            role="img"
            aria-label={`Output distribution f_Y(y) overlaid with 2000 Monte Carlo transformed draws.`}
            className="w-full h-[215px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
          >
            <line
              x1={padL}
              x2={w - padR}
              y1={toYPdfY(0)}
              y2={toYPdfY(0)}
              stroke="var(--border-strong)"
              strokeWidth={1.1}
            />

            {model.isDiscrete ? (
              [0, 1, 4].map((yv) => {
                const exactP = model.fy(yv);
                const simP = (model.discreteYCounts[yv] ?? 0) / 2000;
                const px = toYAxisX(yv);
                return (
                  <g key={yv}>
                    <rect
                      x={px - 10}
                      y={toYPdfY(simP)}
                      width={20}
                      height={Math.max(1, toYPdfY(0) - toYPdfY(simP))}
                      fill="#8D9FCE"
                      fillOpacity={0.35}
                      stroke="#8D9FCE"
                    />
                    <line
                      x1={px}
                      x2={px}
                      y1={toYPdfY(0)}
                      y2={toYPdfY(exactP)}
                      stroke="#029091"
                      strokeWidth={3}
                    />
                    <circle cx={px} cy={toYPdfY(exactP)} r={4.5} fill="#029091" />
                    <text x={px} y={toYPdfY(0) + 14} textAnchor="middle" fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">
                      {yv}
                    </text>
                  </g>
                );
              })
            ) : (
              <>
                {model.hist?.bins.map((b, i) => {
                  const x0 = toYAxisX(b.x0);
                  const x1 = toYAxisX(b.x1);
                  const yTop = toYPdfY(b.density);
                  return (
                    <rect
                      key={i}
                      x={x0}
                      y={yTop}
                      width={Math.max(1, x1 - x0 - 0.6)}
                      height={Math.max(0, toYPdfY(0) - yTop)}
                      fill="#8D9FCE"
                      fillOpacity={0.32}
                    />
                  );
                })}
                <path d={fyPath} fill="none" stroke="#029091" strokeWidth={2.4} />
              </>
            )}

            {/* Probe vertical pin on Y */}
            <line
              x1={toYAxisX(activeProbeY)}
              x2={toYAxisX(activeProbeY)}
              y1={padT}
              y2={toYPdfY(0)}
              stroke="#D35323"
              strokeWidth={1.4}
              strokeDasharray="3 2"
            />
            <circle
              cx={toYAxisX(activeProbeY)}
              cy={toYPdfY(fyAtProbe)}
              r={4.2}
              fill="#D35323"
            />
          </svg>
        </div>
      </div>

      {/* Bottom Formula & Root Contributions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-xs font-tabular-mono tabular-nums">
        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1">
          <span className="text-[10px] uppercase tracking-wider text-[var(--math-ink-sweep)] block font-semibold">
            Preimage Branch Breakdown at y₀ = {fmt(activeProbeY, 2)}
          </span>
          {probeRoots.length === 0 ? (
            <div className="text-[var(--text-secondary)]">
              Outside image range g(Ω) → f_Y(y₀) = 0.
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {probeRoots.map((r, i) => (
                <div
                  key={i}
                  className="px-2 py-1 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[11px]"
                >
                  x_{i + 1}={fmt(r.x, 2)} • |g&apos;|={fmt(r.slopeAbs, 2)} → +{fmt(r.contribution, 3)}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex items-center">
          <div className="overflow-x-auto w-full">
            <KaTeXMath math="f_Y(y) = \sum_{x_i : g(x_i) = y} \frac{f_X(x_i)}{|g'(x_i)|}" />
          </div>
        </div>
      </div>
    </section>
  );
}
