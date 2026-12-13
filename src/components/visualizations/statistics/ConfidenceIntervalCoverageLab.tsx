"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import {
  chiSquareInvCdf,
  createSeededRng,
  fisherFInvCdf,
  normalInvCdf,
  sampleMean,
  sampleNormal,
  sampleStdDev,
  sampleVariance,
  studentTInvCdf,
} from "./statMath";

type ConfLevel = 0.8 | 0.9 | 0.95 | 0.99;
type CiTarget = "mean_1" | "mean_2" | "var_1" | "var_ratio";
type Mean1Method = "student_t" | "z_known" | "naive_z_trap";
type Mean2Method = "welch" | "pooled" | "z_known";

interface SimulatedInterval {
  id: number;
  point: number;
  lower: number;
  upper: number;
  captured: boolean;
}

const TRUE_MU = 50;
const TRUE_MU_DIFF = 4;

function fmt(n: number, digits = 2): string {
  return (Math.abs(n) < 1e-8 ? 0 : n).toFixed(digits);
}

/**
 * S.9.2 — 100-Sample Confidence Interval Coverage Simulator.
 * Covers 1-Sample μ (Z / t), 2-Sample μ₁ − μ₂ (Pooled / Welch / Z),
 * 1-Sample σ² (χ²_{n−1} asymmetric), and 2-Sample σ₁²/σ₂² (F_{n₁−1,n₂−1} asymmetric).
 */
export function ConfidenceIntervalCoverageLab() {
  const [ciTarget, setCiTarget] = useState<CiTarget>("mean_1");
  const [n, setN] = useState<number>(10);
  const [n2, setN2] = useState<number>(12);
  const [sigma, setSigma] = useState<number>(10);
  const [sigma2, setSigma2] = useState<number>(6);
  const [confLevel, setConfLevel] = useState<ConfLevel>(0.95);
  const [method, setMethod] = useState<Mean1Method>("student_t");
  const [method2, setMethod2] = useState<Mean2Method>("welch");
  const [intervals, setIntervals] = useState<SimulatedInterval[]>([]);
  const [cumulativeHits, setCumulativeHits] = useState<number>(0);
  const [cumulativeTotal, setCumulativeTotal] = useState<number>(0);

  const rngRef = useRef<() => number>(createSeededRng(20260402));
  const seqRef = useRef<number>(1);

  const trueTargetValue = useMemo(() => {
    if (ciTarget === "mean_1") return TRUE_MU;
    if (ciTarget === "mean_2") return TRUE_MU_DIFF;
    if (ciTarget === "var_1") return sigma * sigma;
    return (sigma * sigma) / (sigma2 * sigma2);
  }, [ciTarget, sigma, sigma2]);

  const criticalInfo = useMemo(() => {
    const alpha = 1 - confLevel;
    const upperTailProb = 1 - alpha / 2;
    if (ciTarget === "mean_1") {
      const crit =
        method === "student_t"
          ? studentTInvCdf(upperTailProb, n - 1)
          : normalInvCdf(upperTailProb);
      return { label: `Crit: ±${crit.toFixed(3)}`, qLow: -crit, qHigh: crit };
    }
    if (ciTarget === "mean_2") {
      if (method2 === "z_known") {
        const zc = normalInvCdf(upperTailProb);
        return { label: `Z Crit: ±${zc.toFixed(3)}`, qLow: -zc, qHigh: zc };
      }
      if (method2 === "pooled") {
        const tc = studentTInvCdf(upperTailProb, n + n2 - 2);
        return { label: `Pooled t Crit (df=${n + n2 - 2}): ±${tc.toFixed(3)}`, qLow: -tc, qHigh: tc };
      }
      return { label: "Welch Satterthwaite t Crit (per-sample df)", qLow: 0, qHigh: 0 };
    }
    if (ciTarget === "var_1") {
      const qLow = chiSquareInvCdf(alpha / 2, n - 1);
      const qHigh = chiSquareInvCdf(upperTailProb, n - 1);
      return {
        label: `χ²[${(alpha / 2).toFixed(3)}]=${qLow.toFixed(2)}, χ²[${upperTailProb.toFixed(3)}]=${qHigh.toFixed(2)}`,
        qLow,
        qHigh,
      };
    }
    const fLow = fisherFInvCdf(alpha / 2, n - 1, n2 - 1);
    const fHigh = fisherFInvCdf(upperTailProb, n - 1, n2 - 1);
    return {
      label: `F_low=${fLow.toFixed(2)}, F_high=${fHigh.toFixed(2)}`,
      qLow: fLow,
      qHigh: fHigh,
    };
  }, [ciTarget, confLevel, method, method2, n, n2]);

  const generateBatch = (count = 100, replaceVisible = true) => {
    const rng = rngRef.current;
    const batch: SimulatedInterval[] = [];
    let hitsInBatch = 0;
    const alpha = 1 - confLevel;
    const upperTailProb = 1 - alpha / 2;

    for (let i = 0; i < count; i++) {
      let point = 0;
      let lower = 0;
      let upper = 0;

      if (ciTarget === "mean_1") {
        const draws = Array.from({ length: n }, () =>
          sampleNormal(rng, TRUE_MU, sigma)
        );
        const xbar = sampleMean(draws);
        const s = Math.max(1e-4, sampleStdDev(draws, 1));
        const se = method === "z_known" ? sigma / Math.sqrt(n) : s / Math.sqrt(n);
        const me = criticalInfo.qHigh * se;
        point = xbar;
        lower = xbar - me;
        upper = xbar + me;
      } else if (ciTarget === "mean_2") {
        const g1 = Array.from({ length: n }, () => sampleNormal(rng, 54, sigma));
        const g2 = Array.from({ length: n2 }, () => sampleNormal(rng, 50, sigma2));
        const m1 = sampleMean(g1);
        const m2 = sampleMean(g2);
        const v1 = Math.max(1e-5, sampleVariance(g1, 1));
        const v2 = Math.max(1e-5, sampleVariance(g2, 1));
        point = m1 - m2;
        if (method2 === "z_known") {
          const se = Math.sqrt((sigma * sigma) / n + (sigma2 * sigma2) / n2);
          const me = criticalInfo.qHigh * se;
          lower = point - me;
          upper = point + me;
        } else if (method2 === "pooled") {
          const sp2 = ((n - 1) * v1 + (n2 - 1) * v2) / Math.max(1, n + n2 - 2);
          const se = Math.sqrt(sp2 * (1 / n + 1 / n2));
          const me = criticalInfo.qHigh * se;
          lower = point - me;
          upper = point + me;
        } else {
          const se = Math.sqrt(v1 / n + v2 / n2);
          const numDf = (v1 / n + v2 / n2) ** 2;
          const denDf = (v1 / n) ** 2 / Math.max(1, n - 1) + (v2 / n2) ** 2 / Math.max(1, n2 - 1);
          const dfW = Math.max(1, numDf / Math.max(1e-8, denDf));
          const tc = studentTInvCdf(upperTailProb, dfW);
          lower = point - tc * se;
          upper = point + tc * se;
        }
      } else if (ciTarget === "var_1") {
        const draws = Array.from({ length: n }, () => sampleNormal(rng, TRUE_MU, sigma));
        const s2 = Math.max(1e-5, sampleVariance(draws, 1));
        point = s2;
        // Exact quantile inversion: upper chi2 quantile in lower bound, lower chi2 quantile in upper bound
        lower = ((n - 1) * s2) / Math.max(1e-6, criticalInfo.qHigh);
        upper = ((n - 1) * s2) / Math.max(1e-6, criticalInfo.qLow);
      } else {
        const g1 = Array.from({ length: n }, () => sampleNormal(rng, 50, sigma));
        const g2 = Array.from({ length: n2 }, () => sampleNormal(rng, 50, sigma2));
        const s1Sq = Math.max(1e-5, sampleVariance(g1, 1));
        const s2Sq = Math.max(1e-5, sampleVariance(g2, 1));
        const ratio = s1Sq / s2Sq;
        point = ratio;
        // Exact F quantile inversion: F_{alpha/2} (upper quantile) in lower bound, F_{1-alpha/2} (lower quantile) in upper bound
        lower = ratio / Math.max(1e-6, criticalInfo.qHigh);
        upper = ratio / Math.max(1e-6, criticalInfo.qLow);
      }

      const captured = lower <= trueTargetValue && trueTargetValue <= upper;
      if (captured) hitsInBatch++;
      batch.push({
        id: seqRef.current++,
        point,
        lower,
        upper,
        captured,
      });
    }

    if (replaceVisible) {
      setIntervals(batch);
    } else {
      setIntervals((prev) => [...batch, ...prev].slice(0, 100));
    }
    setCumulativeHits((h) => h + hitsInBatch);
    setCumulativeTotal((t) => t + count);
  };

  // Seed initial 100 intervals cleanly on first client mount or param reset
  const resetAndSeed = () => {
    setCumulativeHits(0);
    setCumulativeTotal(0);
    generateBatch(100, true);
  };

  useEffect(() => {
    resetAndSeed();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ciTarget, n, n2, sigma, sigma2, confLevel, method, method2]);

  const visibleHits = useMemo(
    () => intervals.filter((iv) => iv.captured).length,
    [intervals]
  );

  const avgWidth = useMemo(() => {
    if (intervals.length === 0) return 0;
    return (
      intervals.reduce((acc, iv) => acc + (iv.upper - iv.lower), 0) /
      intervals.length
    );
  }, [intervals]);

  // SVG coordinates (dynamic window per ciTarget)
  const svgW = 620;
  const svgH = 380;
  const padL = 40;
  const padR = 24;
  const padT = 28;
  const padB = 34;

  const { xMin, xMax, ticks } = useMemo(() => {
    if (ciTarget === "mean_1") {
      return { xMin: 30, xMax: 70, ticks: [30, 40, 50, 60, 70] };
    }
    if (ciTarget === "mean_2") {
      return { xMin: -14, xMax: 22, ticks: [-10, -2, 4, 12, 20] };
    }
    if (ciTarget === "var_1") {
      const t = sigma * sigma;
      const hi = Math.max(40, Math.ceil(t * 3.4));
      return {
        xMin: 0,
        xMax: hi,
        ticks: [0, Math.round(t * 0.5), t, Math.round(t * 2), Math.round(t * 3)],
      };
    }
    const tr = (sigma * sigma) / (sigma2 * sigma2);
    const hi = Math.max(4, Number((tr * 4.2).toFixed(1)));
    return {
      xMin: 0,
      xMax: hi,
      ticks: [
        0,
        Number((tr * 0.5).toFixed(2)),
        Number(tr.toFixed(2)),
        Number((tr * 2).toFixed(2)),
        Number((tr * 3.5).toFixed(2)),
      ],
    };
  }, [ciTarget, sigma, sigma2]);

  const toX = (x: number) =>
    padL + ((Math.max(xMin, Math.min(xMax, x)) - xMin) / Math.max(1e-6, xMax - xMin)) * (svgW - padL - padR);

  const rowHeight = (svgH - padT - padB) / Math.max(1, intervals.length);
  const firstInterval = intervals[0];

  return (
    <section
      aria-label="100-Sample Confidence Interval Coverage Simulator"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 space-y-3.5"
    >
      {/* Header + Confidence Level */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5">
        <div>
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-grid)] block">
            Interactive Laboratory S.9.2 • Fixed True Parameter vs. Dancing Random Intervals
          </span>
          <h2 className="font-math-serif text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
            100-Sample Confidence Interval Coverage Simulator
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {([0.8, 0.9, 0.95, 0.99] as ConfLevel[]).map((lvl) => (
            <button
              key={lvl}
              type="button"
              aria-pressed={confLevel === lvl}
              onClick={() => setConfLevel(lvl)}
              className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer ${
                confLevel === lvl
                  ? "border-[var(--math-ink-y)] bg-[#96B898]/20 text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
              }`}
            >
              {Math.round(lvl * 100)}% CI
            </button>
          ))}
        </div>
      </div>

      {/* CI Target Selector */}
      <div className="flex flex-wrap gap-1.5">
        {[
          { id: "mean_1" as const, label: "1. 1-Sample μ (Z / t)" },
          { id: "mean_2" as const, label: "2. 2-Sample μ₁ − μ₂ (Welch / Pooled / Z)" },
          { id: "var_1" as const, label: "3. 1-Sample σ² (χ² Asymmetric)" },
          { id: "var_ratio" as const, label: "4. 2-Sample σ₁²/σ₂² (F Asymmetric)" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={ciTarget === t.id}
            onClick={() => setCiTarget(t.id)}
            className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer ${
              ciTarget === t.id
                ? "border-[var(--math-ink-x)] bg-[#8D9FCE]/20 text-[var(--text-primary)] font-semibold"
                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Parameter Sliders + Method Switch */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <label className="lg:col-span-3 p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-x)] font-semibold">
              {ciTarget === "mean_2" || ciTarget === "var_ratio" ? "Sample Sizes (n₁, n₂)" : "Sample Size (n)"}
            </span>
            <span className="font-semibold">
              {ciTarget === "mean_2" || ciTarget === "var_ratio" ? `n₁=${n}, n₂=${n2}` : `n = ${n}`}
            </span>
          </div>
          <input
            type="range"
            min={3}
            max={60}
            step={1}
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
            aria-label="Sample size n1"
            className="w-full accent-[#8D9FCE] cursor-pointer"
          />
          {(ciTarget === "mean_2" || ciTarget === "var_ratio") && (
            <input
              type="range"
              min={3}
              max={60}
              step={1}
              value={n2}
              onChange={(e) => setN2(Number(e.target.value))}
              aria-label="Sample size n2"
              className="w-full accent-[#029091] cursor-pointer"
            />
          )}
          <span className="text-[10px] font-tabular-mono text-[var(--text-muted)] block">
            {ciTarget === "var_1" ? `df = n − 1 = ${n - 1}` : `Try n = 4 vs n = 48`}
          </span>
        </label>

        <label className="lg:col-span-3 p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-sweep)] font-semibold">
              {ciTarget === "mean_2" || ciTarget === "var_ratio" ? "True SDs (σ₁, σ₂)" : "True Pop SD (σ)"}
            </span>
            <span className="font-semibold">
              {ciTarget === "mean_2" || ciTarget === "var_ratio" ? `σ₁=${sigma}, σ₂=${sigma2}` : `σ = ${sigma}`}
            </span>
          </div>
          <input
            type="range"
            min={4}
            max={16}
            step={1}
            value={sigma}
            onChange={(e) => setSigma(Number(e.target.value))}
            aria-label="Population standard deviation sigma 1"
            className="w-full accent-[#D35323] cursor-pointer"
          />
          {(ciTarget === "mean_2" || ciTarget === "var_ratio") && (
            <input
              type="range"
              min={4}
              max={16}
              step={1}
              value={sigma2}
              onChange={(e) => setSigma2(Number(e.target.value))}
              aria-label="Population standard deviation sigma 2"
              className="w-full accent-[#D5658B] cursor-pointer"
            />
          )}
          <span className="text-[10px] font-tabular-mono tabular-nums text-[var(--text-muted)] block truncate">
            {criticalInfo.label}
          </span>
        </label>

        <div className="lg:col-span-6 p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-col justify-between gap-1.5">
          <span className="text-[11px] font-tabular-mono text-[var(--text-muted)]">
            {ciTarget === "mean_1"
              ? "1-Sample Interval Estimator Formula"
              : ciTarget === "mean_2"
              ? "2-Sample Difference Interval Formula"
              : ciTarget === "var_1"
              ? "Exact Chi-Square Variance Quantile Inversion"
              : "Exact Fisher F Variance-Ratio Quantile Inversion"}
          </span>
          {ciTarget === "mean_1" && (
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: "student_t" as const, label: "Student's t (s est.)" },
                { id: "z_known" as const, label: "Normal Z (σ known)" },
                { id: "naive_z_trap" as const, label: "Naive Z with s (Trap!)" },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={method === m.id}
                  onClick={() => setMethod(m.id)}
                  className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer ${
                    method === m.id
                      ? "border-[var(--math-ink-z)] bg-[#029091]/20 text-[var(--text-primary)] font-semibold"
                      : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          )}
          {ciTarget === "mean_2" && (
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: "welch" as const, label: "Welch Unpooled t" },
                { id: "pooled" as const, label: "Pooled t (Assumes σ₁=σ₂)" },
                { id: "z_known" as const, label: "2-Sample Z (σ₁, σ₂ known)" },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={method2 === m.id}
                  onClick={() => setMethod2(m.id)}
                  className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer ${
                    method2 === m.id
                      ? "border-[var(--math-ink-z)] bg-[#029091]/20 text-[var(--text-primary)] font-semibold"
                      : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          )}
          {ciTarget === "var_1" && (
            <div className="p-1.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
              <KaTeXMath math={`\\left[\\frac{(n-1)S^2}{\\chi^2_{\\alpha/2,\\,n-1}},\\; \\frac{(n-1)S^2}{\\chi^2_{1-\\alpha/2,\\,n-1}}\\right]`} />
            </div>
          )}
          {ciTarget === "var_ratio" && (
            <div className="p-1.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs overflow-x-auto">
              <KaTeXMath math={`\\left[\\frac{S_1^2 / S_2^2}{F_{\\alpha/2,\\,n_1-1,\\,n_2-1}},\\; \\frac{S_1^2 / S_2^2}{F_{1-\\alpha/2,\\,n_1-1,\\,n_2-1}}\\right]`} />
            </div>
          )}
        </div>
      </div>

      {/* Main 100-Interval Coverage Stack + Readouts */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-3.5">
        <div className="xl:col-span-8 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--text-secondary)]">
              100 Intervals (Sage = Hit Target, Crimson = Miss) •{" "}
              <strong className="text-[var(--math-ink-y)]">
                {visibleHits}/{intervals.length} ({intervals.length > 0 ? Math.round((visibleHits / intervals.length) * 100) : 0}%)
              </strong>
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => generateBatch(100, true)}
                className="px-2.5 py-0.5 border border-[var(--math-ink-y)] bg-[#96B898]/15 text-[11px] font-tabular-mono font-semibold text-[var(--math-ink-y)] cursor-pointer"
              >
                Draw 100
              </button>
              <button
                type="button"
                onClick={() => generateBatch(500, false)}
                className="px-2.5 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] hover:border-[var(--math-ink-x)] text-[11px] font-tabular-mono cursor-pointer"
              >
                +500 Long-Run
              </button>
              <button
                type="button"
                onClick={resetAndSeed}
                className="px-2 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[11px] font-tabular-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            role="img"
            aria-label={`100 simulated confidence intervals around fixed target ${fmt(trueTargetValue, 2)} showing ${visibleHits} captures and ${intervals.length - visibleHits} misses.`}
            className="w-full h-[290px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
          >
            {/* Axis Grid */}
            {ticks.map((tick, idx) => {
              const px = toX(tick);
              const isTarget = Math.abs(tick - trueTargetValue) < 1e-6;
              const targetSymbol =
                ciTarget === "mean_1"
                  ? `μ=${TRUE_MU}`
                  : ciTarget === "mean_2"
                  ? `Δ=${TRUE_MU_DIFF}`
                  : ciTarget === "var_1"
                  ? `σ²=${fmt(trueTargetValue, 0)}`
                  : `r=${fmt(trueTargetValue, 2)}`;
              return (
                <g key={idx}>
                  <line
                    x1={px}
                    x2={px}
                    y1={padT - 8}
                    y2={svgH - padB + 4}
                    stroke={isTarget ? "#AAA36D" : "var(--border-subtle)"}
                    strokeWidth={isTarget ? 2 : 0.8}
                    strokeDasharray={isTarget ? "5 3" : "2 3"}
                  />
                  <text
                    x={px}
                    y={svgH - 10}
                    textAnchor="middle"
                    fontSize={10}
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight={isTarget ? 700 : 400}
                    fill={isTarget ? "var(--math-ink-grid)" : "var(--text-muted)"}
                  >
                    {isTarget ? targetSymbol : tick}
                  </text>
                </g>
              );
            })}

            {/* Stacked 100 Horizontal Intervals */}
            {intervals.map((iv, idx) => {
              const y = padT + (idx + 0.5) * rowHeight;
              const x1 = toX(iv.lower);
              const x2 = toX(iv.upper);
              const xc = toX(iv.point);
              const color = iv.captured ? "#96B898" : "#B95869";
              return (
                <g key={iv.id}>
                  <line
                    x1={x1}
                    x2={x2}
                    y1={y}
                    y2={y}
                    stroke={color}
                    strokeWidth={iv.captured ? 1.5 : 2.1}
                    strokeOpacity={iv.captured ? 0.85 : 1}
                  />
                  <circle
                    cx={xc}
                    cy={y}
                    r={iv.captured ? 1.5 : 2.2}
                    fill={color}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right 4 Cols: Coverage Audit & Anatomy */}
        <div className="xl:col-span-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2.5 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-0.5">
              <span className="text-[10px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
                Cumulative Long-Run Capture Rate
              </span>
              <div className="text-lg font-tabular-mono tabular-nums font-semibold text-[var(--text-primary)]">
                {cumulativeTotal > 0
                  ? `${((cumulativeHits / cumulativeTotal) * 100).toFixed(1)}%`
                  : "—"}{" "}
                <span className="text-xs font-normal text-[var(--text-secondary)]">
                  ({cumulativeHits}/{cumulativeTotal})
                </span>
              </div>
              <span className="text-[11px] font-tabular-mono tabular-nums text-[var(--math-ink-y)] block">
                Nominal Target: {Math.round(confLevel * 100)}.0%
              </span>
            </div>

            <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-1">
              <span className="text-[10px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
                Top Interval Breakdown (#1)
              </span>
              <div className="text-xs font-tabular-mono tabular-nums text-[var(--text-primary)]">
                {firstInterval ? (
                  <>
                    [{fmt(firstInterval.lower, 2)}, {fmt(firstInterval.upper, 2)}]{" "}
                    <span
                      className={
                        firstInterval.captured
                          ? "text-[var(--math-ink-y)] font-semibold"
                          : "text-[var(--math-ink-diff)] font-semibold"
                      }
                    >
                      ({firstInterval.captured ? "HIT" : "MISS"})
                    </span>
                  </>
                ) : (
                  "—"
                )}
              </div>
              <div className="text-xs font-tabular-mono tabular-nums text-[var(--text-secondary)]">
                {firstInterval
                  ? `Point: ${fmt(firstInterval.point, 2)} • Avg Full Width ≈ ${fmt(avgWidth, 2)}`
                  : `Avg Width ≈ ${fmt(avgWidth, 2)}`}
              </div>
            </div>
          </div>

          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs font-math-serif text-[var(--text-secondary)] space-y-1 leading-snug">
            <span className="text-[11px] font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
              {ciTarget === "var_1" || ciTarget === "var_ratio"
                ? "WHY VARIANCE INTERVALS ARE ASYMMETRIC"
                : ciTarget === "mean_1" && method === "naive_z_trap"
                ? "TRAP EXPOSED: WHY Z FAILS AT SMALL n"
                : "WHAT '95% CONFIDENCE' ACTUALLY MEANS"}
            </span>
            <p>
              {ciTarget === "var_1" || ciTarget === "var_ratio"
                ? "Notice the dot (s² or s₁²/s₂²) is NOT centered! Dividing by the right-skewed χ² or F quantiles stretches the upper tail far wider than the lower tail—with the upper quantile in the lower bound."
                : ciTarget === "mean_1" && method === "naive_z_trap"
                ? "Plugging noisy sample s into Z under-covers μ at small n (try n = 4). Switching to Student's t widens the multiplier so coverage snaps back!"
                : ciTarget === "mean_2" && method2 === "pooled" && Math.abs(sigma - sigma2) >= 4 && n !== n2
                ? "Watch Pooled t when σ₁ ≠ σ₂ and n₁ ≠ n₂: unequal sample sizes + unequal variances break coverage, whereas Welch's t adjusts df dynamically!"
                : "The true parameter never moves—each random sample's interval dances around it, trapping the target in ~95% of runs."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
