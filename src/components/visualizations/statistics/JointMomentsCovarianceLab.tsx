"use client";

import React, { useMemo, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { createSeededRng, sampleMean, sampleNormal } from "./statMath";

type MomentMode = "correlated" | "parabola" | "unit_circle" | "discrete_table";
type DiscreteShape = "diamond" | "discrete_parabola";

function fmt(n: number, digits = 3): string {
  return (Math.abs(n) < 1e-8 ? 0 : n).toFixed(digits);
}

/**
 * S.6.2 — Product Moments, Correlation, Total Expectation & Independence vs. Zero Covariance Lab.
 */
export function JointMomentsCovarianceLab() {
  const [mode, setMode] = useState<MomentMode>("parabola");
  const [slope, setSlope] = useState<number>(0.85);
  const [noiseSd, setNoiseSd] = useState<number>(0.35);
  const [discreteShape, setDiscreteShape] = useState<DiscreteShape>("diamond");
  const [seed, setSeed] = useState<number>(1);

  const sim = useMemo(() => {
    const rng = createSeededRng(20260602 + seed * 359);
    const nPts = 240;
    const pts: Array<{ x: number; y: number }> = [];

    if (mode === "correlated") {
      for (let i = 0; i < nPts; i++) {
        const x = -1.5 + 3 * rng();
        const y = slope * x + noiseSd * sampleNormal(rng, 0, 1);
        pts.push({ x, y });
      }
    } else if (mode === "parabola") {
      for (let i = 0; i < nPts; i++) {
        const x = -1 + 2 * rng();
        const y = x * x + (noiseSd * 0.25) * sampleNormal(rng, 0, 1);
        pts.push({ x, y });
      }
    } else if (mode === "unit_circle") {
      for (let i = 0; i < nPts; i++) {
        const theta = 2 * Math.PI * rng();
        pts.push({ x: Math.cos(theta), y: Math.sin(theta) });
      }
    } else {
      const atoms =
        discreteShape === "diamond"
          ? [
              { x: 1, y: 0 },
              { x: -1, y: 0 },
              { x: 0, y: 1 },
              { x: 0, y: -1 },
            ]
          : [
              { x: -1, y: 1 },
              { x: 0, y: 0 },
              { x: 1, y: 1 },
            ];
      for (let i = 0; i < atoms.length; i++) {
        pts.push(atoms[i]);
      }
    }

    const xs = pts.map((p) => p.x);
    const ys = pts.map((p) => p.y);
    const ex = sampleMean(xs);
    const ey = sampleMean(ys);
    const exy = sampleMean(pts.map((p) => p.x * p.y));
    const cov = exy - ex * ey;
    const varX = sampleMean(xs.map((x) => (x - ex) ** 2));
    const varY = sampleMean(ys.map((y) => (y - ey) ** 2));
    const rho =
      varX > 1e-10 && varY > 1e-10 ? cov / Math.sqrt(varX * varY) : 0;

    // Exact theoretical quantities & Law of Total Variance decomposition
    let theoCov = 0;
    let theoRho = 0;
    let theoEY = 0;
    let expCondVar = 0; // E[Var(Y | X)]
    let varCondExp = 0; // Var(E[Y | X])
    let isIndependent = false;
    let condExpFn = (x: number) => 0 * x;
    let condSdFn = (x: number) => 0 * x;
    let formulaLatex = "";
    let note = "";

    if (mode === "correlated") {
      const vx = (3 * 3) / 12; // Var(U(-1.5, 1.5)) = 0.75
      theoCov = slope * vx;
      const vy = slope * slope * vx + noiseSd * noiseSd;
      theoRho = vy > 1e-10 ? theoCov / Math.sqrt(vx * vy) : 0;
      theoEY = 0;
      expCondVar = noiseSd * noiseSd;
      varCondExp = slope * slope * vx;
      isIndependent = Math.abs(slope) < 1e-6;
      condExpFn = (x) => slope * x;
      condSdFn = () => noiseSd;
      formulaLatex = `Y = ${slope.toFixed(2)}X + \\varepsilon,\\; \\mathbb{E}[Y\\mid X=x] = ${slope.toFixed(2)}x`;
      note =
        "Linear signal + Gaussian noise: ρ = 0 happens only when slope β = 0 (making X and Y independent here).";
    } else if (mode === "parabola") {
      const epsVar = (noiseSd * 0.25) ** 2;
      theoCov = 0;
      theoRho = 0;
      theoEY = 1 / 3;
      expCondVar = epsVar;
      varCondExp = 4 / 45; // Var(X^2) for X ~ U(-1, 1)
      isIndependent = false;
      condExpFn = (x) => x * x;
      condSdFn = () => noiseSd * 0.25;
      formulaLatex =
        "Y = X^2 + \\varepsilon,\\; \\mathbb{E}[XY]=\\mathbb{E}[X^3]=0 \\implies \\operatorname{Cov}(X,Y)=0";
      note =
        "Classic Zero-Covariance Trap: ρ = 0 because positive & negative slopes cancel symmetrically, yet Y is almost deterministically X²!";
    } else if (mode === "unit_circle") {
      theoCov = 0;
      theoRho = 0;
      theoEY = 0;
      // 1D Unit Circle (cos Θ, sin Θ): E[Y|X=x] = 0, Var(Y|X=x) = 1 - x^2 => E[Var(Y|X)] = E[1 - cos^2 Θ] = 0.5
      expCondVar = 0.5;
      varCondExp = 0;
      isIndependent = false;
      condExpFn = () => 0;
      condSdFn = (x) => Math.sqrt(Math.max(0, 1 - x * x));
      formulaLatex =
        "(X,Y)=(\\cos\\Theta,\\sin\\Theta),\\; \\mathbb{E}[Y\\mid X=x]=0,\\; \\operatorname{Var}(Y\\mid X=x)=1-x^2";
      note =
        "1D Unit Circle (distinct from 2D Uniform Disk where Var(Y|X=x) = (1−x²)/3!): Var(E[Y|X]) = 0, so ALL of Var(Y)=0.5 lives inside E[Var(Y|X)].";
    } else if (discreteShape === "diamond") {
      theoCov = 0;
      theoRho = 0;
      theoEY = 0;
      // P(X=0)=1/2 -> Y=±1 (Var=1); P(X=±1)=1/4 -> Y=0 (Var=0). E[Var(Y|X)] = 0.5*1 + 0.5*0 = 0.5
      expCondVar = 0.5;
      varCondExp = 0;
      isIndependent = false;
      condExpFn = () => 0;
      condSdFn = (x) => (Math.abs(x) < 0.2 ? 1 : 0);
      formulaLatex =
        "P(X=1, Y=1) = 0 \\neq P(X=1)P(Y=1) = \\tfrac{1}{16},\\; \\operatorname{Cov}(X,Y)=0";
      note =
        "4-point Diamond {(±1,0), (0,±1)}: E[XY] = 0 so Cov = 0, yet knowing X = 1 forces Y = 0 deterministically!";
    } else {
      theoCov = 0;
      theoRho = 0;
      theoEY = 2 / 3;
      expCondVar = 0;
      varCondExp = 2 / 9;
      isIndependent = false;
      condExpFn = (x) => x * x;
      condSdFn = () => 0;
      formulaLatex =
        "\\{(-1,1),(0,0),(1,1)\\}:\\; \\operatorname{Cov}(X,Y)=0,\\; \\operatorname{Var}(Y)=\\operatorname{Var}(\\mathbb{E}[Y\\mid X])=\\tfrac{2}{9}";
      note =
        "3-point Symmetric Parabola: zero covariance yet Y = X² is a deterministic function of X.";
    }

    return {
      pts,
      ex,
      ey,
      exy,
      cov,
      rho,
      varY,
      theoCov,
      theoRho,
      theoEY,
      expCondVar,
      varCondExp,
      totalTheoVarY: expCondVar + varCondExp,
      isIndependent,
      condExpFn,
      condSdFn,
      formulaLatex,
      note,
    };
  }, [mode, slope, noiseSd, discreteShape, seed]);

  // SVG plot bounds
  const svgW = 460;
  const svgH = 300;
  const padL = 44;
  const padR = 20;
  const padT = 20;
  const padB = 34;
  const xMin = -1.8;
  const xMax = 1.8;
  const yMin = mode === "parabola" ? -0.4 : -1.8;
  const yMax = mode === "parabola" ? 1.5 : 1.8;
  const toX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * (svgW - padL - padR);
  const toY = (y: number) => padT + (1 - (y - yMin) / (yMax - yMin)) * (svgH - padT - padB);

  const condPath = useMemo(() => {
    const lo = mode === "unit_circle" ? -0.99 : mode === "parabola" ? -1 : -1.5;
    const hi = mode === "unit_circle" ? 0.99 : mode === "parabola" ? 1 : 1.5;
    let dMean = "";
    let dUp = "";
    let dDn = "";
    const steps = 80;
    for (let i = 0; i <= steps; i++) {
      const x = lo + (i / steps) * (hi - lo);
      const m = sim.condExpFn(x);
      const s = sim.condSdFn(x);
      const cmd = i === 0 ? "M" : "L";
      dMean += `${cmd} ${toX(x).toFixed(1)} ${toY(m).toFixed(1)} `;
      dUp += `${cmd} ${toX(x).toFixed(1)} ${toY(m + s).toFixed(1)} `;
      dDn += `${cmd} ${toX(x).toFixed(1)} ${toY(m - s).toFixed(1)} `;
    }
    return { dMean, dUp, dDn };
  }, [mode, sim]);

  return (
    <section
      aria-label="Product Moments, Correlation, Total Expectation and Zero Covariance Laboratory"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 space-y-3.5"
    >
      {/* Header + Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5">
        <div>
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-grid)] block">
            Interactive Laboratory S.6.2 • Product Moments, Total Variance &amp; Cov(X,Y) = 0 ≠ Independence
          </span>
          <h2 className="font-math-serif text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
            Covariance, Correlation (<KaTeXMath math="\rho" />) &amp; Law of Total Expectation/Variance
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "parabola" as const, label: "Parabola Y=X² (ρ=0!)" },
            { id: "unit_circle" as const, label: "Unit Circle (cos Θ, sin Θ)" },
            { id: "correlated" as const, label: "Linear + Noise" },
            { id: "discrete_table" as const, label: "Discrete Joint Table" },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={mode === m.id}
              onClick={() => setMode(m.id)}
              className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer ${
                mode === m.id
                  ? "border-[var(--math-ink-sweep)] bg-[#D35323]/18 text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Mode Controls */}
      <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-wrap items-center justify-between gap-3">
        {mode === "correlated" && (
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-z)] font-semibold">Linear Slope β</span>
                <span>β = {fmt(slope, 2)}</span>
              </div>
              <input type="range" min={-1.2} max={1.2} step={0.05} value={slope} onChange={(e) => setSlope(Number(e.target.value))} aria-label="Linear slope beta" className="w-full accent-[#029091] cursor-pointer" />
            </label>
            <label className="space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-x)] font-semibold">Noise SD σ_ε</span>
                <span>σ_ε = {fmt(noiseSd, 2)}</span>
              </div>
              <input type="range" min={0.08} max={1.0} step={0.04} value={noiseSd} onChange={(e) => setNoiseSd(Number(e.target.value))} aria-label="Noise standard deviation" className="w-full accent-[#8D9FCE] cursor-pointer" />
            </label>
          </div>
        )}
        {mode === "parabola" && (
          <label className="flex-1 space-y-1 block">
            <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
              <span className="text-[var(--math-ink-x)] font-semibold">Jitter Scale on Y = X²</span>
              <span>σ_ε = {fmt(noiseSd * 0.25, 2)}</span>
            </div>
            <input type="range" min={0} max={1.0} step={0.05} value={noiseSd} onChange={(e) => setNoiseSd(Number(e.target.value))} aria-label="Parabola jitter scale" className="w-full accent-[#8D9FCE] cursor-pointer" />
          </label>
        )}
        {mode === "unit_circle" && (
          <div className="text-xs font-tabular-mono text-[var(--math-ink-z)] font-semibold">
            1D Circular Parameterization: Θ ~ U(0, 2π), X = cos Θ, Y = sin Θ (ρ = 0, Var(Y|X=x) = 1 − x²)
          </div>
        )}
        {mode === "discrete_table" && (
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              aria-pressed={discreteShape === "diamond"}
              onClick={() => setDiscreteShape("diamond")}
              className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer ${
                discreteShape === "diamond"
                  ? "border-[var(--math-ink-z)] bg-[#029091]/18 font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-panel)]"
              }`}
            >
              4-Point Diamond
            </button>
            <button
              type="button"
              aria-pressed={discreteShape === "discrete_parabola"}
              onClick={() => setDiscreteShape("discrete_parabola")}
              className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer ${
                discreteShape === "discrete_parabola"
                  ? "border-[var(--math-ink-z)] bg-[#029091]/18 font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-panel)]"
              }`}
            >
              3-Point Parabola
            </button>
          </div>
        )}
        {mode !== "discrete_table" && (
          <button
            type="button"
            onClick={() => setSeed((s) => s + 1)}
            className="px-2.5 py-1 border border-[var(--border-subtle)] bg-[var(--bg-panel)] hover:border-[var(--math-ink-sweep)] text-xs font-tabular-mono cursor-pointer"
          >
            Resample (n=240)
          </button>
        )}
      </div>

      {/* Main Split: Left Joint Scatter + E[Y|X=x], Right Moments & Law of Total Variance */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-3.5">
        <div className="xl:col-span-6 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
          <div className="flex items-center justify-between text-xs font-tabular-mono">
            <span className="text-[var(--math-ink-sweep)] font-semibold">
              Joint Scatter (X, Y) &amp; Conditional Mean E[Y | X = x]
            </span>
            <span className="text-[var(--text-muted)]">
              Teal=Points • Orange=E[Y|X]
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            role="img"
            aria-label={`Joint scatter plot for ${mode} with theoretical correlation ${fmt(sim.theoRho, 3)} and conditional expectation curve.`}
            className="w-full h-[275px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
          >
            <line x1={padL} x2={svgW - padR} y1={toY(0)} y2={toY(0)} stroke="var(--border-strong)" strokeWidth={1} />
            <line x1={toX(0)} x2={toX(0)} y1={padT} y2={svgH - padB} stroke="var(--border-strong)" strokeWidth={1} />

            {mode === "unit_circle" && (
              <ellipse
                cx={toX(0)}
                cy={toY(0)}
                rx={Math.abs(toX(1) - toX(0))}
                ry={Math.abs(toY(0) - toY(1))}
                fill="none"
                stroke="#8D9FCE"
                strokeDasharray="4 3"
                strokeWidth={1.2}
              />
            )}

            {sim.pts.map((p, idx) => (
              <circle
                key={idx}
                cx={toX(p.x)}
                cy={toY(p.y)}
                r={mode === "discrete_table" ? 6 : 2.6}
                fill="#029091"
                fillOpacity={mode === "discrete_table" ? 0.9 : 0.65}
              />
            ))}

            {mode !== "discrete_table" && (
              <>
                <path d={condPath.dUp} fill="none" stroke="#AAA36D" strokeDasharray="3 3" strokeWidth={1.3} />
                <path d={condPath.dDn} fill="none" stroke="#AAA36D" strokeDasharray="3 3" strokeWidth={1.3} />
                <path d={condPath.dMean} fill="none" stroke="#D35323" strokeWidth={2.5} />
              </>
            )}

            <text x={svgW / 2} y={svgH - 8} textAnchor="middle" fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">
              X (dashed olive = ±√Var(Y | X=x))
            </text>
          </svg>
        </div>

        <div className="xl:col-span-6 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2.5 flex flex-col justify-between">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-tabular-mono tabular-nums">
            <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
              <span className="text-[10px] text-[var(--text-muted)] block">Empirical E[X], E[Y]</span>
              <span className="font-semibold">{fmt(sim.ex, 2)}, {fmt(sim.ey, 2)}</span>
            </div>
            <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
              <span className="text-[10px] text-[var(--text-muted)] block">Product Moment E[XY]</span>
              <span className="font-semibold">{fmt(sim.exy, 3)}</span>
            </div>
            <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
              <span className="text-[10px] text-[var(--text-muted)] block">Cov(X,Y) (Theory | Sim)</span>
              <span className="font-semibold text-[var(--math-ink-sweep)]">
                {fmt(sim.theoCov, 3)} | {fmt(sim.cov, 3)}
              </span>
            </div>
            <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
              <span className="text-[10px] text-[var(--text-muted)] block">Correlation ρ</span>
              <span className="font-semibold text-[var(--math-ink-z)]">
                {fmt(sim.theoRho, 3)} (sim {fmt(sim.rho, 2)})
              </span>
            </div>
            <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
              <span className="text-[10px] text-[var(--text-muted)] block">Independence Check</span>
              <span className={`font-semibold ${sim.isIndependent ? "text-[var(--math-ink-y)]" : "text-[var(--math-ink-upper)]"}`}>
                {sim.isIndependent ? "INDEPENDENT" : "DEPENDENT"}
              </span>
            </div>
            <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
              <span className="text-[10px] text-[var(--text-muted)] block">Total Exp. E[E[Y|X]]</span>
              <span className="font-semibold text-[var(--math-ink-y)]">
                {fmt(sim.theoEY, 3)} = E[Y]
              </span>
            </div>
          </div>

          {/* Law of Total Variance Decomposition */}
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-1.5 text-xs font-tabular-mono tabular-nums">
            <div className="flex justify-between">
              <span className="font-semibold text-[var(--text-primary)]">
                Law of Total Variance (Eve&apos;s Law)
              </span>
              <span>
                Var(Y) = {fmt(sim.totalTheoVarY, 3)}
              </span>
            </div>
            <div className="w-full h-3 flex border border-[var(--border-subtle)] overflow-hidden">
              <div
                style={{
                  width: `${sim.totalTheoVarY > 1e-8 ? (sim.expCondVar / sim.totalTheoVarY) * 100 : 50}%`,
                  backgroundColor: "#8D9FCE",
                }}
              />
              <div
                style={{
                  width: `${sim.totalTheoVarY > 1e-8 ? (sim.varCondExp / sim.totalTheoVarY) * 100 : 50}%`,
                  backgroundColor: "#D35323",
                }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-[var(--text-secondary)]">
              <span className="text-[var(--math-ink-x)]">E[Var(Y|X)] = {fmt(sim.expCondVar, 3)}</span>
              <span className="text-[var(--math-ink-sweep)]">Var(E[Y|X]) = {fmt(sim.varCondExp, 3)}</span>
            </div>
          </div>

          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-1.5">
            <div className="overflow-x-auto text-xs">
              <KaTeXMath math={sim.formulaLatex} />
            </div>
            <p className="text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
              {sim.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
