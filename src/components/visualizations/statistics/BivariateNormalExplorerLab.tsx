"use client";

import React, { useMemo, useState } from "react";
import { SafeLink } from "@/components/navigation/SafeLink";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { createSeededRng, normalPdf, sampleNormal } from "./statMath";

function fmt(n: number, digits = 2): string {
  return (Math.abs(n) < 1e-8 ? 0 : n).toFixed(digits);
}

/**
 * S.6.3 — Bivariate Normal Distribution, Conditional Regression & Mahalanobis Ellipses Lab.
 */
export function BivariateNormalExplorerLab() {
  const [muX, setMuX] = useState<number>(0);
  const [muY, setMuY] = useState<number>(0);
  const [sigmaX, setSigmaX] = useState<number>(1.2);
  const [sigmaY, setSigmaY] = useState<number>(1.1);
  const [rho, setRho] = useState<number>(0.75);
  const [sliceX0, setSliceX0] = useState<number>(1.2);
  const [showScatter, setShowScatter] = useState<boolean>(true);
  const [seed, setSeed] = useState<number>(1);

  const condMean = muY + rho * (sigmaY / sigmaX) * (sliceX0 - muX);
  const condSd = sigmaY * Math.sqrt(Math.max(1e-4, 1 - rho * rho));
  const condVar = condSd * condSd;

  const samples = useMemo(() => {
    if (!showScatter) return [];
    const rng = createSeededRng(20260603 + seed * 499);
    const out: Array<{ x: number; y: number; inside95: boolean }> = [];
    const root1mRho2 = Math.sqrt(Math.max(0, 1 - rho * rho));
    const chi95 = -2 * Math.log(1 - 0.95);
    for (let i = 0; i < 200; i++) {
      const z1 = sampleNormal(rng, 0, 1);
      const z2 = sampleNormal(rng, 0, 1);
      const x = muX + sigmaX * z1;
      const y = muY + sigmaY * (rho * z1 + root1mRho2 * z2);
      const mahalanobisSq = z1 * z1 + z2 * z2;
      out.push({ x, y, inside95: mahalanobisSq <= chi95 });
    }
    return out;
  }, [muX, muY, sigmaX, sigmaY, rho, showScatter, seed]);

  // Principal axes of covariance matrix Sigma
  const principalAxes = useMemo(() => {
    const v1 = sigmaX * sigmaX;
    const v2 = sigmaY * sigmaY;
    const cov = rho * sigmaX * sigmaY;
    const trace = v1 + v2;
    const disc = Math.sqrt(Math.max(0, (v1 - v2) ** 2 + 4 * cov * cov));
    const lam1 = 0.5 * (trace + disc);
    const lam2 = 0.5 * (trace - disc);
    const angle = 0.5 * Math.atan2(2 * cov, v1 - v2);
    const r1 = Math.sqrt(Math.max(0, lam1)) * Math.sqrt(-2 * Math.log(1 - 0.95));
    const r2 = Math.sqrt(Math.max(0, lam2)) * Math.sqrt(-2 * Math.log(1 - 0.95));
    return {
      major: [
        { x: muX - r1 * Math.cos(angle), y: muY - r1 * Math.sin(angle) },
        { x: muX + r1 * Math.cos(angle), y: muY + r1 * Math.sin(angle) },
      ],
      minor: [
        { x: muX + r2 * Math.sin(angle), y: muY - r2 * Math.cos(angle) },
        { x: muX - r2 * Math.sin(angle), y: muY + r2 * Math.cos(angle) },
      ],
    };
  }, [muX, muY, sigmaX, sigmaY, rho]);

  const svgW = 360;
  const svgH = 330;
  const pad = 38;
  const span = 5.5;
  const toX = (x: number) => pad + ((x + span) / (2 * span)) * (svgW - 2 * pad);
  const toY = (y: number) => pad + (1 - (y + span) / (2 * span)) * (svgH - 2 * pad);

  const ellipses = useMemo(() => {
    const levels = [
      { prob: 0.5, label: "50%", stroke: "#96B898" },
      { prob: 0.9, label: "90%", stroke: "#8D9FCE" },
      { prob: 0.95, label: "95%", stroke: "#029091" },
    ];
    const root = Math.sqrt(Math.max(0, 1 - rho * rho));
    return levels.map((lvl) => {
      const c = Math.sqrt(-2 * Math.log(1 - lvl.prob));
      let d = "";
      const steps = 90;
      for (let i = 0; i <= steps; i++) {
        const th = (i / steps) * 2 * Math.PI;
        const z1 = c * Math.cos(th);
        const z2 = c * Math.sin(th);
        const x = muX + sigmaX * z1;
        const y = muY + sigmaY * (rho * z1 + root * z2);
        d += `${i === 0 ? "M" : "L"} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)} `;
      }
      d += "Z";
      return { ...lvl, d };
    });
  }, [muX, muY, sigmaX, sigmaY, rho]);

  const handlePlaneClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * svgW;
    const worldX = -span + ((sx - pad) / (svgW - 2 * pad)) * (2 * span);
    setSliceX0(Math.max(-4.5, Math.min(4.5, Math.round(worldX * 10) / 10)));
  };

  return (
    <section
      aria-label="Bivariate Normal Distribution and Mahalanobis Ellipses Laboratory"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 space-y-3.5"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5">
        <div>
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-grid)] block">
            Interactive Laboratory S.6.3 • Mahalanobis Ellipses, Conditional Gaussian &amp; Regression Line
          </span>
          <h2 className="font-math-serif text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
            The Bivariate Normal Distribution <KaTeXMath math="\mathcal{N}_2(\boldsymbol{\mu}, \Sigma)" />
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            aria-pressed={showScatter}
            onClick={() => setShowScatter((v) => !v)}
            className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer ${
              showScatter
                ? "border-[var(--math-ink-z)] bg-[#029091]/18 text-[var(--text-primary)] font-semibold"
                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
            }`}
          >
            {showScatter ? "200 Samples: ON" : "200 Samples: OFF"}
          </button>
          <button
            type="button"
            onClick={() => {
              setShowScatter(true);
              setSeed((s) => s + 1);
            }}
            className="px-2.5 py-1 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--math-ink-sweep)] text-xs font-tabular-mono cursor-pointer"
          >
            Draw 200 Samples
          </button>
        </div>
      </div>

      {/* Parameter Sliders */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">
        <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex justify-between text-[11px] font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-x)] font-semibold">μ_X</span>
            <span>{fmt(muX, 1)}</span>
          </div>
          <input type="range" min={-2} max={2} step={0.2} value={muX} onChange={(e) => setMuX(Number(e.target.value))} aria-label="Mean mu X" className="w-full accent-[#8D9FCE] cursor-pointer" />
        </label>
        <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex justify-between text-[11px] font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-y)] font-semibold">μ_Y</span>
            <span>{fmt(muY, 1)}</span>
          </div>
          <input type="range" min={-2} max={2} step={0.2} value={muY} onChange={(e) => setMuY(Number(e.target.value))} aria-label="Mean mu Y" className="w-full accent-[#96B898] cursor-pointer" />
        </label>
        <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex justify-between text-[11px] font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-x)] font-semibold">σ_X</span>
            <span>{fmt(sigmaX, 1)}</span>
          </div>
          <input type="range" min={0.5} max={2} step={0.1} value={sigmaX} onChange={(e) => setSigmaX(Number(e.target.value))} aria-label="Standard deviation sigma X" className="w-full accent-[#8D9FCE] cursor-pointer" />
        </label>
        <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex justify-between text-[11px] font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-y)] font-semibold">σ_Y</span>
            <span>{fmt(sigmaY, 1)}</span>
          </div>
          <input type="range" min={0.5} max={2} step={0.1} value={sigmaY} onChange={(e) => setSigmaY(Number(e.target.value))} aria-label="Standard deviation sigma Y" className="w-full accent-[#96B898] cursor-pointer" />
        </label>
        <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex justify-between text-[11px] font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-z)] font-semibold">ρ</span>
            <span>{fmt(rho, 2)}</span>
          </div>
          <input type="range" min={-0.95} max={0.95} step={0.05} value={rho} onChange={(e) => setRho(Number(e.target.value))} aria-label="Correlation rho" className="w-full accent-[#029091] cursor-pointer" />
        </label>
        <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex justify-between text-[11px] font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-sweep)] font-semibold">Slice x₀</span>
            <span>{fmt(sliceX0, 1)}</span>
          </div>
          <input type="range" min={-4} max={4} step={0.1} value={sliceX0} onChange={(e) => setSliceX0(Number(e.target.value))} aria-label="Conditional slice x0" className="w-full accent-[#D35323] cursor-pointer" />
        </label>
      </div>

      {/* Main Split: Left Mahalanobis Contours, Right Marginal vs Conditional Gaussian */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-3.5">
        <div className="xl:col-span-6 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
          <div className="flex items-center justify-between text-xs font-tabular-mono">
            <span className="text-[var(--math-ink-z)] font-semibold">
              50% / 90% / 95% Mahalanobis χ²₂ Ellipses (Click to slice x₀)
            </span>
            <span className="text-[var(--text-muted)] tabular-nums">
              {samples.length > 0 ? `${samples.filter((s) => s.inside95).length}/200 in 95%` : ""}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            onClick={handlePlaneClick}
            role="img"
            aria-label={`Bivariate Normal contour plot showing 50%, 90%, and 95% Mahalanobis ellipses with correlation ${fmt(rho, 2)} and conditional slice at x0=${fmt(sliceX0, 1)}.`}
            className="w-full h-[290px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)] cursor-crosshair"
          >
            {/* Axes */}
            <line x1={pad} x2={svgW - pad} y1={toY(0)} y2={toY(0)} stroke="var(--border-subtle)" strokeWidth={1} />
            <line x1={toX(0)} x2={toX(0)} y1={pad} y2={svgH - pad} stroke="var(--border-subtle)" strokeWidth={1} />

            {/* Principal axes */}
            <line
              x1={toX(principalAxes.major[0].x)}
              y1={toY(principalAxes.major[0].y)}
              x2={toX(principalAxes.major[1].x)}
              y2={toY(principalAxes.major[1].y)}
              stroke="#AAA36D"
              strokeDasharray="3 3"
              strokeWidth={1}
            />
            <line
              x1={toX(principalAxes.minor[0].x)}
              y1={toY(principalAxes.minor[0].y)}
              x2={toX(principalAxes.minor[1].x)}
              y2={toY(principalAxes.minor[1].y)}
              stroke="#AAA36D"
              strokeDasharray="3 3"
              strokeWidth={1}
            />

            {/* Mahalanobis Ellipses */}
            {ellipses.map((el) => (
              <path key={el.label} d={el.d} fill="none" stroke={el.stroke} strokeWidth={1.8} />
            ))}

            {/* Regression Line E[Y | X = x] */}
            <line
              x1={toX(-span)}
              y1={toY(muY + rho * (sigmaY / sigmaX) * (-span - muX))}
              x2={toX(span)}
              y2={toY(muY + rho * (sigmaY / sigmaX) * (span - muX))}
              stroke="#D5658B"
              strokeWidth={1.8}
            />

            {/* Scatter Points */}
            {samples.map((pt, idx) => (
              <circle
                key={idx}
                cx={toX(pt.x)}
                cy={toY(pt.y)}
                r={2.2}
                fill={pt.inside95 ? "#8D9FCE" : "#B95869"}
                fillOpacity={0.75}
              />
            ))}

            {/* Active Conditional Slice x = x0 */}
            <line
              x1={toX(sliceX0)}
              x2={toX(sliceX0)}
              y1={pad}
              y2={svgH - pad}
              stroke="#D35323"
              strokeDasharray="4 3"
              strokeWidth={1.7}
            />
            <circle cx={toX(sliceX0)} cy={toY(condMean)} r={4.5} fill="#D35323" />
          </svg>
        </div>

        <div className="xl:col-span-6 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2.5 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-tabular-mono tabular-nums">
              <span className="text-[var(--math-ink-sweep)] font-semibold">
                Marginal f_Y(y) vs. Conditional f_&#123;Y|X&#125;(y | x₀={fmt(sliceX0, 1)})
              </span>
              <span className="text-[var(--text-muted)]">
                Var drop: {(rho * rho * 100).toFixed(0)}%
              </span>
            </div>

            <svg
              viewBox="0 0 420 205"
              role="img"
              aria-label={`Comparison of marginal Y density with mean ${fmt(muY, 1)} and conditional Y given x0=${fmt(sliceX0, 1)} Gaussian density with mean ${fmt(condMean, 2)}.`}
              className="w-full h-[205px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
            >
              {(() => {
                const yMin = -5.5;
                const yMax = 5.5;
                const peak = Math.max(normalPdf(muY, muY, sigmaY), normalPdf(condMean, condMean, condSd)) * 1.15;
                const toPY = (y: number) => 36 + ((y - yMin) / (yMax - yMin)) * 356;
                const toPD = (d: number) => 172 - Math.min(1, d / peak) * 145;
                let margPath = "";
                let condPath = "";
                for (let i = 0; i <= 140; i++) {
                  const y = yMin + (i / 140) * (yMax - yMin);
                  const cmd = i === 0 ? "M" : "L";
                  margPath += `${cmd} ${toPY(y).toFixed(1)} ${toPD(normalPdf(y, muY, sigmaY)).toFixed(1)} `;
                  condPath += `${cmd} ${toPY(y).toFixed(1)} ${toPD(normalPdf(y, condMean, condSd)).toFixed(1)} `;
                }
                return (
                  <>
                    <line x1={36} x2={392} y1={172} y2={172} stroke="var(--border-strong)" strokeWidth={1.1} />
                    <path d={margPath} fill="#96B898" fillOpacity={0.14} stroke="#96B898" strokeWidth={2} strokeDasharray="4 3" />
                    <path d={condPath} fill="#D35323" fillOpacity={0.2} stroke="#D35323" strokeWidth={2.4} />
                    <line x1={toPY(condMean)} x2={toPY(condMean)} y1={24} y2={172} stroke="#D35323" strokeDasharray="3 2" strokeWidth={1.2} />
                    <text x={44} y={18} fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--math-ink-y)">
                      -- Marginal N({fmt(muY, 1)}, {fmt(sigmaY * sigmaY, 2)})
                    </text>
                    <text x={225} y={18} fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--math-ink-sweep)">
                      — Cond N({fmt(condMean, 2)}, {fmt(condVar, 2)})
                    </text>
                    {[-4, -2, 0, 2, 4].map((tk) => (
                      <text key={tk} x={toPY(tk)} y={190} textAnchor="middle" fontSize={9.5} fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">
                        {tk}
                      </text>
                    ))}
                  </>
                );
              })()}
            </svg>
          </div>

          <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-1.5 text-xs">
            <div className="overflow-x-auto">
              <KaTeXMath math={`Y \\mid X=${fmt(sliceX0, 1)} \\sim \\mathcal{N}\\!\\left(${fmt(condMean, 2)},\\; ${fmt(condVar, 2)}\\right)`} />
            </div>
            <p className="font-math-serif text-[var(--text-secondary)] leading-relaxed">
              Notice how the conditional variance <KaTeXMath math="\sigma_Y^2(1-\rho^2)" /> is{" "}
              <strong>independent of <KaTeXMath math="x_0" /></strong> (homoscedastic!), shrinking sharply as{" "}
              <KaTeXMath math="|\rho| \to 1" />.{" "}
              <SafeLink
                href="/probability-numerical-methods/probability-distributions/joint-bivariate-distributions"
                className="underline text-[var(--math-ink-z)] hover:opacity-80"
              >
                Explore the 3D WebGL density bell in Vol. VI 6.1.2 →
              </SafeLink>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
