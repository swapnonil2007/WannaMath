import React from "react";
import { SafeLink } from "@/components/navigation/SafeLink";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Cpu,
  FileText,
  Layers,
  GitBranch,
  HelpCircle,
  Link2,
} from "lucide-react";
import {
  getAdjacentChapters,
  getChapterById,
  getPrerequisiteChapters,
  getRelatedChapters,
} from "@/registry/index";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { MathRichText } from "@/components/math/MathRichText";
import { getAdaptiveAccentInk } from "@/lib/accentInk";
import { Doodle } from "@/components/doodles/Doodle";
import { DOODLE_CATALOG } from "@/lib/doodles/catalog";
import {
  getChapterClosingDoodle,
  getChapterHeroBadgeDoodle,
  getChapterHeroDoodle,
} from "@/lib/doodles/placements";
import { SupportNudge } from "@/components/support/SupportNudge";

interface TopicPageShellProps {
  topicId?: string;
  chapterId?: string;
  children?: React.ReactNode;
}

export function TopicPageShell({
  topicId,
  chapterId,
  children,
}: TopicPageShellProps) {
  const lookupKey = chapterId ?? topicId ?? "";
  const resolved = getChapterById(lookupKey);

  if (!resolved) {
    return null;
  }

  const { volume, module: mod, chapter } = resolved;
  const { prev, next } = getAdjacentChapters(chapter.id);
  const prereqs = getPrerequisiteChapters(chapter.id);
  const related = getRelatedChapters(chapter.id);
  const accentHex = chapter.accentHex ?? mod.accentHex ?? volume.accentHex;
  const accentInk = getAdaptiveAccentInk(accentHex);
  const chapterIndex = mod.chapters.findIndex((c) => c.id === chapter.id);
  const heroDoodle = getChapterHeroDoodle(
    volume.slug,
    mod.slug,
    chapter.slug,
    Math.max(0, chapterIndex)
  );
  const heroDoodleEntry = DOODLE_CATALOG[heroDoodle.id];
  const heroPlaceLeft = heroDoodleEntry.facing === "right";
  const heroBadgeDoodle = getChapterHeroBadgeDoodle(
    volume.slug,
    mod.slug,
    heroDoodle.id
  );
  const heroBadgePlaceLeft =
    DOODLE_CATALOG[heroBadgeDoodle.id].facing === "right";
  const closingDoodleId = getChapterClosingDoodle(chapter.id);
  const closingDoodleEntry = DOODLE_CATALOG[closingDoodleId];
  const closingPlaceLeft = closingDoodleEntry.facing === "right";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3.5 pb-6 space-y-4">
      <div className="space-y-2">
        {/* 4-Tier Textbook Breadcrumb & Module Chapter Switcher Bar */}
        <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-2.5 border-b border-[var(--border-subtle)] pb-2.5">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs font-sans font-medium text-[var(--text-muted)] min-w-0"
        >
          <SafeLink
            href="/"
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            wanna math
          </SafeLink>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <SafeLink
            href={`/${volume.slug}`}
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            Vol. {volume.volumeNumber}: {volume.shortTitle ?? volume.title}
          </SafeLink>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <SafeLink
            href={`/${volume.slug}/${mod.slug}`}
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            Mod. {mod.numberLabel}: <MathRichText text={mod.title} />
          </SafeLink>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="text-[var(--text-primary)] font-semibold">
            Ch. {chapter.id}: <MathRichText text={chapter.title} />
          </span>
        </nav>

        {/* Sibling Chapters Quick Pill Switcher within Current Module */}
        <div
          data-nosnippet=""
          className="flex flex-wrap items-center gap-1.5 w-full lg:w-auto min-w-0 max-w-full"
        >
          {mod.chapters.map((sibling) => {
            const active = sibling.id === chapter.id;
            const siblingRoute = `/${volume.slug}/${mod.slug}/${sibling.slug}`;
            const siblingAccent = sibling.accentHex ?? accentHex;
            return (
              <SafeLink
                key={sibling.id}
                href={siblingRoute}
                aria-current={active ? "page" : undefined}
                className={`px-2.5 py-1 text-xs font-tabular-mono border transition-colors ${
                  active
                    ? "bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] border-[var(--border-strong)] font-semibold"
                    : "bg-[var(--bg-panel)] text-[var(--text-muted)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span
                  className="inline-block w-1.5 h-1.5 mr-1.5 align-middle"
                  style={{ backgroundColor: siblingAccent }}
                  aria-hidden="true"
                />
                {sibling.id}
              </SafeLink>
            );
          })}
        </div>
      </div>

      {/* Unified Prerequisite & Cross-Volume Context Strip */}
      <div className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] divide-y divide-[var(--border-subtle)] min-w-0">
        {/* Prerequisite Chips Row */}
        <div className="flex flex-wrap md:flex-nowrap items-center gap-1.5 px-3 py-1.5 md:overflow-x-auto min-w-0">
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5 mr-1 max-w-full min-w-0 whitespace-normal md:whitespace-nowrap md:shrink-0">
            <GitBranch
              className="w-3.5 h-3.5 text-[var(--math-ink-grid)] shrink-0"
              aria-hidden="true"
            />
            <span>Prerequisite Chapters:</span>
          </span>
          {prereqs.length === 0 ? (
            <span className="text-xs font-tabular-mono text-[var(--text-secondary)] px-2 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] max-w-full min-w-0 whitespace-normal md:whitespace-nowrap md:shrink-0">
              Foundational Entry Chapter (No prior chapters required)
            </span>
          ) : (
            prereqs.map((p) => (
              <SafeLink
                key={p.chapter.id}
                href={p.route}
                className="px-2 py-0.5 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-sans font-medium text-[var(--text-primary)] flex items-start md:items-center gap-1.5 transition-colors max-w-full min-w-0 whitespace-normal md:whitespace-nowrap md:shrink-0"
              >
                <span
                  className="w-1.5 h-1.5 inline-block shrink-0 mt-1.5 md:mt-0"
                  style={{
                    backgroundColor:
                      p.chapter.status === "published" ? "#96B898" : "#AAA36D",
                  }}
                  aria-hidden="true"
                />
                <span className="font-tabular-mono text-[var(--text-muted)] shrink-0">{p.chapter.id}</span>
                <span className="min-w-0">
                  <MathRichText text={p.chapter.title} />
                </span>
              </SafeLink>
            ))
          )}
        </div>

        {/* Cross-Volume Connections Row */}
        {related.length > 0 && (
          <div className="flex flex-wrap md:flex-nowrap items-center gap-1.5 px-3 py-1.5 md:overflow-x-auto min-w-0">
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5 mr-1 max-w-full min-w-0 whitespace-normal md:whitespace-nowrap md:shrink-0">
              <Link2
                className="w-3.5 h-3.5 text-[var(--math-ink-z)] shrink-0"
                aria-hidden="true"
              />
              <span>Cross-Volume Connections:</span>
            </span>
            {related.map((r) => (
              <SafeLink
                key={r.chapter.id}
                href={r.route}
                className="px-2 py-0.5 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-sans font-medium text-[var(--text-primary)] flex items-start md:items-center gap-1.5 transition-colors max-w-full min-w-0 whitespace-normal md:whitespace-nowrap md:shrink-0"
              >
                <span
                  className="w-1.5 h-1.5 inline-block shrink-0 mt-1.5 md:mt-0"
                  style={{
                    backgroundColor:
                      r.chapter.accentHex ?? r.volume.accentHex,
                  }}
                  aria-hidden="true"
                />
                <span className="font-tabular-mono text-[var(--text-muted)] shrink-0">
                  VOL. {r.volume.volumeNumber} • {r.chapter.id}
                </span>
                <span className="min-w-0">
                  <MathRichText text={r.chapter.title} />
                </span>
              </SafeLink>
            ))}
          </div>
        )}
      </div>
      </div>

      {/* Academic Chapter Core Content */}
      <article className="space-y-7">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3 min-w-0">
          <div className="flex items-center justify-between gap-3">
            {heroBadgePlaceLeft && (
              <Doodle
                id={heroBadgeDoodle.id}
                maxWidth={44}
                maxHeight={38}
                whisper={heroBadgeDoodle.whisper}
                whisperPlacement="bottom"
                whisperAlign="left"
                className="hidden sm:inline-flex"
              />
            )}
            <div className="flex flex-wrap items-center gap-2.5 flex-1">
              <span
                className="px-2.5 py-0.5 text-xs font-tabular-mono font-semibold border border-[var(--border-strong)] bg-[var(--bg-panel)]"
                style={{ color: accentInk }}
              >
                CHAPTER {chapter.id} • {chapter.dimensionBadge ?? "2D + 3D"}
              </span>
              <span className="px-2.5 py-0.5 text-xs font-tabular-mono border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)]">
                {chapter.labs.length > 0
                  ? `${chapter.labs.length} ${chapter.labs.length === 1 ? "Lab" : "Labs"}`
                  : "Overview"}
              </span>
              <span
                data-nosnippet=""
                className="px-2.5 py-0.5 text-xs font-tabular-mono border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-muted)]"
              >
                ~{chapter.estimatedMinutes} min study
              </span>
            </div>
            {!heroBadgePlaceLeft && (
              <Doodle
                id={heroBadgeDoodle.id}
                maxWidth={44}
                maxHeight={38}
                whisper={heroBadgeDoodle.whisper}
                whisperPlacement="bottom"
                whisperAlign="right"
                className="hidden sm:inline-flex"
              />
            )}
          </div>

          <h1 className="font-math-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] tracking-tight leading-tight">
            <MathRichText text={chapter.title} />
          </h1>

          <p className="font-math-serif text-lg text-[var(--text-secondary)] leading-relaxed">
            <MathRichText text={chapter.subtitle} />
          </p>

          {(chapter.labs.length > 0 ||
            (chapter.heroActionLinks && chapter.heroActionLinks.length > 0)) && (
            <div className="flex flex-wrap items-center gap-3 pt-1 min-w-0">
              {chapter.labs.length > 0 && (
                <a
                  href="#chapter-labs"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--border-strong)] bg-[#8D9FCE] text-[#1E1F22] hover:opacity-95 text-sm font-sans font-semibold transition-opacity max-w-full"
                >
                  <span>Jump straight to lab</span>
                  <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              )}
              {chapter.heroActionLinks?.map((action) => (
                <SafeLink
                  key={action.href}
                  href={action.href}
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 border border-[var(--border-strong)] bg-[var(--bg-panel)] hover:bg-[var(--bg-panel-elevated)] text-sm font-sans font-medium text-[var(--text-primary)] transition-colors max-w-full min-w-0"
                >
                  <FileText
                    className="w-4 h-4 shrink-0"
                    style={{ color: accentInk }}
                    aria-hidden="true"
                  />
                  <span>{action.label}</span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0"
                    style={{ color: accentInk }}
                    aria-hidden="true"
                  />
                </SafeLink>
              ))}
            </div>
          )}

          {chapter.engineeringContext && (
            <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-panel)] space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-tabular-mono uppercase tracking-wider text-[var(--text-muted)]">
                <Cpu
                  className="w-3.5 h-3.5 text-[var(--math-ink-y)]"
                  aria-hidden="true"
                />
                <span>Where This Is Used</span>
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {chapter.engineeringContext}
              </p>
            </div>
          )}
        </div>

        {/* Right: Governing Equations Card */}
        <div className="lg:col-span-5 border border-[var(--border-strong)] bg-[var(--bg-panel)] p-5 space-y-4 min-w-0">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--text-muted)]">
              Key Equations
            </span>
            <span
              className="w-3 h-3 inline-block border border-[var(--border-strong)] shrink-0"
              style={{ backgroundColor: accentHex }}
              aria-hidden="true"
            />
          </div>

          {chapter.keyEquationsLatex.map((eq, idx) => (
            <div
              key={idx}
              className="p-3 min-h-[88px] flex items-center bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--text-primary)] overflow-x-auto chapter-key-eq min-w-0 max-w-full"
            >
              <KaTeXMath math={eq} block className="w-full" />
            </div>
          ))}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[var(--text-muted)] font-tabular-mono">
            <span>
              Volume {volume.volumeNumber} • Module {mod.numberLabel}
            </span>
            <span>
              {chapter.labs.length > 0
                ? `${chapter.labs.length} Interactive Lab(s)`
                : "Theorem Family Overview"}
            </span>
          </div>
        </div>
      </section>

      {/* Clean Editorial Hero Intro: Question to Ask & Brief Explanation (Box-Free) */}
      {chapter.heroIntro && (
        <section
          aria-label="Chapter Intuition and Overview"
          className="pt-6 border-t border-[var(--border-subtle)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          {heroPlaceLeft && (
            <div className="hidden lg:flex lg:col-span-3 justify-center">
              <Doodle
                id={heroDoodle.id}
                maxWidth={220}
                maxHeight={210}
                whisper={heroDoodle.whisper}
                whisperAlign="left"
              />
            </div>
          )}

          <div className="lg:col-span-9 max-w-4xl space-y-6 min-w-0">
            <div className="space-y-1.5">
              <h2
                className="text-xs font-tabular-mono uppercase tracking-wider font-semibold"
                style={{ color: accentInk }}
              >
                The Question You Should Ask
              </h2>
              <p className="font-math-serif text-xl sm:text-2xl font-medium text-[var(--text-primary)] leading-snug">
                <MathRichText text={chapter.heroIntro.questionToAsk} />
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="text-xs font-tabular-mono uppercase tracking-wider font-semibold text-[var(--text-muted)]">
                In Simple Words &amp; Math
              </h2>
              <div className="font-math-serif text-base sm:text-[17px] text-[var(--text-secondary)] leading-relaxed space-y-3">
                {chapter.heroIntro.briefExplanation.map((paragraph, idx) => (
                  <p key={idx}>
                    <MathRichText text={paragraph} />
                  </p>
                ))}
              </div>
            </div>
          </div>

          {!heroPlaceLeft && (
            <div className="hidden lg:flex lg:col-span-3 justify-center">
              <Doodle
                id={heroDoodle.id}
                maxWidth={220}
                maxHeight={210}
                whisper={heroDoodle.whisper}
                whisperAlign="right"
              />
            </div>
          )}
        </section>
      )}

      {/* Step 1 of 4-Step Pedagogical Chapter Rhythm: Physical & Geometric Question */}
      {chapter.pedagogicalRhythm && (
        <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
            <div className="flex items-center gap-2">
              <HelpCircle
                className="w-4 h-4 text-[var(--math-ink-diff)]"
                aria-hidden="true"
              />
              <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-diff)]">
                How This Chapter Works
              </span>
            </div>
            <span className="text-xs font-tabular-mono text-[var(--text-muted)]">
              Ch. {chapter.id}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1.5 min-w-0">
              <span className="text-[11px] font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
                STEP 1 • GEOMETRIC QUESTION
              </span>
              <p className="text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
                <MathRichText text={chapter.pedagogicalRhythm.question} />
              </p>
            </div>

            <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1.5 min-w-0">
              <span className="text-[11px] font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
                STEP 2 • INTERACTIVE LAB EXPLORATION
              </span>
              <p className="text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
                <MathRichText text={chapter.pedagogicalRhythm.labInteraction} />
              </p>
            </div>

            <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1.5 min-w-0">
              <span className="text-[11px] font-tabular-mono font-semibold text-[var(--math-ink-diff)] block">
                STEP 3 • SYMBOLIC FORMALIZATION
              </span>
              <div className="text-xs pt-1 overflow-x-auto chapter-step3-eq">
                <KaTeXMath
                  math={chapter.pedagogicalRhythm.symbolicFormalizationLatex}
                />
              </div>
            </div>

            <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1.5 min-w-0">
              <span className="text-[11px] font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
                STEP 4 • EDGE CASES &amp; NEXT BRIDGE
              </span>
              <p className="text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
                <MathRichText text={chapter.pedagogicalRhythm.edgeCasesAndBridge} />
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Interactive Laboratory Jump Bar */}
      {chapter.labs.length > 0 && (
        <section
          aria-label="Chapter Interactive Laboratories"
          className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4"
        >
          <div className="flex items-center gap-2 text-xs font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] mb-3">
            <Layers
              className="w-3.5 h-3.5"
              style={{ color: accentInk }}
              aria-hidden="true"
            />
            <span>Interactive Laboratories in Chapter {chapter.id}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {chapter.labs.map((lab, idx) => (
              <a
                key={lab.id}
                href={`#${lab.slug}`}
                className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)] transition-colors flex flex-col justify-between gap-2 min-w-0"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 text-xs font-tabular-mono text-[var(--text-muted)]">
                    <span>LAB {chapter.id}.{idx + 1}</span>
                    <span style={{ color: accentInk }}>
                      {lab.dimensionBadge ?? "2D + 3D"}
                    </span>
                  </div>
                  <h2 className="font-math-serif text-base font-semibold text-[var(--text-primary)] leading-snug">
                    <MathRichText text={lab.title} />
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    <MathRichText text={lab.summary} />
                  </p>
                </div>
                {lab.formulaLatex && (
                  <div className="text-xs text-[var(--text-secondary)] pt-1.5 border-t border-[var(--border-subtle)] overflow-x-auto max-w-full">
                    <KaTeXMath math={lab.formulaLatex} />
                  </div>
                )}
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Main Interactive Workspace Slot */}
      <div id="chapter-labs" className="scroll-mt-20">
        {children}
      </div>
      </article>

      {/* Quiet Chapter Closing Companion (Strictly Below All Labs) */}
      <div data-nosnippet="" className="flex items-center justify-center gap-4 pt-4">
        {closingPlaceLeft && (
          <Doodle id={closingDoodleId} maxWidth={98} maxHeight={76} />
        )}
        <span className="text-xs font-math-serif italic text-[var(--text-muted)] text-center">
          {next
            ? "Ready to carry this intuition into the next chapter?"
            : "End of this volume — pick your next trail"}
        </span>
        {!closingPlaceLeft && (
          <Doodle id={closingDoodleId} maxWidth={98} maxHeight={76} />
        )}
      </div>

      {/* Sequential Prev / Next Chapter Footer Navigation Across Modules & Volumes */}
      <nav
        aria-label="Adjacent Chapters"
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[var(--border-subtle)]"
      >
        {prev ? (
          <SafeLink
            href={prev.route}
            prefetch={true}
            className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-panel)] hover:border-[var(--border-strong)] transition-colors flex items-center gap-3 min-w-0"
          >
            <ArrowLeft
              className="w-5 h-5 shrink-0"
              style={{
                color: getAdaptiveAccentInk(
                  prev.chapter.accentHex ?? prev.volume.accentHex
                ),
              }}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <span className="text-xs font-tabular-mono uppercase text-[var(--text-muted)] block">
                Previous Chapter ({prev.chapter.id} • Vol.{" "}
                {prev.volume.volumeNumber})
              </span>
              <span className="font-math-serif text-base font-semibold text-[var(--text-primary)]">
                <MathRichText text={prev.chapter.title} />
              </span>
            </div>
          </SafeLink>
        ) : (
          <SafeLink
            href={`/${volume.slug}`}
            className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-panel)] hover:border-[var(--border-strong)] transition-colors flex items-center gap-3 min-w-0"
          >
            <ArrowLeft
              className="w-5 h-5 shrink-0 text-[var(--math-ink-x)]"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <span className="text-xs font-tabular-mono uppercase text-[var(--text-muted)] block">
                Volume Index
              </span>
              <span className="font-math-serif text-base font-semibold text-[var(--text-primary)]">
                Volume {volume.volumeNumber}: {volume.title}
              </span>
            </div>
          </SafeLink>
        )}

        {next ? (
          <SafeLink
            href={next.route}
            prefetch={true}
            className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-panel)] hover:border-[var(--border-strong)] transition-colors flex items-center justify-end gap-3 text-right min-w-0"
          >
            <div className="min-w-0">
              <span className="text-xs font-tabular-mono uppercase text-[var(--text-muted)] block">
                Next Chapter ({next.chapter.id} • Vol.{" "}
                {next.volume.volumeNumber})
              </span>
              <span className="font-math-serif text-base font-semibold text-[var(--text-primary)]">
                <MathRichText text={next.chapter.title} />
              </span>
            </div>
            <ArrowRight
              className="w-5 h-5 shrink-0"
              style={{
                color: getAdaptiveAccentInk(
                  next.chapter.accentHex ?? next.volume.accentHex
                ),
              }}
              aria-hidden="true"
            />
          </SafeLink>
        ) : (
          <SafeLink
            href={volume.slug === "statistics" ? "/statistics" : "/roadmap"}
            className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-panel)] hover:border-[var(--border-strong)] transition-colors flex items-center justify-end gap-3 text-right min-w-0"
          >
            <div className="min-w-0">
              <span className="text-xs font-tabular-mono uppercase text-[var(--text-muted)] block">
                {volume.slug === "statistics"
                  ? "Statistics Curriculum"
                  : "Master Curriculum"}
              </span>
              <span className="font-math-serif text-base font-semibold text-[var(--text-primary)]">
                {volume.slug === "statistics"
                  ? "Explore All Statistics Modules"
                  : "Explore All 6 Textbook Volumes"}
              </span>
            </div>
            <ArrowRight
              className="w-5 h-5 shrink-0 text-[var(--math-ink-grid)]"
              aria-hidden="true"
            />
          </SafeLink>
        )}
      </nav>

      <SupportNudge />
    </div>
  );
}
