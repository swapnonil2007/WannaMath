"use client";

import React, { useMemo, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { SvgCoordinatePlane2D } from "@/components/visualizations/primitives/core2d";
import { getAdaptiveAccentInk } from "@/lib/accentInk";

interface Cplx {
  re: number;
  im: number;
}

const cAdd = (a: Cplx, b: Cplx): Cplx => ({ re: a.re + b.re, im: a.im + b.im });
const cSub = (a: Cplx, b: Cplx): Cplx => ({ re: a.re - b.re, im: a.im - b.im });
const cMul = (a: Cplx, b: Cplx): Cplx => ({
  re: a.re * b.re - a.im * b.im,
  im: a.re * b.im + a.im * b.re,
});
const cAbs = (a: Cplx): number => Math.hypot(a.re, a.im);

const cExp = (z: Cplx): Cplx => {
  const e = Math.exp(Math.max(-8, Math.min(8, z.re)));
  return { re: e * Math.cos(z.im), im: e * Math.sin(z.im) };
};

const cCos = (z: Cplx): Cplx => {
  const ep = cExp({ re: -z.im, im: z.re });
  const em = cExp({ re: z.im, im: -z.re });
  return { re: 0.5 * (ep.re + em.re), im: 0.5 * (ep.im + em.im) };
};

const cSin = (z: Cplx): Cplx => {
  const ep = cExp({ re: -z.im, im: z.re });
  const em = cExp({ re: z.im, im: -z.re });
  return { re: 0.5 * (ep.im - em.im), im: -0.5 * (ep.re - em.re) };
};

function fmtC(z: Cplx, digits = 3): string {
  const r = Math.abs(z.re) < 1e-6 ? 0 : z.re;
  const i = Math.abs(z.im) < 1e-6 ? 0 : z.im;
  if (i === 0) return r.toFixed(digits);
  return `${r.toFixed(digits)} ${i < 0 ? "-" : "+"} ${Math.abs(i).toFixed(digits)}i`;
}

interface LineIntegrandPreset {
  id: string;
  label: string;
  formulaLatex: string;
  analytic: boolean;
  evalFn: (z: Cplx) => Cplx;
  antideriv?: (z: Cplx) => Cplx;
  note: string;
}

const PRESETS: LineIntegrandPreset[] = [
  {
    id: "z2",
    label: "f(z) = z² [Analytic]",
    formulaLatex: "f(z) = z^2, \\quad F(z) = \\frac{z^3}{3}",
    analytic: true,
    evalFn: (z) => cMul(z, z),
    antideriv: (z) => {
      const z3 = cMul(cMul(z, z), z);
      return { re: z3.re / 3, im: z3.im / 3 };
    },
    note: "Analytic entire function: all three routes γ₁, γ₂, γ₃ evaluate identically to (z_B³ − z_A³)/3!",
  },
  {
    id: "expz",
    label: "f(z) = e^z [Analytic]",
    formulaLatex: "f(z) = e^z, \\quad F(z) = e^z",
    analytic: true,
    evalFn: cExp,
    antideriv: cExp,
    note: "Path independence holds identically across every curve between z_A and z_B: result is e^{z_B} − e^{z_A}.",
  },
  {
    id: "cosz",
    label: "f(z) = cos(z) [Analytic]",
    formulaLatex: "f(z) = \\cos z, \\quad F(z) = \\sin z",
    analytic: true,
    evalFn: cCos,
    antideriv: cSin,
    note: "Every smooth deformation connecting z_A to z_B shares the exact antiderivative jump sin(z_B) − sin(z_A).",
  },
  {
    id: "zbar",
    label: "f(z) = z̄ [Non-Analytic]",
    formulaLatex: "f(z) = \\bar{z} = x - iy",
    analytic: false,
    evalFn: (z) => ({ re: z.re, im: -z.im }),
    note: "Non-analytic integrand! Notice γ₁ (straight), γ₂ (parabola), and γ₃ (L-corner) produce three completely different complex integrals!",
  },
  {
    id: "abs2",
    label: "f(z) = |z|² [Non-Analytic]",
    formulaLatex: "f(z) = |z|^2 = x^2 + y^2",
    analytic: false,
    evalFn: (z) => ({ re: z.re * z.re + z.im * z.im, im: 0 }),
    note: "Real-valued non-constant functions cannot be analytic — path integrals depend strongly on the chosen contour.",
  },
];

interface PathStats {
  name: string;
  color: string;
  integral: Cplx;
  length: number;
  maxMod: number;
  mlBound: number;
  points: Cplx[];
}

function integratePath(
  name: string,
  color: string,
  gamma: (t: number) => Cplx,
  f: (z: Cplx) => Cplx,
  nSteps = 180
): PathStats {
  let sumRe = 0;
  let sumIm = 0;
  let length = 0;
  let maxMod = 0;
  const points: Cplx[] = [];
  const dt = 1 / nSteps;

  for (let k = 0; k <= 36; k++) {
    points.push(gamma(k / 36));
  }

  for (let k = 0; k < nSteps; k++) {
    const t0 = k * dt;
    const t1 = (k + 1) * dt;
    const tm = 0.5 * (t0 + t1);
    const z0 = gamma(t0);
    const z1 = gamma(t1);
    const dz = cSub(z1, z0);
    const segLen = cAbs(dz);
    length += segLen;

    const fVal = f(gamma(tm));
    const mod = cAbs(fVal);
    if (mod > maxMod) maxMod = mod;

    const term = cMul(fVal, dz);
    sumRe += term.re;
    sumIm += term.im;
  }

  return {
    name,
    color,
    integral: { re: sumRe, im: sumIm },
    length,
    maxMod,
    mlBound: maxMod * length,
    points,
  };
}

/**
 * Interactive Complex Line Integrals, Path Independence & ML-Inequality Lab (5.2.1).
 * Compares straight, parabolic, and polygonal paths from z_A to z_B for analytic vs.
 * non-analytic integrands alongside live Darboux ML upper bounds.
 */
export function ComplexLineIntegralPathLab() {
  const [presetId, setPresetId] = useState<string>(PRESETS[3].id);
  const [activeEndpoint, setActiveEndpoint] = useState<"A" | "B">("B");
  const [zA, setZA] = useState<Cplx>({ re: -0.8, im: -0.4 });
  const [zB, setZB] = useState<Cplx>({ re: 1.2, im: 1.1 });

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const stats = useMemo(() => {
    const dx = zB.re - zA.re;
    const dy = zB.im - zA.im;
    // Perpendicular unit/scaled vector for parabolic bow
    const bowScale = 0.75;
    const gamma1 = (t: number): Cplx => ({
      re: zA.re + t * dx,
      im: zA.im + t * dy,
    });
    const gamma2 = (t: number): Cplx => ({
      re: zA.re + t * dx - bowScale * 4 * t * (1 - t) * (dy >= 0 ? 0.8 : -0.8),
      im: zA.im + t * dy + bowScale * 4 * t * (1 - t) * 0.9,
    });
    const gamma3 = (t: number): Cplx =>
      t <= 0.5
        ? { re: zA.re + 2 * t * dx, im: zA.im }
        : { re: zB.re, im: zA.im + 2 * (t - 0.5) * dy };

    const p1 = integratePath("γ₁ Straight Segment", "#8D9FCE", gamma1, preset.evalFn);
    const p2 = integratePath("γ₂ Parabolic Arc", "#D35323", gamma2, preset.evalFn);
    const p3 = integratePath("γ₃ Corner L-Path", "#029091", gamma3, preset.evalFn);

    const exact = preset.antideriv
      ? cSub(preset.antideriv(zB), preset.antideriv(zA))
      : null;

    return { paths: [p1, p2, p3], exact };
  }, [preset, zA, zB]);

  const verdictInk = getAdaptiveAccentInk(preset.analytic ? "#029091" : "#B95869");

  return (
    <section
      id="complex-line-integrals-path"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] overflow-hidden"
    >
      {/* Header */}
      <div className="p-5 border-b border-[var(--border-subtle)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
              Complex Path Integration • Lab 5.2.1
            </span>
            <h2 className="font-math-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
              Complex Line Integrals, Path Independence &amp; ML-Inequality Lab
            </h2>
          </div>

          <span
            className="px-2.5 py-1 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs font-tabular-mono font-semibold"
            style={{ color: verdictInk }}
          >
            {preset.analytic ? "Path-Independent (Analytic)" : "Path-Dependent (Non-Analytic)"}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPresetId(p.id)}
              aria-pressed={p.id === presetId}
              className={`px-3 py-1.5 text-xs font-tabular-mono border ${
                p.id === presetId
                  ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-panel-elevated)] text-[var(--text-secondary)]"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <p className="text-xs font-math-serif text-[var(--text-secondary)]">{preset.note}</p>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6 p-5 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-tabular-mono">
            <span className="text-[var(--text-muted)]">Click z-plane to reposition:</span>
            <div className="flex gap-2">
              {(["A", "B"] as const).map((pt) => (
                <button
                  key={pt}
                  type="button"
                  onClick={() => setActiveEndpoint(pt)}
                  aria-pressed={activeEndpoint === pt}
                  className={`px-2.5 py-1 border ${
                    activeEndpoint === pt
                      ? "border-[var(--border-strong)] bg-[var(--bg-panel)] text-[var(--text-primary)] font-semibold"
                      : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-muted)]"
                  }`}
                >
                  Endpoint z_{pt}
                </button>
              ))}
            </div>
          </div>

          <SvgCoordinatePlane2D
            xRange={[-2.2, 2.2]}
            yRange={[-2.2, 2.2]}
            xLabel="Re(z)"
            yLabel="Im(z)"
            height={295}
            ariaLabel="Three complex integration contours from z_A to z_B in the z-plane"
            onSelectPoint={(wx, wy) => {
              const p = { re: Math.round(wx * 10) / 10, im: Math.round(wy * 10) / 10 };
              if (activeEndpoint === "A") setZA(p);
              else setZB(p);
            }}
          >
            {({ toSvgX, toSvgY }) => (
              <g>
                {stats.paths.map((p) => (
                  <polyline
                    key={p.name}
                    fill="none"
                    stroke={p.color}
                    strokeWidth={2.4}
                    points={p.points.map((z) => `${toSvgX(z.re)},${toSvgY(z.im)}`).join(" ")}
                  />
                ))}
                <circle cx={toSvgX(zA.re)} cy={toSvgY(zA.im)} r={5.5} fill="#8D9FCE" stroke="#1E1F22" strokeWidth={1.5} />
                <text x={toSvgX(zA.re) + 7} y={toSvgY(zA.im) - 6} fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-mono)">
                  z_A
                </text>
                <circle cx={toSvgX(zB.re)} cy={toSvgY(zB.im)} r={5.5} fill="var(--math-plot-diff)" stroke="#1E1F22" strokeWidth={1.5} />
                <text x={toSvgX(zB.re) + 7} y={toSvgY(zB.im) - 6} fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-mono)">
                  z_B
                </text>
              </g>
            )}
          </SvgCoordinatePlane2D>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs font-tabular-mono">
            <label className="space-y-1">
              <span className="text-[var(--text-muted)] block">Re(z_A)</span>
              <input
                type="number"
                step="0.2"
                value={zA.re}
                onChange={(e) => setZA((p) => ({ ...p, re: Number(e.target.value) || 0 }))}
                className="w-full px-2 py-1 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[var(--text-muted)] block">Im(z_A)</span>
              <input
                type="number"
                step="0.2"
                value={zA.im}
                onChange={(e) => setZA((p) => ({ ...p, im: Number(e.target.value) || 0 }))}
                className="w-full px-2 py-1 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[var(--text-muted)] block">Re(z_B)</span>
              <input
                type="number"
                step="0.2"
                value={zB.re}
                onChange={(e) => setZB((p) => ({ ...p, re: Number(e.target.value) || 0 }))}
                className="w-full px-2 py-1 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[var(--text-muted)] block">Im(z_B)</span>
              <input
                type="number"
                step="0.2"
                value={zB.im}
                onChange={(e) => setZB((p) => ({ ...p, im: Number(e.target.value) || 0 }))}
                className="w-full px-2 py-1 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
              />
            </label>
          </div>
        </div>

        {/* Right: Path Integral Comparison & ML Bound */}
        <div className="lg:col-span-6 p-5 space-y-4 bg-[var(--bg-panel)]">
          <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto">
            <KaTeXMath
              math={
                stats.exact
                  ? `${preset.formulaLatex} \\implies F(z_B) - F(z_A) = ${fmtC(stats.exact, 4)}`
                  : `${preset.formulaLatex} \\implies \\text{No complex antiderivative } F(z)`
              }
              block
            />
          </div>

          <div className="overflow-x-auto border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
            <table className="w-full text-left border-collapse text-xs font-tabular-mono">
              <thead>
                <tr className="border-b border-[var(--border-strong)] bg-[var(--bg-panel)] text-[var(--text-muted)]">
                  <th scope="col" className="px-2.5 py-2">Path γ</th>
                  <th scope="col" className="px-2.5 py-2">∫_γ f(z) dz</th>
                  <th scope="col" className="px-2.5 py-2">|∫ f dz| ≤ M·L</th>
                </tr>
              </thead>
              <tbody>
                {stats.paths.map((p) => (
                  <tr key={p.name} className="border-b border-[var(--border-subtle)] last:border-b-0">
                    <td
                      className="px-2.5 py-2 font-semibold"
                      style={{ color: getAdaptiveAccentInk(p.color) }}
                    >
                      {p.name}
                    </td>
                    <td className="px-2.5 py-2">{fmtC(p.integral, 3)}</td>
                    <td className="px-2.5 py-2">
                      {cAbs(p.integral).toFixed(3)} ≤ {p.mlBound.toFixed(3)} (L={p.length.toFixed(2)})
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
            <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block mb-1">
              GEOMETRIC INTERPRETATION OF ML-BOUND
            </span>
            Every path satisfies <KaTeXMath math="\left|\int_\gamma f(z)\,dz\right| \le M \cdot L(\gamma)" />.
            Notice that stretching a loop or bow makes <KaTeXMath math="L(\gamma)" /> larger: for analytic integrands,
            all three paths yield the identical value regardless of path length!
          </div>
        </div>
      </div>
    </section>
  );
}
