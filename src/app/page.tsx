import React from "react";
import type { Metadata } from "next";
import { SafeLink } from "@/components/navigation/SafeLink";
import {
  getAllVolumes,
  getStatisticsVolume,
  getTextbookVolumes,
} from "@/registry/index";
import { getAllFormulaSheets } from "@/lib/formulas";
import { MathAdventureDemoLoader } from "@/components/home/MathAdventureDemoLoader";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildHomeJsonLd } from "@/lib/seo/structuredData";
import {
  REPO_ISSUES_URL,
  REPO_URL,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_TITLE_DEFAULT,
  buildPageMetadata,
} from "@/lib/seo/siteConfig";
import { getAdaptiveAccentInk } from "@/lib/accentInk";
import { WannaMathButterflyMark } from "@/components/brand/WannaMathLogo";

export const metadata: Metadata = buildPageMetadata({
  title: "Home",
  absoluteTitle: SITE_TITLE_DEFAULT,
  description: SITE_DESCRIPTION,
  path: "/",
  keywords: SITE_KEYWORDS,
});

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

  const orderedVolumes = [...volumes, statsVolume];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-12">
      <JsonLd
        data={buildHomeJsonLd(allVolumes, {
          totalModules,
          totalChapters,
          totalLabs,
          totalFormulaSheets: formulaSheets.length,
        })}
      />

      {/* ================================================================== */}
      {/* Section A: Compact Utility Header                                  */}
      {/* ================================================================== */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 min-w-0 space-y-4">
          <h1 className="font-math-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[var(--text-primary)] tracking-tight leading-[1.12]">
            Interactive Engineering Math &amp; Statistics
          </h1>

          <p className="font-math-serif text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
            Visual notes, step-by-step derivations, and browser-based 2D/3D labs
            covering Calculus, Linear Algebra, Differential Equations, Complex
            Analysis, and Statistics. Built as a free open-source study
            reference with no sign-up or paywall.
          </p>

          <nav
            aria-label="Quick links"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm font-sans"
          >
            <a
              href="#adventure-demo"
              className="font-semibold text-[var(--math-ink-x)] hover:underline underline-offset-4"
            >
              Jump to Interactive Demo
            </a>
            <SafeLink
              href="/roadmap"
              className="text-[var(--text-primary)] hover:text-[var(--math-ink-x)] hover:underline underline-offset-4"
            >
              All Topics
            </SafeLink>
            <SafeLink
              href="/formulas"
              className="text-[var(--text-primary)] hover:text-[var(--math-ink-z)] hover:underline underline-offset-4"
            >
              Formula Sheets
            </SafeLink>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline underline-offset-4"
            >
              GitHub Repo
            </a>
          </nav>
        </div>

        {/* Frameless Butterfly-W mark centered in right-hand space */}
        <div className="hidden lg:flex lg:col-span-5 items-center justify-center">
          <WannaMathButterflyMark className="w-full max-w-[300px] xl:max-w-[340px] h-auto" />
        </div>
      </header>

      {/* ================================================================== */}
      {/* Section B: Immediate Interactive Sandbox                           */}
      {/* ================================================================== */}
      <section
        id="adventure-demo"
        className="border-t border-[var(--border-subtle)] pt-8 space-y-4 scroll-mt-20"
        aria-label="Interactive Sandbox"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
            Interactive Sandbox
          </h2>
          <p className="font-math-serif text-sm text-[var(--text-secondary)]">
            Test four core ideas directly, then open any matching chapter lab.
          </p>
        </div>

        <span id="adventure-limits" className="sr-only" aria-hidden="true" />
        <span id="adventure-derivatives" className="sr-only" aria-hidden="true" />
        <span id="adventure-integrals" className="sr-only" aria-hidden="true" />
        <span id="adventure-statistics" className="sr-only" aria-hidden="true" />

        <MathAdventureDemoLoader />
      </section>

      {/* ================================================================== */}
      {/* Section D: Compact Textbook Table of Contents (All 7 Volumes)      */}
      {/* ================================================================== */}
      <section
        aria-labelledby="toc-heading"
        className="border-t border-[var(--border-subtle)] pt-8 space-y-5 below-fold-section"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2
            id="toc-heading"
            className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]"
          >
            Table of Contents
          </h2>
          <nav
            aria-label="Directory links"
            className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm font-sans text-[var(--text-secondary)]"
          >
            <SafeLink
              href="/roadmap"
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4"
            >
              All Topics
            </SafeLink>
            <SafeLink
              href="/visualizations"
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4"
            >
              Visualizations
            </SafeLink>
            <SafeLink
              href="/glossary"
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4"
            >
              Glossary
            </SafeLink>
            <SafeLink
              href="/formulas"
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4"
            >
              Formula Sheets
            </SafeLink>
          </nav>
        </div>

        <ol className="border-t border-b border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)]">
          {orderedVolumes.map((vol) => {
            const ink = getAdaptiveAccentInk(vol.accentHex);
            const displayTitle =
              vol.id === "vol-stat" ? "Statistics & Inference" : vol.title;

            return (
              <li
                key={vol.id}
                className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
              >
                {/* Left Column: Volume Number, Title & 1-Sentence Summary */}
                <div className="lg:col-span-5 min-w-0 space-y-1.5">
                  <div className="flex items-baseline gap-2.5">
                    <span
                      className="font-tabular-mono text-xs font-semibold shrink-0 inline-flex items-center gap-1.5"
                      style={{ color: ink }}
                    >
                      <span
                        className="w-2 h-2 inline-block shrink-0"
                        style={{ backgroundColor: vol.accentHex }}
                        aria-hidden="true"
                      />
                      Vol. {vol.volumeNumber}
                    </span>
                    <h3 className="font-math-serif text-xl font-semibold text-[var(--text-primary)] min-w-0">
                      <SafeLink
                        href={`/${vol.slug}`}
                        className="hover:underline underline-offset-4"
                      >
                        {displayTitle}
                      </SafeLink>
                    </h3>
                  </div>

                  <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
                    {vol.description}
                  </p>
                </div>

                {/* Right Column: Scannable Module List */}
                <div className="lg:col-span-7 min-w-0">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
                    {vol.modules.map((m) => (
                      <li
                        key={m.id}
                        className="flex items-baseline justify-between gap-3 border-b border-[var(--border-subtle)]/50 pb-1 min-w-0"
                      >
                        <SafeLink
                          href={`/${vol.slug}/${m.slug}`}
                          className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] min-w-0 truncate"
                        >
                          <span
                            className="font-tabular-mono text-xs mr-2"
                            style={{ color: ink }}
                          >
                            {m.numberLabel}
                          </span>
                          <span>{m.title}</span>
                        </SafeLink>
                        <span className="font-tabular-mono text-xs text-[var(--text-muted)] shrink-0">
                          {m.chapters.length} ch
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* ================================================================== */}
      {/* Section E: Author's Note & Status                                  */}
      {/* ================================================================== */}
      <section
        aria-labelledby="about-project-heading"
        className="border-t border-[var(--border-subtle)] pt-8 max-w-3xl space-y-3"
      >
        <h2
          id="about-project-heading"
          className="font-math-serif text-xl font-semibold text-[var(--text-primary)]"
        >
          About this project
        </h2>
        <p className="font-math-serif text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          I started Wanna Math while studying at IIT Kharagpur because static
          textbook diagrams never made concepts like Jacobians, eigenvectors, or
          Fourier transforms click for me. It is an ongoing open-source project:
          some chapters are deeper than others, and I am actively fixing typos
          and tightening proofs. If you spot a math error or a broken slider,
          please open an issue on GitHub.
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-sans pt-1">
          <SafeLink
            href="/about"
            className="text-[var(--math-ink-x)] hover:underline underline-offset-4"
          >
            Read the full story
          </SafeLink>
          <a
            href={REPO_ISSUES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            Report an error on GitHub
          </a>
          <SafeLink
            href="/donate"
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            Support or send a suggestion
          </SafeLink>
        </div>
      </section>
    </div>
  );
}
