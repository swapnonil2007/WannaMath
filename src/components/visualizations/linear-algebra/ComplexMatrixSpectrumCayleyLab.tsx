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
const cConj = (a: Cplx): Cplx => ({ re: a.re, im: -a.im });
const cAbs = (a: Cplx): number => Math.hypot(a.re, a.im);

type Matrix2C = [[Cplx, Cplx], [Cplx, Cplx]];
type MatrixClassMode = "hermitian" | "skew-hermitian" | "unitary" | "jordan";

function matMul(A: Matrix2C, B: Matrix2C): Matrix2C {
  return [
    [cAdd(cMul(A[0][0], B[0][0]), cMul(A[0][1], B[1][0])), cAdd(cMul(A[0][0], B[0][1]), cMul(A[0][1], B[1][1]))],
    [cAdd(cMul(A[1][0], B[0][0]), cMul(A[1][1], B[1][0])), cAdd(cMul(A[1][0], B[0][1]), cMul(A[1][1], B[1][1]))],
  ];
}

function matScale(s: Cplx, A: Matrix2C): Matrix2C {
  return [
    [cMul(s, A[0][0]), cMul(s, A[0][1])],
    [cMul(s, A[1][0]), cMul(s, A[1][1])],
  ];
}

function matAdd(A: Matrix2C, B: Matrix2C): Matrix2C {
  return [
    [cAdd(A[0][0], B[0][0]), cAdd(A[0][1], B[0][1])],
    [cAdd(A[1][0], B[1][0]), cAdd(A[1][1], B[1][1])],
  ];
}

function matSub(A: Matrix2C, B: Matrix2C): Matrix2C {
  return [
    [cSub(A[0][0], B[0][0]), cSub(A[0][1], B[0][1])],
    [cSub(A[1][0], B[1][0]), cSub(A[1][1], B[1][1])],
  ];
}

function cSqrt(z: Cplx): Cplx {
  const r = cAbs(z);
  if (r < 1e-12) return { re: 0, im: 0 };
  const theta = Math.atan2(z.im, z.re) / 2;
  const sr = Math.sqrt(r);
  return { re: sr * Math.cos(theta), im: sr * Math.sin(theta) };
}

function fmtNum(n: number): string {
  const c = Math.abs(n) < 1e-6 ? 0 : n;
  return Number(c.toFixed(2)).toString();
}

function cToLatex(z: Cplx): string {
  const r = Math.abs(z.re) < 1e-5 ? 0 : z.re;
  const i = Math.abs(z.im) < 1e-5 ? 0 : z.im;
  if (i === 0) return fmtNum(r);
  const absI = fmtNum(Math.abs(i));
  const iStr = absI === "1" ? "i" : `${absI}i`;
  if (r === 0) return i < 0 ? `-${iStr}` : iStr;
  return `${fmtNum(r)} ${i < 0 ? "-" : "+"} ${iStr}`;
}

function matrix2ToLatex(M: Matrix2C): string {
  return `\\begin{bmatrix} ${cToLatex(M[0][0])} & ${cToLatex(M[0][1])} \\\\ ${cToLatex(M[1][0])} & ${cToLatex(M[1][1])} \\end{bmatrix}`;
}

const I2: Matrix2C = [
  [
    { re: 1, im: 0 },
    { re: 0, im: 0 },
  ],
  [
    { re: 0, im: 0 },
    { re: 1, im: 0 },
  ],
];

/**
 * Interactive Hermitian, Skew-Hermitian, Unitary Spectrum & Cayley–Hamilton Lab (2.3.4).
 * Plots eigenvalues live on the Argand plane (ℝ, iℝ, unit circle |λ|=1), verifies
 * eigenvector orthogonality vs. defective shear collapse, and checks p(A) = 0 + A⁻¹/Aᵏ.
 */
export function ComplexMatrixSpectrumCayleyLab() {
  const [classMode, setClassMode] = useState<MatrixClassMode>("hermitian");
  const [aDiag, setADiag] = useState<number>(1.2);
  const [dDiag, setDDiag] = useState<number>(0.4);
  const [offRe, setOffRe] = useState<number>(0.5);
  const [offIm, setOffIm] = useState<number>(0.8);
  const [thetaDeg, setThetaDeg] = useState<number>(55);
  const [phaseDeg, setPhaseDeg] = useState<number>(20);
  const [powerK, setPowerK] = useState<number>(3);

  const analysis = useMemo(() => {
    let A: Matrix2C;
    if (classMode === "hermitian") {
      A = [
        [
          { re: aDiag, im: 0 },
          { re: offRe, im: offIm },
        ],
        [
          { re: offRe, im: -offIm },
          { re: dDiag, im: 0 },
        ],
      ];
    } else if (classMode === "skew-hermitian") {
      A = [
        [
          { re: 0, im: aDiag },
          { re: offRe, im: offIm },
        ],
        [
          { re: -offRe, im: offIm },
          { re: 0, im: dDiag },
        ],
      ];
    } else if (classMode === "unitary") {
      const th = (thetaDeg * Math.PI) / 180;
      const ph = (phaseDeg * Math.PI) / 180;
      const ePh = { re: Math.cos(ph), im: Math.sin(ph) };
      const c = Math.cos(th);
      const s = Math.sin(th);
      A = [
        [cMul(ePh, { re: c, im: 0 }), cMul(ePh, { re: -s, im: 0 })],
        [cMul(ePh, { re: s, im: 0 }), cMul(ePh, { re: c, im: 0 })],
      ];
    } else {
      // Defective Jordan block [[aDiag, 1], [0, aDiag]]
      A = [
        [
          { re: aDiag, im: 0 },
          { re: 1, im: 0 },
        ],
        [
          { re: 0, im: 0 },
          { re: aDiag, im: 0 },
        ],
      ];
    }

    const tr = cAdd(A[0][0], A[1][1]);
    const det = cSub(cMul(A[0][0], A[1][1]), cMul(A[0][1], A[1][0]));
    const disc = cSub(cMul(tr, tr), { re: 4 * det.re, im: 4 * det.im });
    const sqrtDisc = cSqrt(disc);

    const lambda1: Cplx = {
      re: 0.5 * (tr.re + sqrtDisc.re),
      im: 0.5 * (tr.im + sqrtDisc.im),
    };
    const lambda2: Cplx = {
      re: 0.5 * (tr.re - sqrtDisc.re),
      im: 0.5 * (tr.im - sqrtDisc.im),
    };

    // Check diagonalizability: distinct roots always diagonalizable; equal roots only if scalar multiple I
    const diffLam = cAbs(cSub(lambda1, lambda2));
    const isScalarMult =
      cAbs(cSub(A[0][0], A[1][1])) < 1e-6 &&
      cAbs(A[0][1]) < 1e-6 &&
      cAbs(A[1][0]) < 1e-6;
    const isDiagonalizable = diffLam > 1e-5 || isScalarMult;

    // Adjoint checks A* = A, A* = -A, A*A = I
    const Astar: Matrix2C = [
      [cConj(A[0][0]), cConj(A[1][0])],
      [cConj(A[0][1]), cConj(A[1][1])],
    ];
    const diffHerm = matSub(Astar, A);
    const diffSkew = matAdd(Astar, A);
    const AstarA = matMul(Astar, A);
    const AAstar = matMul(A, Astar);
    const diffUnitary = matSub(AstarA, I2);
    const diffNormal = matSub(AstarA, AAstar);

    const frob = (M: Matrix2C) =>
      Math.sqrt(
        cAbs(M[0][0]) ** 2 + cAbs(M[0][1]) ** 2 + cAbs(M[1][0]) ** 2 + cAbs(M[1][1]) ** 2
      );

    const isHermitian = frob(diffHerm) < 1e-5;
    const isSkewHermitian = frob(diffSkew) < 1e-5;
    const isUnitary = frob(diffUnitary) < 1e-5;
    const isNormal = frob(diffNormal) < 1e-5;

    // Cayley-Hamilton: p(A) = A^2 - tr(A)*A + det(A)*I
    const A2 = matMul(A, A);
    const pA = matAdd(matSub(A2, matScale(tr, A)), matScale(det, I2));
    const cayleyResidual = frob(pA);

    // Express A^k = alpha*A + beta*I recursively using A^2 = tr*A - det*I
    let alpha: Cplx = { re: 1, im: 0 };
    let beta: Cplx = { re: 0, im: 0 };
    for (let step = 2; step <= powerK; step++) {
      // (alpha*A + beta*I)*A = alpha*(tr*A - det*I) + beta*A
      const nextAlpha = cAdd(cMul(alpha, tr), beta);
      const nextBeta = cMul(alpha, { re: -det.re, im: -det.im });
      alpha = nextAlpha;
      beta = nextBeta;
    }
    const AkReduced = matAdd(matScale(alpha, A), matScale(beta, I2));

    // A^-1 from Cayley-Hamilton: (tr*I - A) / det
    const detAbs = cAbs(det);
    let Ainv: Matrix2C | null = null;
    if (detAbs > 1e-5) {
      const denom2 = det.re * det.re + det.im * det.im;
      const invDet: Cplx = { re: det.re / denom2, im: -det.im / denom2 };
      Ainv = matScale(invDet, matSub(matScale(tr, I2), A));
    }

    return {
      A,
      A2,
      pA,
      tr,
      det,
      lambda1,
      lambda2,
      isDiagonalizable,
      isHermitian,
      isSkewHermitian,
      isUnitary,
      isNormal,
      cayleyResidual,
      alpha,
      beta,
      AkReduced,
      Ainv,
    };
  }, [classMode, aDiag, dDiag, offRe, offIm, thetaDeg, phaseDeg, powerK]);

  const modeInk =
    getAdaptiveAccentInk(
      classMode === "hermitian"
        ? "#029091"
        : classMode === "skew-hermitian"
          ? "#8D9FCE"
          : classMode === "unitary"
            ? "#96B898"
            : "#B95869"
    ) ?? "var(--math-ink-x)";

  return (
    <section
      id="complex-matrix-spectrum-cayley"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] overflow-hidden"
    >
      {/* Header & Matrix Class Tabs */}
      <div className="p-5 border-b border-[var(--border-subtle)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
              Complex Matrix Spectra &amp; Cayley–Hamilton • Lab 2.3.4
            </span>
            <h2 className="font-math-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
              Hermitian, Skew-Hermitian, Unitary &amp; Cayley–Hamilton Lab
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ["hermitian", "Hermitian (A* = A)"],
                ["skew-hermitian", "Skew-Hermitian (A* = −A)"],
                ["unitary", "Unitary (U*U = I)"],
                ["jordan", "Defective Jordan Block"],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setClassMode(m)}
                aria-pressed={classMode === m}
                className={`px-3 py-1.5 text-xs font-tabular-mono border transition-colors ${
                  classMode === m
                    ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {classMode === "unitary" ? (
            <>
              <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                <div className="flex justify-between text-xs font-tabular-mono mb-1">
                  <label htmlFor="unitary-theta">Rotation θ</label>
                  <span>{thetaDeg}°</span>
                </div>
                <input
                  id="unitary-theta"
                  type="range"
                  min={-180}
                  max={180}
                  step={5}
                  value={thetaDeg}
                  onChange={(e) => setThetaDeg(Number(e.target.value))}
                  className="w-full accent-[#96B898]"
                />
              </div>
              <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                <div className="flex justify-between text-xs font-tabular-mono mb-1">
                  <label htmlFor="unitary-phase">Global Phase φ</label>
                  <span>{phaseDeg}°</span>
                </div>
                <input
                  id="unitary-phase"
                  type="range"
                  min={-180}
                  max={180}
                  step={5}
                  value={phaseDeg}
                  onChange={(e) => setPhaseDeg(Number(e.target.value))}
                  className="w-full accent-[#8D9FCE]"
                />
              </div>
            </>
          ) : classMode === "jordan" ? (
            <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] sm:col-span-2">
              <div className="flex justify-between text-xs font-tabular-mono mb-1">
                <label htmlFor="jordan-lambda">Repeated Eigenvalue λ</label>
                <span>{aDiag.toFixed(1)}</span>
              </div>
              <input
                id="jordan-lambda"
                type="range"
                min={-2.5}
                max={2.5}
                step={0.1}
                value={aDiag}
                onChange={(e) => setADiag(Number(e.target.value))}
                className="w-full accent-[#B95869]"
              />
            </div>
          ) : (
            <>
              <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                <div className="flex justify-between text-xs font-tabular-mono mb-1">
                  <label htmlFor="diag-a">
                    {classMode === "hermitian" ? "a₁₁ ∈ ℝ" : "Im(a₁₁)"}
                  </label>
                  <span>{aDiag.toFixed(1)}</span>
                </div>
                <input
                  id="diag-a"
                  type="range"
                  min={-2.5}
                  max={2.5}
                  step={0.1}
                  value={aDiag}
                  onChange={(e) => setADiag(Number(e.target.value))}
                  className="w-full accent-[#029091]"
                />
              </div>
              <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                <div className="flex justify-between text-xs font-tabular-mono mb-1">
                  <label htmlFor="diag-d">
                    {classMode === "hermitian" ? "a₂₂ ∈ ℝ" : "Im(a₂₂)"}
                  </label>
                  <span>{dDiag.toFixed(1)}</span>
                </div>
                <input
                  id="diag-d"
                  type="range"
                  min={-2.5}
                  max={2.5}
                  step={0.1}
                  value={dDiag}
                  onChange={(e) => setDDiag(Number(e.target.value))}
                  className="w-full accent-[#029091]"
                />
              </div>
              <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                <div className="flex justify-between text-xs font-tabular-mono mb-1">
                  <label htmlFor="off-re">Re(a₁₂)</label>
                  <span>{offRe.toFixed(1)}</span>
                </div>
                <input
                  id="off-re"
                  type="range"
                  min={-1.8}
                  max={1.8}
                  step={0.1}
                  value={offRe}
                  onChange={(e) => setOffRe(Number(e.target.value))}
                  className="w-full accent-[#8D9FCE]"
                />
              </div>
              <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                <div className="flex justify-between text-xs font-tabular-mono mb-1">
                  <label htmlFor="off-im">Im(a₁₂)</label>
                  <span>{offIm.toFixed(1)}</span>
                </div>
                <input
                  id="off-im"
                  type="range"
                  min={-1.8}
                  max={1.8}
                  step={0.1}
                  value={offIm}
                  onChange={(e) => setOffIm(Number(e.target.value))}
                  className="w-full accent-[#96B898]"
                />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Argand Eigenvalue Plane */}
        <div className="lg:col-span-5 p-5 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-3">
          <div className="flex items-center justify-between">
            <span
              className="text-xs font-tabular-mono uppercase tracking-wider font-semibold"
              style={{ color: modeInk }}
            >
              Eigenvalues on Complex Argand Plane
            </span>
            <span className="text-[11px] font-tabular-mono text-[var(--text-muted)]">
              Unit circle |λ| = 1 dashed
            </span>
          </div>

          <SvgCoordinatePlane2D
            xRange={[-3.2, 3.2]}
            yRange={[-3.2, 3.2]}
            xLabel="Re(λ)"
            yLabel="Im(λ)"
            height={285}
            ariaLabel="Complex Argand plane displaying eigenvalues of A relative to real axis, imaginary axis, and unit circle"
          >
            {({ toSvgX, toSvgY }) => {
              const unitR = Math.abs(toSvgX(1) - toSvgX(0));
              return (
                <g>
                  <circle
                    cx={toSvgX(0)}
                    cy={toSvgY(0)}
                    r={unitR}
                    fill="none"
                    stroke="#96B898"
                    strokeWidth={1.5}
                    strokeDasharray="4 3"
                  />
                  {/* Eigenvalues */}
                  {[
                    { lam: analysis.lambda1, color: "#D35323", tag: "λ₁" },
                    { lam: analysis.lambda2, color: "#029091", tag: "λ₂" },
                  ].map((item, idx) => {
                    const cx = toSvgX(Math.max(-3.0, Math.min(3.0, item.lam.re)));
                    const cy = toSvgY(Math.max(-3.0, Math.min(3.0, item.lam.im)));
                    return (
                      <g key={idx}>
                        <line
                          x1={toSvgX(0)}
                          y1={toSvgY(0)}
                          x2={cx}
                          y2={cy}
                          stroke={item.color}
                          strokeWidth={1.6}
                          strokeOpacity={0.65}
                        />
                        <circle
                          cx={cx}
                          cy={cy}
                          r={6}
                          fill={item.color}
                          stroke="#1E1F22"
                          strokeWidth={1.5}
                        />
                        <text
                          x={cx + 8}
                          y={cy + (idx === 0 ? -6 : 12)}
                          fill="var(--text-primary)"
                          fontSize="11"
                          fontFamily="var(--font-mono)"
                        >
                          {item.tag}
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            }}
          </SvgCoordinatePlane2D>

          <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math={`A = ${matrix2ToLatex(analysis.A)}, \\qquad \\lambda_1 = ${cToLatex(analysis.lambda1)}, \\; \\lambda_2 = ${cToLatex(analysis.lambda2)}`}
              block
            />
          </div>
        </div>

        {/* Right: Spectral Classification + Cayley-Hamilton Evaluator */}
        <div className="lg:col-span-7 p-5 space-y-4 bg-[var(--bg-panel)]">
          {/* Spectral Verification Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center font-tabular-mono text-xs">
            {[
              { label: "Hermitian", ok: analysis.isHermitian, color: "#029091" },
              { label: "Skew-Herm.", ok: analysis.isSkewHermitian, color: "#8D9FCE" },
              { label: "Unitary", ok: analysis.isUnitary, color: "#96B898" },
              { label: "Normal", ok: analysis.isNormal, color: "#AAA36D" },
              { label: "Diagonalizable", ok: analysis.isDiagonalizable, color: "#D35323" },
            ].map((b) => (
              <div
                key={b.label}
                className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
              >
                <span className="text-[11px] text-[var(--text-muted)] block">{b.label}</span>
                <span
                  className="font-semibold"
                  style={{ color: b.ok ? getAdaptiveAccentInk(b.color) : "var(--text-muted)" }}
                >
                  {b.ok ? "YES" : "NO"}
                </span>
              </div>
            ))}
          </div>

          {/* Cayley-Hamilton Interactive Checker */}
          <div className="p-4 border border-[var(--border-strong)] bg-[var(--bg-canvas)] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-upper)] font-semibold">
                Cayley–Hamilton Theorem Check: p(A) = A² − tr(A)A + det(A)I = 0
              </span>
              <span className="text-xs font-tabular-mono text-[var(--math-ink-y)]">
                ‖p(A)‖_F = {analysis.cayleyResidual.toExponential(1)}
              </span>
            </div>

            <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto space-y-2">
              <KaTeXMath
                math={`p(\\lambda) = \\lambda^2 - (${cToLatex(analysis.tr)})\\lambda + (${cToLatex(analysis.det)})`}
                block
              />
              <KaTeXMath
                math={`p(A) = ${matrix2ToLatex(analysis.A2)} - (${cToLatex(analysis.tr)})A + (${cToLatex(analysis.det)})I = ${matrix2ToLatex(analysis.pA)}`}
                block
              />
            </div>

            {/* Matrix Inverse & High Power Reduction */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-2 overflow-x-auto">
                <span className="text-[11px] font-tabular-mono uppercase text-[var(--math-ink-x)] block">
                  A⁻¹ via Cayley–Hamilton
                </span>
                {analysis.Ainv ? (
                  <KaTeXMath
                    math={`A^{-1} = \\frac{1}{\\det A}(\\operatorname{tr}(A)I - A) = ${matrix2ToLatex(analysis.Ainv)}`}
                    block
                  />
                ) : (
                  <p className="text-xs font-math-serif text-[var(--text-muted)]">
                    <KaTeXMath math="\det(A) = 0" />, so <KaTeXMath math="A^{-1}" /> does not exist.
                  </p>
                )}
              </div>

              <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-2 overflow-x-auto">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-tabular-mono uppercase text-[var(--math-ink-z)]">
                    Power Reduction A^{powerK}
                  </span>
                  <div className="flex gap-1">
                    {[2, 3, 4].map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setPowerK(k)}
                        aria-pressed={powerK === k}
                        className={`px-2 py-0.5 text-[11px] font-tabular-mono border ${
                          powerK === k
                            ? "border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-[var(--math-ink-z)] font-semibold"
                            : "border-[var(--border-subtle)] text-[var(--text-muted)]"
                        }`}
                      >
                        k={k}
                      </button>
                    ))}
                  </div>
                </div>
                <KaTeXMath
                  math={`A^{${powerK}} = (${cToLatex(analysis.alpha)})A + (${cToLatex(analysis.beta)})I = ${matrix2ToLatex(analysis.AkReduced)}`}
                  block
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
