import React from "react";
import type { Metadata } from "next";
import { SafeLink } from "@/components/navigation/SafeLink";
import { ArrowRight, ChevronRight, FileText } from "lucide-react";
import {
  getAllFormulaSheets,
  getFormulaSheetsByVolume,
  type FormulaSheetDefinition,
} from "@/lib/formulas";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildFormulasIndexJsonLd } from "@/lib/seo/structuredData";
import { buildPageMetadata } from "@/lib/seo/siteConfig";
import { getAdaptiveAccentInk } from "@/lib/accentInk";
import { Doodle } from "@/components/doodles/Doodle";
import { getVolumeMascot } from "@/lib/doodles/placements";
import { SupportNudge } from "@/components/support/SupportNudge";

export const metadata: Metadata = buildPageMetadata({
  title: "Math & Statistics Formula Sheets (22 Verified Guides)",
  description:
    "22 verified math formula reference sheets across Calculus, Linear Algebra, Multivariable & Vector Calculus, ODEs/PDEs, Laplace/Fourier, Numerical Analysis & Statistics.",
  path: "/formulas",
  keywords: [
    "math formula sheet",
    "calculus formula sheet",
    "linear algebra formula sheet",
    "vector calculus identities",
    "statistics formula sheet",
    "laplace fourier transform table",
  ],
  llmsAlternatePath: "/llms/formulas.txt",
});

function FormulaSheetGroup({
  heading,
  volumeRoute,
  volumeSlug,
  volumeAccentHex,
  subtitle,
  sheets,
}: {
  heading: string;
  volumeRoute: string;
  volumeSlug: string;
  volumeAccentHex: string;
  subtitle: string;
  sheets: FormulaSheetDefinition[];
}) {
  const volumeInk =
    getAdaptiveAccentInk(volumeAccentHex) ?? "var(--math-ink-x)";
  const mascot = getVolumeMascot(volumeSlug);
  if (sheets.length === 0) return null;

  return (
    <section aria-label={heading} className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
        <div className="flex items-center gap-3.5 min-w-0 flex-1">
          <Doodle
            id={mascot.id}
            maxWidth={72}
            maxHeight={68}
            whisper={mascot.whisper}
            whisperAlign="left"
            className="hidden sm:inline-flex"
          />
          <div className="min-w-0">
            <span
              className="text-xs font-tabular-mono uppercase tracking-wider font-semibold block"
              style={{ color: volumeInk }}
            >
              {sheets.length === 1 ? "1 Verified Sheet" : `${sheets.length} Verified Sheets`}
            </span>
            <h2 className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] mt-0.5">
              {heading}
            </h2>
            <p className="font-math-serif text-sm text-[var(--text-secondary)] mt-1">
              {subtitle}
            </p>
          </div>
        </div>

        <SafeLink
          href={volumeRoute}
          className="text-xs font-tabular-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 max-w-full"
        >
          <span>Explore Volume</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </SafeLink>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sheets.map((sheet) => {
          const accentInk =
            getAdaptiveAccentInk(sheet.accentHex) ?? "var(--math-ink-x)";
          return (
            <article
              key={sheet.slug}
              className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-6 flex flex-col justify-between gap-5 min-w-0"
            >
              <div className="space-y-3.5 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="px-2 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs font-tabular-mono font-semibold"
                    style={{ color: accentInk }}
                  >
                    {sheet.badge}
                  </span>
                  <span className="text-xs font-tabular-mono text-[var(--text-muted)]">
                    {sheet.sections.length} Sections
                  </span>
                </div>

                <h3 className="font-math-serif text-2xl font-semibold text-[var(--text-primary)]">
                  <SafeLink
                    href={`/formulas/${sheet.slug}`}
                    className="hover:underline underline-offset-4"
                  >
                    {sheet.title}
                  </SafeLink>
                </h3>

                <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
                  {sheet.subtitle}
                </p>

                {sheet.previewLatex && (
                  <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto min-w-0">
                    <KaTeXMath math={sheet.previewLatex} block />
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 min-w-0">
                <SafeLink
                  href={sheet.backChapterRoute}
                  className="text-xs font-tabular-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline max-w-full min-w-0"
                >
                  {sheet.backChapterLabel}
                </SafeLink>

                <SafeLink
                  href={`/formulas/${sheet.slug}`}
                  className="px-3.5 py-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-tabular-mono font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 max-w-full"
                >
                  <FileText
                    className="w-3.5 h-3.5"
                    style={{ color: accentInk }}
                    aria-hidden="true"
                  />
                  <span>Open {sheet.shortTitle}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </SafeLink>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default function FormulasIndexPage() {
  const allSheets = getAllFormulaSheets();
  const vol1Sheets = getFormulaSheetsByVolume("vol-1");
  const vol2Sheets = getFormulaSheetsByVolume("vol-2");
  const vol3Sheets = getFormulaSheetsByVolume("vol-3");
  const vol4Sheets = getFormulaSheetsByVolume("vol-4");
  const vol5Sheets = getFormulaSheetsByVolume("vol-5");
  const vol6Sheets = getFormulaSheetsByVolume("vol-6");
  const volSSheets = getFormulaSheetsByVolume("vol-s");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 space-y-10">
      <JsonLd data={buildFormulasIndexJsonLd(allSheets)} />

      <div className="space-y-4">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-tabular-mono text-[var(--text-muted)] border-b border-[var(--border-subtle)] pb-2.5"
        >
        <SafeLink href="/" className="hover:text-[var(--text-primary)]">
          wanna math
        </SafeLink>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span className="text-[var(--text-primary)] font-semibold">
          Formula Reference Sheets
        </span>
      </nav>

      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-3 max-w-4xl min-w-0">
          <span className="px-2.5 py-0.5 border border-[var(--border-strong)] bg-[var(--bg-panel)] text-xs font-tabular-mono text-[var(--math-ink-x)] inline-block max-w-full">
            FORMULA REFERENCE LIBRARY • {allSheets.length} VERIFIED SHEETS
          </span>
          <h1 className="font-math-serif text-4xl sm:text-5xl font-semibold text-[var(--text-primary)] tracking-tight leading-tight">
            Calculus &amp; Engineering Math Formula Sheets
          </h1>
          <p className="font-math-serif text-lg text-[var(--text-secondary)] leading-relaxed">
            Clean, domain-checked reference sheets organized by textbook volume—with
            explicit convergence intervals, hypothesis caveats, and direct links
            back to the interactive 2D and 3D labs.
          </p>
        </div>
        <Doodle
          id="exam-paper"
          maxWidth={195}
          maxHeight={172}
          whisperAlign="right"
          className="hidden sm:inline-flex sm:max-w-[130px] md:max-w-[165px] lg:max-w-none"
        />
      </header>
      </div>

      <div className="space-y-12">
        <FormulaSheetGroup
          heading="Volume I: Single-Variable Calculus"
          volumeRoute="/single-variable-calculus"
          volumeSlug="single-variable-calculus"
          volumeAccentHex="#8D9FCE"
          subtitle="Limits, differentiation rules, Taylor & Maclaurin series expansions, and single-variable integration."
          sheets={vol1Sheets}
        />

        <FormulaSheetGroup
          heading="Volume II: Linear Algebra & Space Geometry"
          volumeRoute="/linear-algebra"
          volumeSlug="linear-algebra"
          volumeAccentHex="#96B898"
          subtitle="Vector spaces over ℝ and ℂ, basis & dimension, rank–nullity, matrix representations, Gauss elimination, inner products, Cauchy–Schwarz, Hermitian/Unitary spectra, Cayley–Hamilton, and SVD."
          sheets={vol2Sheets}
        />

        <FormulaSheetGroup
          heading="Volume III: Multivariable & Vector Calculus"
          volumeRoute="/multivariable-calculus"
          volumeSlug="multivariable-calculus"
          volumeAccentHex="#029091"
          subtitle="Partial derivatives, Euler's theorem, Hessian extrema, ODE operator methods, multiple integrals, Jacobians, convergence tests, Gamma/Beta functions, Del, and integral theorems."
          sheets={vol3Sheets}
        />

        <FormulaSheetGroup
          heading="Volume IV: Differential Equations & Dynamical Systems"
          volumeRoute="/differential-equations"
          volumeSlug="differential-equations"
          volumeAccentHex="#D35323"
          subtitle="First-order exact ODEs & integrating factors, general constant-coefficient linear ODEs, Variation of Parameters, Cauchy–Euler equations, Power Series & Frobenius solutions, damped/forced resonance, Poincaré trace–determinant portraits, and Heat/Wave PDEs."
          sheets={vol4Sheets}
        />

        <FormulaSheetGroup
          heading="Volume V: Transforms & Complex Analysis"
          volumeRoute="/transforms-complex-analysis"
          volumeSlug="transforms-complex-analysis"
          volumeAccentHex="#D5658B"
          subtitle="Complex limits, Cauchy–Riemann equations, harmonic conjugates, line integrals, Cauchy's Integral Formulas, Laurent series, Residue Calculus, Laplace s-plane ROC/convolution, and Fourier series/transform uncertainty."
          sheets={vol5Sheets}
        />

        <FormulaSheetGroup
          heading="Volume VI: Probability, Statistics & Numerical Methods"
          volumeRoute="/probability-numerical-methods"
          volumeSlug="probability-numerical-methods"
          volumeAccentHex="#AAA36D"
          subtitle="Continuous PDFs, CDFs, moments, hazard rates, bivariate joint marginalization & Gaussian covariance slices, plus Jacobi/Gauss–Seidel iterations, Bisection/Regula Falsi/Fixed-Point/Newton roots, Newton & Lagrange interpolation, and numerical quadrature/RK4."
          sheets={vol6Sheets}
        />

        <FormulaSheetGroup
          heading="Volume S: Interactive Statistics"
          volumeRoute="/statistics"
          volumeSlug="statistics"
          volumeAccentHex="#8D9FCE"
          subtitle="Modules S.1–S.11 (5 verified sheets): EDA, Bessel's variance, probability definitions & Bayes' theorem, discrete/continuous/mixed RVs & MGFs, special discrete & continuous laws, system reliability, Y=g(X) & PIT, joint & Bivariate Normal laws, 2D Jacobians & convolution, LLN/CLT, Cochran X̄ ⊥ S² & t/χ²/F, MoM/MLE estimation, 1-/2-sample CIs, Neyman–Pearson power, variance/proportion/GoF tests, ANOVA, regression, regularization, and Bayesian updating."
          sheets={volSSheets}
        />
      </div>

      <SupportNudge />
    </div>
  );
}
