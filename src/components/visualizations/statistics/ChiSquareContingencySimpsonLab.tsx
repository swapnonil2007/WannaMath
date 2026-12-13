"use client";

import React, { useMemo, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { binomialPmf, chiSquarePdf, chiSquarePValue, poissonPmf } from "./statMath";

type TabMode = "chi2_table" | "chi2_gof" | "simpson";
type GofPreset = "fair_die" | "mendelian" | "poisson_fit" | "binomial_fit";

interface GofCell {
  label: string;
  o: number;
  e: number;
}

function fmt(n: number, digits = 2): string {
  return (Math.abs(n) < 1e-8 ? 0 : n).toFixed(digits);
}

/**
 * S.10.4 — Chi-Square Goodness-of-Fit (with Estimated-Parameter df & Sparse-Cell Pooling),
 * 2×2 Contingency Tables, and Interactive Simpson's Paradox Reverser.
 */
export function ChiSquareContingencySimpsonLab() {
  const [tab, setTab] = useState<TabMode>("simpson");

  // 2x2 Contingency Table Counts (Variant A/B x Convert/Bounce)
  const [o11, setO11] = useState<number>(38);
  const [o12, setO12] = useState<number>(62);
  const [o21, setO21] = useState<number>(22);
  const [o22, setO22] = useState<number>(78);

  // Goodness-of-Fit presets & observed counts
  const [gofPreset, setGofPreset] = useState<GofPreset>("fair_die");
  const [dieCounts, setDieCounts] = useState<number[]>([14, 18, 17, 21, 19, 31]);
  const [mendelCounts, setMendelCounts] = useState<number[]>([315, 108, 101, 32]);
  const [poissonCounts, setPoissonCounts] = useState<number[]>([22, 34, 24, 12, 5, 3]);
  const [binomialCounts, setBinomialCounts] = useState<number[]>([6, 22, 36, 26, 10]);

  // Simpson's Paradox state (Fixed subgroup true win rates; adjust assignment shares!)
  // Treatment A is BETTER in BOTH subgroups: Mild (93% vs 87%) and Severe (73% vs 69%)!
  const [aMildCount, setAMildCount] = useState<number>(87);
  const [aSevereCount, setASevereCount] = useState<number>(263);
  const [bMildCount, setBMildCount] = useState<number>(270);
  const [bSevereCount, setBSevereCount] = useState<number>(80);

  // 2x2 Chi-Square Computation
  const chi2Table = useMemo(() => {
    const r1 = o11 + o12;
    const r2 = o21 + o22;
    const c1 = o11 + o21;
    const c2 = o12 + o22;
    const N = Math.max(1, r1 + r2);
    const cells = [
      { label: "Control × Yes", o: o11, e: (r1 * c1) / N },
      { label: "Control × No", o: o12, e: (r1 * c2) / N },
      { label: "New UI × Yes", o: o21, e: (r2 * c1) / N },
      { label: "New UI × No", o: o22, e: (r2 * c2) / N },
    ].map((cell) => ({
      ...cell,
      contrib: cell.e > 1e-6 ? ((cell.o - cell.e) ** 2) / cell.e : 0,
    }));
    const stat = cells.reduce((s, c) => s + c.contrib, 0);
    const minExpected = Math.min(...cells.map((c) => c.e));
    const pVal = chiSquarePValue(stat, 1);
    return { cells, stat, df: 1, pVal, minExpected, N };
  }, [o11, o12, o21, o22]);

  // Goodness-of-Fit Computation across presets + sparse-cell pooling & df >= 1 guard
  const chi2Gof = useMemo(() => {
    let rawCells: GofCell[] = [];
    let estimatedParams = 0;
    let estimatedParamText = "0 estimated params";

    if (gofPreset === "fair_die") {
      const total = Math.max(6, dieCounts.reduce((a, b) => a + b, 0));
      const expected = total / 6;
      rawCells = dieCounts.map((o, idx) => ({
        label: `Face ${idx + 1}`,
        o,
        e: expected,
      }));
      estimatedParams = 0;
    } else if (gofPreset === "mendelian") {
      const total = Math.max(4, mendelCounts.reduce((a, b) => a + b, 0));
      const ratios = [9 / 16, 3 / 16, 3 / 16, 1 / 16];
      const labels = ["Round Yellow (9)", "Round Green (3)", "Wrinkled Yellow (3)", "Wrinkled Green (1)"];
      rawCells = mendelCounts.map((o, idx) => ({
        label: labels[idx],
        o,
        e: total * ratios[idx],
      }));
      estimatedParams = 0;
    } else if (gofPreset === "poisson_fit") {
      const total = Math.max(1, poissonCounts.reduce((a, b) => a + b, 0));
      // Estimate lambda from observed bins (bin 5 represents k >= 5, approximate centroid 5.3 for MLE start)
      const weightedSum = poissonCounts.reduce(
        (acc, o, idx) => acc + o * (idx === 5 ? 5.3 : idx),
        0
      );
      const lambdaHat = Math.max(0.15, weightedSum / total);
      let prefixProb = 0;
      rawCells = poissonCounts.map((o, idx) => {
        if (idx < 5) {
          const p = poissonPmf(idx, lambdaHat);
          prefixProb += p;
          return { label: `k = ${idx}`, o, e: total * p };
        }
        // Tail bin k >= 5: exact complement E_K = N * (1 - sum_{k=0}^{K-1} P(X=k)) so sum E_i = N
        const tailP = Math.max(1e-6, 1 - prefixProb);
        return { label: "k ≥ 5 (tail)", o, e: total * tailP };
      });
      estimatedParams = 1;
      estimatedParamText = `λ̂ = ${lambdaHat.toFixed(2)} (m = 1)`;
    } else {
      const total = Math.max(1, binomialCounts.reduce((a, b) => a + b, 0));
      const nTrials = 4;
      const weightedSuccesses = binomialCounts.reduce((acc, o, idx) => acc + o * idx, 0);
      const pHat = Math.max(0.05, Math.min(0.95, weightedSuccesses / (nTrials * total)));
      rawCells = binomialCounts.map((o, idx) => ({
        label: `k = ${idx}`,
        o,
        e: total * binomialPmf(idx, nTrials, pHat),
      }));
      estimatedParams = 1;
      estimatedParamText = `p̂ = ${pHat.toFixed(3)} (n=4, m = 1)`;
    }

    const total = rawCells.reduce((s, c) => s + c.o, 0);
    const hasSparse = rawCells.some((c) => c.e < 5);

    // Automated sparse-cell pooling: merge adjacent cells until all E >= 5 (from tail inward)
    const pooled: Array<{ label: string; o: number; e: number }> = [];
    for (const cell of rawCells) {
      if (pooled.length === 0) {
        pooled.push({ ...cell });
      } else {
        const last = pooled[pooled.length - 1];
        if (last.e < 5 || cell.e < 5) {
          last.label = `${last.label} + ${cell.label}`;
          last.o += cell.o;
          last.e += cell.e;
        } else {
          pooled.push({ ...cell });
        }
      }
    }
    if (pooled.length >= 2 && pooled[pooled.length - 1].e < 5) {
      const tail = pooled.pop()!;
      pooled[pooled.length - 1].label += ` + ${tail.label}`;
      pooled[pooled.length - 1].o += tail.o;
      pooled[pooled.length - 1].e += tail.e;
    }

    const activeCells = (hasSparse ? pooled : rawCells).map((c) => ({
      ...c,
      contrib: c.e > 1e-6 ? ((c.o - c.e) ** 2) / c.e : 0,
    }));
    const stat = activeCells.reduce((s, c) => s + c.contrib, 0);
    const df = Math.max(1, activeCells.length - 1 - estimatedParams);
    const pVal = chiSquarePValue(stat, df);

    return {
      rawCells,
      activeCells,
      stat,
      df,
      pVal,
      total,
      hasSparse,
      estimatedParams,
      estimatedParamText,
    };
  }, [gofPreset, dieCounts, mendelCounts, poissonCounts, binomialCounts]);

  // Simpson's Paradox Computation
  const simpson = useMemo(() => {
    const rateAMild = 0.93;
    const rateBMild = 0.87;
    const rateASev = 0.73;
    const rateBSev = 0.69;

    const totalA = Math.max(1, aMildCount + aSevereCount);
    const totalB = Math.max(1, bMildCount + bSevereCount);

    const succA = aMildCount * rateAMild + aSevereCount * rateASev;
    const succB = bMildCount * rateBMild + bSevereCount * rateBSev;
    const overallA = succA / totalA;
    const overallB = succB / totalB;
    const paradoxActive = overallB > overallA;

    return {
      rateAMild,
      rateBMild,
      rateASev,
      rateBSev,
      overallA,
      overallB,
      totalA,
      totalB,
      paradoxActive,
    };
  }, [aMildCount, aSevereCount, bMildCount, bSevereCount]);

  // Active Chi2 curve SVG helper
  const activeChiStat = tab === "chi2_table" ? chi2Table.stat : chi2Gof.stat;
  const activeDf = tab === "chi2_table" ? 1 : chi2Gof.df;
  const activeP = tab === "chi2_table" ? chi2Table.pVal : chi2Gof.pVal;

  return (
    <section
      aria-label="Chi-Square Contingency Tables and Simpson's Paradox Laboratory"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 space-y-3.5"
    >
      {/* Header + Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5">
        <div>
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-lower)] block">
            Interactive Laboratory S.10.4 • Observed vs. Expected &amp; Hidden Confounding
          </span>
          <h2 className="font-math-serif text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
            Chi-Square (<KaTeXMath math="\chi^2" />) Goodness-of-Fit, Contingency &amp; Simpson&apos;s Paradox
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "simpson" as const, label: "1. Simpson's Paradox" },
            { id: "chi2_table" as const, label: "2. 2×2 Table" },
            { id: "chi2_gof" as const, label: "3. Goodness-of-Fit (GoF)" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer transition-colors ${
                tab === item.id
                  ? "border-[var(--math-ink-lower)] bg-[#D5658B]/15 text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "simpson" && (
        <div className="space-y-3">
          {/* Paradox Status Banner */}
          <div
            className={`p-2.5 border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
              simpson.paradoxActive
                ? "border-[var(--math-ink-sweep)] bg-[#D35323]/12"
                : "border-[var(--math-ink-y)] bg-[#96B898]/12"
            }`}
          >
            <div className="space-y-0.5">
              <span
                className={`text-xs font-tabular-mono font-semibold block ${
                  simpson.paradoxActive
                    ? "text-[var(--math-ink-sweep)]"
                    : "text-[var(--math-ink-y)]"
                }`}
              >
                {simpson.paradoxActive
                  ? "PARADOX ACTIVE! Treatment A wins inside EVERY subgroup, yet LOSES Overall!"
                  : "PARADOX RESOLVED! Balanced group sizes keep Treatment A ahead everywhere."}
              </span>
              <p className="text-xs font-math-serif text-[var(--text-secondary)]">
                Mild cases: A (<strong>93%</strong>) &gt; B (87%). Severe cases: A (<strong>73%</strong>) &gt;
                B (69%). Adjust how many Severe vs. Mild cases each treatment receives!
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setAMildCount(175);
                setASevereCount(175);
                setBMildCount(175);
                setBSevereCount(175);
              }}
              className="px-2.5 py-1 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs font-tabular-mono shrink-0 cursor-pointer"
            >
              Balance Cohorts (50/50)
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
            {/* Case-Mix Sliders */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
                <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                  <span className="text-[var(--math-ink-z)] font-semibold">
                    Treatment A Case Mix
                  </span>
                  <span className="font-semibold">
                    {aMildCount} Mild / {aSevereCount} Severe
                  </span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={330}
                  step={5}
                  value={aSevereCount}
                  onChange={(e) => {
                    const sev = Number(e.target.value);
                    setASevereCount(sev);
                    setAMildCount(350 - sev);
                  }}
                  aria-label="Treatment A severe cases count"
                  className="w-full accent-[#029091] cursor-pointer"
                />
              </label>

              <label className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
                <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
                  <span className="text-[var(--math-ink-lower)] font-semibold">
                    Treatment B Case Mix
                  </span>
                  <span className="font-semibold">
                    {bMildCount} Mild / {bSevereCount} Severe
                  </span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={330}
                  step={5}
                  value={bSevereCount}
                  onChange={(e) => {
                    const sev = Number(e.target.value);
                    setBSevereCount(sev);
                    setBMildCount(350 - sev);
                  }}
                  aria-label="Treatment B severe cases count"
                  className="w-full accent-[#D5658B] cursor-pointer"
                />
              </label>

              <button
                type="button"
                onClick={() => {
                  setAMildCount(87);
                  setASevereCount(263);
                  setBMildCount(270);
                  setBSevereCount(80);
                }}
                className="px-2.5 py-1.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--math-ink-sweep)] text-xs font-tabular-mono cursor-pointer"
              >
                Restore Paradox Preset (Hospital Triage Bias)
              </button>
            </div>

            {/* Visual Comparison Bars: Stratified vs Aggregated */}
            <div className="lg:col-span-7 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-3">
              {[
                {
                  title: "Subgroup 1: Mild Stones (A wins 93% vs 87%)",
                  aVal: simpson.rateAMild,
                  bVal: simpson.rateBMild,
                },
                {
                  title: "Subgroup 2: Severe Stones (A wins 73% vs 69%)",
                  aVal: simpson.rateASev,
                  bVal: simpson.rateBSev,
                },
                {
                  title: "COMBINED TOTAL (Weighted by Case Mix!)",
                  aVal: simpson.overallA,
                  bVal: simpson.overallB,
                  highlight: true,
                },
              ].map((row) => (
                <div
                  key={row.title}
                  className={`space-y-1.5 ${
                    row.highlight
                      ? "p-3 border border-[var(--border-strong)] bg-[var(--bg-panel)]"
                      : ""
                  }`}
                >
                  <div className="flex justify-between text-xs font-tabular-mono">
                    <span className="font-semibold text-[var(--text-primary)]">
                      {row.title}
                    </span>
                    <span className="tabular-nums">
                      Winner:{" "}
                      <strong
                        className={
                          row.aVal >= row.bVal
                            ? "text-[var(--math-ink-z)]"
                            : "text-[var(--math-ink-lower)]"
                        }
                      >
                        {row.aVal >= row.bVal ? "Treatment A" : "Treatment B"}
                      </strong>
                    </span>
                  </div>

                  <div className="space-y-1 text-[11px] font-tabular-mono tabular-nums">
                    <div className="flex items-center gap-2">
                      <span className="w-8 text-[var(--math-ink-z)] font-semibold">A</span>
                      <div className="flex-1 h-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                        <div
                          style={{
                            width: `${row.aVal * 100}%`,
                            backgroundColor: "#029091",
                          }}
                          className="h-full"
                        />
                      </div>
                      <span className="w-12 text-right">{(row.aVal * 100).toFixed(1)}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-8 text-[var(--math-ink-lower)] font-semibold">B</span>
                      <div className="flex-1 h-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                        <div
                          style={{
                            width: `${row.bVal * 100}%`,
                            backgroundColor: "#D5658B",
                          }}
                          className="h-full"
                        />
                      </div>
                      <span className="w-12 text-right">{(row.bVal * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab !== "simpson" && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-3.5">
          {/* Left 6 Cols: Editable Observed Counts + Expected Comparison */}
          <div className="xl:col-span-6 space-y-2.5">
            {tab === "chi2_table" ? (
              <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2.5">
                <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
                  <span className="text-[var(--text-primary)] font-semibold">
                    2×2 Contingency Table (Observed O vs Expected E)
                  </span>
                  <span className="text-[var(--text-muted)]">
                    Total N = {chi2Table.N}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Control × Convert", val: o11, set: setO11, cell: chi2Table.cells[0] },
                    { label: "Control × Bounce", val: o12, set: setO12, cell: chi2Table.cells[1] },
                    { label: "New UI × Convert", val: o21, set: setO21, cell: chi2Table.cells[2] },
                    { label: "New UI × Bounce", val: o22, set: setO22, cell: chi2Table.cells[3] },
                  ].map((item) => (
                    <label
                      key={item.label}
                      className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-1 block"
                    >
                      <div className="flex justify-between text-[11px] font-tabular-mono">
                        <span className="font-semibold text-[var(--text-primary)]">
                          {item.label}
                        </span>
                        <span className="tabular-nums text-[var(--math-ink-z)]">
                          O={item.val} | E={fmt(item.cell.e, 1)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={2}
                        max={95}
                        step={1}
                        value={item.val}
                        onChange={(e) => item.set(Number(e.target.value))}
                        aria-label={`Observed count for ${item.label}`}
                        className="w-full accent-[#D5658B] cursor-pointer"
                      />
                      <span className="text-[10px] font-tabular-mono text-[var(--math-ink-sweep)] block">
                        Cell χ² contrib: {fmt(item.cell.contrib, 2)}
                      </span>
                    </label>
                  ))}
                </div>

                {chi2Table.minExpected < 5 && (
                  <div className="p-2 border border-[var(--math-ink-sweep)] bg-[#D35323]/12 text-xs font-math-serif text-[var(--math-ink-sweep)]">
                    <strong>Small-Cell Caution:</strong> Minimum expected count E_min ={" "}
                    {fmt(chi2Table.minExpected, 2)} &lt; 5. Use <strong>Fisher&apos;s Exact Test</strong> instead
                    of the χ² approximation!
                  </div>
                )}
              </div>
            ) : (
              <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-tabular-mono">
                  <span className="text-[var(--text-primary)] font-semibold">
                    GoF Model Preset (N = {chi2Gof.total}, {chi2Gof.estimatedParamText}, df = {chi2Gof.df})
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {[
                      { id: "fair_die" as const, label: "Fair Die" },
                      { id: "mendelian" as const, label: "Mendelian 9:3:3:1" },
                      { id: "poisson_fit" as const, label: "Poisson Fit (m=1)" },
                      { id: "binomial_fit" as const, label: "Binomial Fit (m=1)" },
                    ].map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        aria-pressed={gofPreset === p.id}
                        onClick={() => setGofPreset(p.id)}
                        className={`px-2 py-0.5 border text-[11px] cursor-pointer ${
                          gofPreset === p.id
                            ? "border-[var(--math-ink-z)] bg-[#029091]/20 text-[var(--text-primary)] font-semibold"
                            : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]"
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                {(() => {
                  const activeCounts =
                    gofPreset === "fair_die"
                      ? dieCounts
                      : gofPreset === "mendelian"
                      ? mendelCounts
                      : gofPreset === "poisson_fit"
                      ? poissonCounts
                      : binomialCounts;
                  const setCounts =
                    gofPreset === "fair_die"
                      ? setDieCounts
                      : gofPreset === "mendelian"
                      ? setMendelCounts
                      : gofPreset === "poisson_fit"
                      ? setPoissonCounts
                      : setBinomialCounts;
                  const maxVal = gofPreset === "mendelian" ? 360 : 60;
                  return (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {chi2Gof.rawCells.map((cell, idx) => (
                        <label
                          key={cell.label}
                          className={`p-2 border bg-[var(--bg-panel)] space-y-1 block ${
                            cell.e < 5 ? "border-[var(--math-ink-sweep)]" : "border-[var(--border-subtle)]"
                          }`}
                        >
                          <div className="flex justify-between text-[11px] font-tabular-mono gap-1">
                            <span className="font-semibold truncate">{cell.label}</span>
                            <span className="tabular-nums text-[var(--math-ink-z)] shrink-0">
                              O={cell.o} | E={fmt(cell.e, 1)}
                            </span>
                          </div>
                          <input
                            type="range"
                            min={0}
                            max={maxVal}
                            step={1}
                            value={activeCounts[idx]}
                            onChange={(e) => {
                              const next = [...activeCounts];
                              next[idx] = Number(e.target.value);
                              setCounts(next);
                            }}
                            aria-label={`Observed count for ${cell.label}`}
                            className="w-full accent-[#029091] cursor-pointer"
                          />
                        </label>
                      ))}
                    </div>
                  );
                })()}

                {chi2Gof.hasSparse && (
                  <div className="p-2 border border-[var(--math-ink-sweep)] bg-[#D35323]/12 text-xs font-math-serif text-[var(--math-ink-sweep)]">
                    <strong>Sparse-Cell Pooling Applied (Eᵢ &lt; 5):</strong> Adjacent bins were merged into{" "}
                    <strong>{chi2Gof.activeCells.length}</strong> pooled bins so{" "}
                    <KaTeXMath math={`\\text{df} = \\max(1,\\, k_{\\text{pooled}} - 1 - ${chi2Gof.estimatedParams}) = ${chi2Gof.df}`} />.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right 6 Cols: Chi-Square Tail p-Value Curve */}
          <div className="xl:col-span-6 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
            <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
              <span className="text-[var(--text-secondary)]">
                Right-Tail χ² Sampling Curve (df = {activeDf})
              </span>
              <span
                className={`font-semibold ${
                  activeP <= 0.05
                    ? "text-[var(--math-ink-diff)]"
                    : "text-[var(--math-ink-y)]"
                }`}
              >
                χ² = {fmt(activeChiStat, 2)} | p ={" "}
                {activeP < 0.0001 ? "< 0.0001" : activeP.toFixed(4)}
              </span>
            </div>

            <svg
              viewBox="0 0 460 205"
              role="img"
              aria-label={`Chi-square distribution for df=${activeDf} with observed statistic ${fmt(activeChiStat, 2)} and upper-tail p-value ${activeP.toFixed(4)}.`}
              className="w-full h-[255px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
            >
              {(() => {
                const maxX = Math.max(14, activeChiStat * 1.25, activeDf + 4 * Math.sqrt(2 * activeDf));
                const toX = (x: number) => 36 + (Math.min(maxX, x) / maxX) * 404;
                const peakY = activeDf === 1 ? 0.65 : activeDf === 5 ? 0.17 : 0.3;
                const toY = (d: number) => 172 - Math.min(1, d / peakY) * 145;
                let curve = "";
                const pShade: string[] = [];
                const steps = 140;
                for (let i = 0; i <= steps; i++) {
                  const x = Math.max(0.08, (i / steps) * maxX);
                  const d = chiSquarePdf(x, activeDf);
                  const px = toX(x);
                  const py = toY(d);
                  curve += `${i === 0 ? "M" : "L"} ${px.toFixed(1)} ${py.toFixed(1)} `;
                }
                if (activeChiStat < maxX) {
                  pShade.push(`${toX(activeChiStat).toFixed(1)},172`);
                  for (let i = 0; i <= 50; i++) {
                    const x = activeChiStat + (i / 50) * (maxX - activeChiStat);
                    pShade.push(`${toX(x).toFixed(1)},${toY(chiSquarePdf(Math.max(0.08, x), activeDf)).toFixed(1)}`);
                  }
                  pShade.push(`${toX(maxX).toFixed(1)},172`);
                }
                return (
                  <>
                    <line x1={36} x2={440} y1={172} y2={172} stroke="var(--border-strong)" strokeWidth={1.1} />
                    {pShade.length > 2 && (
                      <polygon points={pShade.join(" ")} fill="#D35323" fillOpacity={0.35} />
                    )}
                    <path d={curve} fill="none" stroke="#D5658B" strokeWidth={2.2} />
                    <line
                      x1={toX(activeChiStat)}
                      x2={toX(activeChiStat)}
                      y1={20}
                      y2={172}
                      stroke="#D35323"
                      strokeDasharray="4 3"
                      strokeWidth={1.8}
                    />
                  </>
                );
              })()}
            </svg>
          </div>
        </div>
      )}
    </section>
  );
}
