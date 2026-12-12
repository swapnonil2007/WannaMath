import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  ChevronRight,
  ArrowRight,
  Layers,
} from "lucide-react";
import { getTextbookVolumes } from "@/registry/index";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { MathRichText } from "@/components/math/MathRichText";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildRoadmapJsonLd } from "@/lib/seo/structuredData";
import { buildPageMetadata } from "@/lib/seo/siteConfig";
import { getAdaptiveAccentInk } from "@/lib/accentInk";

export const metadata: Metadata = buildPageMetadata({
  title: "All Topics — Full Curriculum Guide",
  description:
    "Browse all 6 Engineering Mathematics volumes (85 chapters) plus the dedicated Statistics volume and 20 Formula Sheets across Wanna Math.",
  path: "/roadmap",
});

export default function RoadmapPage() {
  const volumes = getTextbookVolumes();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-14">
      <JsonLd data={buildRoadmapJsonLd(volumes)} />
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-xs font-tabular-mono text-[var(--text-muted)] border-b border-[var(--border-subtle)] pb-4"
      >
        <Link href="/" className="hover:text-[var(--text-primary)]">
          wanna math
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="text-[var(--text-primary)] font-medium">
          All Topics
        </span>
      </nav>

      {/* Header */}
      <section className="max-w-3xl space-y-3">
        <span className="px-2.5 py-1 border border-[var(--border-strong)] bg-[var(--bg-panel)] text-xs font-tabular-mono text-[var(--math-ink-grid)] inline-block">
          6 ENGINEERING MATH VOLUMES • 85 CHAPTERS
        </span>
        <h1 className="font-math-serif text-4xl sm:text-5xl font-semibold text-[var(--text-primary)]">
          All Engineering Mathematics Topics
        </h1>
        <p className="font-math-serif text-lg text-[var(--text-secondary)] leading-relaxed">
          Browse every volume, module, and interactive chapter across{" "}
          <strong>wanna math</strong>. Looking for data analysis, probability, and inference? Open the{" "}
          <Link href="/statistics" className="underline underline-offset-4 text-[var(--math-ink-lower)]">
            Statistics Volume
          </Link>{" "}
          or jump straight to the{" "}
          <Link href="/formulas" className="underline underline-offset-4 text-[var(--math-ink-z)]">
            20 Formula Sheets
          </Link>
          .
        </p>
      </section>

      {/* Complete 6-Volume Matrix */}
      <section className="space-y-8">
        {volumes.map((vol, volIdx) => {
          const totalChapters = vol.modules.reduce(
            (acc, m) => acc + m.chapters.length,
            0
          );
          const publishedChapters = vol.modules.reduce(
            (acc, m) =>
              acc + m.chapters.filter((c) => c.status === "published").length,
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
                <div className="space-y-1 max-w-3xl">
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs font-tabular-mono font-semibold px-2 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                      style={{ color: getAdaptiveAccentInk(vol.accentHex) }}
                    >
                      VOLUME {vol.volumeNumber} • {vol.modules.length} MODULES •{" "}
                      {totalChapters} CHAPTERS
                    </span>
                    <span className="text-xs font-tabular-mono text-[var(--text-muted)]">
                      {publishedChapters > 0
                        ? `${publishedChapters} Chapters Published Live`
                        : "Syllabus & Route Shells Active"}
                    </span>
                  </div>
                  <h2 className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                    <Link
                      href={`/${vol.slug}`}
                      className="hover:underline underline-offset-4"
                    >
                      Volume {vol.volumeNumber}: {vol.title}
                    </Link>
                  </h2>
                  <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
                    {vol.description}
                  </p>
                </div>

                <Link
                  href={`/${vol.slug}`}
                  className="px-3.5 py-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-tabular-mono text-[var(--text-primary)] flex items-center gap-1.5 shrink-0"
                >
                  <span>Open Volume {vol.volumeNumber}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              {/* Modules inside Volume */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {vol.modules.map((mod) => (
                  <div
                    key={mod.id}
                    className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span
                          className="text-xs font-tabular-mono font-semibold"
                          style={{ color: getAdaptiveAccentInk(mod.accentHex ?? vol.accentHex) }}
                        >
                          MODULE {mod.numberLabel}
                        </span>
                        <Link
                          href={`/${vol.slug}/${mod.slug}`}
                          className="text-[11px] font-tabular-mono text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        >
                          View Module →
                        </Link>
                      </div>

                      <h3 className="font-math-serif text-lg font-semibold text-[var(--text-primary)]">
                        <MathRichText text={mod.title} />
                      </h3>

                      <ul className="space-y-2 pt-1">
                        {mod.chapters.map((ch) => {
                          const chRoute = `/${vol.slug}/${mod.slug}/${ch.slug}`;
                          const isPub = ch.status === "published";
                          return (
                            <li
                              key={ch.id}
                              className="p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-1.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <Link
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
                                </Link>
                                {isPub ? (
                                  <CheckCircle2
                                    className="w-3.5 h-3.5 text-[var(--math-ink-y)] shrink-0"
                                    aria-label="Published"
                                  />
                                ) : (
                                  <Clock
                                    className="w-3.5 h-3.5 text-[var(--math-ink-diff)] shrink-0"
                                    aria-label="Planned"
                                  />
                                )}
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

      {/* Statistics Volume & Formula Sheets Quick Links */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link
          href="/statistics"
          className="border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[var(--bg-panel)] p-5 flex items-center justify-between gap-4 transition-colors"
        >
          <div className="space-y-1">
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-lower)] block">
              Dedicated Companion Volume
            </span>
            <h2 className="font-math-serif text-xl font-semibold text-[var(--text-primary)]">
              Statistics Volume (18 Chapters &amp; Interactive Labs)
            </h2>
            <p className="text-sm font-math-serif text-[var(--text-secondary)]">
              Descriptive statistics, probability, CLT, inference, ANOVA, regression, and Bayes.
            </p>
          </div>
          <ArrowRight className="w-5 h-5 shrink-0 text-[var(--math-ink-lower)]" aria-hidden="true" />
        </Link>

        <Link
          href="/formulas"
          className="border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[var(--bg-panel)] p-5 flex items-center justify-between gap-4 transition-colors"
        >
          <div className="space-y-1">
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
              Quick Study Reference
            </span>
            <h2 className="font-math-serif text-xl font-semibold text-[var(--text-primary)]">
              All 20 Verified Formula Reference Sheets
            </h2>
            <p className="text-sm font-math-serif text-[var(--text-secondary)]">
              Standard derivatives, integrals, series tests, vector theorems, ODEs, and statistics tables.
            </p>
          </div>
          <ArrowRight className="w-5 h-5 shrink-0 text-[var(--math-ink-z)]" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
