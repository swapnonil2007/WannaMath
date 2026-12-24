import React, { Suspense } from "react";
import type { Metadata } from "next";
import { SafeLink } from "@/components/navigation/SafeLink";
import { ChevronRight } from "lucide-react";
import { getAllResolvedChapters, getAllVolumes } from "@/registry/index";
import {
  VisualizationsDirectoryClient,
  type VisualizationDirectoryItem,
} from "@/components/visualizations/VisualizationsDirectoryClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildVisualizationsJsonLd } from "@/lib/seo/structuredData";
import { buildPageMetadata } from "@/lib/seo/siteConfig";
import { getChapterSeo } from "@/lib/seo/topicSeoRegistry";
import { stripMathDelimiters } from "@/lib/mathText";
import { Doodle } from "@/components/doodles/Doodle";

export const metadata: Metadata = buildPageMetadata({
  title: "Interactive Math Visualizations — 135 2D & 3D Labs",
  description:
    "Explore 135 free interactive 2D SVG & 3D WebGL math visualizations covering calculus, linear algebra, multivariable 3D, differential equations, Fourier/Laplace & statistics.",
  path: "/visualizations",
  keywords: [
    "math visualization",
    "interactive math visualizations",
    "3D math visualizer",
    "calculus linear algebra statistics visualizer",
    "math explained visually",
  ],
});

export default function VisualizationsPage() {
  const volumes = getAllVolumes();
  const resolvedChapters = getAllResolvedChapters();

  const items: VisualizationDirectoryItem[] = [];
  const countByVol = new Map<string, number>();

  for (const resolved of resolvedChapters) {
    const { volume, module: mod, chapter, route } = resolved;
    const seo = getChapterSeo(resolved);
    const formulaHref = chapter.heroActionLinks?.[0]?.href;

    for (const lab of chapter.labs) {
      countByVol.set(volume.slug, (countByVol.get(volume.slug) ?? 0) + 1);
      items.push({
        id: `${chapter.id}-${lab.id}`,
        labSlug: lab.slug,
        labTitle: stripMathDelimiters(lab.title),
        labSummary: stripMathDelimiters(lab.summary),
        dimensionBadge: lab.dimensionBadge ?? chapter.dimensionBadge ?? "2D",
        chapterId: chapter.id,
        chapterTitle: stripMathDelimiters(chapter.title),
        chapterHref: route,
        volumeSlug: volume.slug,
        volumeLabel: volume.title,
        volumeShortLabel: `Vol. ${volume.volumeNumber}`,
        accentHex: chapter.accentHex ?? mod.accentHex ?? volume.accentHex,
        formulaHref,
        searchKeywords: [
          ...seo.keywords,
          ...(seo.searchAliases ?? []),
          stripMathDelimiters(mod.title),
        ],
      });
    }
  }

  const volumeFilters = volumes.map((v) => ({
    slug: v.slug,
    label: `Vol. ${v.volumeNumber}: ${v.shortTitle ?? v.title}`,
    count: countByVol.get(v.slug) ?? 0,
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 space-y-8">
      <JsonLd data={buildVisualizationsJsonLd(resolvedChapters)} />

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
          Interactive Visualizations
        </span>
      </nav>

      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="max-w-3xl min-w-0 space-y-3">
          <span className="px-2.5 py-1 border border-[var(--border-strong)] bg-[var(--bg-panel)] text-xs font-tabular-mono text-[var(--math-ink-z)] inline-block">
            VISUAL ATLAS · {items.length} LIVE 2D &amp; 3D LABORATORIES
          </span>
          <h1 className="font-math-serif text-4xl sm:text-5xl font-semibold text-[var(--text-primary)] tracking-tight leading-tight">
            Interactive Math &amp; Statistics Visualizations
          </h1>
          <p className="font-math-serif text-lg text-[var(--text-secondary)] leading-relaxed">
            Every interactive 2D SVG playground, 3D WebGL geometry viewport, and
            statistical simulator across all 7 volumes of{" "}
            <strong>wanna math</strong>—filter by topic or jump straight into any
            live lab without sign-up.
          </p>
        </div>
        <Doodle
          id="scientist"
          maxWidth={195}
          maxHeight={185}
          whisper="135 interactive math labs"
          whisperAlign="right"
          className="hidden sm:inline-flex sm:max-w-[130px] md:max-w-[165px] lg:max-w-none"
        />
      </header>
      </div>

      <Suspense
        fallback={
          <div className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 text-sm font-tabular-mono text-[var(--text-muted)]">
            Loading {items.length} interactive visualizations...
          </div>
        }
      >
        <VisualizationsDirectoryClient
          items={items}
          volumeFilters={volumeFilters}
        />
      </Suspense>
    </div>
  );
}
