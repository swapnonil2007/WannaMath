import React from "react";
import type { Metadata } from "next";
import { SafeLink } from "@/components/navigation/SafeLink";
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  BookOpen,
  Compass,
  FileText,
  FunctionSquare,
  Layers,
  Map,
  Sigma,
  Sparkles,
} from "lucide-react";
import {
  getAllVolumes,
  getStatisticsVolume,
  getTextbookVolumes,
} from "@/registry/index";
import { getAllFormulaSheets } from "@/lib/formulas";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { MathRichText } from "@/components/math/MathRichText";
import { MathAdventureDemoLoader } from "@/components/home/MathAdventureDemoLoader";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildHomeJsonLd } from "@/lib/seo/structuredData";
import {
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_TITLE_DEFAULT,
  buildPageMetadata,
} from "@/lib/seo/siteConfig";
import { getAdaptiveAccentInk } from "@/lib/accentInk";
import { Doodle } from "@/components/doodles/Doodle";
import { HomepageSupportSection } from "@/components/support/HomepageSupportSection";
import { SuggestionFormSection } from "@/components/support/SuggestionFormSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Home",
  absoluteTitle: SITE_TITLE_DEFAULT,
  description: SITE_DESCRIPTION,
  path: "/",
  keywords: SITE_KEYWORDS,
});

const ADVENTURE_MAP_STOPS = [
  {
    number: "01",
    title: "Limits — Sneaking up on 0/0",
    note: "Slide left and right probes toward a missing hole or jump.",
    href: "#adventure-limits",
    accentHex: "#8D9FCE",
  },
  {
    number: "02",
    title: "Derivatives — Secant to Tangent",
    note: "Shrink step h toward zero until two points snap into slope.",
    href: "#adventure-derivatives",
    accentHex: "#D35323",
  },
  {
    number: "03",
    title: "Integrals — Slices to Smooth Area",
    note: "Refine discrete rectangles and watch approximation error drop.",
    href: "#adventure-integrals",
    accentHex: "#029091",
  },
  {
    number: "04",
    title: "Chance — Order From Randomness",
    note: "Roll flat chaos and watch the Central Limit Bell emerge.",
    href: "#adventure-statistics",
    accentHex: "#D5658B",
  },
];

const CHAPTER_RHYTHM_STEPS = [
  {
    step: "01",
    title: "The Visual Question",
    detail:
      "Every chapter begins with one physical mystery in plain words—never a cold wall of axioms.",
    accentHex: "#8D9FCE",
  },
  {
    step: "02",
    title: "Interactive Laboratory",
    detail:
      "Drag curves, animate limits, rotate 3D surfaces, or drop random samples right in your browser.",
    accentHex: "#D35323",
  },
  {
    step: "03",
    title: "Step-by-Step Derivation",
    detail:
      "Connect what you just saw on screen to exact symbolic rules, edge cases, and worked proofs.",
    accentHex: "#029091",
  },
  {
    step: "04",
    title: "Formula Quick Sheet",
    detail:
      "Jump straight to clean, verified formula sheets for rapid exam review and problem solving.",
    accentHex: "#D5658B",
  },
];

const STARTER_TRAILS = [
  {
    id: "calculus-scratch",
    eyebrow: "TRACK 01 · BEGINNER FRIENDLY",
    title: "Calculus From First Principles",
    description:
      "Start with zero calculus background: build intuition for limits, instantaneous change, area under curves, and infinite series.",
    accentHex: "#8D9FCE",
    icon: <FunctionSquare className="w-5 h-5" aria-hidden="true" />,
    primaryHref: "/single-variable-calculus",
    primaryLabel: "Open Volume I: Single-Variable",
    links: [
      {
        label: "1.1.1 Limits (LHL & RHL)",
        href: "/single-variable-calculus/limits-continuity/limits",
      },
      {
        label: "1.2.1 Secant to Tangent",
        href: "/single-variable-calculus/differential-calculus/secant-tangent-homotopy",
      },
      {
        label: "1.3.1 Riemann Sums 1D",
        href: "/single-variable-calculus/integral-calculus/riemann-sums-1d",
      },
      {
        label: "1.4.2 Power Series Radii",
        href: "/single-variable-calculus/infinite-series/power-series-convergence",
      },
    ],
  },
  {
    id: "statistics-zero",
    eyebrow: "TRACK 02 · DATA & INFERENCE",
    title: "Statistics From Zero to Bayes & Regression",
    description:
      "See why medians beat means on outliers, flip probabilities with Bayes trees, trigger the Central Limit Theorem, and fit regression lines.",
    accentHex: "#D5658B",
    icon: <BarChart3 className="w-5 h-5" aria-hidden="true" />,
    primaryHref: "/statistics",
    primaryLabel: "Open Statistics Volume",
    links: [
      {
        label: "S.1.1 Histograms & Density",
        href: "/statistics/exploratory-data-analysis/data-types-histograms-eda",
      },
      {
        label: "S.2.2 Bayes' Theorem",
        href: "/statistics/probability-axioms-bayes/conditional-multiplication-total-probability-bayes",
      },
      {
        label: "S.8.1 Central Limit Theorem",
        href: "/statistics/sampling-distributions-clt/law-of-large-numbers-central-limit-theorem",
      },
      {
        label: "S.11.1 OLS & Anscombe Quartet",
        href: "/statistics/regression-bayesian-modeling/correlation-ols-linear-regression",
      },
    ],
  },
  {
    id: "visual-3d-flagships",
    eyebrow: "TRACK 03 · ENGINEERING FLAGSHIPS",
    title: "3D Geometry, Vectors & Vibrations",
    description:
      "Ready for higher dimensions? Slice 3D Riemann volumes, chase eigenvector directions, shake spring oscillators, and wind waves in Fourier space.",
    accentHex: "#029091",
    icon: <Compass className="w-5 h-5" aria-hidden="true" />,
    primaryHref: "/multivariable-calculus",
    primaryLabel: "Open Volume III: Multivariable",
    links: [
      {
        label: "2.3.1 Eigenvectors & Eigenvalues",
        href: "/linear-algebra/eigen-systems-svd/eigenvalues-eigenvectors",
      },
      {
        label: "3.2.1 3D Double Integrals",
        href: "/multivariable-calculus/integral-calculus/double-integrals",
      },
      {
        label: "4.2.1 Damped Harmonic Oscillators",
        href: "/differential-equations/second-order-oscillations/damped-harmonic-oscillators",
      },
      {
        label: "5.4.2 Fourier Winding Transform",
        href: "/transforms-complex-analysis/fourier-analysis/fourier-transform-spectra",
      },
    ],
  },
  {
    id: "reference-shortcuts",
    eyebrow: "TRACK 04 · QUICK LOOKUP & GUIDE",
    title: "Formula Sheets & Full Topic Atlas",
    description:
      "Short on time before an exam or lab? Open curated formula sheets with color-coded identities or inspect all chapters on one map.",
    accentHex: "#AAA36D",
    icon: <FileText className="w-5 h-5" aria-hidden="true" />,
    primaryHref: "/formulas",
    primaryLabel: "Open All 22 Formula Sheets",
    links: [
      {
        label: "Limits Formula Sheet",
        href: "/formulas/limits",
      },
      {
        label: "Derivatives Formula Sheet",
        href: "/formulas/derivatives",
      },
      {
        label: "Integrals Formula Sheet",
        href: "/formulas/integrals",
      },
      {
        label: "All 116 Topics Directory",
        href: "/roadmap",
      },
    ],
  },
];

export default function HomePage() {
  const volumes = getTextbookVolumes();
  const statsVolume = getStatisticsVolume();
  const allVolumes = getAllVolumes();
  const formulaSheets = getAllFormulaSheets();

  const totalModules = allVolumes.reduce(
    (sum, vol) => sum + vol.modules.length,
    0
  );
  const totalChapters = allVolumes.reduce(
    (sum, vol) =>
      sum + vol.modules.reduce((mSum, m) => mSum + m.chapters.length, 0),
    0
  );
  const totalLabs = allVolumes.reduce(
    (sum, vol) =>
      sum +
      vol.modules.reduce(
        (mSum, m) =>
          mSum + m.chapters.reduce((cSum, ch) => cSum + ch.labs.length, 0),
        0
      ),
    0
  );
  const statsLabs = statsVolume.modules.reduce(
    (acc, m) => acc + m.chapters.reduce((cAcc, c) => cAcc + c.labs.length, 0),
    0
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-14">
      <JsonLd
        data={buildHomeJsonLd(allVolumes, {
          totalModules,
          totalChapters,
          totalLabs,
          totalFormulaSheets: formulaSheets.length,
        })}
      />

      {/* ================================================================== */}
      {/* ACT 1: WELCOME HERO + 60-SECOND ADVENTURE ITINERARY                */}
      {/* ================================================================== */}
      <section className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Hero Story */}
          <div className="lg:col-span-7 min-w-0 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-[var(--border-strong)] bg-[var(--bg-panel)] text-xs font-tabular-mono text-[var(--text-secondary)]">
                <Sparkles
                  className="w-3.5 h-3.5 text-[var(--math-ink-diff)]"
                  aria-hidden="true"
                />
                <span>
                  100% Free Interactive Math &amp; Statistics Visualizations
                </span>
              </div>
              <Doodle
                id="butterfly"
                maxWidth={64}
                maxHeight={58}
                whisperPlacement="bottom"
                whisperAlign="right"
                className="hidden sm:inline-flex"
              />
            </div>

            <h1 className="font-math-serif text-4xl sm:text-5xl font-semibold text-[var(--text-primary)] tracking-tight leading-[1.08]">
              Don&apos;t just memorize math. Visualize it, pull a slider, and watch it click.
            </h1>

            <p className="font-math-serif text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              Static pages hide why formulas work. <strong>wanna math</strong>{" "}
              turns calculus, linear algebra, multivariable 3D geometry,
              differential equations, transforms, and statistics into interactive
              2D and 3D math visualizations pairing traditional{" "}
              <KaTeXMath math="\TeX" /> derivations with live playgrounds you
              control yourself.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#adventure-demo"
                className="px-5 py-3 border border-[var(--border-strong)] bg-[#8D9FCE] text-[#1E1F22] font-sans font-semibold text-sm inline-flex items-center gap-2 hover:opacity-95 transition-opacity"
              >
                <span>Start the 60-Second Math Demo</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <SafeLink
                href="/visualizations"
                className="px-5 py-3 border border-[var(--border-strong)] bg-[var(--bg-panel)] hover:bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] font-sans font-medium text-sm inline-flex items-center gap-2 transition-colors"
              >
                <Compass
                  className="w-4 h-4 text-[var(--math-ink-z)]"
                  aria-hidden="true"
                />
                <span>Browse {totalLabs} Visualizations</span>
              </SafeLink>

              <SafeLink
                href="/roadmap"
                className="px-4 py-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-sans text-sm inline-flex items-center gap-1.5 transition-colors"
              >
                <Map className="w-4 h-4" aria-hidden="true" />
                <span>All {totalChapters} Topics</span>
              </SafeLink>

              <SafeLink
                href="/formulas"
                className="px-4 py-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-sans text-sm inline-flex items-center gap-1.5 transition-colors"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>{formulaSheets.length} Formula Sheets</span>
              </SafeLink>
            </div>

            {/* Live Site Scope Strip */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
              <div className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3 py-2.5 min-w-0">
                <dt className="text-[11px] font-tabular-mono uppercase text-[var(--text-muted)]">
                  Volumes
                </dt>
                <dd className="mt-0.5 space-y-0.5 font-tabular-mono font-semibold leading-tight">
                  <span className="block text-sm text-[var(--math-ink-x)]">
                    {volumes.length} Math Volumes
                  </span>
                  <span className="block text-xs text-[var(--math-ink-lower)]">
                    1 Statistics Volume
                  </span>
                </dd>
              </div>
              <div className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3 py-2.5">
                <dt className="text-[11px] font-tabular-mono uppercase text-[var(--text-muted)]">
                  Chapters
                </dt>
                <dd className="text-lg font-tabular-mono font-semibold text-[var(--math-ink-y)]">
                  {totalChapters} Lessons
                </dd>
              </div>
              <div className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3 py-2.5">
                <dt className="text-[11px] font-tabular-mono uppercase text-[var(--text-muted)]">
                  Playgrounds
                </dt>
                <dd className="text-lg font-tabular-mono font-semibold text-[var(--math-ink-z)]">
                  {totalLabs} Interactive Labs
                </dd>
              </div>
              <div className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3 py-2.5">
                <dt className="text-[11px] font-tabular-mono uppercase text-[var(--text-muted)]">
                  Cheat Sheets
                </dt>
                <dd className="text-lg font-tabular-mono font-semibold text-[var(--math-ink-lower)]">
                  {formulaSheets.length} Verified
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: 4-Stop Adventure Itinerary Card */}
          <aside
            aria-label="4-Stop Math Adventure Itinerary"
            className="lg:col-span-5 min-w-0 border border-[var(--border-strong)] bg-[var(--bg-panel)] p-5 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3 gap-3">
              <div>
                <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
                  FIRST-TIME VISITOR TOUR
                </span>
                <h2 className="font-math-serif text-xl font-semibold text-[var(--text-primary)]">
                  Your 60-Second Adventure Map
                </h2>
              </div>
              <Doodle
                id="compass"
                maxWidth={54}
                maxHeight={54}
                whisperPlacement="bottom"
                whisperAlign="right"
              />
            </div>

            <ol className="space-y-2.5">
              {ADVENTURE_MAP_STOPS.map((item) => (
                <li key={item.number}>
                  <a
                    href={item.href}
                    className="group border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)] p-3 flex items-start gap-3 transition-colors"
                  >
                    <span
                      className="w-6 h-6 shrink-0 font-tabular-mono text-xs font-semibold flex items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
                      style={{ color: getAdaptiveAccentInk(item.accentHex) }}
                    >
                      {item.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="text-sm font-sans font-semibold text-[var(--text-primary)] group-hover:underline underline-offset-4 block">
                        {item.title}
                      </span>
                      <span className="text-xs font-math-serif text-[var(--text-secondary)] block">
                        {item.note}
                      </span>
                    </div>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] mt-1"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ol>

            <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 text-xs">
              <span className="font-math-serif text-[var(--text-secondary)]">
                Want a quick tour of the controls?
              </span>
              <SafeLink
                href="/how-to-use"
                className="font-sans font-semibold text-[var(--math-ink-x)] hover:underline underline-offset-4 inline-flex items-center gap-1 shrink-0"
              >
                <span>How to Use Guide</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </SafeLink>
            </div>
          </aside>
        </div>
      </section>

      {/* ================================================================== */}
      {/* ACT 2: LIVE INTERACTIVE 4-STOP ADVENTURE DEMO                      */}
      {/* ================================================================== */}
      <section
        id="adventure-demo"
        className="space-y-4 scroll-mt-20"
        aria-label="Interactive 4-stop Wanna Math demo"
      >
        {/* Anchor targets so itinerary links can also jump & activate a tab */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-3">
          <div>
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
              HANDS-ON WALKTHROUGH · NO SIGN-UP REQUIRED
            </span>
            <h2 className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] mt-1">
              Take a 4-Stop Walk Through Wanna Math
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <p className="font-math-serif text-sm text-[var(--text-secondary)] max-w-md">
              Try four essential ideas right here—then open any matching full chapter
              laboratory with one click.
            </p>
            <Doodle
              id="click"
              maxWidth={52}
              maxHeight={54}
              whisperAlign="right"
              className="hidden sm:inline-flex"
            />
          </div>
        </div>

        <span id="adventure-limits" className="sr-only" aria-hidden="true" />
        <span id="adventure-derivatives" className="sr-only" aria-hidden="true" />
        <span id="adventure-integrals" className="sr-only" aria-hidden="true" />
        <span id="adventure-statistics" className="sr-only" aria-hidden="true" />

        <MathAdventureDemoLoader />
      </section>

      {/* ================================================================== */}
      {/* ACT 3: HOW CHAPTERS WORK + CURATED STARTER TRAILS                  */}
      {/* ================================================================== */}
      <section className="space-y-10 below-fold-section">
        {/* 4-Step Chapter Method */}
        <div className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
            <div className="flex items-center gap-4">
              <Doodle
                id="man-demonstrating-facing-right"
                maxWidth={84}
                maxHeight={74}
                whisperAlign="left"
                className="hidden sm:inline-flex"
              />
              <div>
                <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)] block">
                  OUR TEACHING LOOP
                </span>
                <h2 className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] mt-0.5">
                  How Every Chapter Turns Symbols Into Intuition
                </h2>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <SafeLink
                href="/how-to-use"
                className="text-xs font-sans font-semibold text-[var(--math-ink-x)] hover:underline underline-offset-4 inline-flex items-center gap-1"
              >
                <span>See Interactive Controls &amp; Syntax Guide</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </SafeLink>
              <Doodle
                id="ideaaaa"
                maxWidth={52}
                maxHeight={52}
                whisperAlign="right"
                className="hidden md:inline-flex"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CHAPTER_RHYTHM_STEPS.map((item) => (
              <div
                key={item.step}
                className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-2"
              >
                <span
                  className="text-xs font-tabular-mono font-semibold inline-block px-2 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
                  style={{ color: getAdaptiveAccentInk(item.accentHex) }}
                >
                  STEP {item.step}
                </span>
                <h3 className="font-math-serif text-lg font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Curated Starter Trails */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-3">
            <div className="flex items-center gap-4">
              <Doodle
                id="chick-on-a-giraffe"
                maxWidth={54}
                maxHeight={76}
                whisperAlign="left"
                className="hidden sm:inline-flex"
              />
              <div>
                <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
                  RECOMMENDED ROUTES
                </span>
                <h2 className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] mt-0.5">
                  Where Would You Like to Go Next?
                </h2>
              </div>
            </div>
            <p className="font-math-serif text-sm text-[var(--text-secondary)]">
              Jump straight into the trail that matches your goal today.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {STARTER_TRAILS.map((trail) => {
              const ink = getAdaptiveAccentInk(trail.accentHex);
              return (
                <article
                  key={trail.id}
                  className="min-w-0 border border-[var(--border-strong)] bg-[var(--bg-panel)] p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-9 h-9 flex items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-canvas)] shrink-0"
                          style={{ color: ink }}
                        >
                          {trail.icon}
                        </span>
                        <div>
                          <span
                            className="text-[11px] font-tabular-mono uppercase tracking-wider font-semibold block"
                            style={{ color: ink }}
                          >
                            {trail.eyebrow}
                          </span>
                          <h3 className="font-math-serif text-xl font-semibold text-[var(--text-primary)]">
                            {trail.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
                      {trail.description}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {trail.links.map((linkItem) => (
                        <li key={linkItem.href} className="min-w-0">
                          <SafeLink
                            href={linkItem.href}
                            className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] px-2.5 py-2 text-xs font-sans text-[var(--text-primary)] flex items-center justify-between gap-1.5 transition-colors"
                          >
                            <span className="truncate">{linkItem.label}</span>
                            <ArrowRight
                              className="w-3 h-3 shrink-0 text-[var(--text-muted)]"
                              aria-hidden="true"
                            />
                          </SafeLink>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-subtle)]">
                    <SafeLink
                      href={trail.primaryHref}
                      className="text-xs font-sans font-semibold inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                      style={{ color: ink }}
                    >
                      <span>{trail.primaryLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </SafeLink>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* ACT 4: COMPLETE INTERACTIVE LIBRARY (6 ENGINEERING VOLUMES + STATS)*/}
      {/* ================================================================== */}
      <section className="space-y-6 below-fold-section">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-3">
          <div className="flex items-center gap-4">
            <Doodle
              id="books"
              maxWidth={76}
              maxHeight={52}
              whisper="6 Math volumes & 1 Statistics volume"
              whisperAlign="left"
              className="hidden sm:inline-flex"
            />
            <div>
              <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-grid)] block">
                COMPLETE LIBRARY · {totalChapters} CHAPTERS · {totalLabs} INTERACTIVE LABS
              </span>
              <h2 className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] mt-1">
                Explore Every Volume in Wanna Math
              </h2>
            </div>
          </div>
          <SafeLink
            href="/roadmap"
            className="text-sm font-sans font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5"
          >
            <span>Open Complete Topic Directory</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </SafeLink>
        </div>

        {/* 6 Engineering Math Volumes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {volumes.map((vol) => {
            const volChapters = vol.modules.reduce(
              (acc, m) => acc + m.chapters.length,
              0
            );
            const volLabs = vol.modules.reduce(
              (acc, m) =>
                acc + m.chapters.reduce((cAcc, c) => cAcc + c.labs.length, 0),
              0
            );
            const ink = getAdaptiveAccentInk(vol.accentHex);

            return (
              <div
                key={vol.id}
                className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-xs font-tabular-mono font-semibold px-2 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                      style={{ color: ink }}
                    >
                      VOLUME {vol.volumeNumber} · {vol.modules.length} MODULES
                    </span>
                    <span className="text-xs font-tabular-mono text-[var(--text-muted)]">
                      {volChapters} ch · {volLabs} labs
                    </span>
                  </div>

                  <h3 className="font-math-serif text-xl font-semibold text-[var(--text-primary)]">
                    <SafeLink
                      href={`/${vol.slug}`}
                      className="hover:underline underline-offset-4"
                    >
                      {vol.title}
                    </SafeLink>
                  </h3>

                  <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
                    <MathRichText text={vol.description} />
                  </p>

                  <ul className="space-y-1 pt-1 text-xs text-[var(--text-secondary)]">
                    {vol.modules.map((m) => (
                      <li
                        key={m.id}
                        className="flex items-center justify-between gap-2"
                      >
                        <SafeLink
                          href={`/${vol.slug}/${m.slug}`}
                          className="inline-flex items-center min-h-[24px] py-0.5 hover:text-[var(--text-primary)] truncate"
                        >
                          <span
                            className="font-tabular-mono mr-1.5"
                            style={{ color: ink }}
                          >
                            {m.numberLabel}
                          </span>
                          {m.title}
                        </SafeLink>
                        <span className="text-[10px] font-tabular-mono text-[var(--text-muted)] shrink-0">
                          {m.chapters.length} ch
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-[var(--border-subtle)]">
                  <SafeLink
                    href={`/${vol.slug}`}
                    className="w-full px-3 py-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-sans font-medium text-[var(--text-primary)] flex items-center justify-between transition-colors"
                  >
                    <span>
                      Open Volume {vol.volumeNumber}: {vol.shortTitle ?? vol.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </SafeLink>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dedicated Companion Card: Interactive Statistics Volume */}
        <div className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
            <div className="space-y-1 min-w-0">
              <span className="text-xs font-tabular-mono uppercase tracking-wider font-semibold text-[var(--math-ink-lower)] block">
                COMPANION STATISTICS VOLUME · {statsVolume.modules.length} MODULES · {statsLabs} INTERACTIVE LABS
              </span>
              <h3 className="font-math-serif text-2xl font-semibold text-[var(--text-primary)]">
                <SafeLink
                  href={`/${statsVolume.slug}`}
                  className="hover:underline underline-offset-4"
                >
                  {statsVolume.title}
                </SafeLink>
              </h3>
              <p className="font-math-serif text-sm text-[var(--text-secondary)] max-w-3xl">
                <MathRichText text={statsVolume.description} />
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 max-w-full">
              <Doodle
                id="stat"
                maxWidth={72}
                maxHeight={76}
                whisper="31 interactive stats labs"
                className="hidden md:inline-flex"
              />
              <SafeLink
                href={`/${statsVolume.slug}`}
                className="px-4 py-2.5 border border-[var(--border-strong)] bg-[#D5658B] text-[#1E1F22] font-sans font-semibold text-xs inline-flex items-center gap-1.5 hover:opacity-95 max-w-full"
              >
                <span>Explore Statistics Volume</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </SafeLink>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {statsVolume.modules.map((mod) => (
              <SafeLink
                key={mod.id}
                href={`/${statsVolume.slug}/${mod.slug}`}
                className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] px-3 py-2.5 flex items-center justify-between gap-2 text-xs transition-colors"
              >
                <span className="truncate text-[var(--text-primary)] font-sans font-medium">
                  <span className="font-tabular-mono text-[var(--math-ink-lower)] mr-1.5">
                    {mod.numberLabel}
                  </span>
                  {mod.title}
                </span>
                <span className="font-tabular-mono text-[11px] text-[var(--text-muted)] shrink-0">
                  {mod.chapters.length} ch
                </span>
              </SafeLink>
            ))}
          </div>
        </div>

        {/* Bottom Resource Interlink Strip */}
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <SafeLink
            href="/visualizations"
            className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] p-3 flex items-center justify-between gap-2 transition-colors"
          >
            <div className="min-w-0">
              <span className="text-xs font-sans font-semibold text-[var(--text-primary)] block">
                Visualizations ({totalLabs})
              </span>
              <span className="text-[11px] font-math-serif text-[var(--text-secondary)]">
                Filter all 2D/3D labs
              </span>
            </div>
            <Compass className="w-4 h-4 text-[var(--math-ink-sweep)] shrink-0" aria-hidden="true" />
          </SafeLink>

          <SafeLink
            href="/glossary"
            className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] p-3 flex items-center justify-between gap-2 transition-colors"
          >
            <div className="min-w-0">
              <span className="text-xs font-sans font-semibold text-[var(--text-primary)] block">
                Visual Math Glossary
              </span>
              <span className="text-[11px] font-math-serif text-[var(--text-secondary)]">
                A–Z intuitive definitions
              </span>
            </div>
            <BookOpen className="w-4 h-4 text-[var(--math-ink-y)] shrink-0" aria-hidden="true" />
          </SafeLink>

          <SafeLink
            href="/formulas"
            className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] p-3 flex items-center justify-between gap-2 transition-colors"
          >
            <div className="min-w-0">
              <span className="text-xs font-sans font-semibold text-[var(--text-primary)] block">
                Formula Sheets ({formulaSheets.length})
              </span>
              <span className="text-[11px] font-math-serif text-[var(--text-secondary)]">
                Quick-reference equations
              </span>
            </div>
            <Sigma className="w-4 h-4 text-[var(--math-ink-x)] shrink-0" aria-hidden="true" />
          </SafeLink>

          <SafeLink
            href="/roadmap"
            className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] p-3 flex items-center justify-between gap-2 transition-colors"
          >
            <div className="min-w-0">
              <span className="text-xs font-sans font-semibold text-[var(--text-primary)] block">
                All Topics ({totalChapters})
              </span>
              <span className="text-[11px] font-math-serif text-[var(--text-secondary)]">
                Full curriculum map
              </span>
            </div>
            <Layers className="w-4 h-4 text-[var(--math-ink-z)] shrink-0" aria-hidden="true" />
          </SafeLink>

          <SafeLink
            href="/how-to-use"
            className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] p-3 flex items-center justify-between gap-2 transition-colors"
          >
            <div className="min-w-0">
              <span className="text-xs font-sans font-semibold text-[var(--text-primary)] block">
                How to Use &amp; About
              </span>
              <span className="text-[11px] font-math-serif text-[var(--text-secondary)]">
                Controls &amp; syntax guide
              </span>
            </div>
            <ArrowRight className="w-4 h-4 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
          </SafeLink>
        </div>
      </section>

      <HomepageSupportSection
        mathVolumesCount={volumes.length}
        statsVolumesCount={1}
        chaptersCount={totalChapters}
        labsCount={totalLabs}
        formulaSheetsCount={formulaSheets.length}
      />

      <SuggestionFormSection sourcePage="/" />
    </div>
  );
}
