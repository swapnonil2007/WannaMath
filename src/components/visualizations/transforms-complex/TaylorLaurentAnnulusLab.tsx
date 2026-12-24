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
const cDiv = (a: Cplx, b: Cplx): Cplx => {
  const d = Math.max(1e-12, b.re * b.re + b.im * b.im);
  return { re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d };
};
const cAbs = (a: Cplx): number => Math.hypot(a.re, a.im);

function cPow(z: Cplx, n: number): Cplx {
  if (n === 0) return { re: 1, im: 0 };
  if (n > 0) {
    let out = { re: 1, im: 0 };
    for (let k = 0; k < n; k++) out = cMul(out, z);
    return out;
  }
  const pos = cPow(z, -n);
  return cDiv({ re: 1, im: 0 }, pos);
}

function fmtC(z: Cplx, digits = 4): string {
  if (!Number.isFinite(z.re) || !Number.isFinite(z.im) || cAbs(z) > 1e6) return "Diverges";
  const r = Math.abs(z.re) < 1e-6 ? 0 : z.re;
  const i = Math.abs(z.im) < 1e-6 ? 0 : z.im;
  return `${r.toFixed(digits)} ${i < 0 ? "-" : "+"} ${Math.abs(i).toFixed(digits)}i`;
}

type AnnulusRegion = "inner" | "middle" | "outer";

interface SingularityProto {
  id: string;
  label: string;
  kind: "Removable Singularity" | "Pole of Order 2" | "Essential Singularity";
  formulaLatex: string;
  seriesLatex: string;
  residue: string;
  evalFn: (z: Cplx) => Cplx;
  note: string;
}

const SINGULARITIES: SingularityProto[] = [
  {
    id: "removable",
    label: "sin(z) / z [Removable]",
    kind: "Removable Singularity",
    formulaLatex: "f(z) = \\frac{\\sin z}{z}",
    seriesLatex: "1 - \\frac{z^2}{3!} + \\frac{z^4}{5!} - \\cdots \\quad (b_n = 0\\;\\forall n\\ge 1)",
    residue: "0",
    evalFn: (z) => {
      const r = cAbs(z);
      if (r < 1e-5) return { re: 1, im: 0 };
      const ep = { re: Math.exp(-z.im) * Math.cos(z.re), im: Math.exp(-z.im) * Math.sin(z.re) };
      const em = { re: Math.exp(z.im) * Math.cos(-z.re), im: Math.exp(z.im) * Math.sin(-z.re) };
      const sinz: Cplx = { re: 0.5 * (ep.im - em.im), im: -0.5 * (ep.re - em.re) };
      return cDiv(sinz, z);
    },
    note: "Zero negative-power terms! f(z) approaches 1 smoothly from every direction around z₀ = 0.",
  },
  {
    id: "pole2",
    label: "e^z / z² [Pole of Order 2]",
    kind: "Pole of Order 2",
    formulaLatex: "f(z) = \\frac{e^z}{z^2}",
    seriesLatex: "\\frac{1}{z^2} + \\frac{1}{z} + \\frac{1}{2!} + \\frac{z}{3!} + \\cdots",
    residue: "a₋₁ = 1",
    evalFn: (z) => {
      const ez = { re: Math.exp(z.re) * Math.cos(z.im), im: Math.exp(z.re) * Math.sin(z.im) };
      return cDiv(ez, cMul(z, z));
    },
    note: "Finite principal part (2 terms up to z⁻²): |f(z)| → +∞ along every ray as r → 0⁺.",
  },
  {
    id: "essential",
    label: "e^(1/z) [Essential]",
    kind: "Essential Singularity",
    formulaLatex: "f(z) = e^{1/z}",
    seriesLatex: "1 + \\frac{1}{z} + \\frac{1}{2!\\,z^2} + \\frac{1}{3!\\,z^3} + \\cdots \\quad (\\infty\\text{ principal terms})",
    residue: "a₋₁ = 1",
    evalFn: (z) => {
      const inv = cDiv({ re: 1, im: 0 }, z);
      const clampedRe = Math.max(-20, Math.min(20, inv.re));
      const mag = Math.exp(clampedRe);
      return { re: mag * Math.cos(inv.im), im: mag * Math.sin(inv.im) };
    },
    note: "Infinitely many negative powers! Along θ = 0° magnitude explodes as e^(1/r); along θ = 180° it drops to 0; along θ = ±90° it oscillates forever on |w| = 1!",
  },
];

/**
 * Interactive Complex Taylor Disks, Multi-Region Laurent Annuli & Singularity Classifier Lab (5.2.3).
 * Inspects rational expansions across concentric convergence regions and tests removable vs.
 * pole vs. essential singularity behavior around z₀ = 0.
 */
export function TaylorLaurentAnnulusLab() {
  const [tab, setTab] = useState<"annulus" | "singularity">("annulus");
  const [region, setRegion] = useState<AnnulusRegion>("middle");
  const [orderN, setOrderN] = useState<number>(6);
  const [probeZ, setProbeZ] = useState<Cplx>({ re: 1.15, im: 0.75 });

  const [singId, setSingId] = useState<string>(SINGULARITIES[2].id);
  const [singR, setSingR] = useState<number>(0.35);
  const [singDeg, setSingDeg] = useState<number>(0);

  const singProto = SINGULARITIES.find((s) => s.id === singId) ?? SINGULARITIES[0];

  // f(z) = 1 / ((z - 1)(z - 2)) around z0 = 0
  const annulusCalc = useMemo(() => {
    const r = cAbs(probeZ);
    const exact = cDiv(
      { re: 1, im: 0 },
      cMul(cSub(probeZ, { re: 1, im: 0 }), cSub(probeZ, { re: 2, im: 0 }))
    );

    let approx: Cplx = { re: 0, im: 0 };
    if (region === "inner") {
      for (let n = 0; n <= orderN; n++) {
        const coeff = 1 - Math.pow(0.5, n + 1);
        const zn = cPow(probeZ, n);
        approx = cAdd(approx, { re: coeff * zn.re, im: coeff * zn.im });
      }
    } else if (region === "middle") {
      for (let n = 0; n <= orderN; n++) {
        const cPos = -Math.pow(0.5, n + 1);
        const zn = cPow(probeZ, n);
        approx = cAdd(approx, { re: cPos * zn.re, im: cPos * zn.im });
      }
      for (let n = 1; n <= orderN; n++) {
        const zNeg = cPow(probeZ, -n);
        approx = cAdd(approx, { re: -zNeg.re, im: -zNeg.im });
      }
    } else {
      for (let n = 1; n <= orderN; n++) {
        const coeff = Math.pow(2, n - 1) - 1;
        const zNeg = cPow(probeZ, -n);
        approx = cAdd(approx, { re: coeff * zNeg.re, im: coeff * zNeg.im });
      }
    }

    const inside =
      region === "inner" ? r < 1.0 : region === "middle" ? r > 1.0 && r < 2.0 : r > 2.0;

    return {
      r,
      exact,
      approx,
      err: cAbs(cSub(exact, approx)),
      inside,
    };
  }, [orderN, probeZ, region]);

  const singMetrics = useMemo(() => {
    const th = (singDeg * Math.PI) / 180;
    const zProbe: Cplx = { re: singR * Math.cos(th), im: singR * Math.sin(th) };
    const val = singProto.evalFn(zProbe);

    // Sample |f(r e^{i phi})| across phi in [0, 2pi)
    const samples = Array.from({ length: 73 }, (_, i) => {
      const phi = (i / 72) * 2 * Math.PI;
      const w = singProto.evalFn({ re: singR * Math.cos(phi), im: singR * Math.sin(phi) });
      const logMod = Math.log10(Math.max(1e-4, Math.min(1e4, cAbs(w))));
      return { deg: (i / 72) * 360, logMod, mag: cAbs(w) };
    });

    return { zProbe, val, mag: cAbs(val), samples };
  }, [singDeg, singProto, singR]);

  return (
    <section
      id="taylor-laurent-annulus"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] overflow-hidden"
    >
      {/* Header */}
      <div className="p-5 border-b border-[var(--border-subtle)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
              Power Series &amp; Singularities • Lab 5.2.3
            </span>
            <h2 className="font-math-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
              Taylor Disks, Multi-Region Laurent Annuli &amp; Singularity Classifier
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ["annulus", "1. Taylor Disk vs. Laurent Annuli"],
                ["singularity", "2. Isolated Singularities at z₀ = 0"],
              ] as const
            ).map(([t, label]) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                aria-pressed={tab === t}
                className={`px-3 py-1.5 text-xs font-tabular-mono border ${
                  tab === t
                    ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {tab === "annulus" ? (
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["inner", "Region I: |z| < 1 (Taylor Disk)", { re: 0.45, im: 0.3 }],
                ["middle", "Region II: 1 < |z| < 2 (Laurent Annulus)", { re: 1.15, im: 0.75 }],
                ["outer", "Region III: |z| > 2 (Outer Laurent)", { re: 2.0, im: 1.4 }],
              ] as const
            ).map(([reg, lbl, defPt]) => (
              <button
                key={reg}
                type="button"
                onClick={() => {
                  setRegion(reg);
                  setProbeZ(defPt);
                }}
                aria-pressed={region === reg}
                className={`px-3 py-1.5 text-xs font-tabular-mono border ${
                  region === reg
                    ? "border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-[var(--math-ink-z)] font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-panel-elevated)] text-[var(--text-secondary)]"
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              {SINGULARITIES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSingId(s.id)}
                  aria-pressed={s.id === singId}
                  className={`px-3 py-1.5 text-xs font-tabular-mono border ${
                    s.id === singId
                      ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                      : "border-[var(--border-subtle)] bg-[var(--bg-panel-elevated)] text-[var(--text-secondary)]"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <p className="text-xs font-math-serif text-[var(--text-secondary)]">{singProto.note}</p>
          </div>
        )}
      </div>

      {tab === "annulus" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 p-5 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-4">
            <div className="flex justify-between text-xs font-tabular-mono">
              <span className="text-[var(--text-muted)]">Click z-plane to test series convergence at z</span>
              <span
                className="font-semibold"
                style={{
                  color: getAdaptiveAccentInk(annulusCalc.inside ? "#029091" : "#B95869"),
                }}
              >
                |z| = {annulusCalc.r.toFixed(3)} ({annulusCalc.inside ? "CONVERGES" : "DIVERGES"})
              </span>
            </div>

            <SvgCoordinatePlane2D
              xRange={[-2.8, 2.8]}
              yRange={[-2.8, 2.8]}
              xLabel="Re(z)"
              yLabel="Im(z)"
              height={295}
              ariaLabel="Concentric convergence rings around z0 = 0 for 1/((z-1)(z-2)) with poles at 1 and 2"
              onSelectPoint={(wx, wy) =>
                setProbeZ({ re: Math.round(wx * 20) / 20, im: Math.round(wy * 20) / 20 })
              }
            >
              {({ toSvgX, toSvgY }) => {
                const r1 = Math.abs(toSvgX(1) - toSvgX(0));
                const r2 = Math.abs(toSvgX(2) - toSvgX(0));
                const rOuter = Math.abs(toSvgX(3.8) - toSvgX(0));
                return (
                  <g>
                    {region === "outer" && (
                      <circle
                        cx={toSvgX(0)}
                        cy={toSvgY(0)}
                        r={rOuter}
                        fill="#029091"
                        fillOpacity={0.1}
                      />
                    )}
                    {region === "outer" && (
                      <circle
                        cx={toSvgX(0)}
                        cy={toSvgY(0)}
                        r={r2}
                        fill="var(--bg-canvas)"
                      />
                    )}
                    {region === "middle" && (
                      <circle
                        cx={toSvgX(0)}
                        cy={toSvgY(0)}
                        r={r2}
                        fill="#029091"
                        fillOpacity={0.14}
                      />
                    )}
                    {region === "middle" && (
                      <circle
                        cx={toSvgX(0)}
                        cy={toSvgY(0)}
                        r={r1}
                        fill="var(--bg-canvas)"
                      />
                    )}
                    {region === "inner" && (
                      <circle
                        cx={toSvgX(0)}
                        cy={toSvgY(0)}
                        r={r1}
                        fill="#029091"
                        fillOpacity={0.16}
                      />
                    )}

                    {/* Boundary circles |z|=1, |z|=2 */}
                    <circle cx={toSvgX(0)} cy={toSvgY(0)} r={r1} fill="none" stroke="#8D9FCE" strokeWidth={1.6} strokeDasharray="4 3" />
                    <circle cx={toSvgX(0)} cy={toSvgY(0)} r={r2} fill="none" stroke="#D35323" strokeWidth={1.6} strokeDasharray="4 3" />

                    {/* Poles at z=1, z=2 */}
                    {[1, 2].map((pole) => (
                      <g key={pole}>
                        <line x1={toSvgX(pole) - 5} y1={toSvgY(0) - 5} x2={toSvgX(pole) + 5} y2={toSvgY(0) + 5} stroke="#B95869" strokeWidth={2.2} />
                        <line x1={toSvgX(pole) - 5} y1={toSvgY(0) + 5} x2={toSvgX(pole) + 5} y2={toSvgY(0) - 5} stroke="#B95869" strokeWidth={2.2} />
                      </g>
                    ))}

                    {/* Probe point z */}
                    <circle cx={toSvgX(probeZ.re)} cy={toSvgY(probeZ.im)} r={5.5} fill="var(--math-plot-diff)" stroke="#1E1F22" strokeWidth={1.5} />
                  </g>
                );
              }}
            </SvgCoordinatePlane2D>

            <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-1.5">
              <div className="flex justify-between text-xs font-tabular-mono">
                <label htmlFor="laurent-order-n">Truncation Order N</label>
                <span>N = {orderN}</span>
              </div>
              <input
                id="laurent-order-n"
                type="range"
                min={1}
                max={16}
                step={1}
                value={orderN}
                onChange={(e) => setOrderN(Number(e.target.value))}
                className="w-full accent-[#029091]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 p-5 space-y-4 bg-[var(--bg-panel)]">
            <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto space-y-2">
              <KaTeXMath math="f(z) = \frac{1}{(z-1)(z-2)} = \frac{1}{z-2} - \frac{1}{z-1}" block />
              <KaTeXMath
                math={
                  region === "inner"
                    ? "f(z) = \\sum_{n=0}^{\\infty}\\left(1 - \\frac{1}{2^{n+1}}\\right)z^n \\quad (|z| < 1)"
                    : region === "middle"
                      ? "f(z) = -\\sum_{n=1}^{\\infty}\\frac{1}{z^n} - \\frac{1}{2}\\sum_{n=0}^{\\infty}\\left(\\frac{z}{2}\\right)^n \\quad (1 < |z| < 2)"
                      : "f(z) = \\sum_{n=1}^{\\infty}\\frac{2^{n-1} - 1}{z^n} \\quad (|z| > 2)"
                }
                block
              />
            </div>

            <div className="grid grid-cols-1 gap-3 font-tabular-mono text-xs">
              <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                <span className="text-[var(--text-muted)] block">Exact f(z) at z = {fmtC(probeZ, 2)}</span>
                <span className="text-sm font-semibold text-[var(--math-ink-x)]">{fmtC(annulusCalc.exact)}</span>
              </div>
              <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                <span className="text-[var(--text-muted)] block">Partial Sum S_{orderN}(z)</span>
                <span className="text-sm font-semibold text-[var(--math-ink-z)]">{fmtC(annulusCalc.approx)}</span>
              </div>
              <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                <span className="text-[var(--text-muted)] block">Truncation Error |f(z) − S_N(z)|</span>
                <span
                  className="text-sm font-semibold"
                  style={{ color: getAdaptiveAccentInk(annulusCalc.inside ? "#029091" : "#B95869") }}
                >
                  {annulusCalc.err > 1e6 ? "Diverges rapidly!" : annulusCalc.err.toExponential(3)}
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 p-5 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-4">
            <div className="flex justify-between text-xs font-tabular-mono">
              <span className="text-[var(--text-muted)]">log₁₀|f(r e^(iφ))| across Approach Angles φ</span>
              <span className="font-semibold text-[var(--math-ink-sweep)]">
                |f({singR.toFixed(2)} e^(i{singDeg}°))| = {singMetrics.mag > 1e5 ? singMetrics.mag.toExponential(2) : singMetrics.mag.toFixed(3)}
              </span>
            </div>

            <SvgCoordinatePlane2D
              xRange={[0, 360]}
              yRange={[-4, 4]}
              xLabel="φ (deg)"
              yLabel="log₁₀|f|"
              height={285}
              ariaLabel="Logarithmic modulus of f(z) around circle |z| = r across all approach angles"
            >
              {({ toSvgX, toSvgY }) => {
                const pts = singMetrics.samples
                  .map((s) => `${toSvgX(s.deg)},${toSvgY(s.logMod)}`)
                  .join(" ");
                const activeSample =
                  singMetrics.samples.find((s) => Math.abs(s.deg - singDeg) < 6) ??
                  singMetrics.samples[0];
                return (
                  <g>
                    <polyline fill="none" stroke="#D5658B" strokeWidth={2.4} points={pts} />
                    <circle
                      cx={toSvgX(singDeg)}
                      cy={toSvgY(activeSample.logMod)}
                      r={5}
                      fill="var(--math-plot-diff)"
                      stroke="#1E1F22"
                      strokeWidth={1.5}
                    />
                  </g>
                );
              }}
            </SvgCoordinatePlane2D>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
              <div>
                <div className="flex justify-between text-xs font-tabular-mono mb-1">
                  <label htmlFor="sing-r">Approach Radius r</label>
                  <span>{singR.toFixed(2)}</span>
                </div>
                <input
                  id="sing-r"
                  type="range"
                  min={0.08}
                  max={1.0}
                  step={0.02}
                  value={singR}
                  onChange={(e) => setSingR(Number(e.target.value))}
                  className="w-full accent-[#D5658B]"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-tabular-mono mb-1">
                  <label htmlFor="sing-deg">Ray Angle φ</label>
                  <span>{singDeg}°</span>
                </div>
                <input
                  id="sing-deg"
                  type="range"
                  min={0}
                  max={360}
                  step={5}
                  value={singDeg}
                  onChange={(e) => setSingDeg(Number(e.target.value))}
                  className="w-full accent-[#D35323]"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 p-5 space-y-4 bg-[var(--bg-panel)]">
            <div className="p-4 border border-[var(--border-strong)] bg-[var(--bg-canvas)] space-y-2.5">
              <div className="flex justify-between text-xs font-tabular-mono">
                <span className="uppercase tracking-wider text-[var(--math-ink-lower)] font-semibold">
                  {singProto.kind}
                </span>
                <span className="text-[var(--math-ink-z)] font-semibold">
                  Residue: {singProto.residue}
                </span>
              </div>
              <div className="overflow-x-auto space-y-2">
                <KaTeXMath math={singProto.formulaLatex} block />
                <KaTeXMath math={singProto.seriesLatex} block />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
