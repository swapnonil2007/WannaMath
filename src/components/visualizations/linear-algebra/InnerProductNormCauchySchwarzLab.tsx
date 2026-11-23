"use client";

import React, { useMemo, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { SvgCoordinatePlane2D } from "@/components/visualizations/primitives/core2d";
import { getAdaptiveAccentInk } from "@/lib/accentInk";

type InnerMode = "euclid" | "weighted" | "complex";
type NormBallKind = "l2" | "l1" | "linf" | "all";

function fmt(n: number, digits = 3): string {
  const c = Math.abs(n) < 1e-7 ? 0 : n;
  return c.toFixed(digits);
}

/**
 * Interactive Inner Products, Norms & Cauchy–Schwarz Inequality Lab (2.2.4).
 * Compares Euclidean, weighted real, and complex Hermitian inner products,
 * L₁/L₂/L∞ unit norm balls, orthogonality, and live Cauchy–Schwarz equality bounds.
 */
export function InnerProductNormCauchySchwarzLab() {
  const [mode, setMode] = useState<InnerMode>("euclid");
  const [normBall, setNormBall] = useState<NormBallKind>("l2");
  const [activeHandle, setActiveHandle] = useState<"u" | "v">("u");

  // Real 2D vectors
  const [uReal, setUReal] = useState<[number, number]>([2.1, 1.2]);
  const [vReal, setVReal] = useState<[number, number]>([1.0, 2.2]);

  // Positive weights for Weighted Inner Product: <u,v>_W = w1 u1 v1 + w2 u2 v2
  const [w1, setW1] = useState<number>(2.5);
  const [w2, setW2] = useState<number>(0.8);

  // Complex 2D vectors: u = (u1r + i u1i, u2r + i u2i), v = (v1r + i v1i, v2r + i v2i)
  const [u1r, setU1r] = useState<number>(1.0);
  const [u1i, setU1i] = useState<number>(0.0);
  const [u2r, setU2r] = useState<number>(0.0);
  const [u2i, setU2i] = useState<number>(1.0);
  const [v1r, setV1r] = useState<number>(0.0);
  const [v1i, setV1i] = useState<number>(1.0);
  const [v2r, setV2r] = useState<number>(1.0);
  const [v2i, setV2i] = useState<number>(0.5);

  const metrics = useMemo(() => {
    if (mode !== "complex") {
      const wt1 = mode === "weighted" ? w1 : 1;
      const wt2 = mode === "weighted" ? w2 : 1;
      const ipRe = wt1 * uReal[0] * vReal[0] + wt2 * uReal[1] * vReal[1];
      const ipMag = Math.abs(ipRe);
      const normU = Math.sqrt(wt1 * uReal[0] ** 2 + wt2 * uReal[1] ** 2);
      const normV = Math.sqrt(wt1 * vReal[0] ** 2 + wt2 * vReal[1] ** 2);
      const prodNorms = normU * normV;
      const ratio = prodNorms > 1e-8 ? Math.min(1, ipMag / prodNorms) : 0;
      const cosTheta = prodNorms > 1e-8 ? Math.max(-1, Math.min(1, ipRe / prodNorms)) : 0;
      const angleDeg = (Math.acos(cosTheta) * 180) / Math.PI;
      const l1U = Math.abs(uReal[0]) + Math.abs(uReal[1]);
      const l2U = Math.hypot(uReal[0], uReal[1]);
      const linfU = Math.max(Math.abs(uReal[0]), Math.abs(uReal[1]));
      const sumNorm = Math.sqrt(
        wt1 * (uReal[0] + vReal[0]) ** 2 + wt2 * (uReal[1] + vReal[1]) ** 2
      );
      const diffNorm = Math.sqrt(
        wt1 * (uReal[0] - vReal[0]) ** 2 + wt2 * (uReal[1] - vReal[1]) ** 2
      );
      const vDotV = wt1 * vReal[0] ** 2 + wt2 * vReal[1] ** 2;
      const scale = vDotV > 1e-8 ? ipRe / vDotV : 0;
      const proj: [number, number] = [scale * vReal[0], scale * vReal[1]];
      return {
        ipRe,
        ipIm: 0,
        ipMag,
        normU,
        normV,
        prodNorms,
        ratio,
        angleDeg,
        l1U,
        l2U,
        linfU,
        sumNorm,
        diffNorm,
        proj,
        isOrthogonal: prodNorms > 1e-6 && ipMag < 0.05,
        isCollinear: prodNorms > 1e-6 && ratio > 0.995,
      };
    }

    // <u, v> = conj(u1)*v1 + conj(u2)*v2
    const ip1Re = u1r * v1r + u1i * v1i;
    const ip1Im = u1r * v1i - u1i * v1r;
    const ip2Re = u2r * v2r + u2i * v2i;
    const ip2Im = u2r * v2i - u2i * v2r;
    const ipRe = ip1Re + ip2Re;
    const ipIm = ip1Im + ip2Im;
    const ipMag = Math.hypot(ipRe, ipIm);
    const normU = Math.sqrt(u1r ** 2 + u1i ** 2 + u2r ** 2 + u2i ** 2);
    const normV = Math.sqrt(v1r ** 2 + v1i ** 2 + v2r ** 2 + v2i ** 2);
    const prodNorms = normU * normV;
    const ratio = prodNorms > 1e-8 ? Math.min(1, ipMag / prodNorms) : 0;
    const sumNorm = Math.sqrt(
      (u1r + v1r) ** 2 + (u1i + v1i) ** 2 + (u2r + v2r) ** 2 + (u2i + v2i) ** 2
    );
    const diffNorm = Math.sqrt(
      (u1r - v1r) ** 2 + (u1i - v1i) ** 2 + (u2r - v2r) ** 2 + (u2i - v2i) ** 2
    );
    return {
      ipRe,
      ipIm,
      ipMag,
      normU,
      normV,
      prodNorms,
      ratio,
      angleDeg: null as number | null,
      l1U: Math.hypot(u1r, u1i) + Math.hypot(u2r, u2i),
      l2U: normU,
      linfU: Math.max(Math.hypot(u1r, u1i), Math.hypot(u2r, u2i)),
      sumNorm,
      diffNorm,
      proj: null as [number, number] | null,
      isOrthogonal: prodNorms > 1e-6 && ipMag < 0.05,
      isCollinear: prodNorms > 1e-6 && ratio > 0.995,
    };
  }, [mode, uReal, vReal, w1, w2, u1r, u1i, u2r, u2i, v1r, v1i, v2r, v2i]);

  const applyPreset = (id: "ortho" | "collinear" | "weighted" | "complex") => {
    if (id === "ortho") {
      setMode("euclid");
      setUReal([2.0, 1.0]);
      setVReal([-1.0, 2.0]);
    } else if (id === "collinear") {
      setMode("euclid");
      setUReal([2.0, 1.0]);
      setVReal([-2.6, -1.3]);
    } else if (id === "weighted") {
      setMode("weighted");
      setW1(4.0);
      setW2(1.0);
      setUReal([1.0, 2.0]);
      setVReal([-1.0, 2.0]);
    } else {
      setMode("complex");
      setU1r(1);
      setU1i(0);
      setU2r(0);
      setU2i(1);
      setV1r(0);
      setV1i(1);
      setV2r(1);
      setV2i(0);
    }
  };

  const badgeInk = getAdaptiveAccentInk(
    metrics.isOrthogonal ? "#029091" : metrics.isCollinear ? "#D35323" : "#8D9FCE"
  );

  return (
    <section
      id="inner-product-cauchy-schwarz"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] overflow-hidden"
    >
      {/* Header & Presets */}
      <div className="p-5 border-b border-[var(--border-subtle)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
              Inner Product Spaces • Lab 2.2.4
            </span>
            <h2 className="font-math-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
              Inner Products, Norms (L₁, L₂, L∞) &amp; Cauchy–Schwarz Explorer
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ["euclid", "Euclidean ℝ²"],
                ["weighted", "Weighted ⟨u,v⟩_W"],
                ["complex", "Hermitian ℂ²"],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                aria-pressed={mode === m}
                className={`px-3 py-1.5 text-xs font-tabular-mono border transition-colors ${
                  mode === m
                    ? "border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-[var(--math-ink-x)] font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => applyPreset("ortho")}
            className="px-3 py-1.5 text-xs font-tabular-mono border border-[var(--border-subtle)] bg-[var(--bg-panel-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
          >
            Euclidean Orthogonal (90°)
          </button>
          <button
            type="button"
            onClick={() => applyPreset("collinear")}
            className="px-3 py-1.5 text-xs font-tabular-mono border border-[var(--border-subtle)] bg-[var(--bg-panel-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
          >
            Cauchy–Schwarz Equality (Collinear)
          </button>
          <button
            type="button"
            onClick={() => applyPreset("weighted")}
            className="px-3 py-1.5 text-xs font-tabular-mono border border-[var(--border-subtle)] bg-[var(--bg-panel-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
          >
            Weighted Orthogonal (Not 90° Euclidean!)
          </button>
          <button
            type="button"
            onClick={() => applyPreset("complex")}
            className="px-3 py-1.5 text-xs font-tabular-mono border border-[var(--border-subtle)] bg-[var(--bg-panel-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
          >
            Complex Orthogonal (1, i) ⊥ (i, 1)
          </button>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Interactive Coordinate Plane or Complex Pair Plot */}
        <div className="lg:col-span-6 p-5 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-4">
          {mode !== "complex" ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-tabular-mono text-[var(--text-muted)]">
                    Click plane moves:
                  </span>
                  {(["u", "v"] as const).map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => setActiveHandle(h)}
                      aria-pressed={activeHandle === h}
                      className={`px-2.5 py-1 text-xs font-tabular-mono border ${
                        activeHandle === h
                          ? "border-[var(--border-strong)] bg-[var(--bg-panel)] text-[var(--text-primary)] font-semibold"
                          : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-muted)]"
                      }`}
                    >
                      Vector {h}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  {(
                    [
                      ["l1", "L₁"],
                      ["l2", "L₂"],
                      ["linf", "L∞"],
                      ["all", "All"],
                    ] as const
                  ).map(([b, lbl]) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setNormBall(b)}
                      aria-pressed={normBall === b}
                      className={`px-2 py-1 text-[11px] font-tabular-mono border ${
                        normBall === b
                          ? "border-[var(--math-ink-diff)] bg-[var(--bg-panel)] text-[var(--math-ink-diff)] font-semibold"
                          : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-muted)]"
                      }`}
                    >
                      {lbl} Ball
                    </button>
                  ))}
                </div>
              </div>

              <SvgCoordinatePlane2D
                xRange={[-3.5, 3.5]}
                yRange={[-3.5, 3.5]}
                xLabel="x₁"
                yLabel="x₂"
                height={300}
                ariaLabel="Interactive 2D inner product vectors and unit norm balls"
                onSelectPoint={(wx, wy) => {
                  const sx = Math.round(wx * 10) / 10;
                  const sy = Math.round(wy * 10) / 10;
                  if (activeHandle === "u") setUReal([sx, sy]);
                  else setVReal([sx, sy]);
                }}
              >
                {({ toSvgX, toSvgY }) => {
                  const wt1 = mode === "weighted" ? w1 : 1;
                  const wt2 = mode === "weighted" ? w2 : 1;
                  const rx = Math.abs(toSvgX(1 / Math.sqrt(wt1)) - toSvgX(0));
                  const ry = Math.abs(toSvgY(0) - toSvgY(1 / Math.sqrt(wt2)));
                  return (
                    <g>
                      {(normBall === "linf" || normBall === "all") && (
                        <rect
                          x={toSvgX(-1)}
                          y={toSvgY(1)}
                          width={toSvgX(1) - toSvgX(-1)}
                          height={toSvgY(-1) - toSvgY(1)}
                          fill="#AAA36D"
                          fillOpacity={0.08}
                          stroke="#AAA36D"
                          strokeWidth={1.3}
                          strokeDasharray="4 3"
                        />
                      )}
                      {(normBall === "l2" || normBall === "all") && (
                        <ellipse
                          cx={toSvgX(0)}
                          cy={toSvgY(0)}
                          rx={rx}
                          ry={ry}
                          fill="#029091"
                          fillOpacity={0.1}
                          stroke="#029091"
                          strokeWidth={1.6}
                        />
                      )}
                      {(normBall === "l1" || normBall === "all") && (
                        <polygon
                          points={`${toSvgX(1)},${toSvgY(0)} ${toSvgX(0)},${toSvgY(1)} ${toSvgX(-1)},${toSvgY(0)} ${toSvgX(0)},${toSvgY(-1)}`}
                          fill="#D5658B"
                          fillOpacity={0.1}
                          stroke="#D5658B"
                          strokeWidth={1.4}
                        />
                      )}

                      {/* Projection & residual */}
                      {metrics.proj && (
                        <>
                          <line
                            x1={toSvgX(0)}
                            y1={toSvgY(0)}
                            x2={toSvgX(metrics.proj[0])}
                            y2={toSvgY(metrics.proj[1])}
                            stroke="#029091"
                            strokeWidth={2.5}
                          />
                          <line
                            x1={toSvgX(metrics.proj[0])}
                            y1={toSvgY(metrics.proj[1])}
                            x2={toSvgX(uReal[0])}
                            y2={toSvgY(uReal[1])}
                            stroke="#D35323"
                            strokeWidth={1.8}
                            strokeDasharray="4 3"
                          />
                        </>
                      )}

                      {/* Vectors u and v */}
                      <line
                        x1={toSvgX(0)}
                        y1={toSvgY(0)}
                        x2={toSvgX(uReal[0])}
                        y2={toSvgY(uReal[1])}
                        stroke="#8D9FCE"
                        strokeWidth={2.8}
                      />
                      <circle
                        cx={toSvgX(uReal[0])}
                        cy={toSvgY(uReal[1])}
                        r={5}
                        fill="#8D9FCE"
                        stroke="#1E1F22"
                        strokeWidth={1.4}
                      />

                      <line
                        x1={toSvgX(0)}
                        y1={toSvgY(0)}
                        x2={toSvgX(vReal[0])}
                        y2={toSvgY(vReal[1])}
                        stroke="#96B898"
                        strokeWidth={2.8}
                      />
                      <circle
                        cx={toSvgX(vReal[0])}
                        cy={toSvgY(vReal[1])}
                        r={5}
                        fill="#96B898"
                        stroke="#1E1F22"
                        strokeWidth={1.4}
                      />
                    </g>
                  );
                }}
              </SvgCoordinatePlane2D>

              {mode === "weighted" && (
                <div className="grid grid-cols-2 gap-3 p-3 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                  <div>
                    <div className="flex justify-between text-xs font-tabular-mono mb-1">
                      <label htmlFor="weight-w1" className="text-[var(--math-ink-x)]">
                        Weight w₁
                      </label>
                      <span>{w1.toFixed(2)}</span>
                    </div>
                    <input
                      id="weight-w1"
                      type="range"
                      min={0.25}
                      max={4}
                      step={0.25}
                      value={w1}
                      onChange={(e) => setW1(Number(e.target.value))}
                      className="w-full accent-[#8D9FCE]"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-tabular-mono mb-1">
                      <label htmlFor="weight-w2" className="text-[var(--math-ink-y)]">
                        Weight w₂
                      </label>
                      <span>{w2.toFixed(2)}</span>
                    </div>
                    <input
                      id="weight-w2"
                      type="range"
                      min={0.25}
                      max={4}
                      step={0.25}
                      value={w2}
                      onChange={(e) => setW2(Number(e.target.value))}
                      className="w-full accent-[#96B898]"
                    />
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="space-y-4">
              <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-3">
                <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
                  Complex Vector u = (u₁, u₂) ∈ ℂ² &amp; v = (v₁, v₂) ∈ ℂ²
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-tabular-mono">
                  <label className="space-y-1">
                    <span className="text-[var(--text-muted)] block">Re(u₁)</span>
                    <input
                      type="number"
                      step="0.5"
                      value={u1r}
                      onChange={(e) => setU1r(Number(e.target.value) || 0)}
                      className="w-full px-2 py-1 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-[var(--text-muted)] block">Im(u₁)</span>
                    <input
                      type="number"
                      step="0.5"
                      value={u1i}
                      onChange={(e) => setU1i(Number(e.target.value) || 0)}
                      className="w-full px-2 py-1 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-[var(--text-muted)] block">Re(u₂)</span>
                    <input
                      type="number"
                      step="0.5"
                      value={u2r}
                      onChange={(e) => setU2r(Number(e.target.value) || 0)}
                      className="w-full px-2 py-1 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-[var(--text-muted)] block">Im(u₂)</span>
                    <input
                      type="number"
                      step="0.5"
                      value={u2i}
                      onChange={(e) => setU2i(Number(e.target.value) || 0)}
                      className="w-full px-2 py-1 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-[var(--text-muted)] block">Re(v₁)</span>
                    <input
                      type="number"
                      step="0.5"
                      value={v1r}
                      onChange={(e) => setV1r(Number(e.target.value) || 0)}
                      className="w-full px-2 py-1 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-[var(--text-muted)] block">Im(v₁)</span>
                    <input
                      type="number"
                      step="0.5"
                      value={v1i}
                      onChange={(e) => setV1i(Number(e.target.value) || 0)}
                      className="w-full px-2 py-1 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-[var(--text-muted)] block">Re(v₂)</span>
                    <input
                      type="number"
                      step="0.5"
                      value={v2r}
                      onChange={(e) => setV2r(Number(e.target.value) || 0)}
                      className="w-full px-2 py-1 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-[var(--text-muted)] block">Im(v₂)</span>
                    <input
                      type="number"
                      step="0.5"
                      value={v2i}
                      onChange={(e) => setV2i(Number(e.target.value) || 0)}
                      className="w-full px-2 py-1 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                    />
                  </label>
                </div>
              </div>

              <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-2 text-xs font-math-serif text-[var(--text-secondary)]">
                <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
                  CONJUGATE SYMMETRY IN ℂ²
                </span>
                <KaTeXMath
                  math={`\\langle \\mathbf{u},\\mathbf{v}\\rangle = ${fmt(metrics.ipRe, 2)} ${metrics.ipIm >= 0 ? "+" : "-"} ${fmt(Math.abs(metrics.ipIm), 2)}i, \\qquad \\langle \\mathbf{v},\\mathbf{u}\\rangle = \\overline{\\langle\\mathbf{u},\\mathbf{v}\\rangle} = ${fmt(metrics.ipRe, 2)} ${metrics.ipIm >= 0 ? "-" : "+"} ${fmt(Math.abs(metrics.ipIm), 2)}i`}
                  block
                />
                <p>
                  Because <KaTeXMath math="\langle \mathbf{u}, \mathbf{v}\rangle = \overline{u_1}v_1 + \overline{u_2}v_2" /> conjugates the first argument,{" "}
                  <KaTeXMath math="\langle\mathbf{u},\mathbf{u}\rangle = |u_1|^2 + |u_2|^2 \ge 0" /> stays strictly real and non-negative.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right: Cauchy-Schwarz Meter & Inequality Checks */}
        <div className="lg:col-span-6 p-5 space-y-4 bg-[var(--bg-panel)]">
          <div className="p-4 border border-[var(--border-strong)] bg-[var(--bg-canvas)] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)]">
                Cauchy–Schwarz Inequality Check
              </span>
              <span
                className="px-2 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs font-tabular-mono font-semibold"
                style={{ color: badgeInk }}
              >
                {metrics.isOrthogonal
                  ? "Orthogonal (⟨u, v⟩ = 0)"
                  : metrics.isCollinear
                    ? "Equality Attained (Linearly Dependent)"
                    : "Strict Inequality |⟨u,v⟩| < ‖u‖‖v‖"}
              </span>
            </div>

            <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
              <KaTeXMath
                math={`|\\langle \\mathbf{u}, \\mathbf{v}\\rangle| = ${fmt(metrics.ipMag)} \\;\\le\\; \\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\| = ${fmt(metrics.normU)} \\times ${fmt(metrics.normV)} = ${fmt(metrics.prodNorms)}`}
                block
              />
            </div>

            {/* Ratio Meter */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-tabular-mono text-[var(--text-secondary)]">
                <span>Normalized Alignment |⟨u, v⟩| / (‖u‖‖v‖)</span>
                <span>{(metrics.ratio * 100).toFixed(1)}%</span>
              </div>
              <div className="h-2.5 w-full border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-hidden">
                <div
                  className="h-full bg-[#029091] transition-all"
                  style={{ width: `${Math.min(100, Math.max(0, metrics.ratio * 100))}%` }}
                />
              </div>
            </div>
          </div>

          {/* Norm Comparison & Triangle / Parallelogram Laws */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-tabular-mono text-xs">
            <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
              <span className="text-[var(--text-muted)] block">L₁ Norm ‖u‖₁</span>
              <span className="text-base font-semibold text-[var(--math-ink-lower)]">
                {fmt(metrics.l1U)}
              </span>
            </div>
            <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
              <span className="text-[var(--text-muted)] block">Induced L₂ ‖u‖₂</span>
              <span className="text-base font-semibold text-[var(--math-ink-z)]">
                {fmt(metrics.normU)}
              </span>
            </div>
            <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
              <span className="text-[var(--text-muted)] block">Max Norm ‖u‖∞</span>
              <span className="text-base font-semibold text-[var(--math-ink-grid)]">
                {fmt(metrics.linfU)}
              </span>
            </div>
          </div>

          <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2 text-xs font-math-serif text-[var(--text-secondary)]">
            <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
              TRIANGLE INEQUALITY &amp; PARALLELOGRAM LAW
            </span>
            <p>
              <KaTeXMath
                math={`\\|\\mathbf{u}+\\mathbf{v}\\| = ${fmt(metrics.sumNorm)} \\le \\|\\mathbf{u}\\| + \\|\\mathbf{v}\\| = ${fmt(metrics.normU + metrics.normV)}`}
              />
            </p>
            <p>
              <KaTeXMath
                math={`\\|\\mathbf{u}+\\mathbf{v}\\|^2 + \\|\\mathbf{u}-\\mathbf{v}\\|^2 = ${fmt(metrics.sumNorm ** 2 + metrics.diffNorm ** 2, 2)} = 2(\\|\\mathbf{u}\\|^2 + \\|\\mathbf{v}\\|^2)`}
              />
            </p>
            {metrics.angleDeg !== null && (
              <p>
                Generalized angle in this inner product space:{" "}
                <span className="font-tabular-mono font-semibold text-[var(--text-primary)]">
                  θ = {metrics.angleDeg.toFixed(1)}°
                </span>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
