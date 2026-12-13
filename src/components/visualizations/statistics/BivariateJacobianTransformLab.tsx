"use client";

import React, { useMemo, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { createSeededRng, normalPdf, sampleNormal } from "./statMath";

type TransformPreset = "box_muller" | "gamma_beta" | "sum_diff" | "linear_shear";

function fmt(n: number, digits = 3): string {
  return (Math.abs(n) < 1e-8 ? 0 : n).toFixed(digits);
}

/**
 * S.7.1 — 2D Random-Vector Jacobian Transformations (U, V) = g(X, Y) Lab.
 */
export function BivariateJacobianTransformLab() {
  const [preset, setPreset] = useState<TransformPreset>("gamma_beta");
  const [probeX, setProbeX] = useState<number>(0.65);
  const [probeY, setProbeY] = useState<number>(0.55);
  const [matA, setMatA] = useState<number>(1.0);
  const [matB, setMatB] = useState<number>(0.8);
  const [matC, setMatC] = useState<number>(0.0);
  const [matD, setMatD] = useState<number>(1.0);

  const spec = useMemo(() => {
    if (preset === "box_muller") {
      return {
        label: "Box–Muller Polar",
        xName: "U₁",
        yName: "U₂",
        uName: "Z₁",
        vName: "Z₂",
        xRange: [0.04, 0.98] as [number, number],
        yRange: [0.02, 0.98] as [number, number],
        uRange: [-3.2, 3.2] as [number, number],
        vRange: [-3.2, 3.2] as [number, number],
        forward: (u1: number, u2: number): [number, number] => {
          const safeU1 = Math.max(1e-4, Math.min(0.9999, u1));
          const r = Math.sqrt(-2 * Math.log(safeU1));
          const th = 2 * Math.PI * u2;
          return [r * Math.cos(th), r * Math.sin(th)];
        },
        jointXY: (u1: number, u2: number) =>
          u1 > 0 && u1 < 1 && u2 >= 0 && u2 <= 1 ? 1 : 0,
        invJacobianAtXY: (u1: number) =>
          Math.max(1e-5, u1) / (2 * Math.PI),
        independentUV: true,
        formulaLatex:
          "f_{Z_1,Z_2}(z_1,z_2) = 1 \\cdot \\frac{1}{2\\pi} e^{-(z_1^2+z_2^2)/2} = \\phi(z_1)\\phi(z_2)",
        note: "Uniform square (U₁,U₂) ∈ (0,1)² warps radially into independent standard Normals Z₁ ⊥ Z₂ with |det ∂(u₁,u₂)/∂(z₁,z₂)| = u₁/(2π).",
      };
    }
    if (preset === "gamma_beta") {
      return {
        label: "Gamma–Beta Ratio",
        xName: "X",
        yName: "Y",
        uName: "U = X+Y",
        vName: "V = X/(X+Y)",
        xRange: [0.05, 3.5] as [number, number],
        yRange: [0.05, 3.5] as [number, number],
        uRange: [0, 6.5] as [number, number],
        vRange: [0, 1] as [number, number],
        forward: (x: number, y: number): [number, number] => {
          const s = Math.max(1e-4, x + y);
          return [s, x / s];
        },
        jointXY: (x: number, y: number) =>
          x > 0 && y > 0 ? Math.exp(-(x + y)) : 0,
        invJacobianAtXY: (x: number, y: number) => x + y, // |det d(x,y)/d(u,v)| = u = x + y
        independentUV: true,
        formulaLatex:
          "f_{U,V}(u,v) = e^{-u} \\cdot \\left|\\det\\frac{\\partial(x,y)}{\\partial(u,v)}\\right| = (u e^{-u}) \\cdot 1 \\implies U \\perp V",
        note: "Independent Exp(1) variables map onto u > 0, v ∈ (0,1) with Jacobian u = x+y: Gamma(2,1) sum U and Beta(1,1)=U(0,1) ratio V factor completely!",
      };
    }
    if (preset === "sum_diff") {
      return {
        label: "Sum & Difference",
        xName: "X",
        yName: "Y",
        uName: "U = X+Y",
        vName: "V = X−Y",
        xRange: [0, 1] as [number, number],
        yRange: [0, 1] as [number, number],
        uRange: [0, 2] as [number, number],
        vRange: [-1.1, 1.1] as [number, number],
        forward: (x: number, y: number): [number, number] => [x + y, x - y],
        jointXY: (x: number, y: number) =>
          x >= 0 && x <= 1 && y >= 0 && y <= 1 ? 1 : 0,
        invJacobianAtXY: () => 0.5,
        independentUV: false,
        formulaLatex:
          "f_{U,V}(u,v) = 1 \\cdot \\left|\\det\\frac{\\partial(x,y)}{\\partial(u,v)}\\right| = \\frac{1}{2} \\text{ on } |v| \\le \\min(u, 2-u)",
        note: "Constant Jacobian 1/2 rotates the unit square by 45° into a diamond—making U = X+Y and V = X−Y DEPENDENT via the tilted boundaries!",
      };
    }
    const detFwd = matA * matD - matB * matC;
    const invDet = Math.abs(detFwd) > 1e-4 ? 1 / Math.abs(detFwd) : 0;
    return {
      label: "Linear Shear",
      xName: "X",
      yName: "Y",
      uName: "U",
      vName: "V",
      xRange: [-2.5, 2.5] as [number, number],
      yRange: [-2.5, 2.5] as [number, number],
      uRange: [-4.5, 4.5] as [number, number],
      vRange: [-4.5, 4.5] as [number, number],
      forward: (x: number, y: number): [number, number] => [
        matA * x + matB * y,
        matC * x + matD * y,
      ],
      jointXY: (x: number, y: number) => normalPdf(x, 0, 1) * normalPdf(y, 0, 1),
      invJacobianAtXY: () => invDet,
      independentUV:
        Math.abs(detFwd) > 1e-4 &&
        Math.abs(matA * matC + matB * matD) < 1e-3,
      formulaLatex: `\\left|\\det\\frac{\\partial(x,y)}{\\partial(u,v)}\\right| = \\frac{1}{|ad-bc|} = ${
        Math.abs(detFwd) > 1e-4 ? fmt(invDet, 3) : "\\infty\\text{ (Singular!)}"
      }`,
      note:
        Math.abs(detFwd) <= 1e-4
          ? "Degenerate matrix (det = 0): collapses 2D area onto a 1D line so no 2D joint density exists!"
          : "For i.i.d. Standard Normals (X,Y), U and V are independent iff the rows (a,b) and (c,d) are orthogonal (ac + bd = 0)!",
    };
  }, [preset, matA, matB, matC, matD]);

  const clampedProbeX = Math.max(
    spec.xRange[0] + 0.05,
    Math.min(spec.xRange[1] - 0.05, probeX)
  );
  const clampedProbeY = Math.max(
    spec.yRange[0] + 0.05,
    Math.min(spec.yRange[1] - 0.05, probeY)
  );

  const [probeU, probeV] = spec.forward(clampedProbeX, clampedProbeY);
  const fXY = spec.jointXY(clampedProbeX, clampedProbeY);
  const jacVal = spec.invJacobianAtXY(clampedProbeX, clampedProbeY);
  const fUV = fXY * jacVal;

  // Generate grid lines & Monte Carlo points
  const scene = useMemo(() => {
    const rng = createSeededRng(20260701);
    const pts: Array<{ x: number; y: number; u: number; v: number }> = [];
    for (let i = 0; i < 160; i++) {
      let x = 0;
      let y = 0;
      if (preset === "box_muller" || preset === "sum_diff") {
        x = rng();
        y = rng();
      } else if (preset === "gamma_beta") {
        x = -Math.log(Math.max(1e-9, rng()));
        y = -Math.log(Math.max(1e-9, rng()));
      } else {
        x = sampleNormal(rng, 0, 1);
        y = sampleNormal(rng, 0, 1);
      }
      const [u, v] = spec.forward(x, y);
      pts.push({ x, y, u, v });
    }

    // Build 6x6 coordinate grid lines in (X,Y) and their mapped curves in (U,V)
    const [x0, x1] = spec.xRange;
    const [y0, y1] = spec.yRange;
    const gridLines: Array<{
      xy: Array<[number, number]>;
      uv: Array<[number, number]>;
      isXConst: boolean;
    }> = [];
    const nLines = 6;
    const segs = 24;
    for (let i = 0; i <= nLines; i++) {
      const xv = x0 + (i / nLines) * (x1 - x0);
      const xyLine: Array<[number, number]> = [];
      const uvLine: Array<[number, number]> = [];
      for (let s = 0; s <= segs; s++) {
        const yv = y0 + (s / segs) * (y1 - y0);
        xyLine.push([xv, yv]);
        uvLine.push(spec.forward(xv, yv));
      }
      gridLines.push({ xy: xyLine, uv: uvLine, isXConst: true });
    }
    for (let j = 0; j <= nLines; j++) {
      const yv = y0 + (j / nLines) * (y1 - y0);
      const xyLine: Array<[number, number]> = [];
      const uvLine: Array<[number, number]> = [];
      for (let s = 0; s <= segs; s++) {
        const xv = x0 + (s / segs) * (x1 - x0);
        xyLine.push([xv, yv]);
        uvLine.push(spec.forward(xv, yv));
      }
      gridLines.push({ xy: xyLine, uv: uvLine, isXConst: false });
    }

    // Infinitesimal patch corners around (clampedProbeX, clampedProbeY)
    const dx = (x1 - x0) * 0.08;
    const dy = (y1 - y0) * 0.08;
    const patchXY: Array<[number, number]> = [
      [clampedProbeX - dx, clampedProbeY - dy],
      [clampedProbeX + dx, clampedProbeY - dy],
      [clampedProbeX + dx, clampedProbeY + dy],
      [clampedProbeX - dx, clampedProbeY + dy],
    ];
    const patchUV = patchXY.map(([px, py]) => spec.forward(px, py));

    return { pts, gridLines, patchXY, patchUV };
  }, [preset, spec, clampedProbeX, clampedProbeY]);

  const svgW = 340;
  const svgH = 270;
  const pad = 34;
  const mapXY = (x: number, y: number): [number, number] => [
    pad +
      ((x - spec.xRange[0]) / (spec.xRange[1] - spec.xRange[0])) *
        (svgW - 2 * pad),
    pad +
      (1 - (y - spec.yRange[0]) / (spec.yRange[1] - spec.yRange[0])) *
        (svgH - 2 * pad),
  ];
  const mapUV = (u: number, v: number): [number, number] => [
    pad +
      ((u - spec.uRange[0]) / (spec.uRange[1] - spec.uRange[0])) *
        (svgW - 2 * pad),
    pad +
      (1 - (v - spec.vRange[0]) / (spec.vRange[1] - spec.vRange[0])) *
        (svgH - 2 * pad),
  ];

  const handlePresetClick = (p: TransformPreset) => {
    setPreset(p);
    if (p === "box_muller" || p === "sum_diff") {
      setProbeX(0.45);
      setProbeY(0.35);
    } else if (p === "gamma_beta") {
      setProbeX(1.1);
      setProbeY(0.9);
    } else {
      setProbeX(0.5);
      setProbeY(0.5);
    }
  };

  return (
    <section
      aria-label="2D Random-Vector Jacobian Transformation Laboratory"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 space-y-3.5"
    >
      {/* Header + Presets */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5">
        <div>
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            Interactive Laboratory S.7.1 • Area Distortion &amp; Change of Variables
          </span>
          <h2 className="font-math-serif text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
            2D Random-Vector Jacobian Transformations <KaTeXMath math="(U, V) = g(X, Y)" />
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: "gamma_beta", label: "Gamma–Beta Ratio" },
              { id: "box_muller", label: "Box–Muller Polar" },
              { id: "sum_diff", label: "Sum & Difference" },
              { id: "linear_shear", label: "Linear Shear" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={preset === item.id}
              onClick={() => handlePresetClick(item.id)}
              className={`px-2.5 py-1 border text-xs font-tabular-mono cursor-pointer ${
                preset === item.id
                  ? "border-[var(--math-ink-x)] bg-[#8D9FCE]/20 text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Probe & Optional Linear Matrix Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5">
        <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-x)] font-semibold">Patch Center {spec.xName}₀</span>
            <span>{fmt(clampedProbeX, 2)}</span>
          </div>
          <input
            type="range"
            min={spec.xRange[0] + 0.05}
            max={spec.xRange[1] - 0.05}
            step={0.04}
            value={clampedProbeX}
            onChange={(e) => setProbeX(Number(e.target.value))}
            aria-label="Patch center X coordinate"
            className="w-full accent-[#8D9FCE] cursor-pointer"
          />
        </label>

        <label className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1 block">
          <div className="flex justify-between text-xs font-tabular-mono tabular-nums">
            <span className="text-[var(--math-ink-y)] font-semibold">Patch Center {spec.yName}₀</span>
            <span>{fmt(clampedProbeY, 2)}</span>
          </div>
          <input
            type="range"
            min={spec.yRange[0] + 0.05}
            max={spec.yRange[1] - 0.05}
            step={0.04}
            value={clampedProbeY}
            onChange={(e) => setProbeY(Number(e.target.value))}
            aria-label="Patch center Y coordinate"
            className="w-full accent-[#96B898] cursor-pointer"
          />
        </label>

        {preset === "linear_shear" ? (
          <>
            <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] grid grid-cols-2 gap-2">
              <label className="text-[11px] font-tabular-mono block">
                <span>a = {matA.toFixed(1)}</span>
                <input type="range" min={-1.5} max={1.5} step={0.1} value={matA} onChange={(e) => setMatA(Number(e.target.value))} aria-label="Matrix entry a" className="w-full accent-[#029091]" />
              </label>
              <label className="text-[11px] font-tabular-mono block">
                <span>b = {matB.toFixed(1)}</span>
                <input type="range" min={-1.5} max={1.5} step={0.1} value={matB} onChange={(e) => setMatB(Number(e.target.value))} aria-label="Matrix entry b" className="w-full accent-[#029091]" />
              </label>
            </div>
            <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] grid grid-cols-2 gap-2">
              <label className="text-[11px] font-tabular-mono block">
                <span>c = {matC.toFixed(1)}</span>
                <input type="range" min={-1.5} max={1.5} step={0.1} value={matC} onChange={(e) => setMatC(Number(e.target.value))} aria-label="Matrix entry c" className="w-full accent-[#D35323]" />
              </label>
              <label className="text-[11px] font-tabular-mono block">
                <span>d = {matD.toFixed(1)}</span>
                <input type="range" min={-1.5} max={1.5} step={0.1} value={matD} onChange={(e) => setMatD(Number(e.target.value))} aria-label="Matrix entry d" className="w-full accent-[#D35323]" />
              </label>
            </div>
          </>
        ) : (
          <div className="lg:col-span-2 p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex items-center justify-between text-xs font-tabular-mono tabular-nums">
            <div>
              <span className="text-[10px] text-[var(--text-muted)] block">Mapped Point (u₀, v₀)</span>
              <span className="font-semibold text-[var(--math-ink-sweep)]">
                ({fmt(probeU, 2)}, {fmt(probeV, 2)})
              </span>
            </div>
            <div>
              <span className="text-[10px] text-[var(--text-muted)] block">Output Independence</span>
              <span className={`font-semibold ${spec.independentUV ? "text-[var(--math-ink-y)]" : "text-[var(--math-ink-upper)]"}`}>
                {spec.independentUV ? "U ⊥ V" : "DEPENDENT"}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Dual 2D Planes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-1.5">
          <div className="flex justify-between text-xs font-tabular-mono">
            <span className="text-[var(--math-ink-x)] font-semibold">
              1. Source Plane ({spec.xName}, {spec.yName})
            </span>
            <span className="text-[var(--text-muted)]">f_&#123;X,Y&#125; = {fmt(fXY, 3)}</span>
          </div>
          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            role="img"
            aria-label={`Source coordinate plane (${spec.xName}, ${spec.yName}) with 160 samples and highlighted infinitesimal patch.`}
            className="w-full h-[250px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
          >
            {scene.gridLines.map((line, idx) => (
              <polyline
                key={idx}
                fill="none"
                stroke={line.isXConst ? "#8D9FCE" : "#96B898"}
                strokeOpacity={0.35}
                strokeWidth={1}
                points={line.xy.map(([x, y]) => mapXY(x, y).map((v) => v.toFixed(1)).join(",")).join(" ")}
              />
            ))}
            {scene.pts.map((p, idx) => {
              const [sx, sy] = mapXY(p.x, p.y);
              return <circle key={idx} cx={sx} cy={sy} r={2} fill="#029091" fillOpacity={0.6} />;
            })}
            <polygon
              points={scene.patchXY.map(([x, y]) => mapXY(x, y).map((v) => v.toFixed(1)).join(",")).join(" ")}
              fill="#D35323"
              fillOpacity={0.35}
              stroke="#D35323"
              strokeWidth={1.8}
            />
          </svg>
        </div>

        <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-1.5">
          <div className="flex justify-between text-xs font-tabular-mono">
            <span className="text-[var(--math-ink-sweep)] font-semibold">
              2. Transformed Plane ({spec.uName}, {spec.vName})
            </span>
            <span className="text-[var(--text-muted)]">f_&#123;U,V&#125; = {fmt(fUV, 3)}</span>
          </div>
          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            role="img"
            aria-label={`Transformed coordinate plane (${spec.uName}, ${spec.vName}) with warped grid and Jacobian area factor ${fmt(jacVal, 3)}.`}
            className="w-full h-[250px] block border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
          >
            {scene.gridLines.map((line, idx) => (
              <polyline
                key={idx}
                fill="none"
                stroke={line.isXConst ? "#8D9FCE" : "#96B898"}
                strokeOpacity={0.45}
                strokeWidth={1}
                points={line.uv.map(([u, v]) => mapUV(u, v).map((z) => z.toFixed(1)).join(",")).join(" ")}
              />
            ))}
            {scene.pts.map((p, idx) => {
              const [su, sv] = mapUV(p.u, p.v);
              return <circle key={idx} cx={su} cy={sv} r={2} fill="#029091" fillOpacity={0.6} />;
            })}
            <polygon
              points={scene.patchUV.map(([u, v]) => mapUV(u, v).map((z) => z.toFixed(1)).join(",")).join(" ")}
              fill="#D35323"
              fillOpacity={0.35}
              stroke="#D35323"
              strokeWidth={1.8}
            />
          </svg>
        </div>
      </div>

      {/* Jacobian Calculation Bar */}
      <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
        <div className="lg:col-span-5 grid grid-cols-3 gap-2 text-xs font-tabular-mono tabular-nums">
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
            <span className="text-[10px] text-[var(--text-muted)] block">Source f_&#123;X,Y&#125;</span>
            <span className="font-semibold text-[var(--math-ink-x)]">{fmt(fXY, 3)}</span>
          </div>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
            <span className="text-[10px] text-[var(--text-muted)] block">|det J_&#123;inv&#125;|</span>
            <span className="font-semibold text-[var(--math-ink-sweep)]">{fmt(jacVal, 3)}</span>
          </div>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
            <span className="text-[10px] text-[var(--text-muted)] block">Target f_&#123;U,V&#125;</span>
            <span className="font-semibold text-[var(--math-ink-z)]">{fmt(fUV, 3)}</span>
          </div>
        </div>
        <div className="lg:col-span-7 space-y-1">
          <div className="overflow-x-auto text-xs">
            <KaTeXMath math={spec.formulaLatex} />
          </div>
          <p className="text-xs font-math-serif text-[var(--text-secondary)]">
            {spec.note}
          </p>
        </div>
      </div>
    </section>
  );
}
