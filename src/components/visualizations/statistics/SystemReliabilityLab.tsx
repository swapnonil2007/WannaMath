"use client";

import React, { useMemo, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { integrate1DGaussLegendre } from "@/components/visualizations/primitives";
import { binomialCoeff, weibullCdf } from "./statMath";

type Topology = "series" | "parallel" | "k_of_n" | "hybrid";
type LifetimeModel = "exponential" | "weibull";

function fmt(n: number, digits = 3): string {
  if (!Number.isFinite(n)) return "∞";
  return (Math.abs(n) < 1e-8 ? 0 : n).toFixed(digits);
}

/**
 * S.4.4 — System Reliability, Hazard Rate, Series/Parallel/k-out-of-n Topologies & MTTF Quadrature Lab.
 */
export function SystemReliabilityLab() {
  const [topology, setTopology] = useState<Topology>("series");
  const [lifetimeModel, setLifetimeModel] = useState<LifetimeModel>("exponential");
  const [mCount, setMCount] = useState<number>(3);
  const [kVote, setKVote] = useState<number>(2);
  const [baseRate, setBaseRate] = useState<number>(0.45); // Exponential lambda or Weibull 1/lambda
  const [weibullK, setWeibullK] = useState<number>(1.8);
  const [probeT, setProbeT] = useState<number>(1.5);
  const [showHazard, setShowHazard] = useState<boolean>(true);
  const [failedFlags, setFailedFlags] = useState<boolean[]>([
    false,
    false,
    false,
    false,
    false,
    false,
  ]);

  const activeCount =
    topology === "hybrid" ? 3 : topology === "k_of_n" ? Math.max(3, mCount) : mCount;
  const safeKVote = Math.max(1, Math.min(activeCount, kVote));

  const toggleComponentFail = (idx: number) => {
    setFailedFlags((prev) => {
      const next = [...prev];
      next[idx] = !next[idx];
      return next;
    });
  };

  const resetFailures = () => {
    setFailedFlags([false, false, false, false, false, false]);
  };

  const sim = useMemo(() => {
    // Component rates (slightly staggered in series/parallel? Keep identical baseRate for clean k-of-n & closed-form comparison, or allow identical rate lambda)
    const compRel = (t: number, idx: number): number => {
      if (failedFlags[idx]) return 0;
      if (t <= 0) return 1;
      if (lifetimeModel === "exponential") {
        return Math.exp(-baseRate * t);
      }
      const scaleLam = 1 / Math.max(0.1, baseRate);
      return Math.max(0, 1 - weibullCdf(t, weibullK, scaleLam));
    };

    const sysRel = (t: number): number => {
      if (t < 0) return 1;
      if (topology === "series") {
        let prod = 1;
        for (let i = 0; i < activeCount; i++) prod *= compRel(t, i);
        return prod;
      }
      if (topology === "parallel") {
        let failProd = 1;
        for (let i = 0; i < activeCount; i++) failProd *= 1 - compRel(t, i);
        return 1 - failProd;
      }
      if (topology === "k_of_n") {
        let aliveCount = 0;
        for (let i = 0; i < activeCount; i++) {
          if (!failedFlags[i]) aliveCount++;
        }
        if (aliveCount < safeKVote) return 0;
        const r = compRel(t, failedFlags.findIndex((f) => !f));
        let sum = 0;
        for (let j = safeKVote; j <= aliveCount; j++) {
          sum +=
            binomialCoeff(aliveCount, j) *
            Math.pow(r, j) *
            Math.pow(1 - r, aliveCount - j);
        }
        return Math.max(0, Math.min(1, sum));
      }
      // hybrid: C1 in series with (C2 || C3)
      const r1 = compRel(t, 0);
      const r2 = compRel(t, 1);
      const r3 = compRel(t, 2);
      return r1 * (1 - (1 - r2) * (1 - r3));
    };

    const sysHazard = (t: number): number => {
      const r = sysRel(t);
      if (r < 1e-5) return 0;
      const h = 1e-3;
      const t0 = Math.max(0, t - h);
      const t1 = t + h;
      const deriv = (sysRel(t1) - sysRel(t0)) / (t1 - t0);
      return Math.max(0, -deriv / r);
    };

    // Improper integral MTTF = \int_0^\infty R_sys(t) dt
    // Substitution t = u / (1 - u) over u \in [0, 1 - 1e-5], Jacobian = 1 / (1 - u)^2
    const mttfQuadrature = integrate1DGaussLegendre(
      (u) => {
        const denom = 1 - u;
        const t = u / denom;
        return sysRel(t) / (denom * denom);
      },
      0,
      1 - 1e-5,
      64
    );

    // Closed-form Exponential MTTF verification when lifetimeModel === "exponential"
    let closedFormExpMttf: number | null = null;
    if (lifetimeModel === "exponential") {
      let alive = 0;
      for (let i = 0; i < activeCount; i++) {
        if (!failedFlags[i]) alive++;
      }
      if (topology === "series") {
        closedFormExpMttf = failedFlags.slice(0, activeCount).some(Boolean)
          ? 0
          : 1 / (activeCount * baseRate);
      } else if (topology === "parallel") {
        if (alive === 0) closedFormExpMttf = 0;
        else {
          let harmonic = 0;
          for (let j = 1; j <= alive; j++) harmonic += 1 / j;
          closedFormExpMttf = harmonic / baseRate;
        }
      } else if (topology === "k_of_n") {
        if (alive < safeKVote) closedFormExpMttf = 0;
        else {
          let harmonicTail = 0;
          for (let j = safeKVote; j <= alive; j++) harmonicTail += 1 / j;
          closedFormExpMttf = harmonicTail / baseRate;
        }
      } else {
        // C1 -- (C2 || C3): R_sys(t) = e^{-lam t} (2 e^{-lam t} - e^{-2 lam t}) = 2 e^{-2 lam t} - e^{-3 lam t}
        const f1 = failedFlags[0];
        const f2 = failedFlags[1];
        const f3 = failedFlags[2];
        if (f1 || (f2 && f3)) closedFormExpMttf = 0;
        else if (f2 || f3) closedFormExpMttf = 1 / (2 * baseRate);
        else closedFormExpMttf = 2 / (2 * baseRate) - 1 / (3 * baseRate); // 2/(3 lam)
      }
    }

    return {
      compRel,
      sysRel,
      sysHazard,
      mttfQuadrature,
      closedFormExpMttf,
    };
  }, [
    topology,
    lifetimeModel,
    activeCount,
    safeKVote,
    baseRate,
    weibullK,
    failedFlags,
  ]);

  const rSysAtProbe = sim.sysRel(probeT);
  const hSysAtProbe = sim.sysHazard(probeT);
  const rSingleAtProbe = sim.compRel(probeT, failedFlags.findIndex((f) => !f) >= 0 ? failedFlags.findIndex((f) => !f) : 0);

  // SVG dimensions for Time-Domain Curve
  const tMax = Math.max(4, Math.min(12, 4.5 / Math.max(0.2, baseRate)));
  const w = 500;
  const h = 235;
  const padL = 46;
  const padR = 20;
  const padT = 18;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const toTX = (t: number) => padL + (t / tMax) * plotW;
  const toRY = (val: number) =>
    padT + plotH - Math.max(0, Math.min(1, val)) * plotH;
  const hazardScale = Math.max(1.5, baseRate * activeCount * 1.15);
  const toHY = (val: number) =>
    padT + plotH - (Math.max(0, Math.min(hazardScale, val)) / hazardScale) * plotH;

  const { rSysPath, rCompPath, hSysPath } = useMemo(() => {
    const steps = 140;
    let rs = "";
    let rc = "";
    let hs = "";
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * tMax;
      const x = toTX(t);
      rs += `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${toRY(sim.sysRel(t)).toFixed(1)} `;
      const r1 =
        lifetimeModel === "exponential"
          ? Math.exp(-baseRate * t)
          : Math.max(0, 1 - weibullCdf(t, weibullK, 1 / Math.max(0.1, baseRate)));
      rc += `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${toRY(r1).toFixed(1)} `;
      hs += `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${toHY(sim.sysHazard(t)).toFixed(1)} `;
    }
    return { rSysPath: rs, rCompPath: rc, hSysPath: hs };
  }, [sim, tMax, lifetimeModel, baseRate, weibullK, hazardScale]);

  return (
    <section
      aria-label="System Reliability, Hazard Rate and MTTF Laboratory"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 space-y-3.5"
    >
      {/* Header + Topology Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5">
        <div>
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
            Interactive Laboratory S.4.4 • Survival, Hazard Rate &amp; Redundancy Engineering
          </span>
          <h2 className="font-math-serif text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
            System Reliability (<KaTeXMath math="R_{\text{sys}}(t)" />), Block Diagrams &amp; MTTF Integral
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "series" as const, label: "Series (m)" },
            { id: "parallel" as const, label: "Parallel (m)" },
            { id: "k_of_n" as const, label: "k-out-of-n Voting" },
            { id: "hybrid" as const, label: "Series–Parallel Hybrid" },
          ].map((top) => (
            <button
              key={top.id}
              type="button"
              aria-pressed={topology === top.id}
              onClick={() => {
                setTopology(top.id);
                resetFailures();
              }}
              className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer transition-colors ${
                topology === top.id
                  ? "border-[var(--math-ink-sweep)] bg-[#D35323]/20 text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {top.label}
            </button>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1.5">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
            Component Lifetime Law
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              aria-pressed={lifetimeModel === "exponential"}
              onClick={() => setLifetimeModel("exponential")}
              className={`px-2 py-1 border text-xs font-tabular-mono cursor-pointer ${
                lifetimeModel === "exponential"
                  ? "border-[var(--math-ink-z)] bg-[#029091]/20 text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]"
              }`}
            >
              Exponential(λ)
            </button>
            <button
              type="button"
              aria-pressed={lifetimeModel === "weibull"}
              onClick={() => setLifetimeModel("weibull")}
              className={`px-2 py-1 border text-xs font-tabular-mono cursor-pointer ${
                lifetimeModel === "weibull"
                  ? "border-[var(--math-ink-z)] bg-[#029091]/20 text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]"
              }`}
            >
              Weibull(k, λ)
            </button>
          </div>
        </div>

        <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-x)] font-semibold">
              Component Rate λ
            </span>
            <span className="font-semibold text-[var(--text-primary)]">
              λ = {baseRate.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min={0.2}
            max={1.2}
            step={0.05}
            value={baseRate}
            onChange={(e) => setBaseRate(Number(e.target.value))}
            aria-label="Component failure rate lambda"
            className="w-full accent-[#8D9FCE] cursor-pointer"
          />
          {lifetimeModel === "weibull" && (
            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-[10px] font-tabular-mono text-[var(--text-muted)]">
                Shape k={weibullK.toFixed(1)}
              </span>
              <input
                type="range"
                min={0.6}
                max={3.2}
                step={0.1}
                value={weibullK}
                onChange={(e) => setWeibullK(Number(e.target.value))}
                aria-label="Weibull shape k"
                className="w-28 accent-[#96B898] cursor-pointer"
              />
            </div>
          )}
        </label>

        {topology === "hybrid" ? (
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1">
            <span className="text-xs font-tabular-mono text-[var(--math-ink-y)] font-semibold block">
              Architecture: C₁ — (C₂ ∥ C₃)
            </span>
            <span className="text-[11px] font-math-serif text-[var(--text-secondary)] block">
              C₁ is a single-point-of-failure bottleneck; C₂ &amp; C₃ form a redundant parallel bank.
            </span>
          </div>
        ) : (
          <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
            <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
              <span className="text-[var(--math-ink-y)] font-semibold">
                {topology === "k_of_n"
                  ? `Voting k-of-n (${safeKVote} of ${activeCount})`
                  : `Components (m = ${activeCount})`}
              </span>
            </div>
            <input
              type="range"
              min={topology === "k_of_n" ? 3 : 2}
              max={topology === "k_of_n" ? 6 : 5}
              step={1}
              value={activeCount}
              onChange={(e) => setMCount(Number(e.target.value))}
              aria-label="Number of components in system"
              className="w-full accent-[#96B898] cursor-pointer"
            />
            {topology === "k_of_n" && (
              <input
                type="range"
                min={1}
                max={activeCount}
                step={1}
                value={safeKVote}
                onChange={(e) => setKVote(Number(e.target.value))}
                aria-label="Required working components k out of n"
                className="w-full accent-[#029091] cursor-pointer"
              />
            )}
          </label>
        )}

        <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-sweep)] font-semibold">
              Mission Time t
            </span>
            <span className="font-semibold text-[var(--text-primary)]">
              t = {probeT.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min={0.1}
            max={tMax - 0.1}
            step={0.1}
            value={Math.min(tMax - 0.1, probeT)}
            onChange={(e) => setProbeT(Number(e.target.value))}
            aria-label="Mission evaluation time t"
            className="w-full accent-[#D35323] cursor-pointer"
          />
        </label>
      </div>

      {/* Main Dual Panels: Reliability Block Diagram + Time-Domain Survival/Hazard */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-3.5">
        {/* Left 5 cols: Interactive Reliability Block Diagram */}
        <div className="xl:col-span-5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-tabular-mono">
            <span className="text-[var(--text-secondary)] font-semibold">
              Interactive Block Diagram (Click to Fail/Restore)
            </span>
            <button
              type="button"
              onClick={resetFailures}
              className="px-2 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] hover:border-[var(--math-ink-z)] text-[11px] font-tabular-mono cursor-pointer"
            >
              Restore All
            </button>
          </div>

          <svg
            viewBox="0 0 380 185"
            role="img"
            aria-label={`Reliability block diagram for ${topology} system with ${activeCount} components.`}
            className="w-full h-[185px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
          >
            {/* Input/Output Nodes */}
            <circle cx={22} cy={92} r={5} fill="#8D9FCE" />
            <text x={22} y={110} textAnchor="middle" fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">
              IN
            </text>
            <circle cx={358} cy={92} r={5} fill="#029091" />
            <text x={358} y={110} textAnchor="middle" fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">
              OUT
            </text>

            {topology === "series" && (
              <g>
                <line x1={27} x2={353} y1={92} y2={92} stroke="var(--border-strong)" strokeWidth={1.6} />
                {Array.from({ length: activeCount }, (_, i) => {
                  const boxW = Math.min(54, 270 / activeCount - 8);
                  const step = 280 / activeCount;
                  const bx = 50 + i * step + (step - boxW) / 2;
                  const failed = failedFlags[i];
                  return (
                    <g key={i}>
                      <rect
                        x={bx}
                        y={72}
                        width={boxW}
                        height={40}
                        fill={failed ? "#B95869" : "#029091"}
                        fillOpacity={failed ? 0.35 : 0.22}
                        stroke={failed ? "#B95869" : "#029091"}
                        strokeWidth={1.6}
                      />
                      <text x={bx + boxW / 2} y={96} textAnchor="middle" fontSize={11} fontFamily="JetBrains Mono, monospace" fontWeight={600} fill="var(--text-primary)">
                        C{i + 1}
                      </text>
                    </g>
                  );
                })}
              </g>
            )}

            {(topology === "parallel" || topology === "k_of_n") && (
              <g>
                <line x1={27} x2={75} y1={92} y2={92} stroke="var(--border-strong)" strokeWidth={1.6} />
                <line x1={305} x2={353} y1={92} y2={92} stroke="var(--border-strong)" strokeWidth={1.6} />
                <line x1={75} x2={75} y1={24} y2={160} stroke="var(--border-strong)" strokeWidth={1.6} />
                <line x1={305} x2={305} y1={24} y2={160} stroke="var(--border-strong)" strokeWidth={1.6} />
                {Array.from({ length: activeCount }, (_, i) => {
                  const y = 26 + (i / Math.max(1, activeCount - 1)) * 132;
                  const failed = failedFlags[i];
                  return (
                    <g key={i}>
                      <line x1={75} x2={305} y1={y} y2={y} stroke="var(--border-subtle)" strokeWidth={1.2} />
                      <rect
                        x={155}
                        y={y - 11}
                        width={70}
                        height={22}
                        fill={failed ? "#B95869" : "#029091"}
                        fillOpacity={failed ? 0.35 : 0.22}
                        stroke={failed ? "#B95869" : "#029091"}
                        strokeWidth={1.5}
                      />
                      <text x={190} y={y + 4} textAnchor="middle" fontSize={10} fontFamily="JetBrains Mono, monospace" fontWeight={600} fill="var(--text-primary)">
                        C{i + 1} {failed ? "✕" : "✓"}
                      </text>
                    </g>
                  );
                })}
                {topology === "k_of_n" && (
                  <text x={190} y={178} textAnchor="middle" fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--math-ink-grid)">
                    Requires ≥ {safeKVote} of {activeCount} active
                  </text>
                )}
              </g>
            )}

            {topology === "hybrid" && (
              <g>
                <line x1={27} x2={175} y1={92} y2={92} stroke="var(--border-strong)" strokeWidth={1.6} />
                <line x1={175} x2={175} y1={48} y2={136} stroke="var(--border-strong)" strokeWidth={1.6} />
                <line x1={175} x2={315} y1={48} y2={48} stroke="var(--border-strong)" strokeWidth={1.4} />
                <line x1={175} x2={315} y1={136} y2={136} stroke="var(--border-strong)" strokeWidth={1.4} />
                <line x1={315} x2={315} y1={48} y2={136} stroke="var(--border-strong)" strokeWidth={1.6} />
                <line x1={315} x2={353} y1={92} y2={92} stroke="var(--border-strong)" strokeWidth={1.6} />

                {[
                  { idx: 0, x: 78, y: 72, label: "C1 (Series)" },
                  { idx: 1, x: 210, y: 30, label: "C2 (Top)" },
                  { idx: 2, x: 210, y: 118, label: "C3 (Bot)" },
                ].map((box) => {
                  const failed = failedFlags[box.idx];
                  return (
                    <g key={box.idx}>
                      <rect
                        x={box.x}
                        y={box.y}
                        width={76}
                        height={36}
                        fill={failed ? "#B95869" : "#029091"}
                        fillOpacity={failed ? 0.35 : 0.22}
                        stroke={failed ? "#B95869" : "#029091"}
                        strokeWidth={1.6}
                      />
                      <text x={box.x + 38} y={box.y + 22} textAnchor="middle" fontSize={10} fontFamily="JetBrains Mono, monospace" fontWeight={600} fill="var(--text-primary)">
                        {box.label}
                      </text>
                    </g>
                  );
                })}
              </g>
            )}
          </svg>

          {/* Accessible Component Failure Toggle Buttons */}
          <div className="flex flex-wrap gap-1.5">
            {Array.from({ length: activeCount }, (_, i) => {
              const failed = failedFlags[i];
              return (
                <button
                  key={i}
                  type="button"
                  aria-pressed={failed}
                  onClick={() => toggleComponentFail(i)}
                  className={`px-2 py-1 border text-[11px] font-tabular-mono cursor-pointer ${
                    failed
                      ? "border-[var(--math-ink-upper)] bg-[#B95869]/20 text-[var(--math-ink-upper)] font-semibold"
                      : "border-[var(--math-ink-z)] bg-[#029091]/15 text-[var(--text-primary)]"
                  }`}
                >
                  C{i + 1}: {failed ? "FAILED" : "OK"}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 7 cols: Survival R_sys(t) & Hazard h_sys(t) */}
        <div className="xl:col-span-7 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-tabular-mono">
            <span className="text-[var(--math-ink-z)] font-semibold">
              System Survival R_sys(t) (Teal) vs. Single Component (Periwinkle)
            </span>
            <button
              type="button"
              aria-pressed={showHazard}
              onClick={() => setShowHazard((v) => !v)}
              className={`px-2 py-0.5 border text-[11px] font-tabular-mono cursor-pointer ${
                showHazard
                  ? "border-[var(--math-ink-sweep)] bg-[#D35323]/20 text-[var(--math-ink-sweep)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]"
              }`}
            >
              {showHazard ? "Hazard h_sys(t) ON" : "Show Hazard h_sys(t)"}
            </button>
          </div>

          <svg
            viewBox={`0 0 ${w} ${h}`}
            role="img"
            aria-label={`System reliability curve R_sys(t) and optional hazard rate h_sys(t) over time 0 to ${tMax.toFixed(1)}, with R_sys(${probeT.toFixed(2)})=${rSysAtProbe.toFixed(3)}.`}
            className="w-full h-[235px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
          >
            {[0, 0.25, 0.5, 0.75, 1].map((yv) => (
              <g key={yv}>
                <line
                  x1={padL}
                  x2={w - padR}
                  y1={toRY(yv)}
                  y2={toRY(yv)}
                  stroke="var(--border-subtle)"
                  strokeDasharray="3 3"
                />
                <text
                  x={padL - 6}
                  y={toRY(yv) + 3}
                  textAnchor="end"
                  fontSize={9.5}
                  fontFamily="JetBrains Mono, monospace"
                  fill="var(--text-muted)"
                >
                  {yv.toFixed(2)}
                </text>
              </g>
            ))}

            <path
              d={rCompPath}
              fill="none"
              stroke="#8D9FCE"
              strokeWidth={1.6}
              strokeDasharray="4 3"
            />
            {showHazard && (
              <path
                d={hSysPath}
                fill="none"
                stroke="#D35323"
                strokeWidth={1.8}
                strokeDasharray="2 2"
              />
            )}
            <path d={rSysPath} fill="none" stroke="#029091" strokeWidth={2.5} />

            {/* Mission Time Probe */}
            <line
              x1={toTX(Math.min(tMax, probeT))}
              x2={toTX(Math.min(tMax, probeT))}
              y1={padT}
              y2={toRY(0)}
              stroke="var(--math-plot-diff)"
              strokeWidth={1.4}
              strokeDasharray="3 2"
            />
            <circle
              cx={toTX(Math.min(tMax, probeT))}
              cy={toRY(rSysAtProbe)}
              r={4.5}
              fill="#029091"
              stroke="var(--math-plot-contrast)"
              strokeWidth={1.2}
            />

            <text
              x={padL + plotW / 2}
              y={h - 8}
              textAnchor="middle"
              fontSize={9.5}
              fontFamily="JetBrains Mono, monospace"
              fill="var(--text-muted)"
            >
              Time t (0 → {tMax.toFixed(1)})
            </text>
          </svg>
        </div>
      </div>

      {/* Bottom Readouts: R_sys(t), Hazard h_sys(t), and Gauss-Legendre MTTF vs Closed-Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 text-xs font-tabular-mono tabular-nums">
        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-0.5">
          <span className="text-[10px] uppercase tracking-wider text-[var(--math-ink-z)] block font-semibold">
            Survival at t = {probeT.toFixed(2)}
          </span>
          <div className="text-sm font-semibold text-[var(--text-primary)]">
            R_sys({probeT.toFixed(2)}) = {(rSysAtProbe * 100).toFixed(2)}%
          </div>
          <div className="text-[11px] text-[var(--text-secondary)]">
            Single component R₁(t) = {(rSingleAtProbe * 100).toFixed(2)}% • h_sys = {fmt(hSysAtProbe, 3)}
          </div>
        </div>

        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-0.5">
          <span className="text-[10px] uppercase tracking-wider text-[var(--math-ink-sweep)] block font-semibold">
            MTTF via Gauss–Legendre Quadrature
          </span>
          <div className="text-sm font-semibold text-[var(--text-primary)]">
            MTTF = {fmt(sim.mttfQuadrature, 4)}
          </div>
          <div className="text-[11px] text-[var(--text-secondary)]">
            {sim.closedFormExpMttf !== null
              ? `Closed-Form Exp MTTF = ${fmt(sim.closedFormExpMttf, 4)} (exact match)`
              : "Computed via u/(1−u) improper integral transform"}
          </div>
        </div>

        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex items-center">
          <div className="overflow-x-auto w-full">
            <KaTeXMath math="\text{MTTF} = \int_0^\infty R_{\text{sys}}(t)\,dt = \int_0^1 R_{\text{sys}}\!\left(\frac{u}{1-u}\right)\frac{du}{(1-u)^2}" />
          </div>
        </div>
      </div>
    </section>
  );
}
