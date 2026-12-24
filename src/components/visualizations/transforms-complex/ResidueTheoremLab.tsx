"use client";

import React, { useMemo, useState } from "react";
import * as THREE from "three";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import {
  ThreeOrbitViewport,
  SvgCoordinatePlane2D,
  createParametricSurfaceMesh,
  mathToThreeVec3,
} from "@/components/visualizations/primitives";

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
  const d = Math.max(1e-8, b.re * b.re + b.im * b.im);
  return { re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d };
};
const cExp = (z: Cplx): Cplx => {
  const e = Math.exp(Math.max(-8, Math.min(8, z.re)));
  return { re: e * Math.cos(z.im), im: e * Math.sin(z.im) };
};

interface PoleSpec {
  z: Cplx;
  order: number;
  residue: Cplx;
  label: string;
}

interface ResiduePreset {
  id: string;
  label: string;
  integralTypeBadge?: string;
  formulaLatex: string;
  realIntegralLatex: string;
  poles: PoleSpec[];
  evalFn: (z: Cplx) => Cplx;
  defaultCenter: [number, number];
  defaultRadius: number;
  defaultUhp?: boolean;
  note: string;
}

const PRESETS: ResiduePreset[] = [
  {
    id: "lorentzian",
    label: "1 / (z² + 1)",
    formulaLatex: "f(z) = \\frac{1}{z^2 + 1}",
    realIntegralLatex: "\\int_{-\\infty}^{\\infty} \\frac{dx}{x^2+1} = 2\\pi i \\cdot \\frac{1}{2i} = \\pi",
    poles: [
      { z: { re: 0, im: 1 }, order: 1, residue: { re: 0, im: -0.5 }, label: "+i" },
      { z: { re: 0, im: -1 }, order: 1, residue: { re: 0, im: 0.5 }, label: "−i" },
    ],
    evalFn: (z) => cDiv({ re: 1, im: 0 }, cAdd(cMul(z, z), { re: 1, im: 0 })),
    defaultCenter: [0, 1.0],
    defaultRadius: 0.85,
    note: "Classic real-axis UHP closure: enclosing z = +i contributes 2πi(−i/2) = π.",
  },
  {
    id: "quartic",
    label: "1 / ((z²+0.6²)(z²+1.6²))",
    formulaLatex: "f(z) = \\frac{1}{(z^2 + 0.36)(z^2 + 2.56)}",
    realIntegralLatex: "\\int_{-\\infty}^{\\infty} \\frac{dx}{(x^2+a^2)(x^2+b^2)} = \\frac{\\pi}{ab(a+b)}",
    poles: [
      { z: { re: 0, im: 0.6 }, order: 1, residue: { re: 0, im: -1 / (2 * 0.6 * (2.56 - 0.36)) }, label: "+0.6i" },
      { z: { re: 0, im: 1.6 }, order: 1, residue: { re: 0, im: -1 / (2 * 1.6 * (0.36 - 2.56)) }, label: "+1.6i" },
      { z: { re: 0, im: -0.6 }, order: 1, residue: { re: 0, im: 1 / (2 * 0.6 * (2.56 - 0.36)) }, label: "−0.6i" },
      { z: { re: 0, im: -1.6 }, order: 1, residue: { re: 0, im: 1 / (2 * 1.6 * (0.36 - 2.56)) }, label: "−1.6i" },
    ],
    evalFn: (z) => {
      const z2 = cMul(z, z);
      return cDiv({ re: 1, im: 0 }, cMul(cAdd(z2, { re: 0.36, im: 0 }), cAdd(z2, { re: 2.56, im: 0 })));
    },
    defaultCenter: [0, 1.1],
    defaultRadius: 1.0,
    note: "Four pole chimneys aligned on the imaginary axis; selectively enclose +0.6i or both upper poles.",
  },
  {
    id: "double-pole",
    label: "z / (z − 0.8)² + 0.5/(z + 0.9)",
    formulaLatex: "f(z) = \\frac{z}{(z - 0.8)^2} + \\frac{0.5}{z + 0.9}",
    realIntegralLatex: "\\operatorname{Res}\\!\\left(\\frac{z}{(z-z_0)^2}, z_0\\right) = \\left.\\frac{d}{dz}(z)\\right|_{z_0} = 1",
    poles: [
      { z: { re: 0.8, im: 0 }, order: 2, residue: { re: 1, im: 0 }, label: "0.8 (Order 2)" },
      { z: { re: -0.9, im: 0 }, order: 1, residue: { re: 0.5, im: 0 }, label: "−0.9 (Simple)" },
    ],
    evalFn: (z) => {
      const dz1 = cSub(z, { re: 0.8, im: 0 });
      const term1 = cDiv(z, cMul(dz1, dz1));
      const term2 = cDiv({ re: 0.5, im: 0 }, cAdd(z, { re: 0.9, im: 0 }));
      return cAdd(term1, term2);
    },
    defaultCenter: [0.6, 0],
    defaultRadius: 0.8,
    note: "Contrast an order-2 pole tower (whose residue uses derivative d/dz) against a simple pole.",
  },
  {
    id: "trig-unit-circle",
    label: "Unit Circle: ∫ dθ/(5+4cosθ)",
    integralTypeBadge: "Type I • Unit Circle |z| = 1",
    formulaLatex: "\\frac{d\\theta}{5 + 4\\cos\\theta} = \\frac{dz}{i(2z^2 + 5z + 2)} = \\frac{dz}{i(2z+1)(z+2)}",
    realIntegralLatex: "\\int_0^{2\\pi} \\frac{d\\theta}{5 + 4\\cos\\theta} = 2\\pi i\\,\\operatorname{Res}\\!\\left(f, -\\tfrac{1}{2}\\right) = \\frac{2\\pi}{3}",
    poles: [
      { z: { re: -0.5, im: 0 }, order: 1, residue: { re: 0, im: -1 / 3 }, label: "−0.5 (inside |z|=1)" },
      { z: { re: -2.0, im: 0 }, order: 1, residue: { re: 0, im: 1 / 3 }, label: "−2.0 (outside |z|=1)" },
    ],
    evalFn: (z) => {
      const z2 = cMul(z, z);
      const poly = cAdd(
        cAdd(cMul({ re: 2, im: 0 }, z2), cMul({ re: 5, im: 0 }, z)),
        { re: 2, im: 0 }
      );
      return cDiv({ re: 1, im: 0 }, cMul({ re: 0, im: 1 }, poly));
    },
    defaultCenter: [0, 0],
    defaultRadius: 1.0,
    defaultUhp: false,
    note: "Type I Unit-Circle Trigonometric Substitution (z = e^{iθ}): |z| = 1 encloses only z₁ = −0.5, evaluating ∫₀^{2π} dθ/(5+4cosθ) = 2π/3.",
  },
  {
    id: "fourier-jordan",
    label: "Jordan: ∫ cos(x)/(x²+1) dx",
    integralTypeBadge: "Type III • Jordan's Lemma (UHP)",
    formulaLatex: "f(z) = \\frac{e^{iz}}{z^2 + 1}, \\qquad \\cos x = \\operatorname{Re}\\!\\left(e^{ix}\\right)",
    realIntegralLatex: "\\int_{-\\infty}^{\\infty} \\frac{\\cos x}{x^2 + 1}\\,dx = \\operatorname{Re}\\!\\left(2\\pi i\\,\\frac{e^{-1}}{2i}\\right) = \\frac{\\pi}{e}",
    poles: [
      { z: { re: 0, im: 1 }, order: 1, residue: { re: 0, im: -Math.exp(-1) / 2 }, label: "+i (UHP)" },
      { z: { re: 0, im: -1 }, order: 1, residue: { re: 0, im: Math.exp(1) / 2 }, label: "−i (LHP)" },
    ],
    evalFn: (z) => {
      const iz: Cplx = { re: -z.im, im: z.re };
      return cDiv(cExp(iz), cAdd(cMul(z, z), { re: 1, im: 0 }));
    },
    defaultCenter: [0, 1.0],
    defaultRadius: 0.85,
    defaultUhp: true,
    note: "Type III Jordan's Lemma Fourier Integral: e^{iz} decays exponentially in the upper half-plane (Im z > 0), enclosing +i to give π/e.",
  },
];

function fmt(n: number, digits = 3): string {
  const clean = Math.abs(n) < 1e-6 ? 0 : n;
  return clean.toFixed(digits);
}

/**
 * 3D Complex Modulus Pole Surface |f(z)| & Residue Summation Lab (5.2.4).
 * Visualizes pole chimneys in 3D alongside a 2D clickable contour summing 2πi Σ Res(f, z_k).
 */
export function ResidueTheoremLab() {
  const [presetId, setPresetId] = useState<string>(PRESETS[0].id);
  const [center, setCenter] = useState<[number, number]>(PRESETS[0].defaultCenter);
  const [radius, setRadius] = useState<number>(PRESETS[0].defaultRadius);
  const [uhpMode, setUhpMode] = useState<boolean>(Boolean(PRESETS[0].defaultUhp));

  const preset = useMemo(
    () => PRESETS.find((p) => p.id === presetId) ?? PRESETS[0],
    [presetId]
  );

  const evalContour = useMemo(() => {
    const insidePoles = preset.poles.map((p) => {
      const enclosed = uhpMode
        ? p.z.im > 0 && Math.hypot(p.z.re, p.z.im) < 2.2
        : Math.hypot(p.z.re - center[0], p.z.im - center[1]) < radius;
      return { ...p, enclosed };
    });

    const sumRes = insidePoles.reduce<Cplx>(
      (acc, p) => (p.enclosed ? cAdd(acc, p.residue) : acc),
      { re: 0, im: 0 }
    );
    const integralExact = cMul({ re: 0, im: 2 * Math.PI }, sumRes);

    return { insidePoles, sumRes, integralExact };
  }, [preset, center, radius, uhpMode]);

  const applyPreset = (p: ResiduePreset) => {
    setPresetId(p.id);
    setCenter(p.defaultCenter);
    setRadius(p.defaultRadius);
    setUhpMode(Boolean(p.defaultUhp));
  };

  const isUnitCircle =
    !uhpMode && Math.abs(center[0]) < 1e-6 && Math.abs(center[1]) < 1e-6 && Math.abs(radius - 1.0) < 1e-6;

  return (
    <div className="space-y-5">
      {/* Control Header */}
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--math-ink-upper)]">
              3D Pole Landscape |f(z)| & Residue Summing Lab
            </p>
            <p className="mt-1 font-serif text-sm text-[var(--text-secondary)]">{preset.note}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={presetId === p.id}
                onClick={() => applyPreset(p)}
                className={`rounded-lg border px-3 py-1.5 font-sans text-xs font-medium transition-colors ${
                  presetId === p.id
                    ? "border-[#B95869] bg-[#B95869]/15 text-[var(--text-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)] hover:border-[#B95869]/60 hover:text-[var(--text-primary)]"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
            <span className="font-sans text-xs font-semibold text-[var(--math-ink-z)]">Contour Mode</span>
            <div className="mt-2 grid grid-cols-3 gap-1.5 font-sans text-xs">
              <button
                type="button"
                aria-pressed={!uhpMode && !isUnitCircle}
                onClick={() => setUhpMode(false)}
                className={`rounded border px-1.5 py-1 ${
                  !uhpMode && !isUnitCircle
                    ? "border-[#029091] bg-[#029091]/20 text-[var(--text-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-muted)]"
                }`}
              >
                Circle C
              </button>
              <button
                type="button"
                aria-pressed={isUnitCircle}
                onClick={() => {
                  setUhpMode(false);
                  setCenter([0, 0]);
                  setRadius(1.0);
                }}
                className={`rounded border px-1.5 py-1 ${
                  isUnitCircle
                    ? "border-[#8D9FCE] bg-[#8D9FCE]/20 text-[var(--text-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-muted)]"
                }`}
              >
                Unit |z|=1
              </button>
              <button
                type="button"
                aria-pressed={uhpMode}
                onClick={() => setUhpMode(true)}
                className={`rounded border px-1.5 py-1 ${
                  uhpMode
                    ? "border-[#D35323] bg-[#D35323]/20 text-[var(--math-ink-diff)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-muted)]"
                }`}
              >
                UHP Arc
              </button>
            </div>
          </div>

          <label className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
            <div className="flex justify-between font-mono text-xs text-[var(--math-ink-diff)]">
              <span>Circle Radius R</span>
              <span>{uhpMode ? "2.20 (UHP)" : fmt(radius, 2)}</span>
            </div>
            <input
              type="range"
              min={0.35}
              max={2.1}
              step={0.05}
              disabled={uhpMode}
              value={radius}
              onChange={(e) => setRadius(parseFloat(e.target.value))}
              className="mt-2 w-full accent-[var(--math-plot-diff)] disabled:opacity-40"
            />
          </label>

          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 font-mono text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-sans font-semibold text-[var(--math-ink-lower)]">Active Equation</span>
              {preset.integralTypeBadge && (
                <span className="font-mono text-[10px] text-[var(--math-ink-x)]">{preset.integralTypeBadge}</span>
              )}
            </div>
            <div className="mt-1 overflow-x-auto text-[var(--text-primary)]">
              <KaTeXMath math={preset.formulaLatex} />
            </div>
          </div>
        </div>
      </div>

      {/* Synchronized 3D Surface + 2D Contour Map */}
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-sans text-sm font-semibold text-[var(--text-primary)]">
                3D Modulus Surface <KaTeXMath math="z = |f(x + iy)|" />
              </h3>
              <p className="font-sans text-xs text-[var(--text-muted)]">
                Poles erupt upward as infinite towers inside the elevated contour loop <KaTeXMath math="C" />.
              </p>
            </div>
          </div>

          <ThreeOrbitViewport
            heightClassName="h-[360px]"
            cameraPosition={[4.6, 3.8, 4.6]}
            cameraTarget={[0, 0.7, 0]}
            titleBadge="|f(z)| Pole Chimneys"
            sceneDeps={[preset, center, radius, uhpMode]}
            onBuildScene={(group) => {
              const surf = createParametricSurfaceMesh(
                (x, y) => {
                  const val = preset.evalFn({ re: x, im: y });
                  const mag = Math.min(2.8, Math.hypot(val.re, val.im) * 0.75);
                  return [x, y, mag];
                },
                [-2.2, 2.2],
                [-2.2, 2.2],
                44,
                44,
                {
                  color: 0x029091,
                  opacity: 0.72,
                  wireframeColor: 0xfbeaa4,
                  wireframeOpacity: 0.2,
                  showWireframe: true,
                }
              );
              group.add(surf);

              // Elevated Contour ring hovering at height 0.9
              const ringPts: THREE.Vector3[] = [];
              const N = 96;
              if (uhpMode) {
                for (let i = 0; i <= N; i++) {
                  const th = (i / N) * Math.PI;
                  ringPts.push(mathToThreeVec3(2.2 * Math.cos(th), 2.2 * Math.sin(th), 0.55));
                }
                ringPts.push(mathToThreeVec3(-2.2, 0, 0.55));
                ringPts.push(mathToThreeVec3(2.2, 0, 0.55));
              } else {
                for (let i = 0; i <= N; i++) {
                  const th = (i / N) * Math.PI * 2;
                  ringPts.push(
                    mathToThreeVec3(
                      center[0] + radius * Math.cos(th),
                      center[1] + radius * Math.sin(th),
                      0.55
                    )
                  );
                }
              }
              group.add(
                new THREE.Line(
                  new THREE.BufferGeometry().setFromPoints(ringPts),
                  new THREE.LineBasicMaterial({ color: 0xd35323 })
                )
              );
            }}
            footerSlot={
              <div className="flex justify-between font-mono text-xs text-[var(--text-muted)]">
                <span className="text-[var(--math-ink-sweep)]">Hovering Ring: Contour C</span>
                <span className="text-[var(--math-ink-diff)]">Height clamped at 2.8 for clarity</span>
              </div>
            }
          />
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-sans text-sm font-semibold text-[var(--text-primary)]">
                2D Pole Encloser <KaTeXMath math="\mathbb{C}" />
              </h3>
              <p className="font-sans text-xs text-[var(--text-muted)]">
                Click anywhere in 2D circle mode to capture different pole combinations.
              </p>
            </div>
          </div>

          <SvgCoordinatePlane2D
            xRange={[-2.5, 2.5]}
            yRange={[-2.5, 2.5]}
            width={480}
            height={360}
            xLabel="Re z"
            yLabel="Im z"
            ariaLabel="2D Residue Contour Map"
            onSelectPoint={(x, y) => {
              if (!uhpMode) setCenter([Math.round(x * 10) / 10, Math.round(y * 10) / 10]);
            }}
          >
            {({ toSvgX, toSvgY }) => {
              const loopPts: Array<[number, number]> = [];
              if (uhpMode) {
                for (let i = 0; i <= 48; i++) {
                  const th = (i / 48) * Math.PI;
                  loopPts.push([2.2 * Math.cos(th), 2.2 * Math.sin(th)]);
                }
                loopPts.push([-2.2, 0], [2.2, 0]);
              } else {
                for (let i = 0; i <= 64; i++) {
                  const th = (i / 64) * Math.PI * 2;
                  loopPts.push([center[0] + radius * Math.cos(th), center[1] + radius * Math.sin(th)]);
                }
              }
              const pathD = loopPts
                .map(([x, y], i) => `${i === 0 ? "M" : "L"}${toSvgX(x).toFixed(1)},${toSvgY(y).toFixed(1)}`)
                .join(" ");

              return (
                <g>
                  <path d={pathD} fill="#D35323" fillOpacity={0.14} stroke="#D35323" strokeWidth={2.4} />
                  {evalContour.insidePoles.map((p, idx) => {
                    const px = toSvgX(p.z.re);
                    const py = toSvgY(p.z.im);
                    return (
                      <g key={idx}>
                        <circle
                          cx={px}
                          cy={py}
                          r={8}
                          fill={p.enclosed ? "#B95869" : "none"}
                          fillOpacity={0.25}
                          stroke={p.enclosed ? "var(--math-plot-diff)" : "var(--text-muted)"}
                          strokeWidth={1.3}
                        />
                        <line x1={px - 6} y1={py - 6} x2={px + 6} y2={py + 6} stroke={p.enclosed ? "#D35323" : "var(--text-muted)"} strokeWidth={2.6} />
                        <line x1={px - 6} y1={py + 6} x2={px + 6} y2={py - 6} stroke={p.enclosed ? "#D35323" : "var(--text-muted)"} strokeWidth={2.6} />
                        <text x={px + 10} y={py - 6} fill={p.enclosed ? "var(--math-plot-diff)" : "var(--text-muted)"} fontSize="11" fontFamily="monospace">
                          {p.label}
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            }}
          </SvgCoordinatePlane2D>
        </div>
      </div>

      {/* Residue Sum & Real Improper Integral Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4 font-mono text-xs tabular-nums">
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--math-ink-upper)]">
            Per-Pole Laurent Residues
          </p>
          <div className="mt-2 space-y-1.5">
            {evalContour.insidePoles.map((p, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1"
              >
                <span className={p.enclosed ? "text-[var(--math-ink-diff)]" : "text-[var(--text-muted)]"}>{p.label}</span>
                <span className={p.enclosed ? "text-[var(--math-ink-y)]" : "text-[var(--text-muted)]"}>
                  Res = {fmt(p.residue.re, 3)} {p.residue.im >= 0 ? "+" : "−"} {fmt(Math.abs(p.residue.im), 3)}i
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4 font-mono text-xs tabular-nums text-[var(--text-secondary)]">
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--math-ink-z)]">
            Residue Theorem Total
          </p>
          <div className="mt-2.5 space-y-1.5">
            <div>
              Σ Enclosed Residues ={" "}
              <span className="text-[var(--math-ink-x)]">
                {fmt(evalContour.sumRes.re, 3)} {evalContour.sumRes.im >= 0 ? "+" : "−"}{" "}
                {fmt(Math.abs(evalContour.sumRes.im), 3)}i
              </span>
            </div>
            <div className="pt-1 text-sm font-semibold text-[var(--math-ink-diff)]">
              ∮_C f(z) dz = {fmt(evalContour.integralExact.re, 4)}{" "}
              {evalContour.integralExact.im >= 0 ? "+" : "−"} {fmt(Math.abs(evalContour.integralExact.im), 4)}i
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4">
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--math-ink-grid)]">
            Improper Real Integral Application
          </p>
          <div className="mt-2 overflow-x-auto text-xs text-[var(--text-primary)]">
            <KaTeXMath block math={preset.realIntegralLatex} />
          </div>
        </div>
      </div>
    </div>
  );
}
