"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { createSeededRng, normalInvCdf } from "./statMath";

type PropMode = "one_sample" | "two_sample";
type MethodView = "wald" | "wilson";
type ConfLevel = 0.8 | 0.9 | 0.95 | 0.99;

interface IntervalPair {
  id: number;
  point: number;
  waldLow: number;
  waldHigh: number;
  waldHit: boolean;
  wilsonLow: number;
  wilsonHigh: number;
  wilsonHit: boolean;
}

function wilson1Sample(x: number, n: number, z: number): [number, number] {
  const ph = x / n;
  const z2 = z * z;
  const denom = 1 + z2 / n;
  const center = (ph + z2 / (2 * n)) / denom;
  const half = (z / denom) * Math.sqrt((ph * (1 - ph)) / n + z2 / (4 * n * n));
  return [Math.max(0, center - half), Math.min(1, center + half)];
}

function fmt(n: number, digits = 3): string {
  return (Math.abs(n) < 1e-8 ? 0 : n).toFixed(digits);
}

/**
 * S.9.3 — 1-Sample & 2-Sample Proportion Confidence Intervals (Wald vs. Wilson Score & Newcombe–Wilson) Lab.
 */
export function ProportionConfidenceIntervalLab() {
  const [mode, setMode] = useState<PropMode>("one_sample");
  const [view, setView] = useState<MethodView>("wilson");
  const [confLevel, setConfLevel] = useState<ConfLevel>(0.95);
  const [p1, setP1] = useState<number>(0.08);
  const [p2, setP2] = useState<number>(0.18);
  const [n1, setN1] = useState<number>(22);
  const [n2, setN2] = useState<number>(24);
  const [rows, setRows] = useState<IntervalPair[]>([]);
  const [cumStats, setCumStats] = useState({
    waldHits: 0,
    wilsonHits: 0,
    total: 0,
  });

  const rngRef = useRef<() => number>(createSeededRng(20260903));
  const seqRef = useRef<number>(1);

  const trueTarget = mode === "one_sample" ? p1 : p1 - p2;
  const zCrit = useMemo(
    () => normalInvCdf(1 - (1 - confLevel) / 2),
    [confLevel]
  );

  const sampleBinomial = (rng: () => number, n: number, p: number) => {
    let k = 0;
    for (let i = 0; i < n; i++) if (rng() < p) k++;
    return k;
  };

  const generateBatch = (count = 100, replace = true) => {
    const rng = rngRef.current;
    const batch: IntervalPair[] = [];
    let wHits = 0;
    let sHits = 0;

    for (let i = 0; i < count; i++) {
      if (mode === "one_sample") {
        const x = sampleBinomial(rng, n1, p1);
        const ph = x / n1;
        const seWald = Math.sqrt((ph * (1 - ph)) / n1);
        const waldLow = ph - zCrit * seWald;
        const waldHigh = ph + zCrit * seWald;
        const [wilsonLow, wilsonHigh] = wilson1Sample(x, n1, zCrit);
        const waldHit = waldLow <= p1 && p1 <= waldHigh;
        const wilsonHit = wilsonLow <= p1 && p1 <= wilsonHigh;
        if (waldHit) wHits++;
        if (wilsonHit) sHits++;
        batch.push({
          id: seqRef.current++,
          point: ph,
          waldLow,
          waldHigh,
          waldHit,
          wilsonLow,
          wilsonHigh,
          wilsonHit,
        });
      } else {
        const x1 = sampleBinomial(rng, n1, p1);
        const x2 = sampleBinomial(rng, n2, p2);
        const ph1 = x1 / n1;
        const ph2 = x2 / n2;
        const diff = ph1 - ph2;
        const seWald = Math.sqrt(
          (ph1 * (1 - ph1)) / n1 + (ph2 * (1 - ph2)) / n2
        );
        const waldLow = diff - zCrit * seWald;
        const waldHigh = diff + zCrit * seWald;

        // Newcombe-Wilson hybrid score interval
        const [l1, u1] = wilson1Sample(x1, n1, zCrit);
        const [l2, u2] = wilson1Sample(x2, n2, zCrit);
        const wilsonLow = Math.max(
          -1,
          diff - Math.sqrt((ph1 - l1) ** 2 + (u2 - ph2) ** 2)
        );
        const wilsonHigh = Math.min(
          1,
          diff + Math.sqrt((u1 - ph1) ** 2 + (ph2 - l2) ** 2)
        );

        const waldHit = waldLow <= trueTarget && trueTarget <= waldHigh;
        const wilsonHit = wilsonLow <= trueTarget && trueTarget <= wilsonHigh;
        if (waldHit) wHits++;
        if (wilsonHit) sHits++;
        batch.push({
          id: seqRef.current++,
          point: diff,
          waldLow,
          waldHigh,
          waldHit,
          wilsonLow,
          wilsonHigh,
          wilsonHit,
        });
      }
    }

    if (replace) setRows(batch);
    else setRows((prev) => [...batch, ...prev].slice(0, 100));

    setCumStats((prev) => ({
      waldHits: prev.waldHits + wHits,
      wilsonHits: prev.wilsonHits + sHits,
      total: prev.total + count,
    }));
  };

  const resetAndRun = () => {
    setCumStats({ waldHits: 0, wilsonHits: 0, total: 0 });
    generateBatch(100, true);
  };

  useEffect(() => {
    resetAndRun();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, confLevel, p1, p2, n1, n2]);

  const waldVisibleHits = rows.filter((r) => r.waldHit).length;
  const wilsonVisibleHits = rows.filter((r) => r.wilsonHit).length;
  const overshootCount = rows.filter((r) =>
    mode === "one_sample"
      ? r.waldLow < 0 || r.waldHigh > 1
      : r.waldLow < -1 || r.waldHigh > 1
  ).length;

  const svgW = 600;
  const svgH = 365;
  const padL = 36;
  const padR = 24;
  const padT = 26;
  const padB = 34;
  const xMin = mode === "one_sample" ? -0.15 : -1.15;
  const xMax = mode === "one_sample" ? 1.15 : 1.15;
  const toX = (x: number) =>
    padL +
    ((Math.max(xMin, Math.min(xMax, x)) - xMin) / (xMax - xMin)) *
      (svgW - padL - padR);
  const rowH = (svgH - padT - padB) / Math.max(1, rows.length);
  const axisTicks =
    mode === "one_sample" ? [0, 0.25, 0.5, 0.75, 1] : [-1, -0.5, 0, 0.5, 1];

  return (
    <section
      aria-label="Proportion Confidence Intervals Wald versus Wilson Score Laboratory"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 space-y-3.5"
    >
      {/* Header + Mode & Confidence Level */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5">
        <div>
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-diff)] block">
            Interactive Laboratory S.9.3 • Boundary Coverage Collapse &amp; Score Interval Inversion
          </span>
          <h2 className="font-math-serif text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
            Proportion Confidence Intervals: Wald vs.{" "}
            {mode === "one_sample" ? "Wilson Score" : "Newcombe–Wilson Hybrid"}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            aria-pressed={mode === "one_sample"}
            onClick={() => setMode("one_sample")}
            className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer ${
              mode === "one_sample"
                ? "border-[var(--math-ink-z)] bg-[#029091]/20 text-[var(--text-primary)] font-semibold"
                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
            }`}
          >
            1-Sample p
          </button>
          <button
            type="button"
            aria-pressed={mode === "two_sample"}
            onClick={() => setMode("two_sample")}
            className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer ${
              mode === "two_sample"
                ? "border-[var(--math-ink-z)] bg-[#029091]/20 text-[var(--text-primary)] font-semibold"
                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
            }`}
          >
            2-Sample p₁ − p₂
          </button>
          {([0.8, 0.9, 0.95, 0.99] as ConfLevel[]).map((lvl) => (
            <button
              key={lvl}
              type="button"
              aria-pressed={confLevel === lvl}
              onClick={() => setConfLevel(lvl)}
              className={`px-2 py-1 border text-xs font-tabular-mono cursor-pointer ${
                confLevel === lvl
                  ? "border-[var(--math-ink-y)] bg-[#96B898]/20 text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
              }`}
            >
              {Math.round(lvl * 100)}%
            </button>
          ))}
        </div>
      </div>

      {/* Sliders & Presets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5">
        <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-z)] font-semibold">
              {mode === "one_sample" ? "True Proportion p" : "True p₁"}
            </span>
            <span>{p1.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={0.02}
            max={0.98}
            step={0.01}
            value={p1}
            onChange={(e) => setP1(Number(e.target.value))}
            aria-label="True proportion p1"
            className="w-full accent-[#029091] cursor-pointer"
          />
        </label>

        <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-x)] font-semibold">
              {mode === "one_sample" ? "Sample Size n" : "Sample Size n₁"}
            </span>
            <span>n = {n1}</span>
          </div>
          <input
            type="range"
            min={8}
            max={200}
            step={1}
            value={n1}
            onChange={(e) => setN1(Number(e.target.value))}
            aria-label="Sample size n1"
            className="w-full accent-[#8D9FCE] cursor-pointer"
          />
        </label>

        {mode === "two_sample" ? (
          <>
            <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-lower)] font-semibold">True p₂</span>
                <span>{p2.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.02}
                max={0.98}
                step={0.01}
                value={p2}
                onChange={(e) => setP2(Number(e.target.value))}
                aria-label="True proportion p2"
                className="w-full accent-[#D5658B] cursor-pointer"
              />
            </label>
            <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
              <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                <span className="text-[var(--math-ink-sweep)] font-semibold">Sample Size n₂</span>
                <span>n₂ = {n2}</span>
              </div>
              <input
                type="range"
                min={8}
                max={200}
                step={1}
                value={n2}
                onChange={(e) => setN2(Number(e.target.value))}
                aria-label="Sample size n2"
                className="w-full accent-[#D35323] cursor-pointer"
              />
            </label>
          </>
        ) : (
          <div className="lg:col-span-2 p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                aria-pressed={Math.abs(p1 - 0.05) < 0.005 && n1 === 20}
                onClick={() => {
                  setP1(0.05);
                  setN1(20);
                  setConfLevel(0.95);
                }}
                className="px-2.5 py-1 border border-[var(--math-ink-sweep)] bg-[#D35323]/15 text-xs font-tabular-mono font-semibold text-[var(--math-ink-sweep)] cursor-pointer"
              >
                Wald Collapse Trap (p=0.05, n=20)
              </button>
              <button
                type="button"
                aria-pressed={Math.abs(p1 - 0.5) < 0.005 && n1 === 80}
                onClick={() => {
                  setP1(0.5);
                  setN1(80);
                }}
                className="px-2.5 py-1 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs font-tabular-mono cursor-pointer"
              >
                Symmetric (p=0.5, n=80)
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main Split: 100-Interval Plot + Simultaneous Coverage Scorecard */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-3.5">
        <div className="xl:col-span-8 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-tabular-mono">
            <div className="flex gap-1.5">
              <button
                type="button"
                aria-pressed={view === "wilson"}
                onClick={() => setView("wilson")}
                className={`px-2.5 py-0.5 border cursor-pointer ${
                  view === "wilson"
                    ? "border-[var(--math-ink-y)] bg-[#96B898]/20 text-[var(--text-primary)] font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]"
                }`}
              >
                {mode === "one_sample" ? "Show Wilson Score" : "Show Newcombe–Wilson"}
              </button>
              <button
                type="button"
                aria-pressed={view === "wald"}
                onClick={() => setView("wald")}
                className={`px-2.5 py-0.5 border cursor-pointer ${
                  view === "wald"
                    ? "border-[var(--math-ink-sweep)] bg-[#D35323]/20 text-[var(--text-primary)] font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]"
                }`}
              >
                Show Naive Wald
              </button>
            </div>

            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => generateBatch(100, true)}
                className="px-2.5 py-0.5 border border-[var(--math-ink-z)] bg-[#029091]/15 text-[11px] font-tabular-mono font-semibold cursor-pointer"
              >
                Draw 100
              </button>
              <button
                type="button"
                onClick={() => generateBatch(500, false)}
                className="px-2.5 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[11px] font-tabular-mono cursor-pointer"
              >
                +500 Long-Run
              </button>
            </div>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            role="img"
            aria-label={`100 simulated ${view} confidence intervals around true target ${fmt(trueTarget, 2)}.`}
            className="w-full h-[285px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
          >
            {/* Legal parameter boundary rails [0,1] or [-1,1] */}
            <line
              x1={toX(mode === "one_sample" ? 0 : -1)}
              x2={toX(mode === "one_sample" ? 0 : -1)}
              y1={padT - 8}
              y2={svgH - padB + 4}
              stroke="var(--border-strong)"
              strokeDasharray="2 2"
              strokeWidth={1.1}
            />
            <line
              x1={toX(1)}
              x2={toX(1)}
              y1={padT - 8}
              y2={svgH - padB + 4}
              stroke="var(--border-strong)"
              strokeDasharray="2 2"
              strokeWidth={1.1}
            />

            {axisTicks.map((t) => (
              <text
                key={t}
                x={toX(t)}
                y={svgH - 10}
                textAnchor="middle"
                fontSize={9.5}
                fontFamily="JetBrains Mono, monospace"
                fill="var(--text-muted)"
              >
                {t}
              </text>
            ))}

            {/* True target vertical reference */}
            <line
              x1={toX(trueTarget)}
              x2={toX(trueTarget)}
              y1={padT - 8}
              y2={svgH - padB + 4}
              stroke="#AAA36D"
              strokeWidth={2}
              strokeDasharray="5 3"
            />
            <text
              x={toX(trueTarget)}
              y={16}
              textAnchor="middle"
              fontSize={10}
              fontFamily="JetBrains Mono, monospace"
              fontWeight={700}
              fill="var(--math-ink-grid)"
            >
              True = {fmt(trueTarget, 2)}
            </text>

            {/* 100 intervals */}
            {rows.map((r, idx) => {
              const y = padT + (idx + 0.5) * rowH;
              const lo = view === "wald" ? r.waldLow : r.wilsonLow;
              const hi = view === "wald" ? r.waldHigh : r.wilsonHigh;
              const hit = view === "wald" ? r.waldHit : r.wilsonHit;
              const col = hit ? "#96B898" : "#B95869";
              return (
                <g key={r.id}>
                  <line x1={toX(lo)} x2={toX(hi)} y1={y} y2={y} stroke={col} strokeWidth={hit ? 1.5 : 2.1} />
                  <circle cx={toX(r.point)} cy={y} r={hit ? 1.5 : 2.2} fill={col} />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right 4 Cols: Side-by-Side Coverage Scorecard */}
        <div className="xl:col-span-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2.5 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="p-2.5 border border-[var(--math-ink-y)] bg-[#96B898]/10 space-y-0.5 font-tabular-mono tabular-nums">
              <span className="text-[10px] uppercase tracking-wider text-[var(--math-ink-y)] font-semibold block">
                {mode === "one_sample" ? "Wilson Score Coverage" : "Newcombe–Wilson Coverage"}
              </span>
              <div className="text-lg font-semibold text-[var(--text-primary)]">
                {cumStats.total > 0
                  ? `${((cumStats.wilsonHits / cumStats.total) * 100).toFixed(1)}%`
                  : "—"}{" "}
                <span className="text-xs font-normal text-[var(--text-secondary)]">
                  (batch {wilsonVisibleHits}/{rows.length})
                </span>
              </div>
              <span className="text-[11px] text-[var(--text-muted)] block">
                Target: {Math.round(confLevel * 100)}% • Always inside {mode === "one_sample" ? "[0, 1]" : "[−1, 1]"}
              </span>
            </div>

            <div className="p-2.5 border border-[var(--math-ink-sweep)] bg-[#D35323]/10 space-y-0.5 font-tabular-mono tabular-nums">
              <span className="text-[10px] uppercase tracking-wider text-[var(--math-ink-sweep)] font-semibold block">
                Naive Wald Coverage
              </span>
              <div className="text-lg font-semibold text-[var(--text-primary)]">
                {cumStats.total > 0
                  ? `${((cumStats.waldHits / cumStats.total) * 100).toFixed(1)}%`
                  : "—"}{" "}
                <span className="text-xs font-normal text-[var(--text-secondary)]">
                  (batch {waldVisibleHits}/{rows.length})
                </span>
              </div>
              <span className="text-[11px] text-[var(--text-muted)] block">
                Out-of-bounds overshoot in batch: {overshootCount}
              </span>
            </div>
          </div>

          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-1.5 text-xs">
            <div className="overflow-x-auto">
              <KaTeXMath
                math={
                  mode === "one_sample"
                    ? "\\frac{\\hat{p} + \\frac{z^2}{2n} \\pm z\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n} + \\frac{z^2}{4n^2}}}{1 + z^2/n}"
                    : "L = \\Delta - \\sqrt{(\\hat{p}_1-l_1)^2 + (u_2-\\hat{p}_2)^2}"
                }
              />
            </div>
            <p className="font-math-serif text-[var(--text-secondary)] leading-snug">
              When <KaTeXMath math="p" /> is near 0 or 1 and <KaTeXMath math="n" /> is modest, Wald collapses to width 0 whenever <KaTeXMath math="X=0" />—causing catastrophic under-coverage that score inversion completely cures.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
