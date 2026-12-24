import React from "react";
import type { Metadata } from "next";
import { SafeLink } from "@/components/navigation/SafeLink";
import {
  ArrowRight,
  BookOpen,
  Box,
  ChevronRight,
  Compass,
  Layers,
  MousePointerClick,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { JsonLd } from "@/components/seo/JsonLd";
import { DynamicLabRenderer } from "@/components/visualizations/DynamicLabRenderer";
import { getAdaptiveAccentInk } from "@/lib/accentInk";
import { buildPageMetadata } from "@/lib/seo/siteConfig";
import { buildHowToUseJsonLd } from "@/lib/seo/structuredData";
import { getChapterById } from "@/registry/index";
import { Doodle } from "@/components/doodles/Doodle";

export const metadata: Metadata = buildPageMetadata({
  title: "How to Use Wanna Math — Interactive Guide",
  description:
    "Learn how to use Wanna Math's 135 interactive 2D/3D math visualizations, equation parser, formula reference sheets, and starter learning tracks.",
  path: "/how-to-use",
  keywords: [
    "how to use wanna math",
    "interactive math visualizations guide",
    "3D math playground controls",
  ],
});

const FORMULA_SYNTAX_ROWS = [
  {
    syntax: "x^2, x^3, (x + 1)^2",
    latex: "x^2,\\; x^3,\\; (x + 1)^2",
    meaning: "Exponents and grouped powers (use parentheses cleanly).",
  },
  {
    syntax: "sqrt(x), cbrt(x), abs(x)",
    latex: "\\sqrt{x},\\; \\sqrt[3]{x},\\; |x|",
    meaning: "Roots and absolute values (out-of-domain sqrt smoothly clamps to 0).",
  },
  {
    syntax: "sin(x), cos(x), tan(x), atan(x)",
    latex: "\\sin x,\\; \\cos x,\\; \\tan x,\\; \\arctan x",
    meaning: "Trigonometric and inverse-trig functions in radians.",
  },
  {
    syntax: "exp(x), ln(x), log(x)",
    latex: "e^x,\\; \\ln(x),\\; \\log(x)",
    meaning: "Natural exponential and natural logarithm.",
  },
  {
    syntax: "pi, e",
    latex: "\\pi \\approx 3.14159,\\; e \\approx 2.71828",
    meaning: "Built-in mathematical constants.",
  },
  {
    syntax: "x, y, z, r, theta, phi, u, v",
    latex: "(x, y, z),\\; (r, \\theta),\\; (\\rho, \\theta, \\phi),\\; (u, v)",
    meaning: "Allowed coordinate variables depend on each lab's dimension tag.",
  },
] as const;

function resolveTrackLinks(
  items: Array<{ id: string; label: string }>
): Array<{ id: string; label: string; href: string }> {
  return items.map((item) => ({
    ...item,
    href: getChapterById(item.id)?.route ?? "/roadmap",
  }));
}

export default function HowToUsePage() {
  const starterTracks = [
    {
      title: "Calculus From Scratch",
      badge: "Volume I • Foundations",
      accentHex: "#8D9FCE",
      description:
        "Start at the very beginning of single-variable analysis and watch secants melt into tangents and Riemann rectangles.",
      steps: resolveTrackLinks([
        { id: "1.1.1", label: "1.1.1 Limits" },
        { id: "1.1.2", label: "1.1.2 ε–δ Limits" },
        { id: "1.2.1", label: "1.2.1 Secant–Tangent Homotopy" },
        { id: "1.3.1", label: "1.3.1 1D Riemann Sums" },
      ]),
    },
    {
      title: "Statistics Zero to Data Science",
      badge: "Statistics Volume • Interactive Track",
      accentHex: "#D5658B",
      description:
        "Learn histograms and outlier balance beams first, then conquer Bayes' Theorem, the CLT, and 3D Lasso/OLS.",
      steps: resolveTrackLinks([
        { id: "S.1.1", label: "S.1.1 Histograms" },
        { id: "S.1.2", label: "S.1.2 Mean/Median Seesaw" },
        { id: "S.2.2", label: "S.2.2 Bayes' Theorem" },
        { id: "S.8.1", label: "S.8.1 Central Limit Theorem" },
        { id: "S.11.1", label: "S.11.1 OLS & Anscombe's Quartet" },
      ]),
    },
    {
      title: "3D Multivariable & Vector Flagships",
      badge: "Volume III • 3D Spatial Geometry",
      accentHex: "#029091",
      description:
        "Slice 3D surfaces, pull curvilinear domains through Jacobians, and verify Stokes' and Divergence theorems interactively.",
      steps: resolveTrackLinks([
        { id: "3.1.1", label: "3.1.1 Surfaces & Level Curves" },
        { id: "3.2.1", label: "3.2.1 Double Integrals" },
        { id: "3.2.4", label: "3.2.4 Jacobians" },
        { id: "3.3.1", label: "3.3.1 Gradient Vector Field" },
        { id: "3.3.7", label: "3.3.7 Vector Integral Theorems" },
      ]),
    },
    {
      title: "Linear Algebra, ODEs & Transforms",
      badge: "Volumes II, IV & V • Applied Systems",
      accentHex: "#D35323",
      description:
        "Orbit 3D vector spans and SVD ellipsoids, damp harmonic oscillators, and wind frequencies into Fourier spectra.",
      steps: resolveTrackLinks([
        { id: "2.1.1", label: "2.1.1 Vector Span" },
        { id: "2.3.3", label: "2.3.3 SVD" },
        { id: "4.2.1", label: "4.2.1 Harmonic Oscillators" },
        { id: "5.4.2", label: "5.4.2 Fourier Spectra" },
      ]),
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 space-y-10">
      <JsonLd data={buildHowToUseJsonLd()} />

      <div className="space-y-4">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-tabular-mono text-[var(--text-muted)] border-b border-[var(--border-subtle)] pb-2.5"
        >
        <SafeLink href="/" className="hover:text-[var(--text-primary)]">
          wanna math
        </SafeLink>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="text-[var(--text-primary)] font-medium">
          How to Use Wanna Math
        </span>
      </nav>

      {/* Section 1: Hero & 60-Second Quick Start */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="max-w-3xl min-w-0 space-y-3">
            <span className="px-2.5 py-1 border border-[var(--border-strong)] bg-[var(--bg-panel)] text-xs font-tabular-mono text-[var(--math-ink-y)] inline-block">
              USER GUIDE • 6 CORE VOLUMES + DEDICATED STATISTICS VOLUME
            </span>
            <h1 className="font-math-serif text-4xl sm:text-5xl font-semibold text-[var(--text-primary)] tracking-tight">
              How to Use Wanna Math
            </h1>
            <p className="font-math-serif text-lg text-[var(--text-secondary)] leading-relaxed">
              <strong>wanna math</strong> combines <strong>6 Core Engineering Mathematics Volumes</strong>{" "}
              (85 chapters, 104 interactive labs, 22 formula reference sheets across all 7 volumes) and a standalone{" "}
              <strong>Interactive Statistics Volume</strong> (31 chapters, 31 labs)—giving you{" "}
              <strong>116 chapters and 135 live simulations</strong> built so you can poke, stretch,
              and verify every theorem visually before memorizing a single symbol.
            </p>
          </div>
          <Doodle
            id="in-love-with-laptop"
            maxWidth={205}
            maxHeight={220}
            whisperAlign="right"
            className="hidden sm:inline-flex sm:max-w-[130px] md:max-w-[170px] lg:max-w-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <article className="min-w-0 border border-[var(--border-strong)] bg-[var(--bg-panel)] p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-tabular-mono text-[var(--math-ink-x)]">
              <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>01. DUAL-DRAWER NAVIGATION</span>
            </div>
            <h2 className="font-math-serif text-xl font-semibold text-[var(--text-primary)]">
              Engineering Math vs. Statistics vs. Formula Sheets
            </h2>
            <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
              Click <strong>Engineering Math</strong> in the top bar for Calculus, Linear Algebra,
              ODEs, Transforms, and Numerical Methods. Open <strong>Statistics</strong> right beside
              it for Descriptive Stats through Bayes &amp; Bootstrap, browse{" "}
              <SafeLink href="/formulas" className="underline underline-offset-4 text-[var(--math-ink-z)]">Formula Sheets</SafeLink>{" "}
              for quick study summaries, or view{" "}
              <SafeLink href="/roadmap" className="underline underline-offset-4 text-[var(--math-ink-x)]">All Topics</SafeLink>.
            </p>
          </article>

          <article className="min-w-0 border border-[var(--border-strong)] bg-[var(--bg-panel)] p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-tabular-mono text-[var(--math-ink-y)]">
              <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>02. 4-STEP CHAPTER RHYTHM</span>
            </div>
            <h2 className="font-math-serif text-xl font-semibold text-[var(--text-primary)]">
              Intuition → Lab → Formula → Bridge
            </h2>
            <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
              Every chapter opens with a plain-English visual question, drops you straight into a
              synchronized 2D/3D workbench, breaks symbols down with a tiny hand-checkable numerical
              example, and flags traps or paradoxes before bridging to the next chapter.
            </p>
          </article>

          <article className="min-w-0 border border-[var(--border-strong)] bg-[var(--bg-panel)] p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-tabular-mono text-[var(--math-ink-sweep)]">
              <MousePointerClick className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>03. BREAK THE THEOREM ON PURPOSE</span>
            </div>
            <h2 className="font-math-serif text-xl font-semibold text-[var(--text-primary)]">
              Test Boundary &amp; Null Extremes
            </h2>
            <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
              Don&apos;t just skim! Drag an outlier across a balance beam, set ANOVA group signal to{" "}
              <code className="font-tabular-mono">0.0</code>, load Anscombe&apos;s Quartet, or type
              weird corner functions into custom equation boxes to watch edge cases snap into focus.
            </p>
          </article>
        </div>
      </section>
      </div>

      {/* Section 2: Interactive Practice Sandbox & Equation Typing Cheat Sheet */}
      <section className="space-y-6">
        <div className="border-b border-[var(--border-subtle)] pb-3 space-y-1">
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Step 2 • Live Practice Workbench</span>
          </span>
          <h2 className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
            Try Typing Equations &amp; Inspecting Readouts Right Here
          </h2>
        </div>

        <DynamicLabRenderer name="HowToUseInteractiveDemo" />

        {/* Keyboard Syntax Cheat Sheet */}
        <div className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-5 space-y-3">
          <div className="flex items-center gap-3 min-w-0">
            <Doodle
              id="hand-holding-pencil"
              maxWidth={108}
              maxHeight={54}
              whisperAlign="left"
              className="hidden sm:inline-flex"
            />
            <h3 className="min-w-0 flex-1 break-words font-math-serif text-lg font-semibold text-[var(--text-primary)]">
              Custom Equation Syntax Cheat Sheet (<code className="font-tabular-mono text-sm break-words [overflow-wrap:anywhere]">MathExpressionInput</code>)
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[var(--border-strong)] font-tabular-mono text-[var(--text-muted)] uppercase">
                  <th className="py-2 pr-4">What You Type</th>
                  <th className="py-2 pr-4">Typeset Preview</th>
                  <th className="py-2">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {FORMULA_SYNTAX_ROWS.map((row) => (
                  <tr key={row.syntax}>
                    <td className="py-2.5 pr-4 font-tabular-mono text-[var(--math-ink-x)] whitespace-nowrap">
                      {row.syntax}
                    </td>
                    <td className="py-2.5 pr-4 whitespace-nowrap">
                      <KaTeXMath math={row.latex} />
                    </td>
                    <td className="py-2.5 font-math-serif text-sm text-[var(--text-secondary)]">
                      {row.meaning}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 3: Mastering 2D & 3D Laboratory Controls */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-3">
          <div className="space-y-1">
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Step 3 • Spatial &amp; Simulation Controls</span>
            </span>
            <h2 className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              Mastering 3D Viewports &amp; Interactive Statistical Simulators
            </h2>
          </div>
          <Doodle
            id="laptop-1"
            maxWidth={128}
            maxHeight={92}
            whisperAlign="right"
            className="hidden sm:inline-flex"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-tabular-mono font-semibold text-[var(--math-ink-z)]">
              <Box className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>3D WEBGL VIEWPORTS (THREE.JS Z-UP COORDINATES)</span>
            </div>
            <ul className="space-y-2 text-sm font-math-serif text-[var(--text-secondary)] leading-relaxed">
              <li>
                <strong>Orbit 360°:</strong> Left-click and drag (or drag with one finger on touch
                devices) to inspect volumes, planes, and vector curls from underneath or side-on.
              </li>
              <li>
                <strong>Zoom &amp; Pan:</strong> Scroll your mouse wheel / pinch to zoom tightly into
                differential wedges; right-click and drag (or two-finger drag) to pan across space.
              </li>
              <li>
                <strong>Reset Framing &amp; Low GPU Idle:</strong> Click the reset button in the top-right
                corner of any 3D stage to snap back cleanly. Viewports only re-render on demand when you
                orbit or drag sliders—saving battery.
              </li>
            </ul>
          </div>

          <div className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-tabular-mono font-semibold text-[var(--math-ink-x)]">
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>2D SVG PLANES, DIRECT CANVAS CLICKS &amp; MONTE CARLO BUTTONS</span>
            </div>
            <ul className="space-y-2 text-sm font-math-serif text-[var(--text-secondary)] leading-relaxed">
              <li>
                <strong>Click or Drag Directly Inside Plots:</strong> Drop sample points onto balance
                beams (<code className="font-tabular-mono text-xs">S.1.2</code>), drag regression dots
                (<code className="font-tabular-mono text-xs">S.11.1</code>), or click the test axis to shade live{" "}
                <KaTeXMath math="p" />-values (<code className="font-tabular-mono text-xs">S.10.1</code>).
              </li>
              <li>
                <strong>Step-by-Step vs. Bulk Sampling:</strong> Watch <em>one</em> sample drop first
                (<code className="font-tabular-mono text-xs">+1 Trial</code> / <code className="font-tabular-mono text-xs">Draw 1</code>) so you grasp the mechanic, then click{" "}
                <code className="font-tabular-mono text-xs">+50</code> or <code className="font-tabular-mono text-xs">1,000 Replicates</code> to watch Laws of Large Numbers converge.
              </li>
              <li>
                <strong>Sibling Pill Switcher &amp; Prerequisites:</strong> Every chapter header shows clickable
                prerequisite pills and numbered chapter pills across its module.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 4: Curated Starter Paths */}
      <section className="space-y-5">
        <div className="flex items-center gap-4 border-b border-[var(--border-subtle)] pb-3">
          <Doodle
            id="little-elephant"
            maxWidth={104}
            maxHeight={92}
            whisperAlign="left"
            className="hidden sm:inline-flex"
          />
          <div className="space-y-1">
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)] block">
              Recommended Routes • Pick One and Dive In
            </span>
            <h2 className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              Where Should I Begin?
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {starterTracks.map((track) => (
            <article
              key={track.title}
              className="min-w-0 border border-[var(--border-strong)] bg-[var(--bg-panel)] p-5 space-y-3"
              style={{ boxShadow: `inset 3px 0 0 ${track.accentHex}` }}
            >
              <div className="space-y-1">
                <span
                  className="text-[11px] font-tabular-mono font-semibold uppercase tracking-wider block"
                  style={{ color: getAdaptiveAccentInk(track.accentHex) }}
                >
                  {track.badge}
                </span>
                <h3 className="font-math-serif text-xl font-semibold text-[var(--text-primary)]">
                  {track.title}
                </h3>
                <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
                  {track.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {track.steps.map((step) => (
                  <SafeLink
                    key={step.id}
                    href={step.href}
                    className="px-2.5 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>{step.label}</span>
                    <ArrowRight className="w-3 h-3 text-[var(--text-muted)]" aria-hidden="true" />
                  </SafeLink>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
