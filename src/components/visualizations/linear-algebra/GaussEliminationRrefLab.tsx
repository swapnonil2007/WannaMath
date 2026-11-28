"use client";

import React, { useMemo, useState } from "react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { SvgCoordinatePlane2D } from "@/components/visualizations/primitives/core2d";
import { getAdaptiveAccentInk } from "@/lib/accentInk";

interface SystemPreset {
  id: string;
  label: string;
  nVars: 2 | 3;
  matrix: number[][]; // [nVars rows][nVars + 1 cols]
  homogeneousDefault: boolean;
  note: string;
}

const PRESETS: SystemPreset[] = [
  {
    id: "unique-2x2",
    label: "Unique 2×2 Solution",
    nVars: 2,
    matrix: [
      [2, 1, 5],
      [1, -1, 1],
    ],
    homogeneousDefault: false,
    note: "rank(A) = rank([A | b]) = 2 = n: lines intersect at one unique point (2, 1).",
  },
  {
    id: "inconsistent-2x2",
    label: "Inconsistent 2×2 Parallel",
    nVars: 2,
    matrix: [
      [1, -2, 2],
      [2, -4, -3],
    ],
    homogeneousDefault: false,
    note: "rank(A) = 1 < rank([A | b]) = 2: row reduction hits [0  0 | -7], proving no solution exists.",
  },
  {
    id: "parametric-3x3",
    label: "Rank-2 Infinite 3×3 Line",
    nVars: 3,
    matrix: [
      [1, 2, -1, 3],
      [2, 4, 1, 9],
      [-1, -2, 4, 0],
    ],
    homogeneousDefault: false,
    note: "rank(A) = rank([A | b]) = 2 < n = 3: consistent with 1 free parameter x₂ = t.",
  },
  {
    id: "homogeneous-null-3x3",
    label: "Homogeneous Nontrivial Nullspace",
    nVars: 3,
    matrix: [
      [1, -2, 1, 0],
      [2, -3, 0, 0],
      [1, -1, -1, 0],
    ],
    homogeneousDefault: true,
    note: "Homogeneous Ax = 0 with rank(A) = 2 < 3 yields a 1D nullspace of nontrivial solutions.",
  },
  {
    id: "homogeneous-trivial-2x2",
    label: "Homogeneous Trivial Only",
    nVars: 2,
    matrix: [
      [2, 1, 0],
      [1, 3, 0],
    ],
    homogeneousDefault: true,
    note: "Full rank(A) = 2 forces dim N(A) = 0, so only x = [0, 0]ᵀ solves Ax = 0.",
  },
];

const EPS = 1e-8;

function cleanVal(v: number): number {
  return Math.abs(v) < EPS ? 0 : v;
}

function fmtNum(v: number): string {
  const c = cleanVal(v);
  if (Math.abs(c - Math.round(c)) < 1e-6) return String(Math.round(c));
  return Number(c.toFixed(3)).toString();
}

function matrixToAugLatex(mat: number[][], nVars: number): string {
  const colSpec = "c".repeat(nVars) + "|c";
  const rows = mat
    .map((r) => r.map((v) => fmtNum(v)).join(" & "))
    .join(" \\\\ ");
  return `\\left[\\begin{array}{${colSpec}} ${rows} \\end{array}\\right]`;
}

function vectorToLatex(vec: number[]): string {
  return `\\begin{bmatrix} ${vec.map((v) => fmtNum(v)).join(" \\\\ ")} \\end{bmatrix}`;
}

interface EliminationStep {
  operation: string;
  matrix: number[][];
  pivotCols: number[];
  pivotRows: number[];
}

interface EliminationResult {
  refSteps: EliminationStep[];
  rrefSteps: EliminationStep[];
  finalRref: number[][];
  pivotCols: number[];
  rankA: number;
  rankAug: number;
  consistent: boolean;
  isHomogeneous: boolean;
  particular: number[] | null;
  nullBasis: number[][];
  solutionLatex: string;
}

function cloneMatrix(m: number[][]): number[][] {
  return m.map((r) => r.map((v) => cleanVal(v)));
}

function computeElimination(rawMatrix: number[][], nVars: number): EliminationResult {
  const nRows = rawMatrix.length;
  const nCols = nVars + 1;
  const m = cloneMatrix(rawMatrix);

  const refSteps: EliminationStep[] = [
    {
      operation: "Initial augmented matrix [A | b]",
      matrix: cloneMatrix(m),
      pivotCols: [],
      pivotRows: [],
    },
  ];

  const pivotPositions: Array<{ row: number; col: number }> = [];
  let pivotRow = 0;

  // Forward pass -> Row Echelon Form (REF)
  for (let col = 0; col < nVars && pivotRow < nRows; col++) {
    let bestRow = pivotRow;
    let bestAbs = Math.abs(m[pivotRow][col]);
    for (let r = pivotRow + 1; r < nRows; r++) {
      if (Math.abs(m[r][col]) > bestAbs) {
        bestAbs = Math.abs(m[r][col]);
        bestRow = r;
      }
    }
    if (bestAbs < EPS) continue;

    if (bestRow !== pivotRow) {
      const tmp = m[pivotRow];
      m[pivotRow] = m[bestRow];
      m[bestRow] = tmp;
      refSteps.push({
        operation: `Swap R_${pivotRow + 1} ↔ R_${bestRow + 1} (select larger pivot)`,
        matrix: cloneMatrix(m),
        pivotCols: pivotPositions.map((p) => p.col),
        pivotRows: pivotPositions.map((p) => p.row),
      });
    }

    pivotPositions.push({ row: pivotRow, col });
    const pivotVal = m[pivotRow][col];
    const elimOps: string[] = [];

    for (let r = pivotRow + 1; r < nRows; r++) {
      if (Math.abs(m[r][col]) < EPS) continue;
      const factor = m[r][col] / pivotVal;
      for (let c = col; c < nCols; c++) {
        m[r][c] = cleanVal(m[r][c] - factor * m[pivotRow][c]);
      }
      m[r][col] = 0;
      elimOps.push(`R_${r + 1} ← R_${r + 1} − (${fmtNum(factor)})·R_${pivotRow + 1}`);
    }

    if (elimOps.length > 0) {
      refSteps.push({
        operation: `Eliminate below pivot (${pivotRow + 1}, ${col + 1}): ${elimOps.join("; ")}`,
        matrix: cloneMatrix(m),
        pivotCols: pivotPositions.map((p) => p.col),
        pivotRows: pivotPositions.map((p) => p.row),
      });
    }

    pivotRow++;
  }

  // Clone REF as base of RREF steps
  const rrefSteps: EliminationStep[] = refSteps.map((s) => ({
    ...s,
    matrix: cloneMatrix(s.matrix),
  }));

  // Backward / normalization pass -> Reduced Row Echelon Form (RREF)
  for (let i = pivotPositions.length - 1; i >= 0; i--) {
    const { row, col } = pivotPositions[i];
    const pVal = m[row][col];
    if (Math.abs(pVal - 1) > EPS) {
      for (let c = col; c < nCols; c++) {
        m[row][c] = cleanVal(m[row][c] / pVal);
      }
      m[row][col] = 1;
      rrefSteps.push({
        operation: `Scale pivot row R_${row + 1} ← (1 / ${fmtNum(pVal)})·R_${row + 1}`,
        matrix: cloneMatrix(m),
        pivotCols: pivotPositions.map((p) => p.col),
        pivotRows: pivotPositions.map((p) => p.row),
      });
    }

    const backOps: string[] = [];
    for (let r = 0; r < row; r++) {
      if (Math.abs(m[r][col]) < EPS) continue;
      const factor = m[r][col];
      for (let c = col; c < nCols; c++) {
        m[r][c] = cleanVal(m[r][c] - factor * m[row][c]);
      }
      m[r][col] = 0;
      backOps.push(`R_${r + 1} ← R_${r + 1} − (${fmtNum(factor)})·R_${row + 1}`);
    }

    if (backOps.length > 0) {
      rrefSteps.push({
        operation: `Clear above pivot (${row + 1}, ${col + 1}): ${backOps.join("; ")}`,
        matrix: cloneMatrix(m),
        pivotCols: pivotPositions.map((p) => p.col),
        pivotRows: pivotPositions.map((p) => p.row),
      });
    }
  }

  const finalRref = cloneMatrix(m);
  const pivotCols = pivotPositions.map((p) => p.col);
  const rankA = pivotCols.length;
  let inconsistent = false;
  for (let r = rankA; r < nRows; r++) {
    if (Math.abs(finalRref[r][nVars]) > EPS) {
      inconsistent = true;
      break;
    }
  }
  const rankAug = rankA + (inconsistent ? 1 : 0);
  const consistent = !inconsistent;
  const isHomogeneous = rawMatrix.every((row) => Math.abs(row[nVars]) < EPS);

  let particular: number[] | null = null;
  const nullBasis: number[][] = [];

  if (consistent) {
    particular = new Array<number>(nVars).fill(0);
    for (const { row, col } of pivotPositions) {
      particular[col] = cleanVal(finalRref[row][nVars]);
    }

    for (let f = 0; f < nVars; f++) {
      if (pivotCols.includes(f)) continue;
      const v = new Array<number>(nVars).fill(0);
      v[f] = 1;
      for (const { row, col } of pivotPositions) {
        v[col] = cleanVal(-finalRref[row][f]);
      }
      nullBasis.push(v);
    }
  }

  let solutionLatex = "";
  if (!consistent) {
    solutionLatex = "\\mathcal{S} = \\emptyset \\quad (\\operatorname{rank}(A) < \\operatorname{rank}([A \\mid \\mathbf{b}]))";
  } else if (nullBasis.length === 0 && particular) {
    solutionLatex = `\\mathbf{x} = ${vectorToLatex(particular)}`;
  } else if (particular) {
    const basisTerms = nullBasis
      .map((v, idx) => `${nullBasis.length === 1 ? "t" : `t_${idx + 1}`}${vectorToLatex(v)}`)
      .join(" + ");
    solutionLatex = isHomogeneous
      ? `\\mathbf{x} = ${basisTerms}`
      : `\\mathbf{x} = ${vectorToLatex(particular)} + ${basisTerms}`;
  }

  return {
    refSteps,
    rrefSteps,
    finalRref,
    pivotCols,
    rankA,
    rankAug,
    consistent,
    isHomogeneous,
    particular,
    nullBasis,
    solutionLatex,
  };
}

function lineSegmentInBox(
  a: number,
  b: number,
  c: number,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number
): [[number, number], [number, number]] | null {
  if (Math.abs(a) < EPS && Math.abs(b) < EPS) return null;
  const pts: [number, number][] = [];

  if (Math.abs(b) >= EPS) {
    const yLeft = (c - a * xMin) / b;
    if (yLeft >= yMin - 1e-6 && yLeft <= yMax + 1e-6) pts.push([xMin, yLeft]);
    const yRight = (c - a * xMax) / b;
    if (yRight >= yMin - 1e-6 && yRight <= yMax + 1e-6) pts.push([xMax, yRight]);
  }
  if (Math.abs(a) >= EPS) {
    const xBot = (c - b * yMin) / a;
    if (xBot > xMin + 1e-6 && xBot < xMax - 1e-6) pts.push([xBot, yMin]);
    const xTop = (c - b * yMax) / a;
    if (xTop > xMin + 1e-6 && xTop < xMax - 1e-6) pts.push([xTop, yMax]);
  }
  if (pts.length < 2) return null;
  return [pts[0], pts[pts.length - 1]];
}

/**
 * Interactive Gaussian Elimination, REF/RREF & Rank Consistency Lab (2.1.4).
 * Step through elementary row operations on [A | b], compare homogeneous vs. non-homogeneous
 * systems, inspect Rouché–Capelli ranks, and extract parametric nullspace solutions.
 */
export function GaussEliminationRrefLab() {
  const [presetId, setPresetId] = useState<string>(PRESETS[2].id);
  const [nVars, setNVars] = useState<2 | 3>(3);
  const [matrix, setMatrix] = useState<number[][]>(() => cloneMatrix(PRESETS[2].matrix));
  const [homogeneousMode, setHomogeneousMode] = useState<boolean>(false);
  const [formMode, setFormMode] = useState<"rref" | "ref">("rref");
  const [stepIdx, setStepIdx] = useState<number>(99);

  const activePreset = PRESETS.find((p) => p.id === presetId);

  const effectiveMatrix = useMemo(() => {
    if (!homogeneousMode) return matrix;
    return matrix.map((row) => [...row.slice(0, nVars), 0]);
  }, [matrix, nVars, homogeneousMode]);

  const elim = useMemo(
    () => computeElimination(effectiveMatrix, nVars),
    [effectiveMatrix, nVars]
  );

  const steps = formMode === "rref" ? elim.rrefSteps : elim.refSteps;
  const clampedStepIdx = Math.min(stepIdx, steps.length - 1);
  const currentStep = steps[clampedStepIdx] ?? steps[0];

  const handleSelectPreset = (p: SystemPreset) => {
    setPresetId(p.id);
    setNVars(p.nVars);
    setMatrix(cloneMatrix(p.matrix));
    setHomogeneousMode(p.homogeneousDefault);
    setStepIdx(99);
  };

  const handleResize = (size: 2 | 3) => {
    if (size === nVars) return;
    const defaultForSize = PRESETS.find((p) => p.nVars === size) ?? PRESETS[0];
    setPresetId(defaultForSize.id);
    setNVars(size);
    setMatrix(cloneMatrix(defaultForSize.matrix));
    setHomogeneousMode(false);
    setStepIdx(99);
  };

  const handleCellChange = (r: number, c: number, raw: string) => {
    const val = raw === "" || raw === "-" ? 0 : Number(raw);
    if (!Number.isFinite(val)) return;
    setMatrix((prev) =>
      prev.map((row, ri) => (ri === r ? row.map((cell, ci) => (ci === c ? val : cell)) : row))
    );
  };

  const statusColor = !elim.consistent
    ? "#B95869"
    : elim.nullBasis.length === 0
      ? "#029091"
      : "#96B898";
  const statusInk = getAdaptiveAccentInk(statusColor) ?? "var(--math-ink-x)";
  const statusText = !elim.consistent
    ? "Inconsistent System (No Solution)"
    : elim.nullBasis.length === 0
      ? elim.isHomogeneous
        ? "Unique Trivial Solution (x = 0)"
        : "Unique Solution"
      : `Infinite Solutions (${elim.nullBasis.length} Free Parameter${elim.nullBasis.length > 1 ? "s" : ""})`;

  return (
    <section
      id="gauss-elimination-rref"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] overflow-hidden"
    >
      {/* Header & Presets */}
      <div className="p-5 border-b border-[var(--border-subtle)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)] block">
              Linear Systems &amp; Row Operations • Lab 2.1.4
            </span>
            <h2 className="font-math-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
              Gaussian Elimination, REF/RREF &amp; Rank Consistency Lab
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleResize(2)}
              aria-pressed={nVars === 2}
              className={`px-3 py-1.5 text-xs font-tabular-mono border transition-colors ${
                nVars === 2
                  ? "border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-[var(--math-ink-x)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              2 × 2 System
            </button>
            <button
              type="button"
              onClick={() => handleResize(3)}
              aria-pressed={nVars === 3}
              className={`px-3 py-1.5 text-xs font-tabular-mono border transition-colors ${
                nVars === 3
                  ? "border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-[var(--math-ink-x)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              3 × 3 System
            </button>
            <button
              type="button"
              onClick={() => setHomogeneousMode((v) => !v)}
              aria-pressed={homogeneousMode}
              className={`px-3 py-1.5 text-xs font-tabular-mono border transition-colors ${
                homogeneousMode
                  ? "border-[var(--math-ink-sweep)] bg-[var(--bg-canvas)] text-[var(--math-ink-sweep)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {homogeneousMode ? "Homogeneous (b = 0): ON" : "Force Homogeneous (b = 0)"}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => {
            const active = p.id === presetId && nVars === p.nVars;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectPreset(p)}
                className={`px-3 py-1.5 text-xs font-tabular-mono border transition-colors ${
                  active
                    ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-panel-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>

        {activePreset && (
          <p className="text-xs font-math-serif text-[var(--text-secondary)]">
            {activePreset.note}
          </p>
        )}
      </div>

      {/* Interactive Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Editable Augmented Matrix + Step Controls */}
        <div className="lg:col-span-6 p-5 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)]">
                1. Edit Augmented Matrix [A | b]
              </span>
              <span className="text-[11px] font-tabular-mono text-[var(--text-muted)]">
                {homogeneousMode ? "RHS locked to 0" : "Edit any entry"}
              </span>
            </div>

            <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-2">
              {effectiveMatrix.map((row, r) => (
                <div key={r} className="flex items-center gap-2">
                  {row.map((cell, c) => {
                    const isRhs = c === nVars;
                    const disabled = isRhs && homogeneousMode;
                    return (
                      <React.Fragment key={c}>
                        {isRhs && (
                          <span
                            className="w-0.5 h-7 bg-[var(--border-strong)] mx-0.5 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <input
                          type="number"
                          step="1"
                          value={cell}
                          disabled={disabled}
                          onChange={(e) => handleCellChange(r, c, e.target.value)}
                          aria-label={`Row ${r + 1}, ${isRhs ? "constant b" : `x${c + 1} coefficient`}`}
                          className={`w-full min-w-0 px-2 py-1.5 text-center text-sm font-tabular-mono border ${
                            disabled
                              ? "border-[var(--border-subtle)] bg-[var(--bg-panel-elevated)] text-[var(--text-muted)] opacity-60"
                              : isRhs
                                ? "border-[var(--math-ink-sweep)] bg-[var(--bg-canvas)] text-[var(--text-primary)]"
                                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)]"
                          }`}
                        />
                      </React.Fragment>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Step Scrubber */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)]">
                2. Row-Reduction Step History ({clampedStepIdx + 1} / {steps.length})
              </span>

              <div className="flex items-center gap-1.5">
                {(["ref", "rref"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      setFormMode(mode);
                      setStepIdx(99);
                    }}
                    aria-pressed={formMode === mode}
                    className={`px-2.5 py-1 text-xs font-tabular-mono uppercase border ${
                      formMode === mode
                        ? "border-[var(--math-ink-y)] bg-[var(--bg-panel)] text-[var(--math-ink-y)] font-semibold"
                        : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-muted)]"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStepIdx(Math.max(0, clampedStepIdx - 1))}
                disabled={clampedStepIdx === 0}
                className="px-2.5 py-1 text-xs font-tabular-mono border border-[var(--border-subtle)] bg-[var(--bg-panel)] disabled:opacity-40"
              >
                Prev
              </button>
              <input
                type="range"
                min={0}
                max={Math.max(0, steps.length - 1)}
                step={1}
                value={clampedStepIdx}
                onChange={(e) => setStepIdx(Number(e.target.value))}
                aria-label="Gaussian elimination step scrubber"
                className="flex-1 accent-[#96B898]"
              />
              <button
                type="button"
                onClick={() => setStepIdx(Math.min(steps.length - 1, clampedStepIdx + 1))}
                disabled={clampedStepIdx >= steps.length - 1}
                className="px-2.5 py-1 text-xs font-tabular-mono border border-[var(--border-subtle)] bg-[var(--bg-panel)] disabled:opacity-40"
              >
                Next
              </button>
            </div>

            <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-2.5">
              <div className="text-xs font-tabular-mono text-[var(--math-ink-diff)]">
                {currentStep.operation}
              </div>
              <div className="overflow-x-auto py-1">
                <KaTeXMath math={matrixToAugLatex(currentStep.matrix, nVars)} block />
              </div>
              <div className="flex flex-wrap gap-2 text-[11px] font-tabular-mono text-[var(--text-muted)]">
                <span>
                  Pivot Columns:{" "}
                  {elim.pivotCols.length > 0
                    ? elim.pivotCols.map((c) => `x${c + 1}`).join(", ")
                    : "None"}
                </span>
                <span>•</span>
                <span>
                  Free Variables:{" "}
                  {nVars - elim.rankA > 0
                    ? Array.from({ length: nVars }, (_, i) => i)
                        .filter((i) => !elim.pivotCols.includes(i))
                        .map((i) => `x${i + 1}`)
                        .join(", ")
                    : "None"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Rouché-Capelli Rank Analysis, Solution & Geometry */}
        <div className="lg:col-span-6 p-5 space-y-5 bg-[var(--bg-panel)]">
          {/* Status Banner */}
          <div className="p-4 border border-[var(--border-strong)] bg-[var(--bg-canvas)] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="text-xs font-tabular-mono uppercase tracking-wider font-semibold"
                style={{ color: statusInk }}
              >
                Rouché–Capelli Rank Classification
              </span>
              <span
                className="px-2 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs font-tabular-mono font-semibold"
                style={{ color: statusInk }}
              >
                {statusText}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center font-tabular-mono">
              <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                <span className="text-[11px] text-[var(--text-muted)] block">rank(A)</span>
                <span className="text-lg font-semibold text-[var(--math-ink-x)]">{elim.rankA}</span>
              </div>
              <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                <span className="text-[11px] text-[var(--text-muted)] block">rank([A | b])</span>
                <span className="text-lg font-semibold text-[var(--math-ink-sweep)]">
                  {elim.rankAug}
                </span>
              </div>
              <div className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                <span className="text-[11px] text-[var(--text-muted)] block">Free (n − r)</span>
                <span className="text-lg font-semibold text-[var(--math-ink-y)]">
                  {nVars - elim.rankA}
                </span>
              </div>
            </div>

            <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
              <KaTeXMath math={elim.solutionLatex} block />
            </div>
          </div>

          {/* 2D Geometric Line Plot (2×2) OR 3D Structural Summary (3×3) */}
          {nVars === 2 ? (
            <div className="space-y-2">
              <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
                Row-Picture Geometry in ℝ²
              </span>
              <SvgCoordinatePlane2D
                xRange={[-5, 5]}
                yRange={[-5, 5]}
                xLabel="x₁"
                yLabel="x₂"
                height={265}
                ariaLabel="2D line intersection row picture for the 2x2 system"
              >
                {({ toSvgX, toSvgY }) => {
                  const seg1 = lineSegmentInBox(
                    effectiveMatrix[0][0],
                    effectiveMatrix[0][1],
                    effectiveMatrix[0][2],
                    -5,
                    5,
                    -5,
                    5
                  );
                  const seg2 = lineSegmentInBox(
                    effectiveMatrix[1][0],
                    effectiveMatrix[1][1],
                    effectiveMatrix[1][2],
                    -5,
                    5,
                    -5,
                    5
                  );
                  return (
                    <g>
                      {seg1 && (
                        <line
                          x1={toSvgX(seg1[0][0])}
                          y1={toSvgY(seg1[0][1])}
                          x2={toSvgX(seg1[1][0])}
                          y2={toSvgY(seg1[1][1])}
                          stroke="#8D9FCE"
                          strokeWidth={2.5}
                        />
                      )}
                      {seg2 && (
                        <line
                          x1={toSvgX(seg2[0][0])}
                          y1={toSvgY(seg2[0][1])}
                          x2={toSvgX(seg2[1][0])}
                          y2={toSvgY(seg2[1][1])}
                          stroke="#96B898"
                          strokeWidth={2.5}
                          strokeDasharray={elim.nullBasis.length > 0 ? "5 3" : undefined}
                        />
                      )}
                      {elim.consistent && elim.nullBasis.length === 0 && elim.particular && (
                        <circle
                          cx={toSvgX(elim.particular[0])}
                          cy={toSvgY(elim.particular[1])}
                          r={5.5}
                          fill="#D35323"
                          stroke="#1E1F22"
                          strokeWidth={1.5}
                        />
                      )}
                    </g>
                  );
                }}
              </SvgCoordinatePlane2D>
            </div>
          ) : (
            <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2.5 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
              <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
                GEOMETRY IN ℝ³ (THREE PLANES INTERSECTING)
              </span>
              {!elim.consistent && (
                <p>
                  Because <KaTeXMath math="\operatorname{rank}(A) < \operatorname{rank}([A \mid \mathbf{b}])" />,
                  no single point <KaTeXMath math="(x_1, x_2, x_3)" /> satisfies all three plane equations simultaneously.
                </p>
              )}
              {elim.consistent && elim.nullBasis.length === 0 && (
                <p>
                  All three plane normals are linearly independent (<KaTeXMath math="\operatorname{rank}(A) = 3" />),
                  pinning down a single intersection point.
                </p>
              )}
              {elim.consistent && elim.nullBasis.length === 1 && (
                <p>
                  Rank <KaTeXMath math="2" /> leaves <KaTeXMath math="3 - 2 = 1" /> free parameter:
                  the three planes share a common line passing through{" "}
                  <KaTeXMath math="\mathbf{x}_p" /> in nullspace direction{" "}
                  <KaTeXMath math="\mathbf{v}_1" />.
                </p>
              )}
              {elim.consistent && elim.nullBasis.length >= 2 && (
                <p>
                  Rank <KaTeXMath math={String(elim.rankA)} /> leaves{" "}
                  <KaTeXMath math={String(elim.nullBasis.length)} /> free parameters: all equations
                  collapse onto the same{" "}
                  {elim.nullBasis.length === 2 ? "plane" : "3D space"} of solutions.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
