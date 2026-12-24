"use client";

import React, { useMemo, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import {
  binomialPmf,
  cauchyInvCdf,
  cauchyPdf,
  normalCdf,
  normalInvCdf,
  normalPdf,
} from "./statMath";

type DistId = "normal" | "exponential" | "binomial" | "uniform" | "cauchy";

function fmt(n: number, digits = 3): string {
  if (!Number.isFinite(n)) return "∞";
  return (Math.abs(n) < 1e-8 ? 0 : n).toFixed(digits);
}

/**
 * S.3.2 — Expectation, Moments, Moment Generating Functions M_X(t), Quantiles & Chebyshev's Inequality Lab.
 */
export function MomentsMgfChebyshevLab() {
  const [distId, setDistId] = useState<DistId>("exponential");
  const [expLambda, setExpLambda] = useState<number>(1.2);
  const [binomN] = useState<number>(10);
  const [binomP, setBinomP] = useState<number>(0.3);
  const [unifA, setUnifA] = useState<number>(2.0);
  const [kSigma, setKSigma] = useState<number>(2.0);
  const [qProb, setQProb] = useState<number>(0.75);
  const [tProbe, setTProbe] = useState<number>(0.45);

  const info = useMemo(() => {
    const isCauchy = distId === "cauchy";

    let xMin = -4;
    let xMax = 4;
    let mu = 0;
    let variance = 1;
    let eX2 = 1;
    let median = 0;
    let q1 = 0;
    let q3 = 0;
    let qProbe = 0;

    if (distId === "normal") {
      xMin = -4.2;
      xMax = 4.2;
      mu = 0;
      variance = 1;
      eX2 = 1;
      median = 0;
      q1 = normalInvCdf(0.25);
      q3 = normalInvCdf(0.75);
      qProbe = normalInvCdf(qProb);
    } else if (distId === "exponential") {
      xMin = -0.3;
      xMax = Math.max(4.5, 5 / expLambda);
      mu = 1 / expLambda;
      variance = 1 / (expLambda * expLambda);
      eX2 = variance + mu * mu;
      median = Math.LN2 / expLambda;
      q1 = -Math.log(0.75) / expLambda;
      q3 = -Math.log(0.25) / expLambda;
      qProbe = -Math.log(1 - qProb) / expLambda;
    } else if (distId === "binomial") {
      xMin = -0.6;
      xMax = binomN + 0.6;
      mu = binomN * binomP;
      variance = binomN * binomP * (1 - binomP);
      eX2 = variance + mu * mu;
      const quantileBinom = (prob: number) => {
        let acc = 0;
        for (let k = 0; k <= binomN; k++) {
          acc += binomialPmf(k, binomN, binomP);
          if (acc >= prob - 1e-9) return k;
        }
        return binomN;
      };
      q1 = quantileBinom(0.25);
      median = quantileBinom(0.5);
      q3 = quantileBinom(0.75);
      qProbe = quantileBinom(qProb);
    } else if (distId === "uniform") {
      xMin = -unifA - 0.8;
      xMax = unifA + 0.8;
      mu = 0;
      variance = (unifA * unifA) / 3;
      eX2 = variance;
      q1 = -0.5 * unifA;
      median = 0;
      q3 = 0.5 * unifA;
      qProbe = (2 * qProb - 1) * unifA;
    } else {
      // Cauchy(0, 1): moments undefined, quantiles finite
      xMin = -5.5;
      xMax = 5.5;
      mu = NaN;
      variance = NaN;
      eX2 = NaN;
      q1 = cauchyInvCdf(0.25, 0, 1);
      median = 0;
      q3 = cauchyInvCdf(0.75, 0, 1);
      qProbe = cauchyInvCdf(qProb, 0, 1);
    }

    const sigma = Number.isFinite(variance) ? Math.sqrt(variance) : NaN;

    const pdf = (x: number): number => {
      if (distId === "normal") return normalPdf(x, 0, 1);
      if (distId === "exponential") return x < 0 ? 0 : expLambda * Math.exp(-expLambda * x);
      if (distId === "uniform") return x >= -unifA && x <= unifA ? 1 / (2 * unifA) : 0;
      if (distId === "cauchy") return cauchyPdf(x, 0, 1);
      return 0;
    };

    const cdf = (x: number): number => {
      if (distId === "normal") return normalCdf(x, 0, 1);
      if (distId === "exponential") return x <= 0 ? 0 : 1 - Math.exp(-expLambda * x);
      if (distId === "uniform") {
        if (x <= -unifA) return 0;
        if (x >= unifA) return 1;
        return (x + unifA) / (2 * unifA);
      }
      if (distId === "cauchy") return 0.5 + Math.atan(x) / Math.PI;
      let s = 0;
      for (let k = 0; k <= Math.floor(x); k++) s += binomialPmf(k, binomN, binomP);
      return Math.min(1, s);
    };

    // Exact tail probability P(|X - mu| >= k * sigma)
    let exactTail = NaN;
    if (!isCauchy && Number.isFinite(mu) && Number.isFinite(sigma)) {
      const lo = mu - kSigma * sigma;
      const hi = mu + kSigma * sigma;
      if (distId === "binomial") {
        let inside = 0;
        for (let k = 0; k <= binomN; k++) {
          if (k > lo + 1e-9 && k < hi - 1e-9) {
            inside += binomialPmf(k, binomN, binomP);
          }
        }
        exactTail = Math.max(0, 1 - inside);
      } else {
        exactTail = Math.max(0, cdf(lo) + (1 - cdf(hi)));
      }
    }

    const chebBound = 1 / (kSigma * kSigma);

    const tMin = -1.2;
    const tMax = distId === "exponential" ? Math.min(2.2, expLambda - 0.05) : 1.2;

    const mgf = (t: number): number => {
      if (isCauchy) return t === 0 ? 1 : Infinity;
      if (distId === "normal") return Math.exp(0.5 * t * t);
      if (distId === "exponential") {
        if (t >= expLambda - 1e-4) return Infinity;
        return expLambda / (expLambda - t);
      }
      if (distId === "binomial") {
        return Math.pow(1 - binomP + binomP * Math.exp(t), binomN);
      }
      // Uniform(-a, a) with Taylor fallback near 0
      const at = unifA * t;
      if (Math.abs(at) < 1e-4) {
        const at2 = at * at;
        return 1 + at2 / 6 + (at2 * at2) / 120;
      }
      return Math.sinh(at) / at;
    };

    const taylor2 = (t: number): number => {
      if (isCauchy) return NaN;
      return 1 + mu * t + 0.5 * eX2 * t * t;
    };

    return {
      isCauchy,
      xMin,
      xMax,
      mu,
      variance,
      sigma,
      eX2,
      median,
      q1,
      q3,
      qProbe,
      exactTail,
      chebBound,
      tMin,
      tMax,
      pdf,
      mgf,
      taylor2,
    };
  }, [distId, expLambda, binomN, binomP, unifA, kSigma, qProb]);

  const safeTProbe = Math.max(
    info.tMin + 0.05,
    Math.min(info.tMax - 0.05, tProbe)
  );
  const mgfAtProbe = info.mgf(safeTProbe);

  // SVG Geometry
  const w = 470;
  const h = 235;
  const padL = 44;
  const padR = 18;
  const padT = 18;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const toX = (x: number) =>
    padL + ((x - info.xMin) / (info.xMax - info.xMin)) * plotW;

  const peakDensity = useMemo(() => {
    if (distId === "binomial") {
      let pk = 0.1;
      for (let k = 0; k <= binomN; k++) pk = Math.max(pk, binomialPmf(k, binomN, binomP));
      return pk * 1.2;
    }
    let pk = 0.25;
    for (let i = 0; i <= 140; i++) {
      const x = info.xMin + (i / 140) * (info.xMax - info.xMin);
      pk = Math.max(pk, info.pdf(x));
    }
    return pk * 1.18;
  }, [distId, binomN, binomP, info]);

  const toYPdf = (val: number) =>
    padT + plotH - (Math.min(peakDensity, val) / peakDensity) * plotH;

  // MGF SVG scale
  const mgfTMin = -1.2;
  const mgfTMax = distId === "exponential" ? Math.max(1.5, expLambda + 0.6) : 1.25;
  const toMT = (t: number) => padL + ((t - mgfTMin) / (mgfTMax - mgfTMin)) * plotW;
  const mgfYMax = 5.5;
  const toMY = (val: number) =>
    padT + plotH - (Math.max(0, Math.min(mgfYMax, val)) / mgfYMax) * plotH;

  const { pdfPath, leftTailShade, rightTailShade, mgfPath, taylorPath } = useMemo(() => {
    let pStr = "";
    let lShade = "";
    let rShade = "";

    if (distId !== "binomial") {
      const steps = 180;
      for (let i = 0; i <= steps; i++) {
        const x = info.xMin + (i / steps) * (info.xMax - info.xMin);
        pStr += `${i === 0 ? "M" : "L"} ${toX(x).toFixed(1)} ${toYPdf(info.pdf(x)).toFixed(1)} `;
      }

      // Only build Chebyshev tail shades when moments are finite (bypass Cauchy!)
      if (!info.isCauchy && Number.isFinite(info.mu) && Number.isFinite(info.sigma)) {
        const lo = info.mu - kSigma * info.sigma;
        const hi = info.mu + kSigma * info.sigma;
        if (lo > info.xMin) {
          const pts: string[] = [`${toX(info.xMin).toFixed(1)},${toYPdf(0).toFixed(1)}`];
          for (let i = 0; i <= 40; i++) {
            const x = info.xMin + (i / 40) * (Math.min(lo, info.xMax) - info.xMin);
            pts.push(`${toX(x).toFixed(1)},${toYPdf(info.pdf(x)).toFixed(1)}`);
          }
          pts.push(`${toX(Math.min(lo, info.xMax)).toFixed(1)},${toYPdf(0).toFixed(1)}`);
          lShade = pts.join(" ");
        }
        if (hi < info.xMax) {
          const start = Math.max(hi, info.xMin);
          const pts: string[] = [`${toX(start).toFixed(1)},${toYPdf(0).toFixed(1)}`];
          for (let i = 0; i <= 40; i++) {
            const x = start + (i / 40) * (info.xMax - start);
            pts.push(`${toX(x).toFixed(1)},${toYPdf(info.pdf(x)).toFixed(1)}`);
          }
          pts.push(`${toX(info.xMax).toFixed(1)},${toYPdf(0).toFixed(1)}`);
          rShade = pts.join(" ");
        }
      }
    }

    let mStr = "";
    let tStr = "";
    if (!info.isCauchy) {
      const steps = 140;
      let mOpen = false;
      for (let i = 0; i <= steps; i++) {
        const t = mgfTMin + (i / steps) * (mgfTMax - mgfTMin);
        const mv = info.mgf(t);
        if (!Number.isFinite(mv) || mv > mgfYMax * 1.4) {
          mOpen = false;
          continue;
        }
        mStr += `${!mOpen ? "M" : "L"} ${toMT(t).toFixed(1)} ${toMY(mv).toFixed(1)} `;
        mOpen = true;
      }

      let tOpen = false;
      for (let i = 0; i <= steps; i++) {
        const t = mgfTMin + (i / steps) * (mgfTMax - mgfTMin);
        const tv = info.taylor2(t);
        if (!Number.isFinite(tv) || tv < 0 || tv > mgfYMax * 1.3) {
          tOpen = false;
          continue;
        }
        tStr += `${!tOpen ? "M" : "L"} ${toMT(t).toFixed(1)} ${toMY(tv).toFixed(1)} `;
        tOpen = true;
      }
    }

    return {
      pdfPath: pStr,
      leftTailShade: lShade,
      rightTailShade: rShade,
      mgfPath: mStr,
      taylorPath: tStr,
    };
  }, [distId, info, kSigma, mgfTMin, mgfTMax, peakDensity]);

  return (
    <section
      aria-label="Moments, MGF and Chebyshev Inequality Laboratory"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 space-y-3.5"
    >
      {/* Header + Distribution Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5">
        <div>
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Interactive Laboratory S.3.2 • Moments, MGFs, Quantiles &amp; Chebyshev&apos;s Bound
          </span>
          <h2 className="font-math-serif text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
            Moments (<KaTeXMath math="\mu, \sigma^2" />), Moment Generating Function <KaTeXMath math="M_X(t)" /> &amp; Chebyshev&apos;s Inequality
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "normal" as const, label: "Normal(0, 1)" },
            { id: "exponential" as const, label: "Exp(λ)" },
            { id: "binomial" as const, label: "Binomial(10, p)" },
            { id: "uniform" as const, label: "Uniform(-a, a)" },
            { id: "cauchy" as const, label: "Cauchy(0, 1) Trap" },
          ].map((d) => (
            <button
              key={d.id}
              type="button"
              aria-pressed={distId === d.id}
              onClick={() => setDistId(d.id)}
              className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer transition-colors ${
                distId === d.id
                  ? d.id === "cauchy"
                    ? "border-[var(--math-ink-sweep)] bg-[#D35323]/20 text-[var(--text-primary)] font-semibold"
                    : "border-[var(--math-ink-z)] bg-[#029091]/20 text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Parameter & Probe Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-x)] font-semibold">
              {distId === "exponential"
                ? "Rate λ"
                : distId === "binomial"
                ? "Success Prob p"
                : distId === "uniform"
                ? "Half-Width a"
                : "Parameters"}
            </span>
            <span className="font-semibold text-[var(--text-primary)]">
              {distId === "exponential"
                ? `λ = ${expLambda.toFixed(2)}`
                : distId === "binomial"
                ? `p = ${binomP.toFixed(2)}`
                : distId === "uniform"
                ? `a = ${unifA.toFixed(1)}`
                : "Fixed Standard"}
            </span>
          </div>
          {distId === "exponential" ? (
            <input
              type="range"
              min={0.6}
              max={2.4}
              step={0.05}
              value={expLambda}
              onChange={(e) => setExpLambda(Number(e.target.value))}
              aria-label="Exponential rate lambda"
              className="w-full accent-[#8D9FCE] cursor-pointer"
            />
          ) : distId === "binomial" ? (
            <input
              type="range"
              min={0.15}
              max={0.85}
              step={0.05}
              value={binomP}
              onChange={(e) => setBinomP(Number(e.target.value))}
              aria-label="Binomial success probability p"
              className="w-full accent-[#8D9FCE] cursor-pointer"
            />
          ) : distId === "uniform" ? (
            <input
              type="range"
              min={1.0}
              max={4.0}
              step={0.2}
              value={unifA}
              onChange={(e) => setUnifA(Number(e.target.value))}
              aria-label="Uniform half width a"
              className="w-full accent-[#8D9FCE] cursor-pointer"
            />
          ) : (
            <div className="text-[11px] font-tabular-mono text-[var(--text-muted)] pt-1">
              {distId === "normal" ? "μ = 0, σ = 1" : "x₀ = 0, γ = 1 (Heavy tails)"}
            </div>
          )}
        </label>

        <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-sweep)] font-semibold">
              Chebyshev Radius kσ
            </span>
            <span className="font-semibold text-[var(--text-primary)]">
              k = {kSigma.toFixed(2)} (1/k² = {(1 / (kSigma * kSigma)).toFixed(3)})
            </span>
          </div>
          <input
            type="range"
            min={1.0}
            max={4.0}
            step={0.1}
            disabled={info.isCauchy}
            value={kSigma}
            onChange={(e) => setKSigma(Number(e.target.value))}
            aria-label="Chebyshev radius k in standard deviations"
            className="w-full accent-[#D35323] cursor-pointer disabled:opacity-40"
          />
        </label>

        <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-grid)] font-semibold">
              Quantile Probe p
            </span>
            <span className="font-semibold text-[var(--text-primary)]">
              q_{qProb.toFixed(2)} = {fmt(info.qProbe, 2)}
            </span>
          </div>
          <input
            type="range"
            min={0.05}
            max={0.95}
            step={0.05}
            value={qProb}
            onChange={(e) => setQProb(Number(e.target.value))}
            aria-label="Quantile probability p"
            className="w-full accent-[#AAA36D] cursor-pointer"
          />
        </label>

        <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-z)] font-semibold">
              MGF Probe t
            </span>
            <span className="font-semibold text-[var(--text-primary)]">
              {info.isCauchy
                ? "M(t) = ∞ (t ≠ 0)"
                : `t = ${safeTProbe.toFixed(2)} → ${fmt(mgfAtProbe, 3)}`}
            </span>
          </div>
          <input
            type="range"
            min={-1.1}
            max={distId === "exponential" ? Math.max(-0.5, expLambda - 0.1) : 1.1}
            step={0.05}
            disabled={info.isCauchy}
            value={safeTProbe}
            onChange={(e) => setTProbe(Number(e.target.value))}
            aria-label="Moment generating function argument t"
            className="w-full accent-[#029091] cursor-pointer disabled:opacity-40"
          />
        </label>
      </div>

      {/* Dual Synchronized Plots */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3.5">
        {/* Left: Density / PMF + Chebyshev Band + Quantiles */}
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
          <div className="flex items-center justify-between text-xs font-tabular-mono">
            <span className="text-[var(--math-ink-x)] font-semibold">
              1. Distribution, Quantiles &amp; Chebyshev Band [μ − kσ, μ + kσ]
            </span>
            <span className="tabular-nums text-[var(--math-ink-sweep)] font-semibold">
              {info.isCauchy
                ? "μ, σ² Undefined!"
                : `Tail ${fmt(info.exactTail, 3)} ≤ ${fmt(info.chebBound, 3)}`}
            </span>
          </div>
          <svg
            viewBox={`0 0 ${w} ${h}`}
            role="img"
            aria-label={`Density and Chebyshev band plot for ${distId} showing quantiles and ${info.isCauchy ? "undefined moments for Cauchy" : `Chebyshev bound 1/k^2 = ${info.chebBound.toFixed(3)}`}.`}
            className="w-full h-[240px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
          >
            <line
              x1={padL}
              x2={w - padR}
              y1={toYPdf(0)}
              y2={toYPdf(0)}
              stroke="var(--border-strong)"
              strokeWidth={1.2}
            />

            {/* Chebyshev Central Band & Tail Shading (bypassed when Cauchy!) */}
            {!info.isCauchy && Number.isFinite(info.mu) && Number.isFinite(info.sigma) && (
              <>
                <rect
                  x={Math.max(padL, toX(info.mu - kSigma * info.sigma))}
                  y={padT}
                  width={Math.max(
                    0,
                    Math.min(w - padR, toX(info.mu + kSigma * info.sigma)) -
                      Math.max(padL, toX(info.mu - kSigma * info.sigma))
                  )}
                  height={plotH}
                  fill="#96B898"
                  fillOpacity={0.1}
                />
                {leftTailShade && (
                  <polygon points={leftTailShade} fill="#D35323" fillOpacity={0.35} />
                )}
                {rightTailShade && (
                  <polygon points={rightTailShade} fill="#D35323" fillOpacity={0.35} />
                )}
              </>
            )}

            {/* Binomial Stems or Continuous Curve */}
            {distId === "binomial" ? (
              Array.from({ length: binomN + 1 }, (_, k) => {
                const p = binomialPmf(k, binomN, binomP);
                const cx = toX(k);
                const cy = toYPdf(p);
                const outside =
                  Math.abs(k - info.mu) >= kSigma * info.sigma - 1e-9;
                return (
                  <g key={k}>
                    <line
                      x1={cx}
                      x2={cx}
                      y1={toYPdf(0)}
                      y2={cy}
                      stroke={outside ? "#D35323" : "#8D9FCE"}
                      strokeWidth={3}
                    />
                    <circle cx={cx} cy={cy} r={4} fill={outside ? "#D35323" : "#8D9FCE"} />
                  </g>
                );
              })
            ) : (
              <path d={pdfPath} fill="none" stroke="#8D9FCE" strokeWidth={2.3} />
            )}

            {/* Q1, Median, Q3 pins */}
            {[
              { label: "Q₁", val: info.q1, color: "#96B898" },
              { label: "Med", val: info.median, color: "#AAA36D" },
              { label: "Q₃", val: info.q3, color: "#96B898" },
            ].map((pin) => {
              const px = toX(pin.val);
              if (px < padL || px > w - padR) return null;
              return (
                <g key={pin.label}>
                  <line
                    x1={px}
                    x2={px}
                    y1={toYPdf(0) - 22}
                    y2={toYPdf(0)}
                    stroke={pin.color}
                    strokeWidth={1.6}
                  />
                  <text
                    x={px}
                    y={toYPdf(0) + 14}
                    textAnchor="middle"
                    fontSize={9}
                    fontFamily="JetBrains Mono, monospace"
                    fill={pin.color}
                  >
                    {pin.label}
                  </text>
                </g>
              );
            })}

            {/* Mean marker when finite */}
            {!info.isCauchy && Number.isFinite(info.mu) && (
              <g>
                <line
                  x1={toX(info.mu)}
                  x2={toX(info.mu)}
                  y1={padT}
                  y2={toYPdf(0)}
                  stroke="#AAA36D"
                  strokeWidth={1.8}
                  strokeDasharray="4 3"
                />
                <text
                  x={toX(info.mu)}
                  y={padT + 10}
                  textAnchor="middle"
                  fontSize={9.5}
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight={600}
                  fill="var(--math-ink-grid)"
                >
                  μ={fmt(info.mu, 2)}
                </text>
              </g>
            )}

            {/* Active Quantile Probe */}
            {info.qProbe >= info.xMin && info.qProbe <= info.xMax && (
              <circle
                cx={toX(info.qProbe)}
                cy={toYPdf(0)}
                r={4.5}
                fill="var(--math-plot-diff)"
                stroke="#1E1F22"
                strokeWidth={1}
              />
            )}
          </svg>
        </div>

        {/* Right: Moment Generating Function M_X(t) & Taylor Expansion */}
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
          <div className="flex items-center justify-between text-xs font-tabular-mono">
            <span className="text-[var(--math-ink-z)] font-semibold">
              2. MGF M_X(t) = E[e^(tX)] vs. 2nd-Order Taylor
            </span>
            <span className="tabular-nums text-[var(--math-ink-grid)]">
              {info.isCauchy ? "M(0) = 1, M(t≠0) = ∞" : "M(0)=1, M'(0)=μ"}
            </span>
          </div>
          <svg
            viewBox={`0 0 ${w} ${h}`}
            role="img"
            aria-label={`Moment Generating Function M_X(t) plot for ${distId}${info.isCauchy ? " showing M(t) equals infinity for all t not equal to 0" : ""}.`}
            className="w-full h-[240px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
          >
            {/* Horizontal grid */}
            {[1, 2, 3, 4, 5].map((yv) => (
              <g key={yv}>
                <line
                  x1={padL}
                  x2={w - padR}
                  y1={toMY(yv)}
                  y2={toMY(yv)}
                  stroke="var(--border-subtle)"
                  strokeDasharray="3 3"
                />
                <text
                  x={padL - 6}
                  y={toMY(yv) + 3}
                  textAnchor="end"
                  fontSize={9.5}
                  fontFamily="JetBrains Mono, monospace"
                  fill="var(--text-muted)"
                >
                  {yv}
                </text>
              </g>
            ))}

            {/* t = 0 vertical axis */}
            <line
              x1={toMT(0)}
              x2={toMT(0)}
              y1={padT}
              y2={toMY(0)}
              stroke="var(--border-strong)"
              strokeWidth={1.1}
            />
            <line
              x1={padL}
              x2={w - padR}
              y1={toMY(0)}
              y2={toMY(0)}
              stroke="var(--border-strong)"
              strokeWidth={1.2}
            />

            {/* Exponential asymptote t = lambda */}
            {distId === "exponential" && (
              <g>
                <line
                  x1={toMT(expLambda)}
                  x2={toMT(expLambda)}
                  y1={padT}
                  y2={toMY(0)}
                  stroke="#B95869"
                  strokeWidth={1.6}
                  strokeDasharray="5 3"
                />
                <text
                  x={toMT(expLambda) - 4}
                  y={padT + 14}
                  textAnchor="end"
                  fontSize={9.5}
                  fontFamily="JetBrains Mono, monospace"
                  fill="var(--math-ink-upper)"
                >
                  Asymptote t = λ ({expLambda.toFixed(2)})
                </text>
              </g>
            )}

            {info.isCauchy ? (
              <g>
                <circle cx={toMT(0)} cy={toMY(1)} r={5} fill="#029091" />
                <text
                  x={toMT(0) + 10}
                  y={toMY(1) + 4}
                  fontSize={10.5}
                  fontFamily="JetBrains Mono, monospace"
                  fill="var(--math-ink-z)"
                >
                  M(0) = 1
                </text>
                <text
                  x={w / 2}
                  y={h / 2 - 18}
                  textAnchor="middle"
                  fontSize={12}
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight={600}
                  fill="var(--math-ink-sweep)"
                >
                  M_X(t) = ∞ for every t ≠ 0
                </text>
                <text
                  x={w / 2}
                  y={h / 2 + 2}
                  textAnchor="middle"
                  fontSize={10.5}
                  fontFamily="JetBrains Mono, monospace"
                  fill="var(--text-secondary)"
                >
                  Heavy 1/x² tails overpower e^(tx) → μ, σ² undefined
                </text>
              </g>
            ) : (
              <>
                {taylorPath && (
                  <path
                    d={taylorPath}
                    fill="none"
                    stroke="#AAA36D"
                    strokeWidth={1.7}
                    strokeDasharray="4 3"
                  />
                )}
                {mgfPath && (
                  <path d={mgfPath} fill="none" stroke="#029091" strokeWidth={2.4} />
                )}
                <circle cx={toMT(0)} cy={toMY(1)} r={4} fill="#AAA36D" />
                {Number.isFinite(mgfAtProbe) && mgfAtProbe <= mgfYMax && (
                  <circle
                    cx={toMT(safeTProbe)}
                    cy={toMY(mgfAtProbe)}
                    r={4.5}
                    fill="#D35323"
                  />
                )}
              </>
            )}

            <text
              x={padL + plotW / 2}
              y={h - 8}
              textAnchor="middle"
              fontSize={9.5}
              fontFamily="JetBrains Mono, monospace"
              fill="var(--text-muted)"
            >
              Parameter t
            </text>
          </svg>
        </div>
      </div>

      {/* Bottom Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 text-xs font-tabular-mono tabular-nums">
        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-0.5">
          <span className="text-[10px] uppercase tracking-wider text-[var(--math-ink-grid)] block font-semibold">
            Moments &amp; Quantiles
          </span>
          <div className="text-sm font-semibold text-[var(--text-primary)]">
            {info.isCauchy
              ? "E[X] = Undefined, Var(X) = Undefined"
              : `μ = ${fmt(info.mu, 3)} | σ² = ${fmt(info.variance, 3)}`}
          </div>
          <div className="text-[11px] text-[var(--text-secondary)]">
            Median q₀.₅ = {fmt(info.median, 3)} • IQR = {fmt(info.q3 - info.q1, 3)}
          </div>
        </div>

        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-0.5">
          <span className="text-[10px] uppercase tracking-wider text-[var(--math-ink-sweep)] block font-semibold">
            Chebyshev Tail Inequality
          </span>
          <div className="text-sm font-semibold text-[var(--text-primary)]">
            {info.isCauchy
              ? "Inapplicable (σ = ∞)"
              : `Exact P(|X−μ| ≥ ${kSigma.toFixed(1)}σ) = ${fmt(info.exactTail, 4)} ≤ ${fmt(info.chebBound, 4)}`}
          </div>
          <div className="text-[11px] text-[var(--text-secondary)]">
            {info.isCauchy
              ? "Chebyshev requires finite variance σ² < ∞."
              : `Distribution-free bound 1/k² = ${(info.chebBound * 100).toFixed(1)}%`}
          </div>
        </div>

        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex items-center">
          <div className="overflow-x-auto w-full">
            {info.isCauchy ? (
              <KaTeXMath math="M_X(t) = \int_{-\infty}^{\infty} \frac{e^{tx}}{\pi(1+x^2)}\,dx = \infty \quad (t \neq 0)" />
            ) : (
              <KaTeXMath
                math={`M_X(t) \\approx 1 + ${fmt(info.mu, 2)}t + \\frac{1}{2}(${fmt(info.eX2, 2)})t^2`}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
