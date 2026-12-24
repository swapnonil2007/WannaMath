"use client";

import React, { useMemo, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { integrate1DGaussLegendre } from "@/components/visualizations/primitives";
import {
  binomialPmf,
  buildHistogramBins,
  createSeededRng,
  gammaPdf,
  normalPdf,
  poissonPmf,
  sampleGammaMarsaglia,
  sampleNormal,
} from "./statMath";

type SumPreset =
  | "uniform"
  | "normal"
  | "exp"
  | "gamma"
  | "poisson"
  | "binomial";

function fmt(n: number, digits = 3): string {
  return (Math.abs(n) < 1e-8 ? 0 : n).toFixed(digits);
}

/**
 * Exact Uniform(0,1) MGF with Taylor fallback for |t| < 1e-5 to avoid 0/0 = NaN.
 */
function uniform01Mgf(t: number): number {
  if (Math.abs(t) < 1e-5) {
    return 1 + t / 2 + (t * t) / 6 + (t * t * t) / 24;
  }
  return (Math.exp(t) - 1) / t;
}

/**
 * S.7.2 — Distributions of Sums of Random Variables: Convolution & MGF Methods Lab.
 */
export function SumConvolutionMGFLab() {
  const [preset, setPreset] = useState<SumPreset>("uniform");
  const [sProbe, setSProbe] = useState<number>(0.85);
  const [tProbe, setTProbe] = useState<number>(0.25);

  // Tunable key parameters per family
  const [lamParam, setLamParam] = useState<number>(1.2);
  const [alpha1, setAlpha1] = useState<number>(2.0);
  const [alpha2, setAlpha2] = useState<number>(3.0);
  const [binP, setBinP] = useState<number>(0.45);
  const [poisL1, setPoisL1] = useState<number>(2.0);
  const [poisL2, setPoisL2] = useState<number>(3.0);

  const isDiscrete = preset === "poisson" || preset === "binomial";

  const model = useMemo(() => {
    const rng = createSeededRng(20260702);
    const nSim = 2000;
    const simSums: number[] = [];

    if (preset === "uniform") {
      for (let i = 0; i < nSim; i++) simSums.push(rng() + rng());
      return {
        label: "U(0,1) + U(0,1) → Triangle",
        isDiscrete: false,
        xRange: [-0.2, 1.3] as [number, number],
        sRange: [0, 2] as [number, number],
        tRange: [-2.0, 2.0] as [number, number],
        pdfX: (x: number) => (x >= 0 && x <= 1 ? 1 : 0),
        pdfY: (y: number) => (y >= 0 && y <= 1 ? 1 : 0),
        pdfS: (s: number) => (s >= 0 && s <= 2 ? Math.max(0, 1 - Math.abs(s - 1)) : 0),
        mgfX: (t: number) => uniform01Mgf(t),
        mgfY: (t: number) => uniform01Mgf(t),
        mgfClosedS: (t: number) => uniform01Mgf(t) * uniform01Mgf(t),
        simSums,
        formulaLatex:
          "f_S(s) = \\int_0^1 f_X(x)f_Y(s-x)\\,dx = \\max(0, 1 - |s - 1|),\\quad M_S(t) = \\left(\\frac{e^t - 1}{t}\\right)^2",
        note: "Flip-and-slide overlap grows linearly from s=0 to s=1, then shrinks symmetrically on [1, 2]—forming the Irwin–Hall tent! Taylor fallback guards |t| < 10⁻⁵.",
      };
    }

    if (preset === "normal") {
      const mu1 = 0;
      const sd1 = 0.8;
      const mu2 = 0.5;
      const sd2 = 1.0;
      const sdSum = Math.hypot(sd1, sd2);
      for (let i = 0; i < nSim; i++) {
        simSums.push(sampleNormal(rng, mu1, sd1) + sampleNormal(rng, mu2, sd2));
      }
      return {
        label: "N(0, 0.8²) + N(0.5, 1²) → N(0.5, 1.64)",
        isDiscrete: false,
        xRange: [-3, 3] as [number, number],
        sRange: [-4, 5] as [number, number],
        tRange: [-1.2, 1.2] as [number, number],
        pdfX: (x: number) => normalPdf(x, mu1, sd1),
        pdfY: (y: number) => normalPdf(y, mu2, sd2),
        pdfS: (s: number) => normalPdf(s, mu1 + mu2, sdSum),
        mgfX: (t: number) => Math.exp(mu1 * t + 0.5 * sd1 * sd1 * t * t),
        mgfY: (t: number) => Math.exp(mu2 * t + 0.5 * sd2 * sd2 * t * t),
        mgfClosedS: (t: number) =>
          Math.exp((mu1 + mu2) * t + 0.5 * (sd1 * sd1 + sd2 * sd2) * t * t),
        simSums,
        formulaLatex:
          "M_X(t)M_Y(t) = e^{(\\mu_1+\\mu_2)t + \\frac{1}{2}(\\sigma_1^2+\\sigma_2^2)t^2} \\implies S \\sim \\mathcal{N}(\\mu_1+\\mu_2,\\, \\sigma_1^2+\\sigma_2^2)",
        note: "Exponents add directly inside MGF multiplication, proving reproductive closure for independent Normals.",
      };
    }

    if (preset === "exp") {
      const lam = lamParam;
      for (let i = 0; i < nSim; i++) {
        simSums.push(
          -Math.log(Math.max(1e-12, rng())) / lam -
            Math.log(Math.max(1e-12, rng())) / lam
        );
      }
      const maxT = lam * 0.72;
      return {
        label: `Exp(${lam.toFixed(1)}) + Exp(${lam.toFixed(1)}) → Gamma(2, ${lam.toFixed(1)})`,
        isDiscrete: false,
        xRange: [0, 4.5] as [number, number],
        sRange: [0, 6.5] as [number, number],
        tRange: [-1.5, maxT] as [number, number],
        pdfX: (x: number) => (x >= 0 ? lam * Math.exp(-lam * x) : 0),
        pdfY: (y: number) => (y >= 0 ? lam * Math.exp(-lam * y) : 0),
        pdfS: (s: number) => gammaPdf(s, 2, lam),
        mgfX: (t: number) => (t < lam ? lam / (lam - t) : NaN),
        mgfY: (t: number) => (t < lam ? lam / (lam - t) : NaN),
        mgfClosedS: (t: number) =>
          t < lam ? Math.pow(lam / (lam - t), 2) : NaN,
        simSums,
        formulaLatex: `M_S(t) = \\left(\\frac{\\lambda}{\\lambda - t}\\right)^2\\; (t < \\lambda) \\implies S \\sim \\text{Gamma}(2, \\lambda)`,
        note: "Convolving two flat-headed Exp(λ) densities produces a unimodal Gamma(2, λ) peak at s = 1/λ; MGFs converge only for t < λ.",
      };
    }

    if (preset === "gamma") {
      const beta = 1.2;
      for (let i = 0; i < nSim; i++) {
        simSums.push(
          sampleGammaMarsaglia(rng, alpha1, beta) +
            sampleGammaMarsaglia(rng, alpha2, beta)
        );
      }
      return {
        label: `Gamma(${alpha1.toFixed(1)}, 1.2) + Gamma(${alpha2.toFixed(1)}, 1.2)`,
        isDiscrete: false,
        xRange: [0, 7] as [number, number],
        sRange: [0, 11] as [number, number],
        tRange: [-1.2, beta * 0.72] as [number, number],
        pdfX: (x: number) => gammaPdf(x, alpha1, beta),
        pdfY: (y: number) => gammaPdf(y, alpha2, beta),
        pdfS: (s: number) => gammaPdf(s, alpha1 + alpha2, beta),
        mgfX: (t: number) =>
          t < beta ? Math.pow(beta / (beta - t), alpha1) : NaN,
        mgfY: (t: number) =>
          t < beta ? Math.pow(beta / (beta - t), alpha2) : NaN,
        mgfClosedS: (t: number) =>
          t < beta ? Math.pow(beta / (beta - t), alpha1 + alpha2) : NaN,
        simSums,
        formulaLatex: `\\left(\\frac{\\beta}{\\beta-t}\\right)^{\\alpha_1}\\!\\left(\\frac{\\beta}{\\beta-t}\\right)^{\\alpha_2} = \\left(\\frac{\\beta}{\\beta-t}\\right)^{\\alpha_1+\\alpha_2}`,
        note: "Shapes α₁ + α₂ add when both Gammas share identical rate β = 1.2.",
      };
    }

    if (preset === "poisson") {
      const samplePois = (lam: number) => {
        const L = Math.exp(-lam);
        let k = 0;
        let p = 1;
        do {
          k++;
          p *= rng();
        } while (p > L && k < 60);
        return k - 1;
      };
      for (let i = 0; i < nSim; i++) {
        simSums.push(samplePois(poisL1) + samplePois(poisL2));
      }
      return {
        label: `Pois(${poisL1.toFixed(1)}) + Pois(${poisL2.toFixed(1)}) → Pois(${(poisL1 + poisL2).toFixed(1)})`,
        isDiscrete: true,
        maxK: 14,
        xRange: [0, 14] as [number, number],
        sRange: [0, 14] as [number, number],
        tRange: [-1.2, 0.8] as [number, number],
        pmfX: (k: number) => poissonPmf(k, poisL1),
        pmfY: (k: number) => poissonPmf(k, poisL2),
        pmfS: (s: number) => poissonPmf(s, poisL1 + poisL2),
        mgfX: (t: number) => Math.exp(poisL1 * (Math.exp(t) - 1)),
        mgfY: (t: number) => Math.exp(poisL2 * (Math.exp(t) - 1)),
        mgfClosedS: (t: number) => Math.exp((poisL1 + poisL2) * (Math.exp(t) - 1)),
        simSums,
        formulaLatex:
          "P(S=s) = \\sum_{k=0}^{s} P(X=k)P(Y=s-k) = e^{-(\\lambda_1+\\lambda_2)}\\frac{(\\lambda_1+\\lambda_2)^s}{s!}",
        note: "Discrete convolution explicitly sums P(X=k)P(Y=s−k) across all k = 0..s, matching MGF exponent addition.",
      };
    }

    // Binomial + Binomial (same p)
    const n1 = 5;
    const n2 = 7;
    const sampleBin = (n: number, p: number) => {
      let c = 0;
      for (let i = 0; i < n; i++) if (rng() < p) c++;
      return c;
    };
    for (let i = 0; i < nSim; i++) {
      simSums.push(sampleBin(n1, binP) + sampleBin(n2, binP));
    }
    return {
      label: `Bin(${n1}, ${binP.toFixed(2)}) + Bin(${n2}, ${binP.toFixed(2)}) → Bin(${n1 + n2}, ${binP.toFixed(2)})`,
      isDiscrete: true,
      maxK: n1 + n2,
      xRange: [0, n1 + n2] as [number, number],
      sRange: [0, n1 + n2] as [number, number],
      tRange: [-1.2, 0.9] as [number, number],
      pmfX: (k: number) => binomialPmf(k, n1, binP),
      pmfY: (k: number) => binomialPmf(k, n2, binP),
      pmfS: (s: number) => binomialPmf(s, n1 + n2, binP),
      mgfX: (t: number) => Math.pow(1 - binP + binP * Math.exp(t), n1),
      mgfY: (t: number) => Math.pow(1 - binP + binP * Math.exp(t), n2),
      mgfClosedS: (t: number) =>
        Math.pow(1 - binP + binP * Math.exp(t), n1 + n2),
      simSums,
      formulaLatex:
        "P(S=s) = \\sum_{k=0}^{s} P(X=k)P(Y=s-k) = \\binom{n_1+n_2}{s}p^s(1-p)^{n_1+n_2-s}",
      note: "Binomial closure REQUIRES identical success probability p₁ = p₂ = p; if p₁ ≠ p₂, the sum follows Poisson-Binomial instead!",
    };
  }, [preset, lamParam, alpha1, alpha2, binP, poisL1, poisL2]);

  const clampedS = Math.max(
    model.sRange[0],
    Math.min(model.sRange[1], isDiscrete ? Math.round(sProbe) : sProbe)
  );
  const clampedT = Math.max(
    model.tRange[0],
    Math.min(model.tRange[1], tProbe)
  );

  // Convolution integral / discrete sum at s = clampedS
  const convEval = useMemo(() => {
    if (model.isDiscrete && model.pmfX && model.pmfY && model.pmfS) {
      const sInt = Math.round(clampedS);
      let convSum = 0;
      const terms: Array<{ k: number; px: number; py: number; prod: number }> =
        [];
      for (let k = 0; k <= sInt; k++) {
        const px = model.pmfX(k);
        const py = model.pmfY(sInt - k);
        const prod = px * py;
        convSum += prod;
        terms.push({ k, px, py, prod });
      }
      return {
        convVal: convSum,
        closedVal: model.pmfS(sInt),
        terms,
      };
    }
    if (model.pdfX && model.pdfY && model.pdfS) {
      const convInt = integrate1DGaussLegendre(
        (x) => model.pdfX!(x) * model.pdfY!(clampedS - x),
        model.xRange[0] - 0.5,
        model.xRange[1] + 0.5,
        24
      );
      return {
        convVal: convInt,
        closedVal: model.pdfS(clampedS),
        terms: [],
      };
    }
    return { convVal: 0, closedVal: 0, terms: [] };
  }, [model, clampedS]);

  const mxVal = model.mgfX(clampedT);
  const myVal = model.mgfY(clampedT);
  const mProd = mxVal * myVal;
  const mClosed = model.mgfClosedS(clampedT);

  const handlePresetChange = (p: SumPreset) => {
    setPreset(p);
    if (p === "uniform") setSProbe(0.85);
    else if (p === "normal") setSProbe(0.5);
    else if (p === "exp" || p === "gamma") setSProbe(2.0);
    else setSProbe(5);
    setTProbe(0.25);
  };

  return (
    <section
      aria-label="Sums of Random Variables: Convolution and MGF Methods Laboratory"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 space-y-3.5"
    >
      {/* Header + Presets */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5">
        <div>
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            Interactive Laboratory S.7.2 • Flip-and-Slide Convolution &amp; MGF Product Closure
          </span>
          <h2 className="font-math-serif text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
            Sums <KaTeXMath math="S = X + Y" />: Convolution Integral/Sum &amp; <KaTeXMath math="M_S(t) = M_X(t)M_Y(t)" />
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: "uniform", label: "U(0,1)+U(0,1)" },
              { id: "normal", label: "N+N" },
              { id: "exp", label: "Exp+Exp" },
              { id: "gamma", label: "Gamma+Gamma" },
              { id: "poisson", label: "Pois+Pois" },
              { id: "binomial", label: "Bin+Bin (same p)" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={preset === item.id}
              onClick={() => handlePresetChange(item.id)}
              className={`px-2 py-1 border text-xs font-tabular-mono cursor-pointer ${
                preset === item.id
                  ? "border-[var(--math-ink-z)] bg-[#029091]/20 text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Scrubbers & Parameter Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
        <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-sweep)] font-semibold">
              Convolution Shift s
            </span>
            <span>s = {isDiscrete ? Math.round(clampedS) : fmt(clampedS, 2)}</span>
          </div>
          <input
            type="range"
            min={model.sRange[0]}
            max={model.sRange[1]}
            step={isDiscrete ? 1 : 0.05}
            value={clampedS}
            onChange={(e) => setSProbe(Number(e.target.value))}
            aria-label="Convolution shift s"
            className="w-full accent-[#D35323] cursor-pointer"
          />
        </label>

        <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-z)] font-semibold">MGF Probe t</span>
            <span>t = {fmt(clampedT, 2)}</span>
          </div>
          <input
            type="range"
            min={model.tRange[0]}
            max={model.tRange[1]}
            step={0.02}
            value={clampedT}
            onChange={(e) => setTProbe(Number(e.target.value))}
            aria-label="MGF parameter t"
            className="w-full accent-[#029091] cursor-pointer"
          />
        </label>

        <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1">
          {preset === "exp" && (
            <label className="block space-y-1">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-x)] font-semibold">Rate λ</span>
                <span>λ = {lamParam.toFixed(1)}</span>
              </div>
              <input type="range" min={0.6} max={2.5} step={0.1} value={lamParam} onChange={(e) => setLamParam(Number(e.target.value))} aria-label="Exponential rate lambda" className="w-full accent-[#8D9FCE] cursor-pointer" />
            </label>
          )}
          {preset === "gamma" && (
            <div className="grid grid-cols-2 gap-2">
              <label className="text-[11px] font-tabular-mono block">
                <span>α₁={alpha1.toFixed(1)}</span>
                <input type="range" min={1} max={5} step={0.5} value={alpha1} onChange={(e) => setAlpha1(Number(e.target.value))} aria-label="Gamma shape alpha 1" className="w-full accent-[#8D9FCE]" />
              </label>
              <label className="text-[11px] font-tabular-mono block">
                <span>α₂={alpha2.toFixed(1)}</span>
                <input type="range" min={1} max={5} step={0.5} value={alpha2} onChange={(e) => setAlpha2(Number(e.target.value))} aria-label="Gamma shape alpha 2" className="w-full accent-[#96B898]" />
              </label>
            </div>
          )}
          {preset === "poisson" && (
            <div className="grid grid-cols-2 gap-2">
              <label className="text-[11px] font-tabular-mono block">
                <span>λ₁={poisL1.toFixed(1)}</span>
                <input type="range" min={0.5} max={5} step={0.5} value={poisL1} onChange={(e) => setPoisL1(Number(e.target.value))} aria-label="Poisson rate lambda 1" className="w-full accent-[#8D9FCE]" />
              </label>
              <label className="text-[11px] font-tabular-mono block">
                <span>λ₂={poisL2.toFixed(1)}</span>
                <input type="range" min={0.5} max={5} step={0.5} value={poisL2} onChange={(e) => setPoisL2(Number(e.target.value))} aria-label="Poisson rate lambda 2" className="w-full accent-[#96B898]" />
              </label>
            </div>
          )}
          {preset === "binomial" && (
            <label className="block space-y-1">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-x)] font-semibold">Shared p</span>
                <span>p = {binP.toFixed(2)}</span>
              </div>
              <input type="range" min={0.1} max={0.9} step={0.05} value={binP} onChange={(e) => setBinP(Number(e.target.value))} aria-label="Shared Binomial probability p" className="w-full accent-[#8D9FCE] cursor-pointer" />
            </label>
          )}
          {(preset === "uniform" || preset === "normal") && (
            <div className="text-xs font-tabular-mono tabular-nums text-[var(--text-secondary)]">
              <span className="text-[10px] text-[var(--text-muted)] block">Active Family</span>
              <span className="font-semibold text-[var(--text-primary)]">{model.label}</span>
            </div>
          )}
        </div>
      </div>

      {/* 3-Panel Grid: Flip-and-Slide (Left Top), Output S Density vs MC (Left Bottom), MGF Product (Right) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-3.5">
        <div className="xl:col-span-7 space-y-3">
          {/* Flip & Slide */}
          <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between text-xs font-tabular-mono tabular-nums">
              <span className="text-[var(--math-ink-sweep)] font-semibold">
                1. Flip &amp; Slide at s = {isDiscrete ? Math.round(clampedS) : fmt(clampedS, 2)}
              </span>
              <span className="text-[var(--text-secondary)]">
                Conv = {fmt(convEval.convVal, 4)} | Exact = {fmt(convEval.closedVal, 4)}
              </span>
            </div>

            <svg
              viewBox="0 0 520 148"
              role="img"
              aria-label={`Convolution flip-and-slide plot at s=${fmt(clampedS, 2)} yielding sum density ${fmt(convEval.convVal, 4)}.`}
              className="w-full h-[145px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
            >
              {model.isDiscrete && model.pmfX && model.pmfY ? (
                (() => {
                  const maxK = model.maxK ?? 12;
                  const toKX = (k: number) => 36 + (k / maxK) * 454;
                  const maxP = 0.55;
                  const toPY = (p: number) => 122 - Math.min(1, p / maxP) * 96;
                  return (
                    <>
                      <line x1={36} x2={490} y1={122} y2={122} stroke="var(--border-strong)" strokeWidth={1} />
                      {Array.from({ length: maxK + 1 }, (_, k) => {
                        const px = model.pmfX!(k);
                        const py = model.pmfY!(Math.round(clampedS) - k);
                        const prod = px * py;
                        const cx = toKX(k);
                        return (
                          <g key={k}>
                            <rect x={cx - 6} y={toPY(px)} width={5} height={122 - toPY(px)} fill="#8D9FCE" fillOpacity={0.65} />
                            <rect x={cx} y={toPY(py)} width={5} height={122 - toPY(py)} fill="#96B898" fillOpacity={0.65} />
                            {prod > 0 && (
                              <circle cx={cx} cy={toPY(prod * 3)} r={3.2} fill="#D35323" />
                            )}
                            <text x={cx} y={136} textAnchor="middle" fontSize={8.5} fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">
                              {k}
                            </text>
                          </g>
                        );
                      })}
                    </>
                  );
                })()
              ) : (
                (() => {
                  const lo = model.xRange[0] - 0.5;
                  const hi = Math.max(model.xRange[1], model.sRange[1]) + 0.5;
                  const toX = (x: number) => 36 + ((x - lo) / (hi - lo)) * 454;
                  const cap = 1.25;
                  const toY = (d: number) => 122 - Math.min(1, d / cap) * 96;
                  let pX = "";
                  let pY = "";
                  const overlapPts: string[] = [`${toX(lo).toFixed(1)},122`];
                  for (let i = 0; i <= 140; i++) {
                    const x = lo + (i / 140) * (hi - lo);
                    const fx = model.pdfX!(x);
                    const fy = model.pdfY!(clampedS - x);
                    const cmd = i === 0 ? "M" : "L";
                    pX += `${cmd} ${toX(x).toFixed(1)} ${toY(fx).toFixed(1)} `;
                    pY += `${cmd} ${toX(x).toFixed(1)} ${toY(fy).toFixed(1)} `;
                    overlapPts.push(`${toX(x).toFixed(1)},${toY(fx * fy).toFixed(1)}`);
                  }
                  overlapPts.push(`${toX(hi).toFixed(1)},122`);
                  return (
                    <>
                      <line x1={36} x2={490} y1={122} y2={122} stroke="var(--border-strong)" strokeWidth={1} />
                      <polygon points={overlapPts.join(" ")} fill="var(--math-plot-diff)" fillOpacity={0.35} />
                      <path d={pX} fill="none" stroke="#8D9FCE" strokeWidth={2} />
                      <path d={pY} fill="none" stroke="#96B898" strokeWidth={2} strokeDasharray="4 2" />
                      <text x={44} y={18} fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--math-ink-x)">
                        — f_X(x)
                      </text>
                      <text x={115} y={18} fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--math-ink-y)">
                        -- f_Y(s−x)
                      </text>
                      <text x={205} y={18} fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--math-ink-diff)">
                        ■ f_X(x)f_Y(s−x) overlap
                      </text>
                    </>
                  );
                })()
              )}
            </svg>
          </div>

          {/* Output Distribution of S = X + Y */}
          <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-1.5">
            <div className="flex justify-between text-xs font-tabular-mono">
              <span className="text-[var(--math-ink-z)] font-semibold">
                2. Distribution of S = X + Y (Exact Curve vs. 2,000 Monte Carlo Sums)
              </span>
            </div>
            <svg
              viewBox="0 0 520 155"
              role="img"
              aria-label={`Sum distribution S = X + Y comparing closed-form density against 2000 Monte Carlo simulated sums.`}
              className="w-full h-[155px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
            >
              {model.isDiscrete && model.pmfS ? (
                (() => {
                  const maxK = model.maxK ?? 12;
                  const toKX = (k: number) => 36 + (k / maxK) * 454;
                  const counts = Array.from({ length: maxK + 1 }, (_, k) =>
                    model.simSums.filter((v) => v === k).length / model.simSums.length
                  );
                  const maxP = Math.max(0.25, ...counts.map((c) => c * 1.15));
                  const toPY = (p: number) => 126 - Math.min(1, p / maxP) * 98;
                  return (
                    <>
                      <line x1={36} x2={490} y1={126} y2={126} stroke="var(--border-strong)" strokeWidth={1} />
                      {Array.from({ length: maxK + 1 }, (_, k) => {
                        const emp = counts[k];
                        const theo = model.pmfS!(k);
                        const cx = toKX(k);
                        const active = k === Math.round(clampedS);
                        return (
                          <g key={k}>
                            <rect
                              x={cx - 8}
                              y={toPY(emp)}
                              width={16}
                              height={126 - toPY(emp)}
                              fill={active ? "#D35323" : "#029091"}
                              fillOpacity={active ? 0.55 : 0.35}
                            />
                            <circle cx={cx} cy={toPY(theo)} r={3.4} fill="var(--math-plot-diff)" stroke="#029091" strokeWidth={1.2} />
                            <text x={cx} y={142} textAnchor="middle" fontSize={8.5} fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">
                              {k}
                            </text>
                          </g>
                        );
                      })}
                    </>
                  );
                })()
              ) : (
                (() => {
                  const [sLo, sHi] = model.sRange;
                  const { bins } = buildHistogramBins(model.simSums, 32, sLo, sHi);
                  let peak = 0.25;
                  const pts: Array<{ s: number; d: number }> = [];
                  for (let i = 0; i <= 120; i++) {
                    const s = sLo + (i / 120) * (sHi - sLo);
                    const d = model.pdfS!(s);
                    pts.push({ s, d });
                    peak = Math.max(peak, d);
                  }
                  const histPeak = bins.reduce((m, b) => Math.max(m, b.density), 0);
                  const maxY = Math.max(peak, histPeak) * 1.12;
                  const toSX = (s: number) => 36 + ((s - sLo) / (sHi - sLo)) * 454;
                  const toSY = (d: number) => 126 - Math.min(1, d / maxY) * 98;
                  const pathD = pts
                    .map((p, i) => `${i === 0 ? "M" : "L"} ${toSX(p.s).toFixed(1)} ${toSY(p.d).toFixed(1)}`)
                    .join(" ");
                  return (
                    <>
                      <line x1={36} x2={490} y1={126} y2={126} stroke="var(--border-strong)" strokeWidth={1} />
                      {bins.map((b, idx) => (
                        <rect
                          key={idx}
                          x={toSX(b.x0)}
                          y={toSY(b.density)}
                          width={Math.max(1, toSX(b.x1) - toSX(b.x0) - 0.5)}
                          height={Math.max(0, 126 - toSY(b.density))}
                          fill="#029091"
                          fillOpacity={0.35}
                        />
                      ))}
                      <path d={pathD} fill="none" stroke="#029091" strokeWidth={2.2} />
                      <line x1={toSX(clampedS)} x2={toSX(clampedS)} y1={18} y2={126} stroke="#D35323" strokeWidth={1.8} />
                      <circle cx={toSX(clampedS)} cy={toSY(convEval.closedVal)} r={4} fill="#D35323" />
                    </>
                  );
                })()
              )}
            </svg>
          </div>
        </div>

        {/* Right 5 Cols: MGF Product Verification */}
        <div className="xl:col-span-5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2.5 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-tabular-mono">
              <span className="text-[var(--math-ink-z)] font-semibold">
                3. MGF Product Identity M_S(t) = M_X(t) · M_Y(t)
              </span>
            </div>

            <svg
              viewBox="0 0 360 190"
              role="img"
              aria-label={`Moment generating function product curve verifying M_X(t) times M_Y(t) equals closed-form M_S(t).`}
              className="w-full h-[190px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
            >
              {(() => {
                const [tLo, tHi] = model.tRange;
                const steps = 80;
                const vals: Array<{ t: number; mx: number; my: number; ms: number }> = [];
                let maxM = 2.0;
                for (let i = 0; i <= steps; i++) {
                  const t = tLo + (i / steps) * (tHi - tLo);
                  const mx = model.mgfX(t);
                  const my = model.mgfY(t);
                  const ms = model.mgfClosedS(t);
                  if (Number.isFinite(ms)) {
                    vals.push({ t, mx, my, ms });
                    maxM = Math.max(maxM, Math.min(15, ms));
                  }
                }
                const cap = Math.min(15, maxM * 1.1);
                const toTX = (t: number) => 36 + ((t - tLo) / (tHi - tLo)) * 304;
                const toMY = (m: number) => 162 - Math.min(1, m / cap) * 136;
                const pX = vals.map((v, i) => `${i === 0 ? "M" : "L"} ${toTX(v.t).toFixed(1)} ${toMY(v.mx).toFixed(1)}`).join(" ");
                const pY = vals.map((v, i) => `${i === 0 ? "M" : "L"} ${toTX(v.t).toFixed(1)} ${toMY(v.my).toFixed(1)}`).join(" ");
                const pS = vals.map((v, i) => `${i === 0 ? "M" : "L"} ${toTX(v.t).toFixed(1)} ${toMY(v.ms).toFixed(1)}`).join(" ");
                return (
                  <>
                    <line x1={36} x2={340} y1={162} y2={162} stroke="var(--border-strong)" strokeWidth={1} />
                    <line x1={toTX(0)} x2={toTX(0)} y1={20} y2={162} stroke="var(--border-subtle)" strokeDasharray="3 3" strokeWidth={1} />
                    <path d={pX} fill="none" stroke="#8D9FCE" strokeWidth={1.7} strokeDasharray="4 2" />
                    <path d={pY} fill="none" stroke="#96B898" strokeWidth={1.7} strokeDasharray="4 2" />
                    <path d={pS} fill="none" stroke="#029091" strokeWidth={2.4} />
                    {Number.isFinite(mClosed) && (
                      <circle cx={toTX(clampedT)} cy={toMY(mClosed)} r={4.5} fill="#D35323" />
                    )}
                    <text x={42} y={16} fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--math-ink-x)">
                      -- M_X(t)
                    </text>
                    <text x={115} y={16} fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--math-ink-y)">
                      -- M_Y(t)
                    </text>
                    <text x={190} y={16} fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--math-ink-z)">
                      — M_S(t)=M_X M_Y
                    </text>
                  </>
                );
              })()}
            </svg>
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs font-tabular-mono tabular-nums">
            <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
              <span className="text-[10px] text-[var(--text-muted)] block">M_X · M_Y</span>
              <span className="font-semibold text-[var(--math-ink-z)]">
                {Number.isFinite(mProd) ? fmt(mProd, 4) : "∞"}
              </span>
            </div>
            <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
              <span className="text-[10px] text-[var(--text-muted)] block">Closed M_S(t)</span>
              <span className="font-semibold text-[var(--math-ink-sweep)]">
                {Number.isFinite(mClosed) ? fmt(mClosed, 4) : "∞"}
              </span>
            </div>
            <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
              <span className="text-[10px] text-[var(--text-muted)] block">|M_X M_Y − M_S|</span>
              <span className="font-semibold text-[var(--math-ink-y)]">
                {Number.isFinite(mProd) && Number.isFinite(mClosed)
                  ? Math.abs(mProd - mClosed).toExponential(1)
                  : "—"}
              </span>
            </div>
          </div>

          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-1.5 text-xs">
            <div className="overflow-x-auto">
              <KaTeXMath math={model.formulaLatex} />
            </div>
            <p className="font-math-serif text-[var(--text-secondary)] leading-relaxed">
              {model.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
