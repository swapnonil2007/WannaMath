import React from "react";
import { SafeLink } from "@/components/navigation/SafeLink";
import {
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  BookOpen,
  Check,
  ChevronRight,
  Copy,
  FileText,
  Hash,
} from "lucide-react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { MathRichText } from "@/components/math/MathRichText";
import { getAdaptiveAccentInk } from "@/lib/accentInk";
import { getFormulaSheetBySlug } from "@/lib/formulas";
import type { FormulaSheetDefinition } from "@/lib/formulas/types";
import { Doodle, DoodleGazeRow } from "@/components/doodles/Doodle";
import { getFormulaSheetDoodle } from "@/lib/doodles/placements";
import {
  FormulaLatexCopyController,
  FormulaPrintButton,
} from "@/components/formulas/FormulaSheetActionsClient";
import { SITE_URL } from "@/lib/seo/siteConfig";
import { SupportNudge } from "@/components/support/SupportNudge";

interface FormulaSheetPageViewProps {
  sheet: FormulaSheetDefinition;
}

export function FormulaSheetPageView({ sheet }: FormulaSheetPageViewProps) {
  const accentInk = getAdaptiveAccentInk(sheet.accentHex) ?? "var(--math-ink-x)";
  const relatedSheets = sheet.relatedSlugs
    .map((slug) => getFormulaSheetBySlug(slug))
    .filter((s): s is FormulaSheetDefinition => Boolean(s));
  const sheetDoodle = getFormulaSheetDoodle(sheet.slug);
  const canonicalUrl = `${SITE_URL}/formulas/${sheet.slug}`;

  return (
    <div className="formula-sheet-root max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 space-y-9">
      <FormulaLatexCopyController />

      {/* Print-only Branding Header with Clickable Hyperlink */}
      <div className="print-only-block items-center justify-between gap-4 border-b border-[#333333] pb-2 mb-3 text-[11px] font-tabular-mono text-[#222222]">
        <span className="font-semibold tracking-tight">
          Wanna Math — Formula Reference Sheet
        </span>
        <a
          href={canonicalUrl}
          className="underline text-[#016869]"
        >
          {canonicalUrl}
        </a>
      </div>

      <div className="space-y-4">
        {/* Breadcrumb + Print / Back to Chapter Bar */}
        <div className="print-hide flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-2.5">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs font-tabular-mono text-[var(--text-muted)] min-w-0"
        >
          <SafeLink href="/" className="hover:text-[var(--text-primary)]">
            wanna math
          </SafeLink>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <SafeLink href="/formulas" className="hover:text-[var(--text-primary)]">
            Formula Sheets
          </SafeLink>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="text-[var(--text-primary)] font-semibold">
            {sheet.shortTitle}
          </span>
        </nav>

        <div className="flex flex-wrap items-center gap-2 min-w-0 max-w-full">
          <FormulaPrintButton sheetTitle={sheet.shortTitle} />
          <SafeLink
            href={sheet.backChapterRoute}
            className="inline-flex items-center gap-2 px-3.5 py-2 border border-[var(--border-strong)] bg-[var(--bg-panel)] hover:bg-[var(--bg-panel-elevated)] text-xs font-tabular-mono font-medium text-[var(--text-primary)] transition-colors max-w-full min-w-0"
          >
            <ArrowLeft
              className="w-3.5 h-3.5 shrink-0"
              style={{ color: accentInk }}
              aria-hidden="true"
            />
            <span className="min-w-0">{sheet.backChapterLabel}</span>
          </SafeLink>
        </div>
      </div>

      {/* Header */}
      <header>
        <DoodleGazeRow
          doodleId={sheetDoodle.id}
          maxWidth={195}
          maxHeight={178}
          whisper={sheetDoodle.whisper}
          contentClassName="space-y-4 max-w-4xl min-w-0 flex-1"
          doodleClassName="hidden sm:inline-flex sm:max-w-[130px] md:max-w-[165px] lg:max-w-none"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="px-2.5 py-0.5 text-xs font-tabular-mono font-semibold border border-[var(--border-strong)] bg-[var(--bg-panel)]"
              style={{ color: accentInk }}
            >
              {sheet.badge}
            </span>
            <span className="px-2.5 py-0.5 text-xs font-tabular-mono border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-muted)]">
              {sheet.sections.length} Reference Sections
            </span>
          </div>

          <h1 className="font-math-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[var(--text-primary)] tracking-tight leading-tight">
            {sheet.title}
          </h1>

          <p className="font-math-serif text-lg text-[var(--text-secondary)] leading-relaxed">
            {sheet.subtitle}
          </p>
        </DoodleGazeRow>
      </header>
      </div>

      {/* Mathematical Rigor & Verification Notes */}
      {sheet.accuracyNotes && sheet.accuracyNotes.length > 0 && (
        <section
          aria-label="Mathematical Rigor and Verification Notes"
          className="formula-print-card border border-[var(--border-strong)] bg-[var(--bg-panel)] p-5 space-y-3 min-w-0"
        >
          <div className="flex items-center gap-2 text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)]">
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Mathematical Rigor &amp; Accuracy Notes</span>
          </div>
          <ul className="space-y-2 text-sm font-math-serif text-[var(--text-secondary)] leading-relaxed">
            {sheet.accuracyNotes.map((note, idx) => (
              <li key={idx} className="flex items-start gap-2 min-w-0">
                <span
                  className="font-tabular-mono text-xs mt-1 shrink-0"
                  style={{ color: accentInk }}
                  aria-hidden="true"
                >
                  •
                </span>
                <span className="min-w-0">
                  <MathRichText text={note} />
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Quick Section Jump Bar */}
      <nav
        aria-label="Formula sections"
        className="print-hide border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4 space-y-2.5 min-w-0"
      >
        <div className="flex items-center gap-2 text-xs font-tabular-mono uppercase tracking-wider text-[var(--text-muted)]">
          <Hash className="w-3.5 h-3.5 shrink-0" style={{ color: accentInk }} aria-hidden="true" />
          <span>Jump to Formula Section</span>
        </div>
        <div className="flex flex-wrap gap-2 min-w-0">
          {sheet.sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="px-3 py-1.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)] text-xs font-sans text-[var(--text-primary)] transition-colors max-w-full"
            >
              {section.title}
            </a>
          ))}
        </div>
      </nav>

      {/* Formula Sections */}
      <div className="space-y-12">
        {sheet.sections.map((section) => {
          const secInk =
            getAdaptiveAccentInk(section.accentHex) ?? "var(--math-ink-x)";
          return (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24 space-y-4"
            >
              <div className="border-b border-[var(--border-subtle)] pb-2.5 space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-2.5 h-2.5 inline-block border border-[var(--border-strong)] shrink-0"
                    style={{ backgroundColor: section.accentHex }}
                    aria-hidden="true"
                  />
                  <h2
                    className="font-math-serif text-2xl font-semibold text-[var(--text-primary)]"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {section.title}
                  </h2>
                </div>
                {section.intro && (
                  <p className="font-math-serif text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-4xl">
                    <MathRichText text={section.intro} />
                  </p>
                )}
              </div>

              {/* Formulas Grid */}
              {section.formulas && section.formulas.length > 0 && (
                <div className="formula-sheet-grid grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {section.formulas.map((entry, idx) => {
                    const copyId = `latex-${section.id}-f-${idx}`;
                    const copyLabel = entry.label
                      ? `${entry.label} (${section.title})`
                      : `${section.title} formula ${idx + 1}`;
                    return (
                      <article
                        key={idx}
                        className="formula-print-card border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4 flex flex-col justify-between gap-3 min-w-0"
                      >
                        <div className="space-y-2.5 min-w-0">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            {entry.label ? (
                              <span
                                className="text-xs font-tabular-mono font-semibold uppercase tracking-wider"
                                style={{ color: secInk }}
                              >
                                {entry.label}
                              </span>
                            ) : (
                              <span />
                            )}
                            <span className="copy-latex-wrap print-hide">
                              <data id={copyId} value={entry.latex} hidden />
                              <button
                                type="button"
                                className="copy-latex-btn"
                                aria-label={`Copy LaTeX for ${copyLabel}`}
                                title="Copy raw LaTeX"
                                {...({
                                  command: "--copy-latex",
                                  commandfor: copyId,
                                } as Record<string, string>)}
                              >
                                <Copy className="copy-latex-icon-copy w-3 h-3" aria-hidden="true" />
                                <Check className="copy-latex-icon-check w-3 h-3" aria-hidden="true" />
                                <span className="text-[11px] font-tabular-mono">LaTeX</span>
                              </button>
                              <span role="status" className="copy-latex-tip" />
                            </span>
                          </div>
                          <div className="p-3 bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--text-primary)] overflow-x-auto min-w-0">
                            <KaTeXMath math={entry.latex} block />
                          </div>
                        </div>

                        {(entry.condition || entry.note) && (
                          <div className="space-y-1 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed pt-1 border-t border-[var(--border-subtle)]">
                            {entry.condition && (
                              <p>
                                <span className="font-tabular-mono uppercase text-[11px] text-[var(--text-muted)] mr-1.5">
                                  Condition:
                                </span>
                                <MathRichText text={entry.condition} />
                              </p>
                            )}
                            {entry.note && (
                              <p className="text-[var(--text-secondary)]">
                                <MathRichText text={entry.note} />
                              </p>
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}

              {/* Worked Examples */}
              {section.examples && section.examples.length > 0 && (
                <div className="space-y-4">
                  {section.examples.map((ex, idx) => (
                    <article
                      key={idx}
                      className="formula-print-card border border-[var(--border-strong)] bg-[var(--bg-panel)] p-5 space-y-3 min-w-0"
                    >
                      <h3
                        className="font-math-serif text-lg font-semibold"
                        style={{ color: secInk }}
                      >
                        Worked Example: {ex.title}
                      </h3>
                      <div className="space-y-2 min-w-0">
                        {ex.stepsLatex.map((step, sIdx) => {
                          const stepCopyId = `latex-${section.id}-ex-${idx}-s-${sIdx}`;
                          return (
                            <div
                              key={sIdx}
                              className="relative flex items-start justify-between gap-2 p-3 bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--text-primary)] overflow-x-auto min-w-0"
                            >
                              <div className="min-w-0 flex-1 overflow-x-auto">
                                <KaTeXMath math={step} block />
                              </div>
                              <span className="copy-latex-wrap print-hide shrink-0 mt-0.5">
                                <data id={stepCopyId} value={step} hidden />
                                <button
                                  type="button"
                                  className="copy-latex-btn"
                                  aria-label={`Copy LaTeX for ${ex.title} step ${sIdx + 1}`}
                                  title="Copy raw LaTeX"
                                  {...({
                                    command: "--copy-latex",
                                    commandfor: stepCopyId,
                                  } as Record<string, string>)}
                                >
                                  <Copy className="copy-latex-icon-copy w-3 h-3" aria-hidden="true" />
                                  <Check className="copy-latex-icon-check w-3 h-3" aria-hidden="true" />
                                </button>
                                <span role="status" className="copy-latex-tip" />
                              </span>
                            </div>
                          );
                        })}
                      </div>
                      {ex.takeaway && (
                        <p className="text-sm font-math-serif text-[var(--text-secondary)] leading-relaxed">
                          <MathRichText text={ex.takeaway} />
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              )}

              {/* Reference Table */}
              {section.table && (
                <div className="formula-print-card border border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 space-y-3 min-w-0">
                  <h3 className="font-math-serif text-base font-semibold text-[var(--text-primary)]">
                    {section.table.title}
                  </h3>
                  <div className="overflow-x-auto min-w-0">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-[var(--border-strong)] bg-[var(--bg-canvas)]">
                          {section.table.headers.map((header, hIdx) => (
                            <th
                              key={hIdx}
                              scope="col"
                              className="px-3.5 py-2.5 font-tabular-mono text-xs uppercase tracking-wider text-[var(--text-muted)]"
                            >
                              <MathRichText text={header} />
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className="border-b border-[var(--border-subtle)] last:border-b-0"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className="px-3.5 py-3 font-math-serif text-[var(--text-primary)] align-middle"
                              >
                                <MathRichText text={cell} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Bulleted Notes */}
              {section.bulletNotes && section.bulletNotes.length > 0 && (
                <div className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-5 min-w-0">
                  <ul className="space-y-2.5 text-sm font-math-serif text-[var(--text-secondary)] leading-relaxed">
                    {section.bulletNotes.map((item, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5 min-w-0">
                        <span
                          className="font-tabular-mono text-xs mt-1 shrink-0"
                          style={{ color: secInk }}
                          aria-hidden="true"
                        >
                          →
                        </span>
                        <span className="min-w-0">
                          <MathRichText text={item} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Sibling Formula Sheets Footer Navigation */}
      <section
        aria-label="Other Formula Sheets"
        className="print-hide pt-8 border-t border-[var(--border-subtle)] space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-math-serif text-xl font-semibold text-[var(--text-primary)] flex items-center gap-2">
            <BookOpen
              className="w-5 h-5"
              style={{ color: accentInk }}
              aria-hidden="true"
            />
            <span>Related Formula Reference Sheets</span>
          </h2>
          <div className="flex items-center gap-3">
            <SafeLink
              href="/formulas"
              className="text-xs font-tabular-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center gap-1"
            >
              <span>All Formula Sheets</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </SafeLink>
            <Doodle
              id="feather-quill"
              maxWidth={60}
              maxHeight={68}
              whisperAlign="right"
              className="hidden sm:inline-flex"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {relatedSheets.map((rel) => {
            const relInk =
              getAdaptiveAccentInk(rel.accentHex) ?? "var(--math-ink-x)";
            return (
              <SafeLink
                key={rel.slug}
                href={`/formulas/${rel.slug}`}
                className="p-4 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[var(--bg-panel)] flex flex-col justify-between gap-2 transition-colors min-w-0"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center justify-between text-xs font-tabular-mono">
                    <span style={{ color: relInk }}>{rel.shortTitle}</span>
                    <FileText
                      className="w-3.5 h-3.5 text-[var(--text-muted)]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="font-math-serif text-sm font-semibold text-[var(--text-primary)]">
                    {rel.title}
                  </p>
                </div>
                <span className="text-xs font-tabular-mono text-[var(--text-muted)] flex items-center gap-1">
                  <span>Open Sheet</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </SafeLink>
            );
          })}
        </div>
      </section>

      <SupportNudge />

      {/* Print-only Repeating Bottom Footer with Clickable Wanna Math Link */}
      <div className="print-footer items-center justify-between gap-4 border-t border-[#333333] bg-white pt-1.5 text-[10px] font-tabular-mono text-[#333333]">
        <span>
          <strong>Wanna Math</strong> — Free Interactive Math &amp; Statistics Visualizations
        </span>
        <a href={canonicalUrl} className="underline text-[#016869]">
          {canonicalUrl}
        </a>
      </div>
    </div>
  );
}
