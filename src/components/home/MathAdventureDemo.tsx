"use client";

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { SafeLink } from "@/components/navigation/SafeLink";
import {
  ArrowLeft,
  ArrowRight,
  FileText,
  Pause,
  Play,
  Plus,
  RotateCcw,
} from "lucide-react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { getAdaptiveAccentInk } from "@/lib/accentInk";

export type AdventureStopId = "limits" | "derivatives" | "integrals" | "statistics";

interface AdventureStopMeta {
  id: AdventureStopId;
  number: string;
  shortTitle: string;
  teaser: string;
  accentHex: string;
  headline: string;
  subtitle: string;
}

const ADVENTURE_STOPS: AdventureStopMeta[] = [
  {
    id: "limits",
    number: "01",
    shortTitle: "Limits",
    teaser: "Sneaking up on 0/0",
    accentHex: "#8D9FCE",
    headline: "Watch Left & Right Probes Converge on a Missing Point",
    subtitle:
      "Even when a function breaks at x = a, sneaking up from both sides reveals the hidden height.",
  },
  {
    id: "derivatives",
    number: "02",
    shortTitle: "Derivatives",
    teaser: "Secant snapping to tangent",
    accentHex: "#D35323",
    headline: "Collapse Step Size h to Turn Average Change Into Instant Speed",
    subtitle:
      "Slide h toward zero and watch the orange secant cord lock onto the green tangent line.",
  },
  {
    id: "integrals",
    number: "03",
    shortTitle: "Integrals",
    teaser: "Slices becoming smooth area",
    accentHex: "#029091",
    headline: "Refine Discrete Rectangles Until Error Vanishes Into Exact Area",
    subtitle:
      "Compare Left, Midpoint, and Right sampling as slices N multiply under the curve.",
  },
  {
    id: "statistics",
    number: "04",
    shortTitle: "Chance & Waves",
    teaser: "Order from randomness (CLT)",
    accentHex: "#D5658B",
    headline: "Draw Uniform Chaos and Watch the Bell Curve Emerge Automatically",
    subtitle:
      "Even flat uniform rolls turn into a tight Gaussian peak as soon as you average n draws together.",
  },
];

// ============================================================================
// Shared 2D SVG Coordinate Helpers
// ============================================================================
const SVG_W = 540;
const SVG_H = 300;
const PAD_L = 44;
const PAD_R = 18;
const PAD_T = 18;
const PAD_B = 30;
const PLOT_W = SVG_W - PAD_L - PAD_R;
const PLOT_H = SVG_H - PAD_T - PAD_B;

function mapX(x: number, xMin: number, xMax: number): number {
  return PAD_L + ((x - xMin) / (xMax - xMin)) * PLOT_W;
}

function mapY(y: number, yMin: number, yMax: number): number {
  return PAD_T + (1 - (y - yMin) / (yMax - yMin)) * PLOT_H;
}

function buildCurvePath(
  fn: (x: number) => number,
  xStart: number,
  xEnd: number,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  steps = 180
): string {
  const parts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = xStart + ((xEnd - xStart) * i) / steps;
    const y = fn(x);
    if (!Number.isFinite(y)) continue;
    const sx = mapX(x, xMin, xMax).toFixed(2);
    const sy = mapY(y, yMin, yMax).toFixed(2);
    parts.push(`${parts.length === 0 ? "M" : "L"}${sx},${sy}`);
  }
  return parts.join(" ");
}

// ============================================================================
// Stop 1: Limits Presets
// ============================================================================
type LimitPresetId = "hole" | "sinc" | "jump";

interface LimitPreset {
  id: LimitPresetId;
  label: string;
  a: number;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  trueLimit: number | null;
  holeY?: number;
  leftLimit: number;
  rightLimit: number;
  equationLatex: string;
  evalLeft: (x: number) => number;
  evalRight: (x: number) => number;
}

const LIMIT_PRESETS: Record<LimitPresetId, LimitPreset> = {
  hole: {
    id: "hole",
    label: "Removable Hole (x²−1)/(x−1)",
    a: 1,
    xMin: -0.5,
    xMax: 2.5,
    yMin: -0.2,
    yMax: 3.6,
    trueLimit: 2,
    holeY: 2,
    leftLimit: 2,
    rightLimit: 2,
    equationLatex:
      "\\lim_{x \\to 1} \\frac{x^2 - 1}{x - 1} = \\textcolor{#029091}{2}",
    evalLeft: (x) => (Math.abs(x - 1) < 1e-6 ? 2 : (x * x - 1) / (x - 1)),
    evalRight: (x) => (Math.abs(x - 1) < 1e-6 ? 2 : (x * x - 1) / (x - 1)),
  },
  sinc: {
    id: "sinc",
    label: "Sinc Wave sin(3x)/(3x)",
    a: 0,
    xMin: -2.2,
    xMax: 2.2,
    yMin: -0.45,
    yMax: 1.35,
    trueLimit: 1,
    holeY: 1,
    leftLimit: 1,
    rightLimit: 1,
    equationLatex:
      "\\lim_{x \\to 0} \\frac{\\sin(3x)}{3x} = \\textcolor{#029091}{1}",
    evalLeft: (x) => (Math.abs(x) < 1e-6 ? 1 : Math.sin(3 * x) / (3 * x)),
    evalRight: (x) => (Math.abs(x) < 1e-6 ? 1 : Math.sin(3 * x) / (3 * x)),
  },
  jump: {
    id: "jump",
    label: "Jump Cliff (LHL ≠ RHL)",
    a: 1,
    xMin: -0.5,
    xMax: 2.5,
    yMin: 0,
    yMax: 3.6,
    trueLimit: null,
    leftLimit: 1.4,
    rightLimit: 2.7,
    equationLatex:
      "\\text{LHL} = \\textcolor{#8D9FCE}{1.4} \\neq \\textcolor{#D35323}{2.7} = \\text{RHL} \\implies \\text{DNE}",
    evalLeft: (x) => 0.8 * x + 0.6,
    evalRight: (x) => 0.5 * x + 2.2,
  },
};

// ============================================================================
// Stop 2: Derivative Presets
// ============================================================================
type DerivPresetId = "parabola" | "sine" | "cubic";

interface DerivPreset {
  id: DerivPresetId;
  label: string;
  defaultX0: number;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  derivLatex: string;
  f: (x: number) => number;
  df: (x: number) => number;
}

const DERIV_PRESETS: Record<DerivPresetId, DerivPreset> = {
  parabola: {
    id: "parabola",
    label: "Parabola ½x²",
    defaultX0: 1.0,
    xMin: -1.8,
    xMax: 3.4,
    yMin: -0.4,
    yMax: 4.8,
    derivLatex: "f(x) = \\tfrac{1}{2}x^2, \\quad f'(x) = x",
    f: (x) => 0.5 * x * x,
    df: (x) => x,
  },
  sine: {
    id: "sine",
    label: "Sine Wave sin(x) + 1.2",
    defaultX0: 0.6,
    xMin: -2.0,
    xMax: 3.4,
    yMin: -0.2,
    yMax: 2.7,
    derivLatex: "f(x) = \\sin(x) + 1.2, \\quad f'(x) = \\cos(x)",
    f: (x) => Math.sin(x) + 1.2,
    df: (x) => Math.cos(x),
  },
  cubic: {
    id: "cubic",
    label: "Cubic Curve ¼x³ − 0.6x + 1.4",
    defaultX0: 1.1,
    xMin: -2.0,
    xMax: 3.1,
    yMin: -0.4,
    yMax: 4.2,
    derivLatex: "f(x) = \\tfrac{1}{4}x^3 - 0.6x + 1.4, \\quad f'(x) = \\tfrac{3}{4}x^2 - 0.6",
    f: (x) => 0.25 * x * x * x - 0.6 * x + 1.4,
    df: (x) => 0.75 * x * x - 0.6,
  },
};

// ============================================================================
// Stop 3: Integral Presets
// ============================================================================
type IntPresetId = "parabola" | "sine" | "exp";
type RiemannMethod = "left" | "midpoint" | "right";

interface IntPreset {
  id: IntPresetId;
  label: string;
  a: number;
  b: number;
  yMax: number;
  exact: number;
  integralLatex: string;
  f: (x: number) => number;
}

const INT_PRESETS: Record<IntPresetId, IntPreset> = {
  parabola: {
    id: "parabola",
    label: "Parabolic Arch 0.35x² + 0.4",
    a: 0,
    b: 3,
    yMax: 4.0,
    exact: 0.35 * 9 + 0.4 * 3,
    integralLatex: "\\int_{0}^{3} \\left(0.35x^2 + 0.4\\right)\\,dx",
    f: (x) => 0.35 * x * x + 0.4,
  },
  sine: {
    id: "sine",
    label: "Sine Hill sin(x) + 1.2",
    a: 0,
    b: 3,
    yMax: 2.6,
    exact: 1 - Math.cos(3) + 1.2 * 3,
    integralLatex: "\\int_{0}^{3} \\left(\\sin(x) + 1.2\\right)\\,dx",
    f: (x) => Math.sin(x) + 1.2,
  },
  exp: {
    id: "exp",
    label: "Growth Curve 0.6e^{0.45x}",
    a: 0,
    b: 3,
    yMax: 2.6,
    exact: (0.6 / 0.45) * (Math.exp(1.35) - 1),
    integralLatex: "\\int_{0}^{3} 0.6e^{0.45x}\\,dx",
    f: (x) => 0.6 * Math.exp(0.45 * x),
  },
};

// ============================================================================
// Stop 4: Deterministic Seeded CLT Simulation Helpers
// ============================================================================
function mulberry32(seed: number) {
  let state = seed >>> 0;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateSampleMeans(nPerSample: number, count: number, startSeed: number) {
  const rng = mulberry32(startSeed);
  const means: number[] = [];
  for (let i = 0; i < count; i++) {
    let sum = 0;
    for (let j = 0; j < nPerSample; j++) {
      sum += rng() * 10;
    }
    means.push(sum / nPerSample);
  }
  return {
    means,
    nextSeed: Math.floor(rng() * 0xffffffff) >>> 0,
  };
}

function normalPdf(x: number, mu: number, sigma: number): number {
  const z = (x - mu) / sigma;
  return (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * z * z);
}

// ============================================================================
// Main Walkthrough Studio Component
// ============================================================================
export function MathAdventureDemo() {
  const uid = useId();
  const [activeStop, setActiveStop] = useState<AdventureStopId>("limits");
  const tabRefs = useRef<Record<AdventureStopId, HTMLButtonElement | null>>({
    limits: null,
    derivatives: null,
    integrals: null,
    statistics: null,
  });

  // Stop 1: Limits State
  const [limPresetId, setLimPresetId] = useState<LimitPresetId>("hole");
  const [delta, setDelta] = useState<number>(0.55);
  const [isLimPlaying, setIsLimPlaying] = useState<boolean>(false);

  // Stop 2: Derivatives State
  const [derivPresetId, setDerivPresetId] = useState<DerivPresetId>("parabola");
  const [x0, setX0] = useState<number>(1.0);
  const [stepH, setStepH] = useState<number>(1.1);
  const [isDerivPlaying, setIsDerivPlaying] = useState<boolean>(false);

  // Stop 3: Integrals State
  const [intPresetId, setIntPresetId] = useState<IntPresetId>("parabola");
  const [slices, setSlices] = useState<number>(8);
  const [method, setMethod] = useState<RiemannMethod>("midpoint");
  const [isIntPlaying, setIsIntPlaying] = useState<boolean>(false);

  // Stop 4: Statistics CLT State (deterministic initial seed for SSR/CSR parity)
  const [cltN, setCltN] = useState<number>(5);
  const [samples, setSamples] = useState<number[]>(() =>
    generateSampleMeans(5, 60, 5 * 104729 + 1337).means
  );
  const [cltSeed, setCltSeed] = useState<number>(
    () => generateSampleMeans(5, 60, 5 * 104729 + 1337).nextSeed
  );
  const [isCltPlaying, setIsCltPlaying] = useState<boolean>(false);

  // Support deep hash links (#adventure-limits, #adventure-derivatives, etc.)
  useEffect(() => {
    const syncFromHash = () => {
      const h = window.location.hash.replace("#", "");
      if (h === "adventure-limits") setActiveStop("limits");
      else if (h === "adventure-derivatives") setActiveStop("derivatives");
      else if (h === "adventure-integrals") setActiveStop("integrals");
      else if (h === "adventure-statistics") setActiveStop("statistics");
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  // Stop animations when switching stops or unmounting
  const switchStop = useCallback((nextId: AdventureStopId) => {
    setIsLimPlaying(false);
    setIsDerivPlaying(false);
    setIsIntPlaying(false);
    setIsCltPlaying(false);
    setActiveStop(nextId);
  }, []);

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let targetIdx: number | null = null;
    if (e.key === "ArrowRight") targetIdx = (idx + 1) % ADVENTURE_STOPS.length;
    else if (e.key === "ArrowLeft")
      targetIdx = (idx - 1 + ADVENTURE_STOPS.length) % ADVENTURE_STOPS.length;
    else if (e.key === "Home") targetIdx = 0;
    else if (e.key === "End") targetIdx = ADVENTURE_STOPS.length - 1;

    if (targetIdx !== null) {
      e.preventDefault();
      const targetStop = ADVENTURE_STOPS[targetIdx].id;
      switchStop(targetStop);
      tabRefs.current[targetStop]?.focus();
    }
  };

  // Stop 1 RAF animation
  useEffect(() => {
    if (!isLimPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setDelta((prev) => {
        const next = prev - dt * 0.42;
        if (next <= 0.02) {
          setIsLimPlaying(false);
          return 0.02;
        }
        return Number(next.toFixed(3));
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isLimPlaying]);

  // Stop 2 RAF animation
  useEffect(() => {
    if (!isDerivPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setStepH((prev) => {
        const next = prev - dt * 0.6;
        if (next <= 0.02) {
          setIsDerivPlaying(false);
          return 0.02;
        }
        return Number(next.toFixed(3));
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isDerivPlaying]);

  // Stop 3 interval animation
  useEffect(() => {
    if (!isIntPlaying) return;
    const id = window.setInterval(() => {
      setSlices((prev) => {
        if (prev >= 48) {
          setIsIntPlaying(false);
          return 48;
        }
        return Math.min(48, prev + 2);
      });
    }, 110);
    return () => window.clearInterval(id);
  }, [isIntPlaying]);

  // Stop 4 interval auto-drop
  useEffect(() => {
    if (!isCltPlaying) return;
    const id = window.setInterval(() => {
      setCltSeed((prevSeed) => {
        const batch = generateSampleMeans(cltN, 6, prevSeed);
        setSamples((prevSamples) => {
          if (prevSamples.length >= 2400) {
            setIsCltPlaying(false);
            return prevSamples;
          }
          return [...prevSamples, ...batch.means];
        });
        return batch.nextSeed;
      });
    }, 130);
    return () => window.clearInterval(id);
  }, [isCltPlaying, cltN]);

  // ============================================================================
  // Computed Geometry for Each Stop
  // ============================================================================
  const limPreset = LIMIT_PRESETS[limPresetId];
  const xLeftProbe = limPreset.a - delta;
  const xRightProbe = limPreset.a + delta;
  const yLeftProbe = limPreset.evalLeft(xLeftProbe);
  const yRightProbe = limPreset.evalRight(xRightProbe);

  const derivPreset = DERIV_PRESETS[derivPresetId];
  const fx0 = derivPreset.f(x0);
  const trueSlope = derivPreset.df(x0);
  const x1 = x0 + stepH;
  const fx1 = derivPreset.f(x1);
  const secantSlope = (fx1 - fx0) / stepH;
  const slopeGap = Math.abs(secantSlope - trueSlope);

  const intPreset = INT_PRESETS[intPresetId];
  const intBars = useMemo(() => {
    const dx = (intPreset.b - intPreset.a) / slices;
    const list: { xLeft: number; sampleX: number; h: number; dx: number }[] = [];
    let sum = 0;
    for (let i = 0; i < slices; i++) {
      const xl = intPreset.a + i * dx;
      const sx =
        method === "left"
          ? xl
          : method === "right"
          ? xl + dx
          : xl + 0.5 * dx;
      const h = intPreset.f(sx);
      sum += h * dx;
      list.push({ xLeft: xl, sampleX: sx, h, dx });
    }
    return {
      list,
      riemannSum: sum,
      relErrPct: Math.abs((sum - intPreset.exact) / intPreset.exact) * 100,
    };
  }, [intPreset, slices, method]);

  const cltStats = useMemo(() => {
    const binCount = 20;
    const binWidth = 10 / binCount;
    const counts = new Array<number>(binCount).fill(0);
    let sum = 0;
    for (const v of samples) {
      sum += v;
      const idx = Math.min(binCount - 1, Math.max(0, Math.floor(v / binWidth)));
      counts[idx]++;
    }
    const total = samples.length || 1;
    const empMean = sum / total;
    let sqDiff = 0;
    for (const v of samples) {
      sqDiff += (v - empMean) * (v - empMean);
    }
    const empSd = Math.sqrt(sqDiff / Math.max(1, total - 1));
    const theoSigma = Math.sqrt(100 / 12 / cltN);
    const densities = counts.map((c) => c / (total * binWidth));
    const maxTheoryY = cltN === 1 ? 0.1 : normalPdf(5, 5, theoSigma);
    const maxDensity = Math.max(0.22, maxTheoryY * 1.18, ...densities, 0.25);

    return {
      binWidth,
      densities,
      maxDensity,
      total: samples.length,
      empMean,
      empSd,
      theoSigma,
    };
  }, [samples, cltN]);

  const activeIndex = ADVENTURE_STOPS.findIndex((s) => s.id === activeStop);
  const stopMeta = ADVENTURE_STOPS[activeIndex];
  const prevStop = activeIndex > 0 ? ADVENTURE_STOPS[activeIndex - 1] : null;
  const nextStop =
    activeIndex < ADVENTURE_STOPS.length - 1
      ? ADVENTURE_STOPS[activeIndex + 1]
      : null;

  const activeAccentInk = getAdaptiveAccentInk(stopMeta.accentHex);

  return (
    <div className="border border-[var(--border-strong)] bg-[var(--bg-panel)]">
      {/* Top Row: Semantic Single-Row Horizontally Scrollable Adventure Stepper */}
      <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 pt-2.5">
        <div
          role="tablist"
          aria-label="Math adventure stops"
          className="flex flex-nowrap overflow-x-auto gap-1.5 pb-0.5"
        >
          {ADVENTURE_STOPS.map((stop, idx) => {
            const isSelected = stop.id === activeStop;
            const tabInk = getAdaptiveAccentInk(stop.accentHex);
            return (
              <button
                key={stop.id}
                ref={(el) => {
                  tabRefs.current[stop.id] = el;
                }}
                id={`${uid}-tab-${stop.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => switchStop(stop.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`flex-none px-3.5 py-2 text-left border border-b-[3px] transition-colors cursor-pointer flex items-center gap-2.5 ${
                  isSelected
                    ? "border-[var(--border-strong)] bg-[var(--bg-panel)] text-[var(--text-primary)]"
                    : "border-transparent border-b-transparent bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-panel)] hover:text-[var(--text-primary)]"
                }`}
                style={{
                  borderBottomColor: isSelected ? stop.accentHex : "transparent",
                }}
              >
                <span
                  className="w-2.5 h-2.5 shrink-0 inline-block"
                  style={{ backgroundColor: stop.accentHex }}
                  aria-hidden="true"
                />
                <span className="flex flex-col leading-tight">
                  <span className="text-xs font-sans font-semibold whitespace-nowrap">
                    <span
                      className="font-tabular-mono mr-1.5"
                      style={{ color: isSelected ? tabInk : undefined }}
                    >
                      {stop.number}
                    </span>
                    {stop.shortTitle}
                  </span>
                  <span className="text-[11px] font-sans text-[var(--text-muted)] whitespace-nowrap hidden sm:inline">
                    {stop.teaser}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Tab Panel */}
      <div
        role="tabpanel"
        aria-labelledby={`${uid}-tab-${activeStop}`}
        tabIndex={0}
        className="p-4 sm:p-5 space-y-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--math-ink-x)]"
      >
        {/* Stop Headline & Contextual Summary */}
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
          <div className="space-y-1 max-w-2xl min-w-0">
            <span
              className="text-[11px] font-tabular-mono uppercase tracking-wider font-semibold block"
              style={{ color: activeAccentInk }}
            >
              STOP {stopMeta.number} OF 04 · INTERACTIVE DEMO
            </span>
            <h3 className="font-math-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
              {stopMeta.headline}
            </h3>
            <p className="font-math-serif text-sm text-[var(--text-secondary)]">
              {stopMeta.subtitle}
            </p>
          </div>
        </div>

        {/* ================================================================ */}
        {/* STOP 1: LIMITS                                                   */}
        {/* ================================================================ */}
        {activeStop === "limits" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-7 min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 flex flex-col justify-between">
              <svg
                viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                role="img"
                aria-label={`Interactive limit graph for ${limPreset.label} with approach probes at distance delta equals ${delta.toFixed(2)}`}
                className="w-full h-[270px] sm:h-[295px]"
              >
                {/* Grid */}
                {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                  const gx = PAD_L + t * PLOT_W;
                  const gy = PAD_T + t * PLOT_H;
                  return (
                    <g key={t}>
                      <line
                        x1={gx}
                        y1={PAD_T}
                        x2={gx}
                        y2={SVG_H - PAD_B}
                        stroke="var(--border-subtle)"
                        strokeDasharray="2 3"
                      />
                      <line
                        x1={PAD_L}
                        y1={gy}
                        x2={SVG_W - PAD_R}
                        y2={gy}
                        stroke="var(--border-subtle)"
                        strokeDasharray="2 3"
                      />
                    </g>
                  );
                })}
                {/* Axes */}
                {limPreset.yMin <= 0 && limPreset.yMax >= 0 && (
                  <line
                    x1={PAD_L}
                    y1={mapY(0, limPreset.yMin, limPreset.yMax)}
                    x2={SVG_W - PAD_R}
                    y2={mapY(0, limPreset.yMin, limPreset.yMax)}
                    stroke="var(--border-strong)"
                    strokeWidth="1.2"
                  />
                )}
                {limPreset.xMin <= 0 && limPreset.xMax >= 0 && (
                  <line
                    x1={mapX(0, limPreset.xMin, limPreset.xMax)}
                    y1={PAD_T}
                    x2={mapX(0, limPreset.xMin, limPreset.xMax)}
                    y2={SVG_H - PAD_B}
                    stroke="var(--border-strong)"
                    strokeWidth="1.2"
                  />
                )}

                {/* Vertical x = a guide */}
                <line
                  x1={mapX(limPreset.a, limPreset.xMin, limPreset.xMax)}
                  y1={PAD_T}
                  x2={mapX(limPreset.a, limPreset.xMin, limPreset.xMax)}
                  y2={SVG_H - PAD_B}
                  stroke="var(--math-ink-grid)"
                  strokeDasharray="4 4"
                  strokeWidth="1.4"
                />

                {/* Curve paths */}
                <path
                  d={buildCurvePath(
                    limPreset.evalLeft,
                    limPreset.xMin,
                    limPreset.a - 0.012,
                    limPreset.xMin,
                    limPreset.xMax,
                    limPreset.yMin,
                    limPreset.yMax,
                    90
                  )}
                  fill="none"
                  stroke="var(--math-ink-x)"
                  strokeWidth="2.5"
                />
                <path
                  d={buildCurvePath(
                    limPreset.evalRight,
                    limPreset.a + 0.012,
                    limPreset.xMax,
                    limPreset.xMin,
                    limPreset.xMax,
                    limPreset.yMin,
                    limPreset.yMax,
                    90
                  )}
                  fill="none"
                  stroke="var(--math-ink-x)"
                  strokeWidth="2.5"
                />

                {/* Hole or jump markers at x = a */}
                {limPreset.holeY !== undefined ? (
                  <circle
                    cx={mapX(limPreset.a, limPreset.xMin, limPreset.xMax)}
                    cy={mapY(limPreset.holeY, limPreset.yMin, limPreset.yMax)}
                    r="5.5"
                    fill="var(--bg-canvas)"
                    stroke="var(--math-ink-upper)"
                    strokeWidth="2.2"
                  />
                ) : (
                  <>
                    <circle
                      cx={mapX(limPreset.a, limPreset.xMin, limPreset.xMax)}
                      cy={mapY(limPreset.leftLimit, limPreset.yMin, limPreset.yMax)}
                      r="5"
                      fill="var(--bg-canvas)"
                      stroke="var(--math-ink-x)"
                      strokeWidth="2"
                    />
                    <circle
                      cx={mapX(limPreset.a, limPreset.xMin, limPreset.xMax)}
                      cy={mapY(limPreset.rightLimit, limPreset.yMin, limPreset.yMax)}
                      r="5"
                      fill="var(--math-ink-sweep)"
                    />
                  </>
                )}

                {/* Left & Right Probe Projections */}
                <line
                  x1={mapX(xLeftProbe, limPreset.xMin, limPreset.xMax)}
                  y1={mapY(yLeftProbe, limPreset.yMin, limPreset.yMax)}
                  x2={mapX(limPreset.a, limPreset.xMin, limPreset.xMax)}
                  y2={mapY(yLeftProbe, limPreset.yMin, limPreset.yMax)}
                  stroke="var(--math-ink-x)"
                  strokeDasharray="3 3"
                  strokeWidth="1.3"
                />
                <line
                  x1={mapX(xRightProbe, limPreset.xMin, limPreset.xMax)}
                  y1={mapY(yRightProbe, limPreset.yMin, limPreset.yMax)}
                  x2={mapX(limPreset.a, limPreset.xMin, limPreset.xMax)}
                  y2={mapY(yRightProbe, limPreset.yMin, limPreset.yMax)}
                  stroke="var(--math-ink-sweep)"
                  strokeDasharray="3 3"
                  strokeWidth="1.3"
                />

                {/* Probe dots */}
                <circle
                  cx={mapX(xLeftProbe, limPreset.xMin, limPreset.xMax)}
                  cy={mapY(yLeftProbe, limPreset.yMin, limPreset.yMax)}
                  r="6"
                  fill="#8D9FCE"
                  stroke="var(--bg-canvas)"
                  strokeWidth="1.5"
                />
                <circle
                  cx={mapX(xRightProbe, limPreset.xMin, limPreset.xMax)}
                  cy={mapY(yRightProbe, limPreset.yMin, limPreset.yMax)}
                  r="6"
                  fill="#D35323"
                  stroke="var(--bg-canvas)"
                  strokeWidth="1.5"
                />

                {/* Axis caption */}
                <text
                  x={mapX(limPreset.a, limPreset.xMin, limPreset.xMax)}
                  y={SVG_H - 10}
                  textAnchor="middle"
                  className="fill-[var(--text-secondary)] text-[11px] font-tabular-mono"
                >
                  x = {limPreset.a}
                </text>
              </svg>

              <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs font-tabular-mono text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#8D9FCE] inline-block" aria-hidden="true" />
                  Left Probe (a − δ)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#D35323] inline-block" aria-hidden="true" />
                  Right Probe (a + δ)
                </span>
                <span>Target a = {limPreset.a}</span>
              </div>
            </div>

            <div className="lg:col-span-5 min-w-0 flex flex-col justify-between gap-3">
              <div className="space-y-3">
                {/* Presets */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
                    Pick a Scenario
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(Object.values(LIMIT_PRESETS) as LimitPreset[]).map((p) => {
                      const active = p.id === limPresetId;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setIsLimPlaying(false);
                            setLimPresetId(p.id);
                          }}
                          className={`px-2.5 py-1.5 text-xs font-sans border transition-colors cursor-pointer ${
                            active
                              ? "border-[var(--border-strong)] bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] font-semibold"
                              : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          {p.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Slider + Animate Controls */}
                <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor={`${uid}-delta-slider`}
                      className="text-xs font-sans font-medium text-[var(--text-primary)]"
                    >
                      Approach Distance (δ)
                    </label>
                    <span className="text-xs font-tabular-mono text-[var(--math-ink-x)] font-semibold">
                      δ = {delta.toFixed(2)}
                    </span>
                  </div>
                  <input
                    id={`${uid}-delta-slider`}
                    type="range"
                    min={0.02}
                    max={1.2}
                    step={0.01}
                    value={delta}
                    onChange={(e) => {
                      setIsLimPlaying(false);
                      setDelta(Number(e.target.value));
                    }}
                    className="w-full accent-[#8D9FCE] cursor-pointer"
                  />
                  <div className="flex items-center gap-2 pt-0.5">
                    <button
                      type="button"
                      aria-pressed={isLimPlaying}
                      onClick={() => {
                        if (!isLimPlaying && delta <= 0.04) setDelta(1.1);
                        setIsLimPlaying((p) => !p);
                      }}
                      className="px-3 py-1.5 border border-[var(--border-strong)] bg-[#8D9FCE] text-[#1E1F22] text-xs font-sans font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-95"
                    >
                      {isLimPlaying ? (
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{isLimPlaying ? "Pause" : "Animate Approach"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsLimPlaying(false);
                        setDelta(0.55);
                      }}
                      className="px-2.5 py-1.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] hover:bg-[var(--bg-panel-elevated)] text-xs font-sans text-[var(--text-secondary)] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  </div>
                </div>

                {/* Live Equation */}
                <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 text-center overflow-x-auto">
                  <KaTeXMath math={limPreset.equationLatex} />
                </div>

                {/* Telemetry Readout */}
                <div className="grid grid-cols-1 min-[360px]:grid-cols-3 gap-2">
                  <div className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2">
                    <span className="text-[10px] font-tabular-mono uppercase text-[var(--text-muted)] block">
                      Left f(a−δ)
                    </span>
                    <span className="text-sm font-tabular-mono font-semibold text-[var(--math-ink-x)]">
                      {yLeftProbe.toFixed(3)}
                    </span>
                  </div>
                  <div className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2">
                    <span className="text-[10px] font-tabular-mono uppercase text-[var(--text-muted)] block">
                      Right f(a+δ)
                    </span>
                    <span className="text-sm font-tabular-mono font-semibold text-[var(--math-ink-sweep)]">
                      {yRightProbe.toFixed(3)}
                    </span>
                  </div>
                  <div className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2">
                    <span className="text-[10px] font-tabular-mono uppercase text-[var(--text-muted)] block">
                      True Limit L
                    </span>
                    <span
                      className="text-sm font-tabular-mono font-semibold"
                      style={{
                        color:
                          limPreset.trueLimit !== null
                            ? "var(--math-ink-z)"
                            : "var(--math-ink-upper)",
                      }}
                    >
                      {limPreset.trueLimit !== null
                        ? limPreset.trueLimit.toFixed(3)
                        : "DNE"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct Interlinks */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <SafeLink
                  href="/single-variable-calculus/limits-continuity/limits"
                  className="px-3.5 py-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-sans font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Try Full Limits Lab</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--math-ink-x)]" aria-hidden="true" />
                </SafeLink>
                <SafeLink
                  href="/formulas/limits"
                  className="px-3 py-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-sans text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Limits Formula Sheet</span>
                </SafeLink>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* STOP 2: DERIVATIVES                                              */}
        {/* ================================================================ */}
        {activeStop === "derivatives" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-7 min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 flex flex-col justify-between">
              <svg
                viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                role="img"
                aria-label={`Secant to tangent slope visualization for ${derivPreset.label} at x0=${x0.toFixed(2)} and step h=${stepH.toFixed(2)}`}
                className="w-full h-[270px] sm:h-[295px]"
              >
                {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                  const gx = PAD_L + t * PLOT_W;
                  const gy = PAD_T + t * PLOT_H;
                  return (
                    <g key={t}>
                      <line
                        x1={gx}
                        y1={PAD_T}
                        x2={gx}
                        y2={SVG_H - PAD_B}
                        stroke="var(--border-subtle)"
                        strokeDasharray="2 3"
                      />
                      <line
                        x1={PAD_L}
                        y1={gy}
                        x2={SVG_W - PAD_R}
                        y2={gy}
                        stroke="var(--border-subtle)"
                        strokeDasharray="2 3"
                      />
                    </g>
                  );
                })}
                <line
                  x1={PAD_L}
                  y1={mapY(0, derivPreset.yMin, derivPreset.yMax)}
                  x2={SVG_W - PAD_R}
                  y2={mapY(0, derivPreset.yMin, derivPreset.yMax)}
                  stroke="var(--border-strong)"
                  strokeWidth="1.2"
                />
                <line
                  x1={mapX(0, derivPreset.xMin, derivPreset.xMax)}
                  y1={PAD_T}
                  x2={mapX(0, derivPreset.xMin, derivPreset.xMax)}
                  y2={SVG_H - PAD_B}
                  stroke="var(--border-strong)"
                  strokeWidth="1.2"
                />

                {/* Function curve */}
                <path
                  d={buildCurvePath(
                    derivPreset.f,
                    derivPreset.xMin,
                    derivPreset.xMax,
                    derivPreset.xMin,
                    derivPreset.xMax,
                    derivPreset.yMin,
                    derivPreset.yMax
                  )}
                  fill="none"
                  stroke="var(--math-ink-x)"
                  strokeWidth="2.5"
                />

                {/* Exact Tangent Line at x0 */}
                <line
                  x1={mapX(derivPreset.xMin, derivPreset.xMin, derivPreset.xMax)}
                  y1={mapY(
                    fx0 + trueSlope * (derivPreset.xMin - x0),
                    derivPreset.yMin,
                    derivPreset.yMax
                  )}
                  x2={mapX(derivPreset.xMax, derivPreset.xMin, derivPreset.xMax)}
                  y2={mapY(
                    fx0 + trueSlope * (derivPreset.xMax - x0),
                    derivPreset.yMin,
                    derivPreset.yMax
                  )}
                  stroke="var(--math-ink-y)"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />

                {/* Live Secant Line */}
                <line
                  x1={mapX(derivPreset.xMin, derivPreset.xMin, derivPreset.xMax)}
                  y1={mapY(
                    fx0 + secantSlope * (derivPreset.xMin - x0),
                    derivPreset.yMin,
                    derivPreset.yMax
                  )}
                  x2={mapX(derivPreset.xMax, derivPreset.xMin, derivPreset.xMax)}
                  y2={mapY(
                    fx0 + secantSlope * (derivPreset.xMax - x0),
                    derivPreset.yMin,
                    derivPreset.yMax
                  )}
                  stroke="#D35323"
                  strokeWidth="2.2"
                />

                {/* Rise / Run triangle */}
                <line
                  x1={mapX(x0, derivPreset.xMin, derivPreset.xMax)}
                  y1={mapY(fx0, derivPreset.yMin, derivPreset.yMax)}
                  x2={mapX(x1, derivPreset.xMin, derivPreset.xMax)}
                  y2={mapY(fx0, derivPreset.yMin, derivPreset.yMax)}
                  stroke="var(--math-ink-grid)"
                  strokeDasharray="3 3"
                  strokeWidth="1.5"
                />
                <line
                  x1={mapX(x1, derivPreset.xMin, derivPreset.xMax)}
                  y1={mapY(fx0, derivPreset.yMin, derivPreset.yMax)}
                  x2={mapX(x1, derivPreset.xMin, derivPreset.xMax)}
                  y2={mapY(fx1, derivPreset.yMin, derivPreset.yMax)}
                  stroke="var(--math-ink-grid)"
                  strokeDasharray="3 3"
                  strokeWidth="1.5"
                />

                {/* Anchor & Moving Points */}
                <circle
                  cx={mapX(x0, derivPreset.xMin, derivPreset.xMax)}
                  cy={mapY(fx0, derivPreset.yMin, derivPreset.yMax)}
                  r="6"
                  fill="#96B898"
                  stroke="var(--bg-canvas)"
                  strokeWidth="1.5"
                />
                <circle
                  cx={mapX(x1, derivPreset.xMin, derivPreset.xMax)}
                  cy={mapY(fx1, derivPreset.yMin, derivPreset.yMax)}
                  r="5.5"
                  fill="#D35323"
                  stroke="var(--bg-canvas)"
                  strokeWidth="1.5"
                />
              </svg>

              <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs font-tabular-mono text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#D35323] inline-block" aria-hidden="true" />
                  Secant Line (x₀ + h)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#96B898] inline-block" aria-hidden="true" />
                  True Tangent at x₀
                </span>
                <span>h = {stepH.toFixed(2)}</span>
              </div>
            </div>

            <div className="lg:col-span-5 min-w-0 flex flex-col justify-between gap-3">
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
                    Pick a Curve
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(Object.values(DERIV_PRESETS) as DerivPreset[]).map((p) => {
                      const active = p.id === derivPresetId;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setIsDerivPlaying(false);
                            setDerivPresetId(p.id);
                            setX0(p.defaultX0);
                          }}
                          className={`px-2.5 py-1.5 text-xs font-sans border transition-colors cursor-pointer ${
                            active
                              ? "border-[var(--border-strong)] bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] font-semibold"
                              : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          {p.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <label
                          htmlFor={`${uid}-x0-slider`}
                          className="font-sans font-medium text-[var(--text-primary)]"
                        >
                          Base Point (x₀)
                        </label>
                        <span className="font-tabular-mono text-[var(--math-ink-y)]">
                          {x0.toFixed(2)}
                        </span>
                      </div>
                      <input
                        id={`${uid}-x0-slider`}
                        type="range"
                        min={-1.2}
                        max={1.6}
                        step={0.05}
                        value={x0}
                        onChange={(e) => setX0(Number(e.target.value))}
                        className="w-full accent-[#96B898] cursor-pointer"
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <label
                          htmlFor={`${uid}-h-slider`}
                          className="font-sans font-medium text-[var(--text-primary)]"
                        >
                          Step Size (h)
                        </label>
                        <span className="font-tabular-mono text-[var(--math-ink-sweep)]">
                          {stepH.toFixed(2)}
                        </span>
                      </div>
                      <input
                        id={`${uid}-h-slider`}
                        type="range"
                        min={0.02}
                        max={1.6}
                        step={0.01}
                        value={stepH}
                        onChange={(e) => {
                          setIsDerivPlaying(false);
                          setStepH(Number(e.target.value));
                        }}
                        className="w-full accent-[#D35323] cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-0.5">
                    <button
                      type="button"
                      aria-pressed={isDerivPlaying}
                      onClick={() => {
                        if (!isDerivPlaying && stepH <= 0.04) setStepH(1.4);
                        setIsDerivPlaying((p) => !p);
                      }}
                      className="px-3 py-1.5 border border-[var(--border-strong)] bg-[#9E360E] text-[#FFFBE4] text-xs font-sans font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-95"
                    >
                      {isDerivPlaying ? (
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{isDerivPlaying ? "Pause" : "Animate h → 0"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsDerivPlaying(false);
                        setX0(derivPreset.defaultX0);
                        setStepH(1.1);
                      }}
                      className="px-2.5 py-1.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] hover:bg-[var(--bg-panel-elevated)] text-xs font-sans text-[var(--text-secondary)] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  </div>
                </div>

                <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 text-center overflow-x-auto">
                  <KaTeXMath math={derivPreset.derivLatex} />
                </div>

                <div className="grid grid-cols-1 min-[360px]:grid-cols-3 gap-2">
                  <div className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2">
                    <span className="text-[10px] font-tabular-mono uppercase text-[var(--text-muted)] block">
                      Secant Slope
                    </span>
                    <span className="text-sm font-tabular-mono font-semibold text-[var(--math-ink-sweep)]">
                      {secantSlope.toFixed(3)}
                    </span>
                  </div>
                  <div className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2">
                    <span className="text-[10px] font-tabular-mono uppercase text-[var(--text-muted)] block">
                      True f&apos;(x₀)
                    </span>
                    <span className="text-sm font-tabular-mono font-semibold text-[var(--math-ink-y)]">
                      {trueSlope.toFixed(3)}
                    </span>
                  </div>
                  <div className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2">
                    <span className="text-[10px] font-tabular-mono uppercase text-[var(--text-muted)] block">
                      Slope Gap
                    </span>
                    <span className="text-sm font-tabular-mono font-semibold text-[var(--text-primary)]">
                      {slopeGap.toFixed(3)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <SafeLink
                  href="/single-variable-calculus/differential-calculus/secant-tangent-homotopy"
                  className="px-3.5 py-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-sans font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Try Full Derivative Lab</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--math-ink-sweep)]" aria-hidden="true" />
                </SafeLink>
                <SafeLink
                  href="/formulas/derivatives"
                  className="px-3 py-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-sans text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Derivatives Formula Sheet</span>
                </SafeLink>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* STOP 3: RIEMANN INTEGRALS                                        */}
        {/* ================================================================ */}
        {activeStop === "integrals" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-7 min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 flex flex-col justify-between">
              <svg
                viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                role="img"
                aria-label={`Riemann integral bars with N=${slices} ${method} slices under ${intPreset.label}`}
                className="w-full h-[270px] sm:h-[295px]"
              >
                {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                  const gx = PAD_L + t * PLOT_W;
                  const gy = PAD_T + t * PLOT_H;
                  return (
                    <g key={t}>
                      <line
                        x1={gx}
                        y1={PAD_T}
                        x2={gx}
                        y2={SVG_H - PAD_B}
                        stroke="var(--border-subtle)"
                        strokeDasharray="2 3"
                      />
                      <line
                        x1={PAD_L}
                        y1={gy}
                        x2={SVG_W - PAD_R}
                        y2={gy}
                        stroke="var(--border-subtle)"
                        strokeDasharray="2 3"
                      />
                    </g>
                  );
                })}
                <line
                  x1={PAD_L}
                  y1={mapY(0, 0, intPreset.yMax)}
                  x2={SVG_W - PAD_R}
                  y2={mapY(0, 0, intPreset.yMax)}
                  stroke="var(--border-strong)"
                  strokeWidth="1.2"
                />
                <line
                  x1={mapX(0, intPreset.a, intPreset.b)}
                  y1={PAD_T}
                  x2={mapX(0, intPreset.a, intPreset.b)}
                  y2={SVG_H - PAD_B}
                  stroke="var(--border-strong)"
                  strokeWidth="1.2"
                />

                {/* Riemann Rectangles */}
                {intBars.list.map((bar, i) => {
                  const x0Px = mapX(bar.xLeft, intPreset.a, intPreset.b);
                  const x1Px = mapX(bar.xLeft + bar.dx, intPreset.a, intPreset.b);
                  const yZero = mapY(0, 0, intPreset.yMax);
                  const yTop = mapY(bar.h, 0, intPreset.yMax);
                  const w = Math.max(1, x1Px - x0Px);
                  return (
                    <g key={i}>
                      <rect
                        x={x0Px}
                        y={yTop}
                        width={w}
                        height={Math.max(1, yZero - yTop)}
                        fill="#029091"
                        fillOpacity="0.32"
                        stroke="#029091"
                        strokeWidth="1"
                      />
                      {slices <= 20 && (
                        <circle
                          cx={mapX(bar.sampleX, intPreset.a, intPreset.b)}
                          cy={yTop}
                          r="3"
                          fill="var(--math-plot-diff)"
                          stroke="#1E1F22"
                          strokeWidth="1"
                        />
                      )}
                    </g>
                  );
                })}

                {/* Smooth Curve */}
                <path
                  d={buildCurvePath(
                    intPreset.f,
                    intPreset.a,
                    intPreset.b,
                    intPreset.a,
                    intPreset.b,
                    0,
                    intPreset.yMax
                  )}
                  fill="none"
                  stroke="var(--math-ink-x)"
                  strokeWidth="2.5"
                />

                <text
                  x={mapX(0, intPreset.a, intPreset.b)}
                  y={SVG_H - 10}
                  textAnchor="middle"
                  className="fill-[var(--text-secondary)] text-[11px] font-tabular-mono"
                >
                  x = 0
                </text>
                <text
                  x={mapX(3, intPreset.a, intPreset.b)}
                  y={SVG_H - 10}
                  textAnchor="middle"
                  className="fill-[var(--text-secondary)] text-[11px] font-tabular-mono"
                >
                  x = 3
                </text>
              </svg>

              <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs font-tabular-mono text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#029091] inline-block" aria-hidden="true" />
                  Area Slices ({slices})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[var(--math-plot-diff)] border border-[#1E1F22] inline-block" aria-hidden="true" />
                  Sample Height f(x*)
                </span>
                <span>Rule: {method}</span>
              </div>
            </div>

            <div className="lg:col-span-5 min-w-0 flex flex-col justify-between gap-3">
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
                    Pick a Curve
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(Object.values(INT_PRESETS) as IntPreset[]).map((p) => {
                      const active = p.id === intPresetId;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setIsIntPlaying(false);
                            setIntPresetId(p.id);
                          }}
                          className={`px-2.5 py-1.5 text-xs font-sans border transition-colors cursor-pointer ${
                            active
                              ? "border-[var(--border-strong)] bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] font-semibold"
                              : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          {p.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor={`${uid}-slices-slider`}
                      className="text-xs font-sans font-medium text-[var(--text-primary)]"
                    >
                      Number of Slices (N)
                    </label>
                    <span className="text-xs font-tabular-mono text-[var(--math-ink-z)] font-semibold">
                      N = {slices}
                    </span>
                  </div>
                  <input
                    id={`${uid}-slices-slider`}
                    type="range"
                    min={3}
                    max={48}
                    step={1}
                    value={slices}
                    onChange={(e) => {
                      setIsIntPlaying(false);
                      setSlices(Number(e.target.value));
                    }}
                    className="w-full accent-[#029091] cursor-pointer"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                    <div
                      role="group"
                      aria-label="Rectangle sampling method"
                      className="inline-flex border border-[var(--border-subtle)]"
                    >
                      {(["left", "midpoint", "right"] as RiemannMethod[]).map((m) => (
                        <button
                          key={m}
                          type="button"
                          aria-pressed={method === m}
                          onClick={() => setMethod(m)}
                          className={`px-2.5 py-1 text-xs font-sans capitalize cursor-pointer ${
                            method === m
                              ? "bg-[#016869] text-[#FFFBE4] font-semibold"
                              : "bg-[var(--bg-panel)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-pressed={isIntPlaying}
                        onClick={() => {
                          if (!isIntPlaying && slices >= 48) setSlices(4);
                          setIsIntPlaying((p) => !p);
                        }}
                        className="px-2.5 py-1 border border-[var(--border-strong)] bg-[#016869] text-[#FFFBE4] text-xs font-sans font-semibold inline-flex items-center gap-1 cursor-pointer hover:opacity-95"
                      >
                        {isIntPlaying ? (
                          <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{isIntPlaying ? "Pause" : "Refine N"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsIntPlaying(false);
                          setSlices(8);
                          setMethod("midpoint");
                        }}
                        className="px-2 py-1 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs font-sans text-[var(--text-secondary)] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Reset</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 text-center overflow-x-auto">
                  <KaTeXMath
                    math={`${intPreset.integralLatex} = ${intPreset.exact.toFixed(4)}`}
                  />
                </div>

                <div className="grid grid-cols-1 min-[360px]:grid-cols-3 gap-2">
                  <div className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2">
                    <span className="text-[10px] font-tabular-mono uppercase text-[var(--text-muted)] block">
                      Riemann Sum
                    </span>
                    <span className="text-sm font-tabular-mono font-semibold text-[var(--math-ink-z)]">
                      {intBars.riemannSum.toFixed(4)}
                    </span>
                  </div>
                  <div className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2">
                    <span className="text-[10px] font-tabular-mono uppercase text-[var(--text-muted)] block">
                      Exact Area
                    </span>
                    <span className="text-sm font-tabular-mono font-semibold text-[var(--math-ink-x)]">
                      {intPreset.exact.toFixed(4)}
                    </span>
                  </div>
                  <div className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2">
                    <span className="text-[10px] font-tabular-mono uppercase text-[var(--text-muted)] block">
                      Rel. Error
                    </span>
                    <span className="text-sm font-tabular-mono font-semibold text-[var(--text-primary)]">
                      {intBars.relErrPct.toFixed(2)}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <SafeLink
                  href="/single-variable-calculus/integral-calculus/riemann-sums-1d"
                  className="px-3.5 py-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-sans font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Try 1D Integrals Lab</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--math-ink-z)]" aria-hidden="true" />
                </SafeLink>
                <SafeLink
                  href="/multivariable-calculus/integral-calculus/double-integrals"
                  className="px-3 py-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-sans text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Jump to 3D Double Integrals</span>
                </SafeLink>
                <SafeLink
                  href="/formulas/integrals"
                  className="px-3 py-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-sans text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Integrals Sheet</span>
                </SafeLink>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* STOP 4: PROBABILITY & CENTRAL LIMIT THEOREM                      */}
        {/* ================================================================ */}
        {activeStop === "statistics" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-7 min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 flex flex-col justify-between">
              <svg
                viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                role="img"
                aria-label={`Central Limit Theorem density histogram for sample size n=${cltN} across ${cltStats.total} simulated averages`}
                className="w-full h-[270px] sm:h-[295px]"
              >
                {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                  const gx = PAD_L + t * PLOT_W;
                  const gy = PAD_T + t * PLOT_H;
                  return (
                    <g key={t}>
                      <line
                        x1={gx}
                        y1={PAD_T}
                        x2={gx}
                        y2={SVG_H - PAD_B}
                        stroke="var(--border-subtle)"
                        strokeDasharray="2 3"
                      />
                      <line
                        x1={PAD_L}
                        y1={gy}
                        x2={SVG_W - PAD_R}
                        y2={gy}
                        stroke="var(--border-subtle)"
                        strokeDasharray="2 3"
                      />
                    </g>
                  );
                })}
                <line
                  x1={PAD_L}
                  y1={mapY(0, 0, cltStats.maxDensity)}
                  x2={SVG_W - PAD_R}
                  y2={mapY(0, 0, cltStats.maxDensity)}
                  stroke="var(--border-strong)"
                  strokeWidth="1.2"
                />

                {/* Density Histogram Bars */}
                {cltStats.densities.map((d, i) => {
                  const xL = mapX(i * cltStats.binWidth, 0, 10);
                  const xR = mapX((i + 1) * cltStats.binWidth, 0, 10);
                  const y0 = mapY(0, 0, cltStats.maxDensity);
                  const yT = mapY(d, 0, cltStats.maxDensity);
                  return (
                    <rect
                      key={i}
                      x={xL + 1}
                      y={yT}
                      width={Math.max(1, xR - xL - 2)}
                      height={Math.max(0, y0 - yT)}
                      fill="#D5658B"
                      fillOpacity="0.45"
                      stroke="#D5658B"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* Theoretical Distribution Curve */}
                <path
                  d={buildCurvePath(
                    (x) =>
                      cltN === 1
                        ? 0.1
                        : normalPdf(x, 5, cltStats.theoSigma),
                    0.05,
                    9.95,
                    0,
                    10,
                    0,
                    cltStats.maxDensity
                  )}
                  fill="none"
                  stroke="var(--math-ink-z)"
                  strokeWidth="2.4"
                  strokeDasharray="5 3"
                />

                {/* Empirical Mean Line */}
                <line
                  x1={mapX(cltStats.empMean, 0, 10)}
                  y1={PAD_T}
                  x2={mapX(cltStats.empMean, 0, 10)}
                  y2={SVG_H - PAD_B}
                  stroke="var(--math-ink-sweep)"
                  strokeWidth="1.8"
                  strokeDasharray="3 3"
                />

                {[0, 2.5, 5, 7.5, 10].map((tick) => (
                  <text
                    key={tick}
                    x={mapX(tick, 0, 10)}
                    y={SVG_H - 10}
                    textAnchor="middle"
                    className="fill-[var(--text-secondary)] text-[11px] font-tabular-mono"
                  >
                    {tick}
                  </text>
                ))}
              </svg>

              <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs font-tabular-mono text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#D5658B] inline-block" aria-hidden="true" />
                  Observed Histogram
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#029091] inline-block" aria-hidden="true" />
                  {cltN === 1 ? "Uniform U(0, 10)" : `Normal N(5, ${(cltStats.theoSigma ** 2).toFixed(2)})`}
                </span>
                <span>True Mean μ = 5.0</span>
              </div>
            </div>

            <div className="lg:col-span-5 min-w-0 flex flex-col justify-between gap-3">
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
                    How Many Rolls Averaged Together (n)?
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[1, 2, 5, 12].map((nVal) => {
                      const active = cltN === nVal;
                      return (
                        <button
                          key={nVal}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setIsCltPlaying(false);
                            setCltN(nVal);
                            const init = generateSampleMeans(
                              nVal,
                              60,
                              nVal * 104729 + 1337
                            );
                            setSamples(init.means);
                            setCltSeed(init.nextSeed);
                          }}
                          className={`px-3 py-1.5 text-xs font-tabular-mono border transition-colors cursor-pointer ${
                            active
                              ? "border-[var(--border-strong)] bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] font-semibold"
                              : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          n = {nVal} {nVal === 1 ? "(Raw)" : nVal === 12 ? "(Sharp Bell)" : ""}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2.5">
                  <span className="text-xs font-sans font-medium text-[var(--text-primary)] block">
                    Run Random Draws
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const res = generateSampleMeans(cltN, 1, cltSeed);
                        setSamples((prev) => [...prev, ...res.means]);
                        setCltSeed(res.nextSeed);
                      }}
                      className="px-2.5 py-1.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] hover:bg-[var(--bg-panel-elevated)] text-xs font-sans font-medium text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>+1 Draw</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const res = generateSampleMeans(cltN, 50, cltSeed);
                        setSamples((prev) => [...prev, ...res.means]);
                        setCltSeed(res.nextSeed);
                      }}
                      className="px-2.5 py-1.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] hover:bg-[var(--bg-panel-elevated)] text-xs font-sans font-medium text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>+50 Draws</span>
                    </button>
                    <button
                      type="button"
                      aria-pressed={isCltPlaying}
                      onClick={() => setIsCltPlaying((p) => !p)}
                      className="px-3 py-1.5 border border-[var(--border-strong)] bg-[#D5658B] text-[#1E1F22] text-xs font-sans font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-95"
                    >
                      {isCltPlaying ? (
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{isCltPlaying ? "Pause" : "Auto-Drop"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsCltPlaying(false);
                        const init = generateSampleMeans(
                          cltN,
                          60,
                          cltN * 104729 + 1337
                        );
                        setSamples(init.means);
                        setCltSeed(init.nextSeed);
                      }}
                      className="px-2.5 py-1.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs font-sans text-[var(--text-secondary)] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  </div>
                </div>

                <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 text-center overflow-x-auto">
                  <KaTeXMath
                    math={`\\bar{X}_{${cltN}} \\approx \\mathcal{N}\\!\\left(\\mu = 5,\\; \\operatorname{SE} = \\frac{\\sigma}{\\sqrt{${cltN}}} = ${cltStats.theoSigma.toFixed(2)}\\right)`}
                  />
                </div>

                <div className="grid grid-cols-1 min-[360px]:grid-cols-3 gap-2">
                  <div className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2">
                    <span className="text-[10px] font-tabular-mono uppercase text-[var(--text-muted)] block">
                      Total Samples
                    </span>
                    <span className="text-sm font-tabular-mono font-semibold text-[var(--math-ink-lower)]">
                      {cltStats.total}
                    </span>
                  </div>
                  <div className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2">
                    <span className="text-[10px] font-tabular-mono uppercase text-[var(--text-muted)] block">
                      Observed Mean
                    </span>
                    <span className="text-sm font-tabular-mono font-semibold text-[var(--math-ink-sweep)]">
                      {cltStats.empMean.toFixed(2)}
                    </span>
                  </div>
                  <div className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2">
                    <span className="text-[10px] font-tabular-mono uppercase text-[var(--text-muted)] block">
                      Std. Error
                    </span>
                    <span className="text-sm font-tabular-mono font-semibold text-[var(--math-ink-z)]">
                      {cltStats.empSd.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <SafeLink
                  href="/statistics/sampling-distributions-clt/law-of-large-numbers-central-limit-theorem"
                  className="px-3.5 py-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-sans font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Try Full CLT Lab</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--math-ink-lower)]" aria-hidden="true" />
                </SafeLink>
                <SafeLink
                  href="/statistics"
                  className="px-3 py-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-sans text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Explore Statistics Volume</span>
                </SafeLink>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Adventure Step Footer Bar */}
        <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            disabled={!prevStop}
            onClick={() => prevStop && switchStop(prevStop.id)}
            className={`px-3 py-1.5 border text-xs font-sans inline-flex items-center gap-1.5 ${
              prevStop
                ? "border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] cursor-pointer"
                : "border-[var(--border-subtle)] bg-transparent text-[var(--text-muted)] opacity-50 cursor-not-allowed"
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{prevStop ? `Back: ${prevStop.shortTitle}` : "Start of Tour"}</span>
          </button>

          <span className="text-xs font-tabular-mono text-[var(--text-muted)]">
            Adventure Stop {stopMeta.number} of 04
          </span>

          {nextStop ? (
            <button
              type="button"
              onClick={() => switchStop(nextStop.id)}
              className="px-3.5 py-1.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-sans font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>
                Next Stop {nextStop.number}: {nextStop.shortTitle}
              </span>
              <ArrowRight className="w-3.5 h-3.5" style={{ color: getAdaptiveAccentInk(nextStop.accentHex) }} aria-hidden="true" />
            </button>
          ) : (
            <SafeLink
              href="/roadmap"
              className="px-3.5 py-1.5 border border-[var(--border-strong)] bg-[#016869] text-[#FFFBE4] text-xs font-sans font-semibold inline-flex items-center gap-1.5 hover:opacity-95"
            >
              <span>Explore All 116 Chapters</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </SafeLink>
          )}
        </div>
      </div>
    </div>
  );
}
