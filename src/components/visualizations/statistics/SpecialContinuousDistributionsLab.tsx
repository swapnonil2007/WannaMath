"use client";

import React, { useMemo, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { gammaReal } from "@/components/visualizations/primitives/core2d";
import {
  betaPdf,
  cauchyCdf,
  cauchyInvCdf,
  cauchyPdf,
  createSeededRng,
  gammaCdf,
  gammaPdf,
  paretoCdf,
  paretoPdf,
  regularizedIncompleteBeta,
  sampleGammaMarsaglia,
  weibullCdf,
  weibullPdf,
} from "./statMath";

type ContDistId =
  | "uniform"
  | "exponential"
  | "gamma"
  | "weibull"
  | "pareto"
  | "beta"
  | "cauchy";

type LeftView = "pdf" | "hazard";

function fmt(n: number | null, digits = 3): string {
  if (n === null) return "Undefined";
  if (!Number.isFinite(n)) return "∞";
  return (Math.abs(n) < 1e-8 ? 0 : n).toFixed(digits);
}

/**
 * S.4.2 — Special Continuous Laws (Uniform, Exponential, Gamma, Weibull, Pareto, Beta & Cauchy)
 * with Hazard Rate h(x), Moment Edge-Case Flags & LLN Sample Mean Stability Test.
 */
export function SpecialContinuousDistributionsLab() {
  const [distId, setDistId] = useState<ContDistId>("gamma");
  const [leftView, setLeftView] = useState<LeftView>("pdf");
  const [p1, setP1] = useState<number>(2.5); // a | lambda | alpha | k | alpha | alpha | x0
  const [p2, setP2] = useState<number>(1.2); // b | unused | beta | lambda | xm | beta | gamma
  const [sampleSeed, setSampleSeed] = useState<number>(1);

  const selectDist = (id: ContDistId) => {
    setDistId(id);
    if (id === "uniform") {
      setP1(-1.0);
      setP2(3.0);
      setLeftView("pdf");
    } else if (id === "exponential") {
      setP1(1.2);
      setP2(1.0);
    } else if (id === "gamma") {
      setP1(2.5);
      setP2(1.2);
      setLeftView("pdf");
    } else if (id === "weibull") {
      setP1(1.8);
      setP2(1.5);
    } else if (id === "pareto") {
      setP1(1.6);
      setP2(1.0);
    } else if (id === "beta") {
      setP1(2.2);
      setP2(4.0);
      setLeftView("pdf");
    } else {
      setP1(0.0);
      setP2(1.0);
      setLeftView("pdf");
    }
  };

  const hazardSupported =
    distId === "exponential" || distId === "weibull" || distId === "pareto";

  const activeLeftView: LeftView = hazardSupported ? leftView : "pdf";

  const spec = useMemo(() => {
    let xMin = 0;
    let xMax = 6;
    let yMax = 2.0;
    let mean: number | null = null;
    let variance: number | null = null;
    let skewness: number | null = null;
    let edgeNote = "";
    let formulaLatex = "";

    const a = p1;
    const b = distId === "uniform" ? Math.max(p1 + 0.5, p2) : p2;

    if (distId === "uniform") {
      xMin = a - 0.6;
      xMax = b + 0.6;
      yMax = Math.max(0.8, (1 / (b - a)) * 1.4);
      mean = 0.5 * (a + b);
      variance = ((b - a) * (b - a)) / 12;
      skewness = 0;
      formulaLatex = `f(x) = \\frac{1}{b-a} = ${fmt(1 / (b - a), 3)} \\quad (x \\in [${a.toFixed(1)}, ${b.toFixed(1)}])`;
      edgeNote = "Constant density over [a, b]; zero skewness.";
    } else if (distId === "exponential") {
      const lam = Math.max(0.2, p1);
      xMin = -0.2;
      xMax = Math.max(4, 5 / lam);
      yMax = Math.max(1.2, lam * 1.3);
      mean = 1 / lam;
      variance = 1 / (lam * lam);
      skewness = 2;
      formulaLatex = `f(x) = \\lambda e^{-\\lambda x}, \\quad h(x) = \\lambda = ${lam.toFixed(2)}`;
      edgeNote = "Constant hazard rate h(x) = λ (memoryless lifetime).";
    } else if (distId === "gamma") {
      const alpha = Math.max(0.4, p1);
      const beta = Math.max(0.3, p2);
      xMin = -0.2;
      xMax = Math.max(5, (alpha + 4 * Math.sqrt(alpha)) / beta);
      yMax = 1.8;
      mean = alpha / beta;
      variance = alpha / (beta * beta);
      skewness = 2 / Math.sqrt(alpha);
      formulaLatex = `f(x) = \\frac{\\beta^\\alpha}{\\Gamma(\\alpha)} x^{\\alpha-1} e^{-\\beta x} \\quad (x > 0)`;
      edgeNote =
        alpha < 1
          ? "Shape α < 1 creates an integrable vertical spike at x → 0⁺."
          : "Sum of α independent Exp(β) waiting times when α is an integer.";
    } else if (distId === "weibull") {
      const k = Math.max(0.4, p1);
      const lam = Math.max(0.4, p2);
      xMin = -0.2;
      xMax = Math.max(4.5, lam * 2.8);
      yMax = k < 1 ? 2.8 : 2.0;
      const g1 = gammaReal(1 + 1 / k);
      const g2 = gammaReal(1 + 2 / k);
      const g3 = gammaReal(1 + 3 / k);
      mean = lam * g1;
      variance = lam * lam * (g2 - g1 * g1);
      const sd = Math.sqrt(Math.max(1e-12, variance));
      skewness =
        (lam * lam * lam * g3 - 3 * mean * variance - mean * mean * mean) /
        (sd * sd * sd);
      formulaLatex = `f(x) = \\frac{k}{\\lambda}\\left(\\frac{x}{\\lambda}\\right)^{k-1}e^{-(x/\\lambda)^k}, \\quad h(x) = \\frac{k}{\\lambda}\\left(\\frac{x}{\\lambda}\\right)^{k-1}`;
      edgeNote =
        k < 1
          ? "Weibull k < 1: PDF & hazard h(x) spike to ∞ at x → 0⁺ (infant mortality), clamped cleanly on SVG."
          : k === 1
          ? "At k = 1, Weibull reduces exactly to Exponential(1/λ)."
          : "Weibull k > 1: increasing hazard h(x) models mechanical wear-out.";
    } else if (distId === "pareto") {
      const alpha = Math.max(0.5, p1);
      const xm = Math.max(0.5, p2);
      xMin = 0;
      xMax = xm * 6.5;
      yMax = Math.max(1.2, (alpha / xm) * 1.25);
      mean = alpha > 1 ? (alpha * xm) / (alpha - 1) : Infinity;
      variance =
        alpha > 2
          ? (xm * xm * alpha) / ((alpha - 1) * (alpha - 1) * (alpha - 2))
          : Infinity;
      skewness =
        alpha > 3
          ? ((2 * (1 + alpha)) / (alpha - 3)) * Math.sqrt((alpha - 2) / alpha)
          : alpha > 2
          ? Infinity
          : null;
      formulaLatex = `f(x) = \\frac{\\alpha x_m^\\alpha}{x^{\\alpha+1}} \\; (x \\ge x_m), \\quad h(x) = \\frac{\\alpha}{x}`;
      if (alpha <= 1) {
        edgeNote =
          "Heavy-tail alert (α ≤ 1): BOTH E[X] = ∞ and Var(X) = ∞! Sample mean fails to converge.";
      } else if (alpha <= 2) {
        edgeNote =
          "Infinite-variance regime (1 < α ≤ 2): E[X] is finite, yet Var(X) = ∞!";
      } else {
        edgeNote =
          "Power-law decay with decreasing hazard h(x) = α/x (Lindqvist / wealth tail).";
      }
    } else if (distId === "beta") {
      const alpha = Math.max(0.4, p1);
      const beta = Math.max(0.4, p2);
      xMin = -0.1;
      xMax = 1.1;
      yMax = 3.6;
      mean = alpha / (alpha + beta);
      variance =
        (alpha * beta) / ((alpha + beta) * (alpha + beta) * (alpha + beta + 1));
      skewness =
        (2 * (beta - alpha) * Math.sqrt(alpha + beta + 1)) /
        ((alpha + beta + 2) * Math.sqrt(alpha * beta));
      formulaLatex = `f(x) = \\frac{x^{\\alpha-1}(1-x)^{\\beta-1}}{\\operatorname{B}(\\alpha,\\beta)} \\quad (0 < x < 1)`;
      edgeNote = "Bounded on [0, 1]; U-shaped when α < 1 and β < 1.";
    } else {
      const x0 = p1;
      const gam = Math.max(0.3, p2);
      xMin = x0 - 6;
      xMax = x0 + 6;
      yMax = Math.max(0.5, (1 / (Math.PI * gam)) * 1.3);
      mean = null;
      variance = null;
      skewness = null;
      formulaLatex = `f(x) = \\frac{1}{\\pi \\gamma \\left(1 + \\left(\\frac{x - x_0}{\\gamma}\\right)^2\\right)}`;
      edgeNote =
        "Cauchy has NO mean E[X] and NO variance Var(X): the sample mean never stabilizes as N → ∞!";
    }

    const pdf = (x: number): number => {
      if (distId === "uniform") return x >= a && x <= b ? 1 / (b - a) : 0;
      if (distId === "exponential") return x < 0 ? 0 : p1 * Math.exp(-p1 * x);
      if (distId === "gamma") return gammaPdf(x, p1, p2);
      if (distId === "weibull") {
        if (x < 0) return 0;
        if (x === 0) return p1 === 1 ? 1 / p2 : 0;
        if (x <= 0.005 && p1 < 1) return yMax * 1.15;
        return weibullPdf(x, p1, p2);
      }
      if (distId === "pareto") return paretoPdf(x, p1, p2);
      if (distId === "beta") return betaPdf(x, p1, p2);
      return cauchyPdf(x, p1, p2);
    };

    const cdf = (x: number): number => {
      if (distId === "uniform") {
        if (x <= a) return 0;
        if (x >= b) return 1;
        return (x - a) / (b - a);
      }
      if (distId === "exponential") return x <= 0 ? 0 : 1 - Math.exp(-p1 * x);
      if (distId === "gamma") return gammaCdf(x, p1, p2);
      if (distId === "weibull") return weibullCdf(x, p1, p2);
      if (distId === "pareto") return paretoCdf(x, p1, p2);
      if (distId === "beta") return regularizedIncompleteBeta(x, p1, p2);
      return cauchyCdf(x, p1, p2);
    };

    const hazard = (x: number): number => {
      if (distId === "exponential") return x < 0 ? 0 : p1;
      if (distId === "weibull") {
        if (x < 0) return 0;
        if (x === 0) return p1 === 1 ? 1 / p2 : 0;
        if (x <= 0.005) return p1 < 1 ? yMax * 1.2 : p1 === 1 ? 1 / p2 : 0;
        return (p1 / p2) * Math.pow(x / p2, p1 - 1);
      }
      if (distId === "pareto") return x < p2 ? 0 : p1 / x;
      const surv = 1 - cdf(x);
      return surv > 1e-6 ? pdf(x) / surv : 0;
    };

    return {
      xMin,
      xMax,
      yMax,
      mean,
      variance,
      skewness,
      edgeNote,
      formulaLatex,
      pdf,
      cdf,
      hazard,
      a,
      b,
    };
  }, [distId, p1, p2]);

  // Sample Mean Stability Test (N = 1..500)
  const stabilityTrace = useMemo(() => {
    const rng = createSeededRng(20260402 + sampleSeed * 4099);
    const N = 500;
    const means: number[] = [];
    let runningSum = 0;

    for (let i = 1; i <= N; i++) {
      let draw = 0;
      const u = Math.max(1e-9, Math.min(1 - 1e-9, rng()));
      if (distId === "uniform") {
        draw = spec.a + u * (spec.b - spec.a);
      } else if (distId === "exponential") {
        draw = -Math.log(1 - u) / Math.max(0.2, p1);
      } else if (distId === "gamma") {
        draw = sampleGammaMarsaglia(rng, p1, p2);
      } else if (distId === "weibull") {
        draw = p2 * Math.pow(-Math.log(1 - u), 1 / Math.max(0.4, p1));
      } else if (distId === "pareto") {
        draw = p2 / Math.pow(1 - u, 1 / Math.max(0.5, p1));
      } else if (distId === "beta") {
        const g1 = sampleGammaMarsaglia(rng, p1, 1);
        const g2 = sampleGammaMarsaglia(rng, p2, 1);
        draw = g1 + g2 > 0 ? g1 / (g1 + g2) : 0.5;
      } else {
        draw = cauchyInvCdf(u, p1, p2);
      }
      runningSum += draw;
      means.push(runningSum / i);
    }

    let minY = Math.min(...means);
    let maxY = Math.max(...means);
    if (spec.mean !== null && Number.isFinite(spec.mean)) {
      minY = Math.min(minY, spec.mean);
      maxY = Math.max(maxY, spec.mean);
    }
    if (Math.abs(maxY - minY) < 0.2) {
      minY -= 0.2;
      maxY += 0.2;
    }
    const pad = 0.1 * (maxY - minY);
    return { means, minY: minY - pad, maxY: maxY + pad, finalMean: means[means.length - 1] };
  }, [distId, p1, p2, spec.a, spec.b, spec.mean, sampleSeed]);

  // SVG dimensions
  const w = 470;
  const h = 215;
  const padL = 44;
  const padR = 18;
  const padT = 16;
  const padB = 28;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const toX = (x: number) =>
    padL + ((x - spec.xMin) / (spec.xMax - spec.xMin)) * plotW;

  const leftYMax =
    activeLeftView === "hazard"
      ? distId === "weibull"
        ? Math.max(2.5, spec.yMax * 1.2)
        : Math.max(1.5, spec.yMax)
      : spec.yMax;

  const toYLeft = (val: number) =>
    padT + plotH - (Math.max(0, Math.min(leftYMax, val)) / leftYMax) * plotH;
  const toYCdf = (val: number) =>
    padT + plotH - Math.max(0, Math.min(1, val)) * plotH;

  const { leftPath, cdfPath } = useMemo(() => {
    const steps = 180;
    let lStr = "";
    let cStr = "";
    for (let i = 0; i <= steps; i++) {
      const x = spec.xMin + (i / steps) * (spec.xMax - spec.xMin);
      const yL = activeLeftView === "hazard" ? spec.hazard(x) : spec.pdf(x);
      const yC = spec.cdf(x);
      lStr += `${i === 0 ? "M" : "L"} ${toX(x).toFixed(1)} ${toYLeft(yL).toFixed(1)} `;
      cStr += `${i === 0 ? "M" : "L"} ${toX(x).toFixed(1)} ${toYCdf(yC).toFixed(1)} `;
    }
    return { leftPath: lStr, cdfPath: cStr };
  }, [spec, activeLeftView, leftYMax]);

  // Parameter metadata
  const paramMeta = (() => {
    switch (distId) {
      case "uniform":
        return { l1: "Lower a", min1: -3, max1: 1, s1: 0.2, l2: "Upper b", min2: -0.5, max2: 5, s2: 0.2 };
      case "exponential":
        return { l1: "Rate λ", min1: 0.3, max1: 3.0, s1: 0.1, l2: "(1 param)", min2: 1, max2: 1, s2: 1 };
      case "gamma":
        return { l1: "Shape α", min1: 0.5, max1: 6.0, s1: 0.1, l2: "Rate β", min2: 0.4, max2: 3.0, s2: 0.1 };
      case "weibull":
        return { l1: "Shape k", min1: 0.5, max1: 4.0, s1: 0.1, l2: "Scale λ", min2: 0.5, max2: 3.5, s2: 0.1 };
      case "pareto":
        return { l1: "Tail α", min1: 0.6, max1: 4.5, s1: 0.1, l2: "Scale x_m", min2: 0.5, max2: 2.5, s2: 0.1 };
      case "beta":
        return { l1: "Alpha α", min1: 0.4, max1: 6.0, s1: 0.2, l2: "Beta β", min2: 0.4, max2: 6.0, s2: 0.2 };
      case "cauchy":
        return { l1: "Location x₀", min1: -2, max1: 2, s1: 0.2, l2: "Scale γ", min2: 0.4, max2: 2.5, s2: 0.1 };
    }
  })();

  return (
    <section
      aria-label="Special Continuous Probability Distributions Laboratory"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 space-y-3.5"
    >
      {/* Header + Family Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5">
        <div>
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
            Interactive Laboratory S.4.2 • Continuous Parametric Families &amp; Heavy-Tail Traps
          </span>
          <h2 className="font-math-serif text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
            Special Continuous Distributions: PDF, CDF, Hazard Rate &amp; Moment Existence
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "uniform" as const, label: "Uniform" },
            { id: "exponential" as const, label: "Exponential" },
            { id: "gamma" as const, label: "Gamma(α,β)" },
            { id: "weibull" as const, label: "Weibull(k,λ)" },
            { id: "pareto" as const, label: "Pareto(α,x_m)" },
            { id: "beta" as const, label: "Beta(α,β)" },
            { id: "cauchy" as const, label: "Cauchy(x₀,γ)" },
          ].map((d) => (
            <button
              key={d.id}
              type="button"
              aria-pressed={distId === d.id}
              onClick={() => selectDist(d.id)}
              className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer transition-colors ${
                distId === d.id
                  ? "border-[var(--math-ink-sweep)] bg-[#D35323]/20 text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-x)] font-semibold">{paramMeta.l1}</span>
            <span className="font-semibold text-[var(--text-primary)]">{p1.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={paramMeta.min1}
            max={paramMeta.max1}
            step={paramMeta.s1}
            value={p1}
            onChange={(e) => {
              const v = Number(e.target.value);
              setP1(v);
              if (distId === "uniform" && p2 < v + 0.5) setP2(v + 0.5);
            }}
            aria-label={paramMeta.l1}
            className="w-full accent-[#8D9FCE] cursor-pointer"
          />
        </label>

        <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-y)] font-semibold">{paramMeta.l2}</span>
            <span className="font-semibold text-[var(--text-primary)]">
              {distId === "exponential" ? "—" : p2.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min={distId === "uniform" ? p1 + 0.5 : paramMeta.min2}
            max={paramMeta.max2}
            step={paramMeta.s2}
            disabled={distId === "exponential"}
            value={distId === "uniform" ? spec.b : p2}
            onChange={(e) => setP2(Number(e.target.value))}
            aria-label={paramMeta.l2}
            className="w-full accent-[#96B898] cursor-pointer disabled:opacity-40"
          />
        </label>

        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-col justify-between gap-1.5">
          <div className="flex items-center justify-between text-xs font-tabular-mono">
            <span className="text-[var(--text-muted)]">Left Plot Mode</span>
            <div className="flex gap-1">
              <button
                type="button"
                aria-pressed={activeLeftView === "pdf"}
                onClick={() => setLeftView("pdf")}
                className={`px-2 py-0.5 border text-[11px] font-tabular-mono cursor-pointer ${
                  activeLeftView === "pdf"
                    ? "border-[var(--math-ink-x)] bg-[#8D9FCE]/20 text-[var(--text-primary)] font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]"
                }`}
              >
                PDF f(x)
              </button>
              <button
                type="button"
                disabled={!hazardSupported}
                aria-pressed={activeLeftView === "hazard"}
                onClick={() => setLeftView("hazard")}
                className={`px-2 py-0.5 border text-[11px] font-tabular-mono cursor-pointer disabled:opacity-40 ${
                  activeLeftView === "hazard"
                    ? "border-[var(--math-ink-sweep)] bg-[#D35323]/20 text-[var(--text-primary)] font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]"
                }`}
              >
                Hazard h(x)
              </button>
            </div>
          </div>
          <span className="text-[11px] font-math-serif text-[var(--text-secondary)] leading-tight">
            {spec.edgeNote}
          </span>
        </div>
      </div>

      {/* Dual Plots: PDF / Hazard + CDF */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3.5">
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
          <div className="flex items-center justify-between text-xs font-tabular-mono">
            <span className="text-[var(--math-ink-x)] font-semibold">
              {activeLeftView === "hazard"
                ? "1. Hazard Rate h(x) = f(x) / (1 − F(x))"
                : "1. Probability Density f(x)"}
            </span>
            <span className="text-[var(--text-muted)]">
              Support x ∈ [{spec.xMin.toFixed(1)}, {spec.xMax.toFixed(1)}]
            </span>
          </div>
          <svg
            viewBox={`0 0 ${w} ${h}`}
            role="img"
            aria-label={`${distId} ${activeLeftView === "hazard" ? "hazard rate" : "probability density"} plot.`}
            className="w-full h-[215px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
          >
            <line
              x1={padL}
              x2={w - padR}
              y1={toYLeft(0)}
              y2={toYLeft(0)}
              stroke="var(--border-strong)"
              strokeWidth={1.2}
            />
            {spec.mean !== null && Number.isFinite(spec.mean) && spec.mean >= spec.xMin && spec.mean <= spec.xMax && (
              <line
                x1={toX(spec.mean)}
                x2={toX(spec.mean)}
                y1={padT}
                y2={toYLeft(0)}
                stroke="#AAA36D"
                strokeDasharray="4 3"
                strokeWidth={1.5}
              />
            )}
            <path
              d={leftPath}
              fill="none"
              stroke={activeLeftView === "hazard" ? "#D35323" : "#8D9FCE"}
              strokeWidth={2.3}
            />
          </svg>
        </div>

        <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
          <div className="flex items-center justify-between text-xs font-tabular-mono">
            <span className="text-[var(--math-ink-y)] font-semibold">
              2. Cumulative Distribution F(x) = P(X ≤ x)
            </span>
            <span className="text-[var(--text-muted)]">Monotone 0 → 1</span>
          </div>
          <svg
            viewBox={`0 0 ${w} ${h}`}
            role="img"
            aria-label={`${distId} cumulative distribution function plot.`}
            className="w-full h-[215px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
          >
            {[0, 0.5, 1].map((yv) => (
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
                  {yv.toFixed(1)}
                </text>
              </g>
            ))}
            <path d={cdfPath} fill="none" stroke="#96B898" strokeWidth={2.3} />
          </svg>
        </div>
      </div>

      {/* Sample Mean Stability Test (LLN vs Heavy-Tail Collapse) */}
      <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-tabular-mono">
          <span className="text-[var(--math-ink-z)] font-semibold">
            3. Sample Mean Stability Test (N = 1..500):{" "}
            <span className="tabular-nums text-[var(--text-primary)]">
              X̄₅₀₀ = {fmt(stabilityTrace.finalMean, 3)}
            </span>
          </span>
          <button
            type="button"
            onClick={() => setSampleSeed((s) => s + 1)}
            className="px-2.5 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] hover:border-[var(--math-ink-z)] text-xs font-tabular-mono cursor-pointer"
          >
            Sample Mean Stability Test (Reseed 500)
          </button>
        </div>
        <svg
          viewBox="0 0 640 120"
          role="img"
          aria-label={`Running sample mean trace over 500 draws for ${distId} ending at ${fmt(stabilityTrace.finalMean, 3)}.`}
          className="w-full h-[120px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
        >
          {(() => {
            const pL = 46;
            const pR = 16;
            const pT = 12;
            const pB = 22;
            const pw = 640 - pL - pR;
            const ph = 120 - pT - pB;
            const sx = (i: number) => pL + (i / 499) * pw;
            const sy = (val: number) =>
              pT +
              ph -
              ((val - stabilityTrace.minY) /
                Math.max(1e-6, stabilityTrace.maxY - stabilityTrace.minY)) *
                ph;
            const d = stabilityTrace.means
              .map((m, idx) => `${idx === 0 ? "M" : "L"} ${sx(idx).toFixed(1)} ${sy(m).toFixed(1)}`)
              .join(" ");
            return (
              <g>
                {spec.mean !== null && Number.isFinite(spec.mean) && (
                  <line
                    x1={pL}
                    x2={640 - pR}
                    y1={sy(spec.mean)}
                    y2={sy(spec.mean)}
                    stroke="#AAA36D"
                    strokeDasharray="4 3"
                    strokeWidth={1.4}
                  />
                )}
                <path
                  d={d}
                  fill="none"
                  stroke={
                    spec.mean === null || !Number.isFinite(spec.mean)
                      ? "#D35323"
                      : "#029091"
                  }
                  strokeWidth={1.8}
                />
                <text
                  x={pL + pw / 2}
                  y={114}
                  textAnchor="middle"
                  fontSize={9.5}
                  fontFamily="JetBrains Mono, monospace"
                  fill="var(--text-muted)"
                >
                  Sample Size n (1 → 500)
                </text>
              </g>
            );
          })()}
        </svg>
      </div>

      {/* Moments & Formula Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 text-xs font-tabular-mono tabular-nums">
        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-0.5">
          <span className="text-[10px] uppercase tracking-wider text-[var(--math-ink-grid)] block font-semibold">
            Exact Mean E[X]
          </span>
          <div className="text-sm font-semibold text-[var(--text-primary)]">
            {fmt(spec.mean, 4)}
          </div>
          <div className="text-[11px] text-[var(--text-secondary)]">
            {spec.mean === null
              ? "Undefined (integral not absolutely convergent)"
              : !Number.isFinite(spec.mean)
              ? "Infinite (tail α ≤ 1)"
              : "First moment exists finitely"}
          </div>
        </div>

        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-0.5">
          <span className="text-[10px] uppercase tracking-wider text-[var(--math-ink-z)] block font-semibold">
            Variance Var(X) &amp; Skewness
          </span>
          <div className="text-sm font-semibold text-[var(--text-primary)]">
            Var = {fmt(spec.variance, 4)} | Skew = {fmt(spec.skewness, 3)}
          </div>
          <div className="text-[11px] text-[var(--text-secondary)]">
            {spec.variance === null
              ? "No second moment"
              : !Number.isFinite(spec.variance)
              ? "Infinite variance (heavy tail)"
              : `SD σ = ${fmt(Math.sqrt(spec.variance), 3)}`}
          </div>
        </div>

        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex items-center">
          <div className="overflow-x-auto w-full">
            <KaTeXMath math={spec.formulaLatex} />
          </div>
        </div>
      </div>
    </section>
  );
}
