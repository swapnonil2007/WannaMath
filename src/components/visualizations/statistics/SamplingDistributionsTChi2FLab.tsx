"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import {
  buildHistogramBins,
  chiSquarePdf,
  createSeededRng,
  fisherFPdf,
  normalPdf,
  sampleMean,
  sampleNormal,
  sampleStdDev,
  sampleVariance,
  studentTPdf,
} from "./statMath";

type FamilyTab = "student_t" | "chi2" | "fisher_f" | "cochran";
type CochranParent = "normal" | "exponential";

interface CochranPoint {
  xbar: number;
  s2: number;
  q: number;
}

function fmt(n: number, digits = 3): string {
  return (Math.abs(n) < 1e-8 ? 0 : n).toFixed(digits);
}

/**
 * S.8.2 — Exact Sampling Distributions Builder: Student's t, Chi-Square (χ²),
 * Fisher's F, and Cochran's Theorem (X̄ ⊥ S² and (n−1)S²/σ² ~ χ²_{n−1}).
 * Generates live standard Normal (or skewed Exponential trap) draws to empirically
 * construct t_ν, χ²_k, F_{d₁,d₂}, and Cochran joint (X̄, S²) pairs.
 */
export function SamplingDistributionsTChi2FLab() {
  const [tab, setTab] = useState<FamilyTab>("student_t");
  const [nuT, setNuT] = useState<number>(3);
  const [kChi2, setKChi2] = useState<number>(4);
  const [d1F, setD1F] = useState<number>(4);
  const [d2F, setD2F] = useState<number>(12);
  const [cochranN, setCochranN] = useState<number>(8);
  const [cochranParent, setCochranParent] = useState<CochranParent>("normal");
  const [cochranPoints, setCochranPoints] = useState<CochranPoint[]>([]);
  const [showNormalRef, setShowNormalRef] = useState<boolean>(true);
  const [samples, setSamples] = useState<number[]>([]);
  const [lastRecipe, setLastRecipe] = useState<string>("");
  const [isStreaming, setIsStreaming] = useState<boolean>(false);

  const rngRef = useRef<() => number>(createSeededRng(20260303));

  const clearSamples = () => {
    setIsStreaming(false);
    setSamples([]);
    setCochranPoints([]);
    setLastRecipe("");
  };

  const domain = useMemo(() => {
    if (tab === "student_t") {
      return { xMin: -5.5, xMax: 5.5, bins: 44 };
    }
    if (tab === "chi2") {
      const upper = Math.max(16, Math.ceil(kChi2 + 4 * Math.sqrt(2 * kChi2)));
      return { xMin: 0, xMax: upper, bins: 38 };
    }
    if (tab === "cochran") {
      const df = cochranN - 1;
      const upper = Math.max(18, Math.ceil(df + 4.5 * Math.sqrt(2 * df)));
      return { xMin: 0, xMax: upper, bins: 34 };
    }
    return { xMin: 0, xMax: 6.5, bins: 38 };
  }, [tab, kChi2, cochranN]);

  const drawSamples = (count: number) => {
    const rng = rngRef.current;
    const out: number[] = [];
    const cochranOut: CochranPoint[] = [];
    let recipeText = "";

    for (let m = 0; m < count; m++) {
      if (tab === "student_t") {
        // Draw n = nuT + 1 IID Standard Normals, form t = (xbar - 0) / (s / sqrt(n))
        const n = nuT + 1;
        const draws = Array.from({ length: n }, () => sampleNormal(rng, 0, 1));
        const xbar = sampleMean(draws);
        const s = Math.max(1e-5, sampleStdDev(draws, 1));
        const tStat = xbar / (s / Math.sqrt(n));
        out.push(tStat);
        if (m === count - 1) {
          recipeText = `n=${n} Z-draws → x̄=${fmt(xbar, 2)}, s=${fmt(s, 2)} ⇒ t=${fmt(tStat, 2)}`;
        }
      } else if (tab === "chi2") {
        let sumSq = 0;
        const sqParts: number[] = [];
        for (let i = 0; i < kChi2; i++) {
          const z = sampleNormal(rng, 0, 1);
          const z2 = z * z;
          sumSq += z2;
          if (i < 3) sqParts.push(z2);
        }
        out.push(sumSq);
        if (m === count - 1) {
          recipeText = `Σ Zᵢ² (${kChi2} terms: ${sqParts.map((v) => fmt(v, 2)).join(" + ")}${kChi2 > 3 ? " + …" : ""}) = ${fmt(sumSq, 2)}`;
        }
      } else if (tab === "cochran") {
        const draws = Array.from({ length: cochranN }, () =>
          cochranParent === "normal"
            ? sampleNormal(rng, 0, 1)
            : -Math.log(Math.max(1e-12, rng()))
        );
        const xbar = sampleMean(draws);
        const s2 = sampleVariance(draws, 1);
        const q = (cochranN - 1) * s2; // sigma^2 = 1 for both N(0,1) and Exp(1)
        cochranOut.push({ xbar, s2, q });
        out.push(q);
        if (m === count - 1) {
          recipeText = `n=${cochranN} ${cochranParent === "normal" ? "N(0,1)" : "Exp(1)"} → x̄=${fmt(xbar, 2)}, S²=${fmt(s2, 2)}, Q=${fmt(q, 2)}`;
        }
      } else {
        // Numerator chi2/d1 and denominator chi2/d2
        let num = 0;
        for (let i = 0; i < d1F; i++) {
          const z = sampleNormal(rng, 0, 1);
          num += z * z;
        }
        let den = 0;
        for (let i = 0; i < d2F; i++) {
          const z = sampleNormal(rng, 0, 1);
          den += z * z;
        }
        const fStat = (num / d1F) / Math.max(1e-6, den / d2F);
        out.push(fStat);
        if (m === count - 1) {
          recipeText = `(χ²/${d1F}) / (χ²/${d2F}) = ${fmt(num / d1F, 2)} / ${fmt(den / d2F, 2)} = ${fmt(fStat, 2)}`;
        }
      }
    }

    setSamples((prev) => [...prev, ...out].slice(-2500));
    if (cochranOut.length > 0) {
      setCochranPoints((prev) => [...prev, ...cochranOut].slice(-1200));
    }
    if (recipeText) setLastRecipe(recipeText);
  };

  useEffect(() => {
    if (!isStreaming) return;
    let rafId = 0;
    let lastTick = performance.now();
    const tick = (now: number) => {
      if (now - lastTick >= 70) {
        lastTick = now;
        drawSamples(12);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isStreaming, tab, nuT, kChi2, d1F, d2F, cochranN, cochranParent]);

  const evalPdf = (x: number): number => {
    if (tab === "student_t") return studentTPdf(x, nuT);
    if (tab === "chi2") return chiSquarePdf(x, kChi2);
    if (tab === "cochran") return chiSquarePdf(x, cochranN - 1);
    return fisherFPdf(x, d1F, d2F);
  };

  const svgW = 580;
  const svgH = 265;
  const padL = 46;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const plotData = useMemo(() => {
    const steps = 180;
    const pts: Array<{ x: number; y: number; refY: number }> = [];
    let theoPeak = 0.25;
    for (let i = 0; i <= steps; i++) {
      const x = domain.xMin + (i / steps) * (domain.xMax - domain.xMin);
      const safeX = (tab !== "student_t" && x === 0) ? 0.02 : x;
      const y = Math.min(2.5, evalPdf(safeX));
      const refY = tab === "student_t" ? normalPdf(safeX, 0, 1) : 0;
      pts.push({ x, y, refY });
      theoPeak = Math.max(theoPeak, y, refY);
    }

    const { bins } = buildHistogramBins(
      samples,
      domain.bins,
      domain.xMin,
      domain.xMax
    );
    const histPeak = bins.reduce((m, b) => Math.max(m, b.density), 0);
    const yMax = Math.max(0.28, theoPeak * 1.15, Math.min(2.5, histPeak * 1.1));

    const toX = (x: number) =>
      padL + ((x - domain.xMin) / (domain.xMax - domain.xMin)) * plotW;
    const toY = (d: number) =>
      padT + plotH - Math.min(1, d / yMax) * plotH;

    let mainPath = "";
    let refPath = "";
    pts.forEach((pt, idx) => {
      const cmd = idx === 0 ? "M" : "L";
      mainPath += `${cmd} ${toX(pt.x).toFixed(1)} ${toY(pt.y).toFixed(1)} `;
      if (tab === "student_t") {
        refPath += `${cmd} ${toX(pt.x).toFixed(1)} ${toY(pt.refY).toFixed(1)} `;
      }
    });

    return { bins, yMax, toX, toY, mainPath, refPath };
  }, [tab, nuT, kChi2, d1F, d2F, cochranN, samples, domain]);

  const cochranStats = useMemo(() => {
    if (cochranPoints.length < 2) {
      return { corr: 0, slope: 0, intercept: 1, meanQ: 0 };
    }
    const xs = cochranPoints.map((p) => p.xbar);
    const ys = cochranPoints.map((p) => p.s2);
    const mx = sampleMean(xs);
    const my = sampleMean(ys);
    let sxx = 0;
    let syy = 0;
    let sxy = 0;
    let sumQ = 0;
    for (let i = 0; i < cochranPoints.length; i++) {
      const dx = xs[i] - mx;
      const dy = ys[i] - my;
      sxx += dx * dx;
      syy += dy * dy;
      sxy += dx * dy;
      sumQ += cochranPoints[i].q;
    }
    const corr = sxx > 1e-10 && syy > 1e-10 ? sxy / Math.sqrt(sxx * syy) : 0;
    const slope = sxx > 1e-10 ? sxy / sxx : 0;
    const intercept = my - slope * mx;
    return { corr, slope, intercept, meanQ: sumQ / cochranPoints.length };
  }, [cochranPoints]);

  const theoreticalSummary = useMemo(() => {
    if (tab === "student_t") {
      return {
        mean: "0",
        variance:
          nuT > 2
            ? `${fmt(nuT / (nuT - 2), 2)} (ν/(ν−2))`
            : nuT === 2
            ? "∞ (heavy tails!)"
            : "Undefined (Cauchy)",
        formula: `t_{${nuT}} = \\frac{Z}{\\sqrt{\\chi^2_{${nuT}} / ${nuT}}}`,
      };
    }
    if (tab === "chi2") {
      return {
        mean: `${kChi2} (k)`,
        variance: `${2 * kChi2} (2k)`,
        formula: `\\chi^2_{${kChi2}} = \\sum_{i=1}^{${kChi2}} Z_i^2`,
      };
    }
    if (tab === "cochran") {
      const df = cochranN - 1;
      return {
        mean: cochranParent === "normal" ? `E[Q] = ${df} (df)` : `E[Q] = ${df} (non-χ²)`,
        variance: cochranParent === "normal" ? `Var(Q) = ${2 * df}` : "Heavy-tailed!",
        formula:
          cochranParent === "normal"
            ? `\\bar{X} \\perp S^2, \\quad Q = \\frac{(${cochranN}-1)S^2}{\\sigma^2} \\sim \\chi^2_{${df}}`
            : `\\text{Exp}(1) \\text{ skew} \\implies \\operatorname{Corr}(\\bar{X}, S^2) > 0`,
      };
    }
    return {
      mean: d2F > 2 ? `${fmt(d2F / (d2F - 2), 2)} (d₂/(d₂−2))` : "∞ (d₂ ≤ 2)",
      variance:
        d2F > 4
          ? `${fmt(
              (2 * d2F * d2F * (d1F + d2F - 2)) /
                (d1F * (d2F - 2) * (d2F - 2) * (d2F - 4)),
              2
            )}`
          : "∞ (d₂ ≤ 4)",
      formula: `F_{${d1F},${d2F}} = \\frac{\\chi^2_{${d1F}}/${d1F}}{\\chi^2_{${d2F}}/${d2F}}`,
    };
  }, [tab, nuT, kChi2, d1F, d2F, cochranN, cochranParent]);

  return (
    <section
      aria-label="Exact Sampling Distributions Student t, Chi-Square and Fisher F Laboratory"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 space-y-3.5"
    >
      {/* Header + Family Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5">
        <div>
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
            Interactive Laboratory S.8.2 • Built Directly From Zᵢ ~ N(0, 1)
          </span>
          <h2 className="font-math-serif text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
            Exact Sampling Laws: Student&apos;s <KaTeXMath math="t_\nu" />,{" "}
            <KaTeXMath math="\chi^2_k" />, Fisher&apos;s <KaTeXMath math="F_{d_1,d_2}" /> &amp; Cochran&apos;s <KaTeXMath math="\bar{X} \perp S^2" />
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "student_t" as const, label: "Student's t (t_ν)" },
            { id: "chi2" as const, label: "Chi-Square (χ²_k)" },
            { id: "fisher_f" as const, label: "Fisher's F (F_{d₁,d₂})" },
            { id: "cochran" as const, label: "Cochran (X̄ ⊥ S²)" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={tab === item.id}
              onClick={() => {
                setTab(item.id);
                clearSamples();
              }}
              className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer transition-colors ${
                tab === item.id
                  ? "border-[var(--math-ink-sweep)] bg-[#D35323]/15 text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Controls + Plot Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
        <div className="lg:col-span-5 flex flex-col justify-between gap-2.5">
          {tab === "student_t" && (
            <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
              <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-z)] font-semibold">
                  Degrees of Freedom (ν = n − 1)
                </span>
                <span className="font-semibold">ν = {nuT}</span>
              </div>
              <input
                type="range"
                min={1}
                max={40}
                step={1}
                value={nuT}
                onChange={(e) => {
                  setNuT(Number(e.target.value));
                  clearSamples();
                }}
                aria-label="Student t degrees of freedom nu"
                className="w-full accent-[#029091] cursor-pointer"
              />
              <div className="flex items-center justify-between text-[11px] font-tabular-mono text-[var(--text-muted)]">
                <span>Try ν=1 (fat tails) vs ν=30</span>
                <button
                  type="button"
                  aria-pressed={showNormalRef}
                  onClick={() => setShowNormalRef((v) => !v)}
                  className="text-[var(--math-ink-grid)] underline cursor-pointer"
                >
                  {showNormalRef ? "Hide N(0,1)" : "Show N(0,1)"}
                </button>
              </div>
            </label>
          )}

          {tab === "chi2" && (
            <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
              <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-z)] font-semibold">
                  Squared Z Terms (df k)
                </span>
                <span className="font-semibold">k = {kChi2}</span>
              </div>
              <input
                type="range"
                min={1}
                max={20}
                step={1}
                value={kChi2}
                onChange={(e) => {
                  setKChi2(Number(e.target.value));
                  clearSamples();
                }}
                aria-label="Chi-square degrees of freedom k"
                className="w-full accent-[#029091] cursor-pointer"
              />
              <span className="text-[11px] font-tabular-mono text-[var(--text-muted)] block">
                Right-skew vanishes slowly as k grows (CLT on Σ Zᵢ²)
              </span>
            </label>
          )}

          {tab === "cochran" && (
            <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  aria-pressed={cochranParent === "normal"}
                  onClick={() => {
                    setCochranParent("normal");
                    clearSamples();
                  }}
                  className={`flex-1 px-2 py-1 border text-xs font-tabular-mono cursor-pointer ${
                    cochranParent === "normal"
                      ? "border-[var(--math-ink-z)] bg-[#029091]/18 text-[var(--text-primary)] font-semibold"
                      : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]"
                  }`}
                >
                  Normal(0, 1) • Cochran Holds
                </button>
                <button
                  type="button"
                  aria-pressed={cochranParent === "exponential"}
                  onClick={() => {
                    setCochranParent("exponential");
                    clearSamples();
                  }}
                  className={`flex-1 px-2 py-1 border text-xs font-tabular-mono cursor-pointer ${
                    cochranParent === "exponential"
                      ? "border-[var(--math-ink-sweep)] bg-[#D35323]/18 text-[var(--text-primary)] font-semibold"
                      : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]"
                  }`}
                >
                  Exp(1) Skew • Trap!
                </button>
              </div>
              <label className="space-y-1 block">
                <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                  <span className="text-[var(--math-ink-z)] font-semibold">Sample Size (n)</span>
                  <span className="font-semibold">n = {cochranN} (df = {cochranN - 1})</span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={25}
                  step={1}
                  value={cochranN}
                  onChange={(e) => {
                    setCochranN(Number(e.target.value));
                    clearSamples();
                  }}
                  aria-label="Cochran theorem sample size n"
                  className="w-full accent-[#029091] cursor-pointer"
                />
              </label>
              <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums pt-0.5 border-t border-[var(--border-subtle)]">
                <span className="text-[var(--text-secondary)]">Corr(X̄, S²):</span>
                <span
                  className={`font-semibold ${
                    Math.abs(cochranStats.corr) > 0.2
                      ? "text-[var(--math-ink-sweep)]"
                      : "text-[var(--math-ink-y)]"
                  }`}
                >
                  r = {cochranPoints.length >= 2 ? fmt(cochranStats.corr, 3) : "—"}
                </span>
              </div>
            </div>
          )}

          {tab === "fisher_f" && (
            <div className="grid grid-cols-2 gap-2.5">
              <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
                <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                  <span className="text-[var(--math-ink-x)] font-semibold">Num df₁</span>
                  <span className="font-semibold">{d1F}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={20}
                  step={1}
                  value={d1F}
                  onChange={(e) => {
                    setD1F(Number(e.target.value));
                    clearSamples();
                  }}
                  aria-label="Numerator degrees of freedom d1"
                  className="w-full accent-[#8D9FCE] cursor-pointer"
                />
              </label>

              <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
                <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                  <span className="text-[var(--math-ink-y)] font-semibold">Den df₂</span>
                  <span className="font-semibold">{d2F}</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={30}
                  step={1}
                  value={d2F}
                  onChange={(e) => {
                    setD2F(Number(e.target.value));
                    clearSamples();
                  }}
                  aria-label="Denominator degrees of freedom d2"
                  className="w-full accent-[#96B898] cursor-pointer"
                />
              </label>
            </div>
          )}

          {/* Governing Equation */}
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1.5">
            <div className="p-1.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
              <KaTeXMath math={theoreticalSummary.formula} block />
            </div>
            <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums text-[var(--text-secondary)]">
              <span>Mean: {theoreticalSummary.mean}</span>
              <span>Var: {theoreticalSummary.variance}</span>
            </div>
          </div>

          {/* Latest Recipe Readout + Insight */}
          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1">
            <div className="text-[11px] font-tabular-mono tabular-nums text-[var(--math-ink-sweep)] truncate">
              {lastRecipe || `Click Draw 1 above the plot to generate raw Z ~ N(0,1) blocks`}
            </div>
            <p className="text-xs font-math-serif text-[var(--text-secondary)] leading-snug">
              {tab === "student_t"
                ? "At ν = 1–4, Student's t has fatter tails than dashed N(0,1); slide ν → 30 to watch them fuse."
                : tab === "chi2"
                ? "Built solely by drawing k independent Standard Normals Zᵢ and summing Zᵢ² (strictly ≥ 0)."
                : tab === "cochran"
                ? cochranParent === "normal"
                  ? "Under Normal sampling, X̄ and S² are statistically independent (flat scatter r ≈ 0) AND (n−1)S²/σ² follows χ²_{n−1}!"
                  : "Switch to Exp(1): skewness couples X̄ and S² strongly (r > 0.5) and shatters the χ²_{n−1} variance law!"
                : "Compares two independent sample variances scaled by true variance—the engine behind One-Way ANOVA."}
            </p>
          </div>
        </div>

        {/* Right 7 Cols: Exact PDF + Empirical Z-Constructed Histogram with Co-located Actions */}
        <div className="lg:col-span-7 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-tabular-mono">
            <span className="text-[var(--text-secondary)] tabular-nums">
              PDF vs. Z-Built Histogram (<strong>{samples.length}</strong> draws)
              {tab === "student_t" && showNormalRef && (
                <span className="text-[var(--math-ink-grid)] ml-2">┆ N(0,1)</span>
              )}
            </span>

            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => drawSamples(1)}
                className="px-2 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] hover:border-[var(--math-ink-z)] text-[11px] font-tabular-mono cursor-pointer"
              >
                Draw 1
              </button>
              <button
                type="button"
                onClick={() => drawSamples(250)}
                className="px-2 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] hover:border-[var(--math-ink-z)] text-[11px] font-tabular-mono cursor-pointer"
              >
                +250
              </button>
              <button
                type="button"
                aria-pressed={isStreaming}
                onClick={() => setIsStreaming((v) => !v)}
                className="px-2 py-0.5 border border-[var(--math-ink-sweep)] bg-[#D35323]/15 text-[11px] font-tabular-mono font-semibold text-[var(--math-ink-sweep)] cursor-pointer"
              >
                {isStreaming ? "Pause" : "Animate"}
              </button>
              {samples.length > 0 && (
                <button
                  type="button"
                  onClick={clearSamples}
                  className="px-2 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[11px] font-tabular-mono text-[var(--text-muted)] cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            role="img"
            aria-label={`Sampling distribution density plot for ${tab} with ${samples.length} empirical draws simulated from standard Normal variables.`}
            className={`w-full ${tab === "cochran" ? "h-[185px]" : "h-[275px]"} block border border-[var(--border-subtle)] bg-[var(--bg-panel)]`}
          >
            {/* Axis */}
            <line
              x1={padL}
              x2={svgW - padR}
              y1={padT + plotH}
              y2={padT + plotH}
              stroke="var(--border-strong)"
              strokeWidth={1.2}
            />

            {/* Empirical Bars */}
            {plotData.bins.map((bin, i) => {
              if (bin.density <= 0) return null;
              const x0 = plotData.toX(bin.x0);
              const x1 = plotData.toX(bin.x1);
              const yTop = plotData.toY(bin.density);
              return (
                <rect
                  key={i}
                  x={x0}
                  y={yTop}
                  width={Math.max(1, x1 - x0 - 0.5)}
                  height={Math.max(0.5, padT + plotH - yTop)}
                  fill="#8D9FCE"
                  fillOpacity={0.38}
                  stroke="#8D9FCE"
                  strokeWidth={0.6}
                />
              );
            })}

            {/* Standard Normal Reference (dashed gold on t-tab) */}
            {tab === "student_t" && showNormalRef && plotData.refPath && (
              <path
                d={plotData.refPath}
                fill="none"
                stroke="#AAA36D"
                strokeWidth={1.8}
                strokeDasharray="5 3"
              />
            )}

            {/* Main Exact PDF Curve */}
            <path d={plotData.mainPath} fill="none" stroke="#029091" strokeWidth={2.4} />

            {/* X Ticks */}
            {Array.from({ length: 6 }, (_, i) => {
              const xv = domain.xMin + (i / 5) * (domain.xMax - domain.xMin);
              const px = plotData.toX(xv);
              return (
                <g key={i}>
                  <line
                    x1={px}
                    x2={px}
                    y1={padT + plotH}
                    y2={padT + plotH + 4}
                    stroke="var(--border-strong)"
                    strokeWidth={1}
                  />
                  <text
                    x={px}
                    y={padT + plotH + 17}
                    textAnchor="middle"
                    fontSize={9.5}
                    fontFamily="JetBrains Mono, monospace"
                    fill="var(--text-secondary)"
                  >
                    {xv.toFixed(1)}
                  </text>
                </g>
              );
            })}
          </svg>

          {tab === "cochran" && (
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-x)] font-semibold">
                  Joint Scatter (X̄, S²) • {cochranParent === "normal" ? "Normal: Independent r ≈ 0" : "Exponential: Coupled r > 0!"}
                </span>
                <span className="text-[var(--text-muted)]">
                  Empirical r = {cochranPoints.length >= 2 ? fmt(cochranStats.corr, 3) : "—"}
                </span>
              </div>
              <svg
                viewBox="0 0 580 155"
                role="img"
                aria-label={`Cochran scatter plot of sample mean X-bar versus sample variance S squared under ${cochranParent} sampling, empirical correlation ${fmt(cochranStats.corr, 3)}.`}
                className="w-full h-[150px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
              >
                {(() => {
                  const sxMin = cochranParent === "normal" ? -1.4 : 0;
                  const sxMax = cochranParent === "normal" ? 1.4 : 2.6;
                  const syMax = cochranParent === "normal" ? 3.5 : 5.5;
                  const toSX = (x: number) => 46 + ((Math.max(sxMin, Math.min(sxMax, x)) - sxMin) / (sxMax - sxMin)) * 514;
                  const toSY = (y: number) => 128 - (Math.max(0, Math.min(syMax, y)) / syMax) * 108;
                  const yLine1 = cochranStats.intercept + cochranStats.slope * sxMin;
                  const yLine2 = cochranStats.intercept + cochranStats.slope * sxMax;
                  return (
                    <>
                      <line x1={46} x2={560} y1={128} y2={128} stroke="var(--border-strong)" strokeWidth={1} />
                      <line x1={46} x2={46} y1={16} y2={128} stroke="var(--border-strong)" strokeWidth={1} />
                      <line x1={46} x2={560} y1={toSY(1)} y2={toSY(1)} stroke="#AAA36D" strokeDasharray="4 3" strokeWidth={1.1} />
                      {cochranPoints.slice(-450).map((pt, idx) => (
                        <circle
                          key={idx}
                          cx={toSX(pt.xbar)}
                          cy={toSY(pt.s2)}
                          r={2.1}
                          fill={cochranParent === "normal" ? "#029091" : "#D35323"}
                          fillOpacity={0.55}
                        />
                      ))}
                      {cochranPoints.length >= 6 && (
                        <line
                          x1={toSX(sxMin)}
                          y1={toSY(yLine1)}
                          x2={toSX(sxMax)}
                          y2={toSY(yLine2)}
                          stroke="#B95869"
                          strokeWidth={1.8}
                        />
                      )}
                      <text x={303} y={145} textAnchor="middle" fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">
                        Sample Mean X̄ ({sxMin} to {sxMax})
                      </text>
                      <text x={14} y={72} textAnchor="middle" transform="rotate(-90 14 72)" fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">
                        S²
                      </text>
                    </>
                  );
                })()}
              </svg>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
