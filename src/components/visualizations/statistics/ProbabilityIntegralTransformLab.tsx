"use client";

import React, { useMemo, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import {
  betaPdf,
  binomialPmf,
  buildHistogramBins,
  cauchyCdf,
  cauchyInvCdf,
  cauchyPdf,
  createSeededRng,
  normalCdf,
  normalInvCdf,
  normalPdf,
  regularizedIncompleteBeta,
  sampleGammaMarsaglia,
  sampleNormal,
} from "./statMath";

type PitMode = "forward_pit" | "inverse_cdf";
type TargetId = "exp" | "normal" | "beta" | "cauchy" | "binomial" | "mixed";

function fmt(n: number, digits = 3): string {
  return (Math.abs(n) < 1e-8 ? 0 : n).toFixed(digits);
}

/**
 * S.5.2 — Probability Integral Transform (U = F_X(X)) & Generalized Inverse-CDF Simulation Lab.
 */
export function ProbabilityIntegralTransformLab() {
  const [mode, setMode] = useState<PitMode>("inverse_cdf");
  const [targetId, setTargetId] = useState<TargetId>("exp");
  const [lambdaRate, setLambdaRate] = useState<number>(1.2);
  const [mixedP0, setMixedP0] = useState<number>(0.35);
  const [uProbe, setUProbe] = useState<number>(0.65);
  const [xProbe, setXProbe] = useState<number>(0.8);
  const [seed, setSeed] = useState<number>(1);

  const availableTargets: Array<{ id: TargetId; label: string }> =
    mode === "forward_pit"
      ? [
          { id: "exp", label: "Exp(λ)" },
          { id: "normal", label: "Normal(0, 1)" },
          { id: "beta", label: "Beta(2, 5)" },
          { id: "binomial", label: "Discrete Binom(6, 0.4)" },
        ]
      : [
          { id: "exp", label: "Exp(λ)" },
          { id: "cauchy", label: "Cauchy(0, 1)" },
          { id: "binomial", label: "Discrete Binom(6, 0.4)" },
          { id: "mixed", label: "Mixed (p₀ + Exp)" },
        ];

  const activeTarget: TargetId = availableTargets.some((t) => t.id === targetId)
    ? targetId
    : availableTargets[0].id;

  const sim = useMemo(() => {
    const isDiscrete = activeTarget === "binomial";
    const isMixed = activeTarget === "mixed";

    let xMin = -0.3;
    let xMax = 4.5;
    let pdfPeak = 1.4;

    if (activeTarget === "exp") {
      xMin = -0.2;
      xMax = Math.max(4, 4.5 / lambdaRate);
      pdfPeak = Math.max(1.2, lambdaRate * 1.25);
    } else if (activeTarget === "normal") {
      xMin = -3.5;
      xMax = 3.5;
      pdfPeak = 0.52;
    } else if (activeTarget === "beta") {
      xMin = -0.05;
      xMax = 1.05;
      pdfPeak = 2.8;
    } else if (activeTarget === "cauchy") {
      xMin = -5.5;
      xMax = 5.5;
      pdfPeak = 0.42;
    } else if (activeTarget === "binomial") {
      xMin = -0.5;
      xMax = 6.5;
      pdfPeak = 0.45;
    } else {
      xMin = -0.5;
      xMax = 4.5;
      pdfPeak = Math.max(1.0, (1 - mixedP0) * lambdaRate * 1.3);
    }

    const binomTable = Array.from({ length: 7 }, (_, k) => ({
      k,
      p: binomialPmf(k, 6, 0.4),
    }));

    const cdf = (x: number): number => {
      if (activeTarget === "exp") return x <= 0 ? 0 : 1 - Math.exp(-lambdaRate * x);
      if (activeTarget === "normal") return normalCdf(x, 0, 1);
      if (activeTarget === "beta") return regularizedIncompleteBeta(x, 2, 5);
      if (activeTarget === "cauchy") return cauchyCdf(x, 0, 1);
      if (activeTarget === "binomial") {
        let s = 0;
        for (const item of binomTable) {
          if (x >= item.k - 1e-9) s += item.p;
        }
        return Math.min(1, s);
      }
      // mixed
      if (x < -1e-9) return 0;
      if (x <= 1e-9) return mixedP0;
      return mixedP0 + (1 - mixedP0) * (1 - Math.exp(-lambdaRate * x));
    };

    const invCdf = (u: number): number => {
      const prob = Math.max(1e-6, Math.min(1 - 1e-6, u));
      if (activeTarget === "exp") return -Math.log(1 - prob) / lambdaRate;
      if (activeTarget === "normal") return normalInvCdf(prob);
      if (activeTarget === "cauchy") return cauchyInvCdf(prob, 0, 1);
      if (activeTarget === "binomial") {
        let acc = 0;
        for (const item of binomTable) {
          acc += item.p;
          if (acc >= prob - 1e-9) return item.k;
        }
        return 6;
      }
      if (activeTarget === "mixed") {
        if (prob <= mixedP0) return 0;
        const tailU = (prob - mixedP0) / Math.max(1e-6, 1 - mixedP0);
        return -Math.log(1 - Math.min(1 - 1e-6, tailU)) / lambdaRate;
      }
      // beta(2, 5) fallback bisection
      let lo = 0;
      let hi = 1;
      for (let i = 0; i < 36; i++) {
        const mid = 0.5 * (lo + hi);
        if (cdf(mid) < prob) lo = mid;
        else hi = mid;
      }
      return 0.5 * (lo + hi);
    };

    const pdf = (x: number): number => {
      if (activeTarget === "exp") return x < 0 ? 0 : lambdaRate * Math.exp(-lambdaRate * x);
      if (activeTarget === "normal") return normalPdf(x, 0, 1);
      if (activeTarget === "beta") return betaPdf(x, 2, 5);
      if (activeTarget === "cauchy") return cauchyPdf(x, 0, 1);
      if (activeTarget === "mixed") {
        return x <= 0 ? 0 : (1 - mixedP0) * lambdaRate * Math.exp(-lambdaRate * x);
      }
      return 0;
    };

    // 1,000 samples
    const rng = createSeededRng(20260502 + seed * 3137);
    const xSamples: number[] = [];
    const uSamples: number[] = [];
    const binomCounts: Record<number, number> = {};

    for (let i = 0; i < 1000; i++) {
      if (mode === "forward_pit") {
        let x = 0;
        if (activeTarget === "exp") {
          x = -Math.log(Math.max(1e-9, 1 - rng())) / lambdaRate;
        } else if (activeTarget === "normal") {
          x = sampleNormal(rng, 0, 1);
        } else if (activeTarget === "beta") {
          const g1 = sampleGammaMarsaglia(rng, 2, 1);
          const g2 = sampleGammaMarsaglia(rng, 5, 1);
          x = g1 + g2 > 0 ? g1 / (g1 + g2) : 0.3;
        } else {
          // Binomial(6, 0.4)
          let k = 0;
          for (let j = 0; j < 6; j++) if (rng() < 0.4) k++;
          x = k;
          binomCounts[k] = (binomCounts[k] ?? 0) + 1;
        }
        xSamples.push(x);
        uSamples.push(cdf(x));
      } else {
        const u = Math.max(1e-6, Math.min(1 - 1e-6, rng()));
        const x = invCdf(u);
        uSamples.push(u);
        xSamples.push(x);
        if (isDiscrete) {
          binomCounts[x] = (binomCounts[x] ?? 0) + 1;
        }
      }
    }

    const xHist = isDiscrete ? null : buildHistogramBins(xSamples, 22, xMin, xMax);
    const uHist = buildHistogramBins(uSamples, 16, 0, 1);
    const mixedZeroFrac = isMixed
      ? xSamples.filter((v) => Math.abs(v) < 1e-9).length / xSamples.length
      : 0;

    return {
      isDiscrete,
      isMixed,
      xMin,
      xMax,
      pdfPeak,
      binomTable,
      cdf,
      invCdf,
      pdf,
      xHist,
      uHist,
      binomCounts,
      mixedZeroFrac,
    };
  }, [mode, activeTarget, lambdaRate, mixedP0, seed]);

  const clampedXProbe = Math.max(sim.xMin + 0.05, Math.min(sim.xMax - 0.05, xProbe));
  const probeUOut = sim.cdf(clampedXProbe);
  const probeXOut = sim.invCdf(uProbe);

  // SVG dimensions
  const w = 320;
  const h = 215;
  const padL = 38;
  const padR = 14;
  const padT = 16;
  const padB = 28;
  const pw = w - padL - padR;
  const ph = h - padT - padB;

  const toX = (x: number) =>
    padL + ((x - sim.xMin) / (sim.xMax - sim.xMin)) * pw;
  const toYCdf = (u: number) => padT + ph - Math.max(0, Math.min(1, u)) * ph;
  const toYPdf = (d: number) =>
    padT + ph - (Math.min(sim.pdfPeak, d) / sim.pdfPeak) * ph;
  const toUX = (u: number) => padL + Math.max(0, Math.min(1, u)) * pw;
  const toUY = (d: number) => padT + ph - (Math.min(2.2, d) / 2.2) * ph;

  // Build CDF path(s) cleanly across jumps
  const cdfPaths = useMemo(() => {
    if (sim.isDiscrete) {
      return [];
    }
    if (sim.isMixed) {
      const seg1 = `M ${toX(sim.xMin).toFixed(1)} ${toYCdf(0).toFixed(1)} L ${toX(0).toFixed(1)} ${toYCdf(0).toFixed(1)}`;
      let seg2 = "";
      for (let i = 0; i <= 80; i++) {
        const x = (i / 80) * sim.xMax;
        const val = sim.cdf(Math.max(1e-5, x));
        seg2 += `${i === 0 ? "M" : "L"} ${toX(x).toFixed(1)} ${toYCdf(val).toFixed(1)} `;
      }
      return [seg1, seg2];
    }
    let path = "";
    for (let i = 0; i <= 140; i++) {
      const x = sim.xMin + (i / 140) * (sim.xMax - sim.xMin);
      path += `${i === 0 ? "M" : "L"} ${toX(x).toFixed(1)} ${toYCdf(sim.cdf(x)).toFixed(1)} `;
    }
    return [path];
  }, [sim]);

  const targetPdfPath = useMemo(() => {
    if (sim.isDiscrete) return "";
    let d = "";
    let open = false;
    for (let i = 0; i <= 140; i++) {
      const x = sim.xMin + (i / 140) * (sim.xMax - sim.xMin);
      if (sim.isMixed && x <= 0.01) {
        open = false;
        continue;
      }
      d += `${!open ? "M" : "L"} ${toX(x).toFixed(1)} ${toYPdf(sim.pdf(x)).toFixed(1)} `;
      open = true;
    }
    return d;
  }, [sim]);

  return (
    <section
      aria-label="Probability Integral Transform and Inverse-CDF Simulation Laboratory"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 space-y-3.5"
    >
      {/* Header + Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5">
        <div>
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-lower)] block">
            Interactive Laboratory S.5.2 • Probability Integral Transform &amp; Universal Sampling
          </span>
          <h2 className="font-math-serif text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
            Forward PIT (<KaTeXMath math="U = F_X(X)" />) &amp; Generalized Inverse-CDF (<KaTeXMath math="X = F_X^{-1}(U)" />)
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            aria-pressed={mode === "forward_pit"}
            onClick={() => setMode("forward_pit")}
            className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer transition-colors ${
              mode === "forward_pit"
                ? "border-[var(--math-ink-x)] bg-[#8D9FCE]/20 text-[var(--text-primary)] font-semibold"
                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
            }`}
          >
            Forward PIT: U = F_X(X)
          </button>
          <button
            type="button"
            aria-pressed={mode === "inverse_cdf"}
            onClick={() => setMode("inverse_cdf")}
            className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer transition-colors ${
              mode === "inverse_cdf"
                ? "border-[var(--math-ink-z)] bg-[#029091]/20 text-[var(--text-primary)] font-semibold"
                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
            }`}
          >
            Inverse-CDF: X = F_X⁻¹(U)
          </button>
        </div>
      </div>

      {/* Target Distribution & Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1.5">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
            Target Law
          </span>
          <div className="flex flex-wrap gap-1">
            {availableTargets.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={activeTarget === t.id}
                onClick={() => setTargetId(t.id)}
                className={`px-2 py-0.5 border text-[11px] font-tabular-mono cursor-pointer ${
                  activeTarget === t.id
                    ? "border-[var(--math-ink-lower)] bg-[#D5658B]/20 text-[var(--text-primary)] font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-sweep)] font-semibold">
              {mode === "inverse_cdf" ? "Uniform Probe u₀" : "Input Probe x₀"}
            </span>
            <span className="font-semibold text-[var(--text-primary)]">
              {mode === "inverse_cdf"
                ? `u₀ = ${uProbe.toFixed(2)} → x₀ = ${fmt(probeXOut, 2)}`
                : `x₀ = ${clampedXProbe.toFixed(2)} → u₀ = ${fmt(probeUOut, 3)}`}
            </span>
          </div>
          {mode === "inverse_cdf" ? (
            <input
              type="range"
              min={0.02}
              max={0.98}
              step={0.01}
              value={uProbe}
              onChange={(e) => setUProbe(Number(e.target.value))}
              aria-label="Uniform quantile probe u0"
              className="w-full accent-[#D35323] cursor-pointer"
            />
          ) : (
            <input
              type="range"
              min={sim.xMin + 0.1}
              max={sim.xMax - 0.1}
              step={0.05}
              value={clampedXProbe}
              onChange={(e) => setXProbe(Number(e.target.value))}
              aria-label="Input value probe x0"
              className="w-full accent-[#D35323] cursor-pointer"
            />
          )}
        </label>

        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-col justify-between gap-1.5">
          {activeTarget === "exp" || activeTarget === "mixed" ? (
            <label className="space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-x)] font-semibold">
                  {activeTarget === "mixed"
                    ? `Jump p₀ = ${mixedP0.toFixed(2)} (λ=${lambdaRate.toFixed(1)})`
                    : `Rate λ = ${lambdaRate.toFixed(2)}`}
                </span>
                <button
                  type="button"
                  onClick={() => setSeed((s) => s + 1)}
                  className="px-2 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] hover:border-[var(--math-ink-z)] text-[11px] cursor-pointer"
                >
                  Reseed 1,000
                </button>
              </div>
              <input
                type="range"
                min={activeTarget === "mixed" ? 0.15 : 0.4}
                max={activeTarget === "mixed" ? 0.65 : 2.5}
                step={0.05}
                value={activeTarget === "mixed" ? mixedP0 : lambdaRate}
                onChange={(e) =>
                  activeTarget === "mixed"
                    ? setMixedP0(Number(e.target.value))
                    : setLambdaRate(Number(e.target.value))
                }
                aria-label={activeTarget === "mixed" ? "Mixed point mass p0" : "Exponential rate lambda"}
                className="w-full accent-[#8D9FCE] cursor-pointer"
              />
            </label>
          ) : (
            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-xs font-math-serif text-[var(--text-secondary)]">
                {sim.isDiscrete
                  ? "Step-CDF maps X to discrete values; F⁻¹(U) recovers exact Binomial PMF!"
                  : "1,000 deterministic Monte Carlo draws"}
              </span>
              <button
                type="button"
                onClick={() => setSeed((s) => s + 1)}
                className="px-2.5 py-1 border border-[var(--border-subtle)] bg-[var(--bg-panel)] hover:border-[var(--math-ink-z)] text-xs font-tabular-mono cursor-pointer shrink-0"
              >
                Reseed 1,000
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Triple Synchronized Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Panel 1: U(0,1) Histogram (in both modes, showing uniform flatness or input U) */}
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-tabular-mono">
            <span className="text-[var(--math-ink-y)] font-semibold">
              {mode === "forward_pit"
                ? "1. Output U = F_X(X) Distribution"
                : "1. Uniform Input U ~ U(0, 1)"}
            </span>
            <span className="text-[var(--text-muted)]">n = 1,000</span>
          </div>
          <svg
            viewBox={`0 0 ${w} ${h}`}
            role="img"
            aria-label={`Uniform [0,1] histogram for ${mode === "forward_pit" ? "transformed F_X(X)" : "input uniform draws"}.`}
            className="w-full h-[215px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
          >
            <line
              x1={padL}
              x2={w - padR}
              y1={toUY(0)}
              y2={toUY(0)}
              stroke="var(--border-strong)"
              strokeWidth={1.1}
            />
            <line
              x1={padL}
              x2={w - padR}
              y1={toUY(1)}
              y2={toUY(1)}
              stroke="#AAA36D"
              strokeDasharray="4 3"
              strokeWidth={1.4}
            />
            {sim.uHist.bins.map((b, idx) => {
              const x0 = toUX(b.x0);
              const x1 = toUX(b.x1);
              const yTop = toUY(b.density);
              return (
                <rect
                  key={idx}
                  x={x0}
                  y={yTop}
                  width={Math.max(1, x1 - x0 - 1)}
                  height={Math.max(0, toUY(0) - yTop)}
                  fill={mode === "forward_pit" && sim.isDiscrete ? "#D35323" : "#96B898"}
                  fillOpacity={0.45}
                  stroke={mode === "forward_pit" && sim.isDiscrete ? "#D35323" : "#96B898"}
                  strokeWidth={0.8}
                />
              );
            })}
            <text x={toUX(0)} y={toUY(0) + 14} textAnchor="middle" fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">
              0
            </text>
            <text x={toUX(0.5)} y={toUY(0) + 14} textAnchor="middle" fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">
              0.5
            </text>
            <text x={toUX(1)} y={toUY(0) + 14} textAnchor="middle" fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">
              1
            </text>
          </svg>
        </div>

        {/* Panel 2: Reflection through y = F_X(x) */}
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-tabular-mono">
            <span className="text-[var(--math-ink-grid)] font-semibold">
              2. CDF Reflection y = F_X(x)
            </span>
            <span className="text-[var(--math-ink-sweep)] tabular-nums">
              {mode === "inverse_cdf" ? "u₀ → F⁻¹(u₀)" : "x₀ → F(x₀)"}
            </span>
          </div>
          <svg
            viewBox={`0 0 ${w} ${h}`}
            role="img"
            aria-label={`CDF reflection diagram for ${activeTarget} showing generalized inverse mapping.`}
            className="w-full h-[215px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
          >
            <line
              x1={padL}
              x2={w - padR}
              y1={toYCdf(0)}
              y2={toYCdf(0)}
              stroke="var(--border-strong)"
              strokeWidth={1.1}
            />
            {sim.isDiscrete ? (
              (() => {
                let acc = 0;
                return sim.binomTable.map((item, idx) => {
                  const prev = acc;
                  acc = Math.min(1, acc + item.p);
                  const xL = toX(item.k);
                  const xR = idx + 1 < sim.binomTable.length ? toX(item.k + 1) : w - padR;
                  return (
                    <g key={item.k}>
                      {idx === 0 && (
                        <line x1={padL} x2={xL} y1={toYCdf(0)} y2={toYCdf(0)} stroke="#AAA36D" strokeWidth={2} />
                      )}
                      <line x1={xL} x2={xL} y1={toYCdf(prev)} y2={toYCdf(acc)} stroke="var(--border-subtle)" strokeDasharray="2 2" />
                      <line x1={xL} x2={xR} y1={toYCdf(acc)} y2={toYCdf(acc)} stroke="#AAA36D" strokeWidth={2.2} />
                      <circle cx={xL} cy={toYCdf(prev)} r={2.8} fill="var(--bg-panel)" stroke="#AAA36D" strokeWidth={1.3} />
                      <circle cx={xL} cy={toYCdf(acc)} r={3.2} fill="#AAA36D" />
                    </g>
                  );
                });
              })()
            ) : (
              <>
                {cdfPaths.map((p, idx) => (
                  <path key={idx} d={p} fill="none" stroke="#AAA36D" strokeWidth={2.2} />
                ))}
                {sim.isMixed && (
                  <>
                    <circle cx={toX(0)} cy={toYCdf(0)} r={3.5} fill="var(--bg-panel)" stroke="#AAA36D" strokeWidth={1.5} />
                    <circle cx={toX(0)} cy={toYCdf(mixedP0)} r={4} fill="#AAA36D" />
                  </>
                )}
              </>
            )}

            {/* Reflection L-Path */}
            {(() => {
              const rx = mode === "inverse_cdf" ? probeXOut : clampedXProbe;
              const ru = mode === "inverse_cdf" ? uProbe : probeUOut;
              if (rx < sim.xMin || rx > sim.xMax) return null;
              return (
                <g>
                  <line
                    x1={padL}
                    x2={toX(rx)}
                    y1={toYCdf(ru)}
                    y2={toYCdf(ru)}
                    stroke="#D35323"
                    strokeWidth={1.7}
                    strokeDasharray="4 2"
                  />
                  <line
                    x1={toX(rx)}
                    x2={toX(rx)}
                    y1={toYCdf(ru)}
                    y2={toYCdf(0)}
                    stroke="#D35323"
                    strokeWidth={1.7}
                    strokeDasharray="4 2"
                  />
                  <circle cx={toX(rx)} cy={toYCdf(ru)} r={4.5} fill="#D35323" />
                </g>
              );
            })()}
          </svg>
        </div>

        {/* Panel 3: Target X Histogram vs Exact PDF/PMF */}
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-tabular-mono">
            <span className="text-[var(--math-ink-z)] font-semibold">
              3. {mode === "inverse_cdf" ? "Generated X vs. Target" : "Input X Sample vs. Theory"}
            </span>
            {sim.isMixed && (
              <span className="text-[var(--math-ink-diff)] tabular-nums">
                At x=0: {(sim.mixedZeroFrac * 100).toFixed(1)}%
              </span>
            )}
          </div>
          <svg
            viewBox={`0 0 ${w} ${h}`}
            role="img"
            aria-label={`Target random variable X histogram compared against exact theoretical PDF or PMF.`}
            className="w-full h-[215px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
          >
            <line
              x1={padL}
              x2={w - padR}
              y1={toYPdf(0)}
              y2={toYPdf(0)}
              stroke="var(--border-strong)"
              strokeWidth={1.1}
            />
            {sim.isDiscrete ? (
              sim.binomTable.map((item) => {
                const px = toX(item.k);
                const emp = (sim.binomCounts[item.k] ?? 0) / 1000;
                return (
                  <g key={item.k}>
                    <rect
                      x={px - 10}
                      y={toYPdf(emp)}
                      width={20}
                      height={Math.max(1, toYPdf(0) - toYPdf(emp))}
                      fill="#8D9FCE"
                      fillOpacity={0.35}
                      stroke="#8D9FCE"
                    />
                    <line x1={px} x2={px} y1={toYPdf(0)} y2={toYPdf(item.p)} stroke="#029091" strokeWidth={2.6} />
                    <circle cx={px} cy={toYPdf(item.p)} r={4} fill="#029091" />
                    <text x={px} y={toYPdf(0) + 14} textAnchor="middle" fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">
                      {item.k}
                    </text>
                  </g>
                );
              })
            ) : (
              <>
                {sim.xHist?.bins.map((b, idx) => {
                  const x0 = toX(b.x0);
                  const x1 = toX(b.x1);
                  const yTop = toYPdf(b.density);
                  return (
                    <rect
                      key={idx}
                      x={x0}
                      y={yTop}
                      width={Math.max(1, x1 - x0 - 0.6)}
                      height={Math.max(0, toYPdf(0) - yTop)}
                      fill="#8D9FCE"
                      fillOpacity={0.35}
                    />
                  );
                })}
                {targetPdfPath && (
                  <path d={targetPdfPath} fill="none" stroke="#029091" strokeWidth={2.3} />
                )}
                {sim.isMixed && (
                  <g>
                    <line
                      x1={toX(0)}
                      x2={toX(0)}
                      y1={toYPdf(0)}
                      y2={toYPdf(mixedP0)}
                      stroke="var(--math-plot-diff)"
                      strokeWidth={3.2}
                    />
                    <circle cx={toX(0)} cy={toYPdf(mixedP0)} r={4.5} fill="var(--math-plot-diff)" />
                  </g>
                )}
              </>
            )}
          </svg>
        </div>
      </div>

      {/* Bottom Formula & Insight */}
      <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="overflow-x-auto text-xs">
          <KaTeXMath
            math={
              mode === "forward_pit"
                ? sim.isDiscrete
                  ? "U = F_X(X) \\text{ is discrete (step jumps), NOT continuous } \\mathcal{U}(0,1)"
                  : "P(F_X(X) \\le u) = P(X \\le F_X^{-1}(u)) = F_X(F_X^{-1}(u)) = u \\implies U \\sim \\mathcal{U}(0,1)"
                : "F_X^{-1}(u) = \\inf\\{x \\in \\mathbb{R} : F_X(x) \\ge u\\} \\implies P(F_X^{-1}(U) \\le x) = P(U \\le F_X(x)) = F_X(x)"
            }
          />
        </div>
        <span className="text-xs font-math-serif text-[var(--text-secondary)] shrink-0">
          {mode === "forward_pit" && sim.isDiscrete
            ? "Because Binomial has jumps, U lands only on cumulative step heights."
            : "Every continuous or mixed/discrete target law can be sampled from a single Uniform(0,1) source!"}
        </span>
      </div>
    </section>
  );
}
