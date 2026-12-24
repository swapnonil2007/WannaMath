import React from "react";
import type { Metadata } from "next";
import { SafeLink } from "@/components/navigation/SafeLink";
import { ChevronRight } from "lucide-react";
import { getAllResolvedChapters } from "@/registry/index";
import { GLOSSARY_TERMS } from "@/lib/seo/glossaryData";
import {
  GlossaryFilterClient,
  type ResolvedGlossaryItem,
} from "@/components/seo/GlossaryFilterClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildGlossaryJsonLd } from "@/lib/seo/structuredData";
import { buildPageMetadata } from "@/lib/seo/siteConfig";
import { stripMathDelimiters } from "@/lib/mathText";
import { Doodle } from "@/components/doodles/Doodle";

export const metadata: Metadata = buildPageMetadata({
  title: "Visual Math & Statistics Glossary (A–Z)",
  description:
    "Plain-English visual definitions for 109 core calculus, linear algebra, vector calculus, ODEs, Laplace/Fourier & statistics concepts—each linked to a live 2D/3D lab.",
  path: "/glossary",
  keywords: [
    "visual math glossary",
    "math concepts explained visually",
    "calculus linear algebra statistics definitions",
    "what is a jacobian visually",
    "what is SVD geometrically",
  ],
});

export default function GlossaryPage() {
  const allChapters = getAllResolvedChapters();
  const byId = new Map(allChapters.map((c) => [c.chapter.id, c]));

  const items: ResolvedGlossaryItem[] = GLOSSARY_TERMS.map((entry) => {
    const resolved = byId.get(entry.chapterId);
    return {
      slug: entry.slug,
      term: entry.term,
      category: entry.category,
      visualDefinition: entry.visualDefinition,
      chapterId: entry.chapterId,
      chapterTitle: resolved
        ? stripMathDelimiters(resolved.chapter.title)
        : entry.term,
      chapterRoute: resolved?.route ?? "/roadmap",
      accentHex:
        resolved?.chapter.accentHex ?? resolved?.volume.accentHex ?? "#8D9FCE",
      formulaHref: entry.formulaHref,
    };
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 space-y-8">
      <JsonLd data={buildGlossaryJsonLd(GLOSSARY_TERMS)} />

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
          Visual Math Glossary
        </span>
      </nav>

      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="max-w-3xl min-w-0 space-y-3">
          <span className="px-2.5 py-1 border border-[var(--border-strong)] bg-[var(--bg-panel)] text-xs font-tabular-mono text-[var(--math-ink-x)] inline-block">
            A–Z CONCEPT REFERENCE · {items.length} VISUAL DEFINITIONS
          </span>
          <h1 className="font-math-serif text-4xl sm:text-5xl font-semibold text-[var(--text-primary)] tracking-tight leading-tight">
            Visual Math &amp; Statistics Glossary
          </h1>
          <p className="font-math-serif text-lg text-[var(--text-secondary)] leading-relaxed">
            Every core theorem, operator, distribution, and numerical method
            explained in one crisp geometric sentence—with direct links to its
            interactive 2D/3D laboratory and formula reference sheet.
          </p>
        </div>
        <Doodle
          id="books"
          maxWidth={195}
          maxHeight={145}
          whisper="109 visual definitions"
          whisperAlign="right"
          className="hidden sm:inline-flex sm:max-w-[130px] md:max-w-[165px] lg:max-w-none"
        />
      </header>
      </div>

      <GlossaryFilterClient items={items} />
    </div>
  );
}
