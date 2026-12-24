import React from "react";
import type { Metadata } from "next";
import { SafeLink } from "@/components/navigation/SafeLink";
import {
  ChevronRight,
  ArrowRight,
  Layers,
} from "lucide-react";
import { getAllVolumes } from "@/registry/index";
import { getAllFormulaSheets } from "@/lib/formulas";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { MathRichText } from "@/components/math/MathRichText";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildRoadmapJsonLd } from "@/lib/seo/structuredData";
import { buildPageMetadata } from "@/lib/seo/siteConfig";
import { getAdaptiveAccentInk } from "@/lib/accentInk";
import { Doodle } from "@/components/doodles/Doodle";
import { getVolumeMascot } from "@/lib/doodles/placements";

export const metadata: Metadata = buildPageMetadata({
  title: "All 116 Math & Statistics Topics — Complete Syllabus",
  description:
    "Browse all 7 volumes, 31 modules, 116 interactive chapters, 135 2D/3D visualizations, and 22 formula sheets across Engineering Math and Statistics.",
  path: "/roadmap",
  keywords: [
    "engineering mathematics syllabus",
    "interactive math curriculum",
    "all 116 math and statistics chapters",
    "calculus linear algebra statistics topics",
  ],
});

export default function RoadmapPage() {
  const volumes = getAllVolumes();
  const formulaSheets = getAllFormulaSheets();
  const totalModules = volumes.reduce((acc, v) => acc + v.modules.length, 0);
  const totalChapters = volumes.reduce(
    (acc, v) => acc + v.modules.reduce((m, mod) => m + mod.chapters.length, 0),
    0
  );
  const totalLabs = volumes.reduce(
    (acc, v) =>
      acc +
      v.modules.reduce(
        (m, mod) => m + mod.chapters.reduce((c, ch) => c + ch.labs.length, 0),
        0
      ),
    0
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 space-y-10">
      <JsonLd data={buildRoadmapJsonLd(volumes)} />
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
          All Topics
        </span>
      </nav>

      {/* Header */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="max-w-3xl min-w-0 space-y-3">
          <span className="px-2.5 py-1 border border-[var(--border-strong)] bg-[var(--bg-panel)] text-xs font-tabular-mono text-[var(--math-ink-grid)] inline-block">
            {volumes.length} COMPLETE VOLUMES • {totalModules} MODULES • {totalChapters} CHAPTERS
          </span>
          <h1 className="font-math-serif text-4xl sm:text-5xl font-semibold text-[var(--text-primary)]">
            All Engineering Math &amp; Statistics Topics
          </h1>
          <p className="font-math-serif text-lg text-[var(--text-secondary)] leading-relaxed">
            Browse every volume, module, and interactive chapter across{" "}
            <strong>wanna math</strong>—spanning all 6 Engineering Mathematics
            volumes and the full Statistics volume. Want to filter by lab type
            or check concise terms? Open{" "}
            <SafeLink href="/visualizations" className="underline underline-offset-4 text-[var(--math-ink-sweep)]">
              {totalLabs} Visualizations
            </SafeLink>
            ,{" "}
            <SafeLink href="/glossary" className="underline underline-offset-4 text-[var(--math-ink-x)]">
              Visual Glossary
            </SafeLink>
            , or{" "}
            <SafeLink href="/formulas" className="underline underline-offset-4 text-[var(--math-ink-z)]">
              {formulaSheets.length} Formula Sheets
            </SafeLink>
            .
          </p>
        </div>
        <Doodle
          id="man-on-a-cycle"
          maxWidth={205}
          maxHeight={215}
          whisper="116 chapters across 7 volumes"
          whisperAlign="right"
          className="hidden sm:inline-flex sm:max-w-[130px] md:max-w-[170px] lg:max-w-none"
        />
      </section>
      </div>

      {/* Complete 6-Volume Matrix */}
      <section className="space-y-8">
        {volumes.map((vol, volIdx) => {
          const totalChapters = vol.modules.reduce(
            (acc, m) => acc + m.chapters.length,
            0
          );

          return (
            <div
              key={vol.id}
              id={vol.slug}
              className={`border border-[var(--border-strong)] bg-[var(--bg-panel)] p-6 space-y-6 scroll-mt-24 ${
                volIdx > 0 ? "below-fold-section" : ""
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
                <div className="space-y-1 max-w-3xl min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs font-tabular-mono font-semibold px-2 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                      style={{ color: getAdaptiveAccentInk(vol.accentHex) }}
                    >
                      VOLUME {vol.volumeNumber} • {vol.modules.length} MODULES •{" "}
                      {totalChapters} CHAPTERS
                    </span>
                  </div>
                  <h2 className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                    <SafeLink
                      href={`/${vol.slug}`}
                      className="hover:underline underline-offset-4"
                    >
                      Volume {vol.volumeNumber}: {vol.title}
                    </SafeLink>
                  </h2>
                  <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
                    {vol.description}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <Doodle
                    id={getVolumeMascot(vol.slug).id}
                    maxWidth={78}
                    maxHeight={70}
                    whisper={getVolumeMascot(vol.slug).whisper}
                    className="hidden sm:inline-flex"
                  />
                  <SafeLink
                    href={`/${vol.slug}`}
                    className="px-3.5 py-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-tabular-mono text-[var(--text-primary)] flex items-center gap-1.5 shrink-0"
                  >
                    <span>Open Volume {vol.volumeNumber}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </SafeLink>
                </div>
              </div>

              {/* Modules inside Volume */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {vol.modules.map((mod) => (
                  <div
                    key={mod.id}
                    className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span
                          className="text-xs font-tabular-mono font-semibold"
                          style={{ color: getAdaptiveAccentInk(mod.accentHex ?? vol.accentHex) }}
                        >
                          MODULE {mod.numberLabel}
                        </span>
                        <SafeLink
                          href={`/${vol.slug}/${mod.slug}`}
                          className="text-[11px] font-tabular-mono text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        >
                          View Module →
                        </SafeLink>
                      </div>

                      <h3 className="font-math-serif text-lg font-semibold text-[var(--text-primary)]">
                        <MathRichText text={mod.title} />
                      </h3>

                      <ul className="space-y-2 pt-1">
                        {mod.chapters.map((ch) => {
                          const chRoute = `/${vol.slug}/${mod.slug}/${ch.slug}`;
                          return (
                            <li
                              key={ch.id}
                              className="min-w-0 p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-1.5"
                            >
                              <div className="flex items-center justify-between gap-2 min-w-0">
                                <SafeLink
                                  href={chRoute}
                                  className="text-xs font-medium text-[var(--text-primary)] hover:underline truncate"
                                >
                                  <span
                                    className="font-tabular-mono mr-1.5"
                                    style={{
                                      color: getAdaptiveAccentInk(
                                        ch.accentHex ?? vol.accentHex
                                      ),
                                    }}
                                  >
                                    {ch.id}
                                  </span>
                                  <MathRichText text={ch.title} />
                                </SafeLink>
                              </div>
                              {ch.keyEquationsLatex[0] && (
                                <div className="text-[11px] text-[var(--text-secondary)] overflow-x-auto">
                                  <KaTeXMath math={ch.keyEquationsLatex[0]} />
                                </div>
                              )}
                              <div className="flex items-center justify-between text-[10px] font-tabular-mono text-[var(--text-muted)]">
                                <span className="flex items-center gap-1 truncate">
                                  <Layers className="w-3 h-3 shrink-0" aria-hidden="true" />
                                  {ch.labs.length > 0
                                    ? `${ch.labs.length} Interactive Lab${ch.labs.length > 1 ? "s" : ""}`
                                    : "Topic Overview"}
                                </span>
                                <span>{ch.estimatedMinutes}m</span>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* Visualizations, Glossary & Formula Sheets Quick Links */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SafeLink
          href="/visualizations"
          className="min-w-0 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[var(--bg-panel)] p-5 flex items-center justify-between gap-4 transition-colors"
        >
          <div className="space-y-1 min-w-0">
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
              Interactive Visual Atlas
            </span>
            <h2 className="font-math-serif text-xl font-semibold text-[var(--text-primary)]">
              All {totalLabs} 2D &amp; 3D Labs
            </h2>
            <p className="text-sm font-math-serif text-[var(--text-secondary)]">
              Search and filter every interactive graph, 3D surface, and statistical simulator.
            </p>
          </div>
          <ArrowRight className="w-5 h-5 shrink-0 text-[var(--math-ink-sweep)]" aria-hidden="true" />
        </SafeLink>

        <SafeLink
          href="/glossary"
          className="min-w-0 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[var(--bg-panel)] p-5 flex items-center justify-between gap-4 transition-colors"
        >
          <div className="space-y-1 min-w-0">
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
              A–Z Visual Definitions
            </span>
            <h2 className="font-math-serif text-xl font-semibold text-[var(--text-primary)]">
              Visual Math Glossary
            </h2>
            <p className="text-sm font-math-serif text-[var(--text-secondary)]">
              Plain-English geometric definitions linking directly into live interactive labs.
            </p>
          </div>
          <ArrowRight className="w-5 h-5 shrink-0 text-[var(--math-ink-x)]" aria-hidden="true" />
        </SafeLink>

        <SafeLink
          href="/formulas"
          className="min-w-0 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[var(--bg-panel)] p-5 flex items-center justify-between gap-4 transition-colors"
        >
          <div className="space-y-1 min-w-0">
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
              Quick Study Reference
            </span>
            <h2 className="font-math-serif text-xl font-semibold text-[var(--text-primary)]">
              All {formulaSheets.length} Formula Sheets
            </h2>
            <p className="text-sm font-math-serif text-[var(--text-secondary)]">
              Standard derivatives, integrals, series tests, vector theorems, ODEs, and statistics tables.
            </p>
          </div>
          <ArrowRight className="w-5 h-5 shrink-0 text-[var(--math-ink-z)]" aria-hidden="true" />
        </SafeLink>
      </section>
    </div>
  );
}
