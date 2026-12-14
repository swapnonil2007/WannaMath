"use client";

import React, { useMemo, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import {
  chiSquareCdf,
  chiSquareInvCdf,
  chiSquarePdf,
  chiSquarePValue,
  fisherFCdf,
  fisherFInvCdf,
  fisherFPdf,
  fisherFPValue,
  normalCdf,
  normalInvCdf,
  normalPdf,
} from "./statMath";

type TestMode = "var_1" | "var_2" | "prop_1" | "prop_2";
type TailType = "two_tailed" | "right_tailed" | "left_tailed";
type AlphaVal = 0.1 | 0.05 | 0.01;

function fmt(n: number, digits = 3): string {
  return (Math.abs(n) < 1e-8 ? 0 : n).toFixed(digits);
}

/**
 * S.10.3 — 1- & 2-Sample Variance Tests (χ², F) and Proportion Z-Tests Laboratory.
 */
export function VarianceAndProportionTestsLab() {
  const [mode, setMode] = useState<TestMode>("var_1");
  const [tail, setTail] = useState<TailType>("two_tailed");
  const [alpha, setAlpha] = useState<AlphaVal>(0.05);

  // 1-Sample Variance controls
  const [v1N, setV1N] = useState<number>(16);
  const [v1S, setV1S] = useState<number>(6.8);
  const [v1Sigma0, setV1Sigma0] = useState<number>(5.0);

  // 2-Sample Variance Ratio controls
  const [v2N1, setV2N1] = useState<number>(15);
  const [v2S1, setV2S1] = useState<number>(7.2);
  const [v2N2, setV2N2] = useState<number>(18);
  const [v2S2, setV2S2] = useState<number>(4.5);

  // 1-Sample Proportion controls
  const [p1N, setP1N] = useState<number>(80);
  const [p1X, setP1X] = useState<number>(50);
  const [p1Null, setP1Null] = useState<number>(0.5);

  // 2-Sample Pooled Proportion controls
  const [p2N1, setP2N1] = useState<number>(60);
  const [p2X1, setP2X1] = useState<number>(36);
  const [p2N2, setP2N2] = useState<number>(60);
  const [p2X2, setP2X2] = useState<number>(24);

  const result = useMemo(() => {
    if (mode === "var_1") {
      const df = Math.max(1, v1N - 1);
      const stat = (df * v1S * v1S) / (v1Sigma0 * v1Sigma0);
      const cdfLo = chiSquareCdf(stat, df);
      const cdfHi = chiSquarePValue(stat, df);
      const pValue =
        tail === "two_tailed"
          ? Math.min(1, 2 * Math.min(cdfLo, cdfHi))
          : tail === "right_tailed"
          ? cdfHi
          : cdfLo;
      const critLow =
        tail === "two_tailed"
          ? chiSquareInvCdf(alpha / 2, df)
          : tail === "left_tailed"
          ? chiSquareInvCdf(alpha, df)
          : 0;
      const critHigh =
        tail === "two_tailed"
          ? chiSquareInvCdf(1 - alpha / 2, df)
          : tail === "right_tailed"
          ? chiSquareInvCdf(1 - alpha, df)
          : Infinity;
      const xMax = Math.max(
        stat * 1.25,
        (Number.isFinite(critHigh) ? critHigh : df + 4 * Math.sqrt(2 * df)) * 1.25,
        df + 4 * Math.sqrt(2 * df)
      );
      return {
        statName: "χ²",
        stat,
        pValue,
        critLow,
        critHigh,
        xMin: 0,
        xMax,
        pdf: (x: number) => chiSquarePdf(Math.max(0.05, x), df),
        distLabel: `χ²_${df} (df = ${df})`,
        formulaLatex: `\\chi^2 = \\frac{(n-1)s^2}{\\sigma_0^2} = \\frac{${df}(${v1S.toFixed(1)})^2}{${v1Sigma0.toFixed(1)}^2} = ${fmt(stat, 2)}`,
        extraReadout: `s² / σ₀² = ${fmt((v1S * v1S) / (v1Sigma0 * v1Sigma0), 2)}`,
      };
    }

    if (mode === "var_2") {
      const d1 = Math.max(1, v2N1 - 1);
      const d2 = Math.max(1, v2N2 - 1);
      const stat = (v2S1 * v2S1) / (v2S2 * v2S2);
      const cdfLo = fisherFCdf(stat, d1, d2);
      const cdfHi = fisherFPValue(stat, d1, d2);
      const pValue =
        tail === "two_tailed"
          ? Math.min(1, 2 * Math.min(cdfLo, cdfHi))
          : tail === "right_tailed"
          ? cdfHi
          : cdfLo;
      const critLow =
        tail === "two_tailed"
          ? fisherFInvCdf(alpha / 2, d1, d2)
          : tail === "left_tailed"
          ? fisherFInvCdf(alpha, d1, d2)
          : 0;
      const critHigh =
        tail === "two_tailed"
          ? fisherFInvCdf(1 - alpha / 2, d1, d2)
          : tail === "right_tailed"
          ? fisherFInvCdf(1 - alpha, d1, d2)
          : Infinity;
      const xMax = Math.max(
        4.5,
        stat * 1.25,
        (Number.isFinite(critHigh) ? critHigh : 4) * 1.25
      );
      return {
        statName: "F",
        stat,
        pValue,
        critLow,
        critHigh,
        xMin: 0,
        xMax,
        pdf: (x: number) => fisherFPdf(Math.max(0.02, x), d1, d2),
        distLabel: `F_{${d1}, ${d2}}`,
        formulaLatex: `F = \\frac{s_1^2}{s_2^2} = \\frac{${v2S1.toFixed(1)}^2}{${v2S2.toFixed(1)}^2} = ${fmt(stat, 2)}`,
        extraReadout: `df₁ = ${d1}, df₂ = ${d2}`,
      };
    }

    if (mode === "prop_1") {
      const safeX = Math.min(p1N, p1X);
      const pHat = safeX / p1N;
      const se0 = Math.sqrt((p1Null * (1 - p1Null)) / p1N);
      const stat = se0 > 1e-10 ? (pHat - p1Null) / se0 : 0;
      const pValue =
        tail === "two_tailed"
          ? Math.min(1, 2 * (1 - normalCdf(Math.abs(stat), 0, 1)))
          : tail === "right_tailed"
          ? 1 - normalCdf(stat, 0, 1)
          : normalCdf(stat, 0, 1);
      const critLow =
        tail === "two_tailed"
          ? -normalInvCdf(1 - alpha / 2)
          : tail === "left_tailed"
          ? -normalInvCdf(1 - alpha)
          : -Infinity;
      const critHigh =
        tail === "two_tailed"
          ? normalInvCdf(1 - alpha / 2)
          : tail === "right_tailed"
          ? normalInvCdf(1 - alpha)
          : Infinity;
      return {
        statName: "Z",
        stat,
        pValue,
        critLow,
        critHigh,
        xMin: -4.5,
        xMax: 4.5,
        pdf: (x: number) => normalPdf(x, 0, 1),
        distLabel: "N(0, 1) (Null Variance p₀(1−p₀)/n)",
        formulaLatex: `Z = \\frac{\\hat{p} - p_0}{\\sqrt{p_0(1-p_0)/n}} = \\frac{${pHat.toFixed(3)} - ${p1Null.toFixed(2)}}{${se0.toFixed(4)}} = ${fmt(stat, 2)}`,
        extraReadout: `p̂ = ${fmt(pHat, 3)} | SE₀ = ${fmt(se0, 4)}`,
      };
    }

    // 2-Sample Pooled Proportion Z-Test with p_pool in {0, 1} guard
    const safeX1 = Math.min(p2N1, p2X1);
    const safeX2 = Math.min(p2N2, p2X2);
    const ph1 = safeX1 / p2N1;
    const ph2 = safeX2 / p2N2;
    const pPool = (safeX1 + safeX2) / (p2N1 + p2N2);
    const sePool = Math.sqrt(pPool * (1 - pPool) * (1 / p2N1 + 1 / p2N2));
    const degeneratePool = pPool <= 1e-10 || pPool >= 1 - 1e-10 || sePool <= 1e-10;
    const stat = degeneratePool ? 0 : (ph1 - ph2) / sePool;
    const pValue = degeneratePool
      ? 1
      : tail === "two_tailed"
      ? Math.min(1, 2 * (1 - normalCdf(Math.abs(stat), 0, 1)))
      : tail === "right_tailed"
      ? 1 - normalCdf(stat, 0, 1)
      : normalCdf(stat, 0, 1);
    const critLow =
      tail === "two_tailed"
        ? -normalInvCdf(1 - alpha / 2)
        : tail === "left_tailed"
        ? -normalInvCdf(1 - alpha)
        : -Infinity;
    const critHigh =
      tail === "two_tailed"
        ? normalInvCdf(1 - alpha / 2)
        : tail === "right_tailed"
        ? normalInvCdf(1 - alpha)
        : Infinity;

    return {
      statName: "Z",
      stat,
      pValue,
      critLow,
      critHigh,
      xMin: -4.5,
      xMax: 4.5,
      pdf: (x: number) => normalPdf(x, 0, 1),
      distLabel: degeneratePool
        ? "N(0, 1) (Guard: p̂_pool ∈ {0,1} ⇒ SE=0, Z=0, p=1)"
        : "N(0, 1) (Pooled Null SE)",
      formulaLatex: degeneratePool
        ? `\\hat{p}_{\\text{pool}} = ${pPool.toFixed(0)} \\implies \\text{SE} = 0,\\; Z = 0,\\; p = 1`
        : `Z = \\frac{\\hat{p}_1 - \\hat{p}_2}{\\sqrt{\\hat{p}(1-\\hat{p})(\\frac{1}{n_1}+\\frac{1}{n_2})}} = ${fmt(stat, 2)}`,
      extraReadout: `p̂₁=${fmt(ph1, 2)}, p̂₂=${fmt(ph2, 2)}, p̂_pool=${fmt(pPool, 3)}`,
    };
  }, [
    mode,
    tail,
    alpha,
    v1N,
    v1S,
    v1Sigma0,
    v2N1,
    v2S1,
    v2N2,
    v2S2,
    p1N,
    p1X,
    p1Null,
    p2N1,
    p2X1,
    p2N2,
    p2X2,
  ]);

  const rejectH0 = result.pValue <= alpha;

  const svgW = 580;
  const svgH = 235;
  const padL = 42;
  const padR = 20;
  const padT = 24;
  const padB = 34;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const plot = useMemo(() => {
    const steps = 160;
    let peak = 0.2;
    const pts: Array<{ x: number; d: number }> = [];
    for (let i = 0; i <= steps; i++) {
      const x =
        result.xMin + (i / steps) * (result.xMax - result.xMin);
      const d = Math.min(2.5, result.pdf(x));
      pts.push({ x, d });
      peak = Math.max(peak, d);
    }
    const yMax = peak * 1.15;
    const toX = (x: number) =>
      padL +
      ((Math.max(result.xMin, Math.min(result.xMax, x)) - result.xMin) /
        (result.xMax - result.xMin)) *
        plotW;
    const toY = (d: number) =>
      padT + plotH - Math.min(1, d / yMax) * plotH;

    const curvePath = pts
      .map(
        (p, i) =>
          `${i === 0 ? "M" : "L"} ${toX(p.x).toFixed(1)} ${toY(p.d).toFixed(1)}`
      )
      .join(" ");

    const buildArea = (from: number, to: number): string => {
      const lo = Math.max(result.xMin, from);
      const hi = Math.min(result.xMax, to);
      if (hi <= lo) return "";
      const out = [`${toX(lo).toFixed(1)},${(padT + plotH).toFixed(1)}`];
      for (let i = 0; i <= 50; i++) {
        const xv = lo + (i / 50) * (hi - lo);
        out.push(
          `${toX(xv).toFixed(1)},${toY(Math.min(2.5, result.pdf(xv))).toFixed(1)}`
        );
      }
      out.push(`${toX(hi).toFixed(1)},${(padT + plotH).toFixed(1)}`);
      return out.join(" ");
    };

    const acceptLo = Number.isFinite(result.critLow) ? result.critLow : result.xMin;
    const acceptHi = Number.isFinite(result.critHigh) ? result.critHigh : result.xMax;
    const acceptArea = buildArea(acceptLo, acceptHi);
    const critLeftArea = Number.isFinite(result.critLow)
      ? buildArea(result.xMin, result.critLow)
      : "";
    const critRightArea = Number.isFinite(result.critHigh)
      ? buildArea(result.critHigh, result.xMax)
      : "";

    return { toX, toY, curvePath, acceptArea, critLeftArea, critRightArea };
  }, [result, plotW, plotH]);

  return (
    <section
      aria-label="Variance Chi-Square F and Proportion Z Hypothesis Tests Laboratory"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 space-y-3.5"
    >
      {/* Header + Test Family Selector */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5">
        <div>
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-upper)] block">
            Interactive Laboratory S.10.3 • Variance (χ², F) &amp; Proportion Z-Tests
          </span>
          <h2 className="font-math-serif text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
            Exact Variance Tests (<KaTeXMath math="\chi^2, F" />) &amp; Proportion <KaTeXMath math="Z" />-Tests
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: "var_1", label: "1-Sample σ² (χ²)" },
              { id: "var_2", label: "2-Sample σ₁²/σ₂² (F)" },
              { id: "prop_1", label: "1-Sample Prop Z" },
              { id: "prop_2", label: "2-Sample Pooled Z" },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={mode === m.id}
              onClick={() => setMode(m.id)}
              className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer ${
                mode === m.id
                  ? "border-[var(--math-ink-upper)] bg-[#B95869]/18 text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tail & Alpha Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: "two_tailed", label: "Two-Tailed (≠)" },
              { id: "right_tailed", label: "Right-Tailed (>)" },
              { id: "left_tailed", label: "Left-Tailed (<)" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={tail === t.id}
              onClick={() => setTail(t.id)}
              className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer ${
                tail === t.id
                  ? "border-[var(--math-ink-z)] bg-[#029091]/18 text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {([0.1, 0.05, 0.01] as AlphaVal[]).map((a) => (
            <button
              key={a}
              type="button"
              aria-pressed={alpha === a}
              onClick={() => setAlpha(a)}
              className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer ${
                alpha === a
                  ? "border-[var(--math-ink-upper)] bg-[#B95869]/18 text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]"
              }`}
            >
              α = {a.toFixed(2)}
            </button>
          ))}
        </div>
      </div>

      {/* Parameter Sliders per Test Mode */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
        {mode === "var_1" && (
          <>
            <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-x)] font-semibold">Sample Size n</span>
                <span>n = {v1N}</span>
              </div>
              <input type="range" min={4} max={40} step={1} value={v1N} onChange={(e) => setV1N(Number(e.target.value))} aria-label="Sample size n" className="w-full accent-[#8D9FCE] cursor-pointer" />
            </label>
            <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-sweep)] font-semibold">Sample SD s</span>
                <span>s = {v1S.toFixed(1)}</span>
              </div>
              <input type="range" min={1.5} max={12} step={0.1} value={v1S} onChange={(e) => setV1S(Number(e.target.value))} aria-label="Observed sample standard deviation s" className="w-full accent-[#D35323] cursor-pointer" />
            </label>
            <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-z)] font-semibold">Null SD σ₀</span>
                <span>σ₀ = {v1Sigma0.toFixed(1)}</span>
              </div>
              <input type="range" min={2} max={10} step={0.2} value={v1Sigma0} onChange={(e) => setV1Sigma0(Number(e.target.value))} aria-label="Null standard deviation sigma 0" className="w-full accent-[#029091] cursor-pointer" />
            </label>
          </>
        )}

        {mode === "var_2" && (
          <>
            <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-x)] font-semibold">Sample 1 Size n₁</span>
                <span>n₁ = {v2N1}</span>
              </div>
              <input type="range" min={4} max={40} step={1} value={v2N1} onChange={(e) => setV2N1(Number(e.target.value))} aria-label="Sample 1 size n1" className="w-full accent-[#8D9FCE] cursor-pointer" />
            </label>
            <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-sweep)] font-semibold">Sample 1 SD s₁</span>
                <span>s₁ = {v2S1.toFixed(1)}</span>
              </div>
              <input type="range" min={1.5} max={12} step={0.1} value={v2S1} onChange={(e) => setV2S1(Number(e.target.value))} aria-label="Sample 1 SD s1" className="w-full accent-[#D35323] cursor-pointer" />
            </label>
            <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-y)] font-semibold">Sample 2 Size n₂</span>
                <span>n₂ = {v2N2}</span>
              </div>
              <input type="range" min={4} max={40} step={1} value={v2N2} onChange={(e) => setV2N2(Number(e.target.value))} aria-label="Sample 2 size n2" className="w-full accent-[#96B898] cursor-pointer" />
            </label>
            <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-z)] font-semibold">Sample 2 SD s₂</span>
                <span>s₂ = {v2S2.toFixed(1)}</span>
              </div>
              <input type="range" min={1.5} max={12} step={0.1} value={v2S2} onChange={(e) => setV2S2(Number(e.target.value))} aria-label="Sample 2 SD s2" className="w-full accent-[#029091] cursor-pointer" />
            </label>
          </>
        )}

        {mode === "prop_1" && (
          <>
            <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-x)] font-semibold">Trials n</span>
                <span>n = {p1N}</span>
              </div>
              <input type="range" min={20} max={200} step={5} value={p1N} onChange={(e) => { const nn = Number(e.target.value); setP1N(nn); if (p1X > nn) setP1X(nn); }} aria-label="Trials n" className="w-full accent-[#8D9FCE] cursor-pointer" />
            </label>
            <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-sweep)] font-semibold">Successes X</span>
                <span>X = {Math.min(p1N, p1X)}</span>
              </div>
              <input type="range" min={0} max={p1N} step={1} value={Math.min(p1N, p1X)} onChange={(e) => setP1X(Number(e.target.value))} aria-label="Successes X" className="w-full accent-[#D35323] cursor-pointer" />
            </label>
            <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-z)] font-semibold">Null p₀</span>
                <span>p₀ = {p1Null.toFixed(2)}</span>
              </div>
              <input type="range" min={0.1} max={0.9} step={0.05} value={p1Null} onChange={(e) => setP1Null(Number(e.target.value))} aria-label="Null proportion p0" className="w-full accent-[#029091] cursor-pointer" />
            </label>
          </>
        )}

        {mode === "prop_2" && (
          <>
            <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-x)] font-semibold">Group 1 (x₁ / n₁)</span>
                <span>{Math.min(p2N1, p2X1)}/{p2N1}</span>
              </div>
              <input type="range" min={0} max={p2N1} step={1} value={Math.min(p2N1, p2X1)} onChange={(e) => setP2X1(Number(e.target.value))} aria-label="Group 1 successes x1" className="w-full accent-[#8D9FCE] cursor-pointer" />
            </label>
            <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-x)] font-semibold">Group 1 n₁</span>
                <span>n₁ = {p2N1}</span>
              </div>
              <input type="range" min={20} max={150} step={5} value={p2N1} onChange={(e) => { const nn = Number(e.target.value); setP2N1(nn); if (p2X1 > nn) setP2X1(nn); }} aria-label="Group 1 size n1" className="w-full accent-[#8D9FCE] cursor-pointer" />
            </label>
            <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-sweep)] font-semibold">Group 2 (x₂ / n₂)</span>
                <span>{Math.min(p2N2, p2X2)}/{p2N2}</span>
              </div>
              <input type="range" min={0} max={p2N2} step={1} value={Math.min(p2N2, p2X2)} onChange={(e) => setP2X2(Number(e.target.value))} aria-label="Group 2 successes x2" className="w-full accent-[#D35323] cursor-pointer" />
            </label>
            <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-sweep)] font-semibold">Group 2 n₂</span>
                <span>n₂ = {p2N2}</span>
              </div>
              <input type="range" min={20} max={150} step={5} value={p2N2} onChange={(e) => { const nn = Number(e.target.value); setP2N2(nn); if (p2X2 > nn) setP2X2(nn); }} aria-label="Group 2 size n2" className="w-full accent-[#D35323] cursor-pointer" />
            </label>
          </>
        )}
      </div>

      {/* Main Null Curve + Decision Readout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-3.5">
        <div className="xl:col-span-8 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--text-secondary)]">
              Null Curve: <strong>{result.distLabel}</strong>
            </span>
            <span
              className={`px-2 py-0.5 border font-semibold ${
                rejectH0
                  ? "border-[var(--math-ink-upper)] bg-[#B95869]/15 text-[var(--math-ink-upper)]"
                  : "border-[var(--math-ink-y)] bg-[#96B898]/15 text-[var(--math-ink-y)]"
              }`}
            >
              {rejectH0
                ? `REJECT H₀ (p = ${result.pValue < 0.0001 ? "<0.0001" : result.pValue.toFixed(4)} ≤ α)`
                : `FAIL TO REJECT H₀ (p = ${result.pValue.toFixed(4)} > α)`}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            role="img"
            aria-label={`Null distribution curve ${result.distLabel} with critical regions, acceptance region, and observed ${result.statName} statistic ${fmt(result.stat, 2)}.`}
            className="w-full h-[245px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
          >
            {plot.acceptArea && (
              <polygon points={plot.acceptArea} fill="#96B898" fillOpacity={0.22} />
            )}
            {plot.critLeftArea && (
              <polygon points={plot.critLeftArea} fill="#B95869" fillOpacity={0.42} />
            )}
            {plot.critRightArea && (
              <polygon points={plot.critRightArea} fill="#B95869" fillOpacity={0.42} />
            )}

            <line
              x1={padL}
              x2={svgW - padR}
              y1={padT + plotH}
              y2={padT + plotH}
              stroke="var(--border-strong)"
              strokeWidth={1.1}
            />

            {Number.isFinite(result.critLow) && result.critLow > result.xMin && (
              <line
                x1={plot.toX(result.critLow)}
                x2={plot.toX(result.critLow)}
                y1={padT}
                y2={padT + plotH}
                stroke="#B95869"
                strokeDasharray="4 3"
                strokeWidth={1.5}
              />
            )}
            {Number.isFinite(result.critHigh) && (
              <line
                x1={plot.toX(result.critHigh)}
                x2={plot.toX(result.critHigh)}
                y1={padT}
                y2={padT + plotH}
                stroke="#B95869"
                strokeDasharray="4 3"
                strokeWidth={1.5}
              />
            )}

            <path d={plot.curvePath} fill="none" stroke="#8D9FCE" strokeWidth={2.2} />

            {/* Observed Pin */}
            <line
              x1={plot.toX(result.stat)}
              x2={plot.toX(result.stat)}
              y1={padT + 4}
              y2={padT + plotH}
              stroke="#D35323"
              strokeWidth={2.3}
            />
            <circle cx={plot.toX(result.stat)} cy={padT + plotH} r={4.5} fill="#D35323" />

            <text x={50} y={18} fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--math-ink-y)">
              ■ Acceptance Region
            </text>
            <text x={180} y={18} fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--math-ink-upper)">
              ■ Critical Region (α={alpha.toFixed(2)})
            </text>
            <text x={355} y={18} fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--math-ink-sweep)">
              | Obs {result.statName} = {fmt(result.stat, 2)}
            </text>

            {Array.from({ length: 6 }, (_, i) => {
              const xv = result.xMin + (i / 5) * (result.xMax - result.xMin);
              return (
                <text
                  key={i}
                  x={plot.toX(xv)}
                  y={svgH - 10}
                  textAnchor="middle"
                  fontSize={9.5}
                  fontFamily="JetBrains Mono, monospace"
                  fill="var(--text-muted)"
                >
                  {xv.toFixed(1)}
                </text>
              );
            })}
          </svg>
        </div>

        {/* Right 4 Cols: Exact Cutoffs, p-value, Equation */}
        <div className="xl:col-span-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2.5 flex flex-col justify-between">
          <div className="grid grid-cols-2 gap-2 text-xs font-tabular-mono tabular-nums">
            <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
              <span className="text-[10px] text-[var(--text-muted)] block">Observed {result.statName}</span>
              <span className="text-base font-semibold text-[var(--math-ink-sweep)]">
                {fmt(result.stat, 3)}
              </span>
            </div>
            <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
              <span className="text-[10px] text-[var(--text-muted)] block">Exact p-Value</span>
              <span className="text-base font-semibold text-[var(--math-ink-upper)]">
                {result.pValue < 0.0001 ? "< 0.0001" : result.pValue.toFixed(4)}
              </span>
            </div>
            <div className="col-span-2 p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
              <span className="text-[10px] text-[var(--text-muted)] block">
                Critical Cutoff{tail === "two_tailed" ? "s (Equal-Tailed)" : ""}
              </span>
              <span className="font-semibold text-[var(--text-primary)]">
                {tail === "two_tailed"
                  ? `≤ ${fmt(result.critLow, 3)}  or  ≥ ${fmt(result.critHigh, 3)}`
                  : tail === "right_tailed"
                  ? `≥ ${fmt(result.critHigh, 3)}`
                  : `≤ ${fmt(result.critLow, 3)}`}
              </span>
            </div>
            <div className="col-span-2 p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
              <span className="text-[10px] text-[var(--text-muted)] block">Diagnostics</span>
              <span className="font-semibold text-[var(--math-ink-z)]">
                {result.extraReadout}
              </span>
            </div>
          </div>

          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-1.5 text-xs">
            <div className="overflow-x-auto">
              <KaTeXMath math={result.formulaLatex} />
            </div>
            <p className="font-math-serif text-[var(--text-secondary)] leading-snug">
              {mode === "var_1" || mode === "var_2"
                ? "Because χ² and F are asymmetric, two-tailed equal-tailed tests put α/2 in each tail and use p = min(1, 2·min(P(T≤t), P(T≥t)))."
                : mode === "prop_1"
                ? "1-sample proportion Z-tests evaluate standard error at the NULL value p₀(1−p₀)/n, unlike Wald CIs which plug in p̂."
                : "2-sample Z-tests pool proportions under H₀: p₁ = p₂, guarding p̂_pool ∈ {0, 1} so SE=0 yields Z=0, p=1 instead of NaN."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
