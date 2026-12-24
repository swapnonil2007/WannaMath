"use client";

import React, { useMemo, useState } from "react";
import { SafeLink } from "@/components/navigation/SafeLink";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Layers, Search, X } from "lucide-react";
import { getAdaptiveAccentInk } from "@/lib/accentInk";

export interface VisualizationDirectoryItem {
  id: string;
  labSlug: string;
  labTitle: string;
  labSummary: string;
  dimensionBadge: string;
  chapterId: string;
  chapterTitle: string;
  chapterHref: string;
  volumeSlug: string;
  volumeLabel: string;
  volumeShortLabel: string;
  accentHex: string;
  formulaHref?: string;
  searchKeywords: string[];
}

interface VisualizationsDirectoryClientProps {
  items: VisualizationDirectoryItem[];
  volumeFilters: Array<{ slug: string; label: string; count: number }>;
}

const DIMENSION_FILTERS = ["All", "1D", "2D", "3D", "2D + 3D", "Dual 2D"] as const;

export function VisualizationsDirectoryClient({
  items,
  volumeFilters,
}: VisualizationsDirectoryClientProps) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQuery);
  const [activeVolume, setActiveVolume] = useState<string>("all");
  const [activeDim, setActiveDim] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (activeVolume !== "all" && item.volumeSlug !== activeVolume) {
        return false;
      }
      if (activeDim !== "All" && item.dimensionBadge !== activeDim) {
        return false;
      }
      if (!q) return true;
      return (
        item.labTitle.toLowerCase().includes(q) ||
        item.labSummary.toLowerCase().includes(q) ||
        item.chapterTitle.toLowerCase().includes(q) ||
        item.chapterId.toLowerCase().includes(q) ||
        item.volumeLabel.toLowerCase().includes(q) ||
        item.searchKeywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [items, query, activeVolume, activeDim]);

  return (
    <div className="space-y-6">
      {/* Search & Filter Controls */}
      <div className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 min-w-0">
            <label htmlFor="viz-directory-search" className="sr-only">
              Search interactive math and statistics visualizations
            </label>
            <Search
              className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="viz-directory-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter visualizations (e.g. linear regression, eigenvalues, double integrals, Fourier, Bayes)..."
              className="w-full min-h-[40px] pl-9 pr-9 py-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm font-sans text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-2 focus:outline-[var(--math-ink-x)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear visualization search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 text-xs font-tabular-mono text-[var(--text-secondary)] px-1">
            <span>
              Showing <strong className="text-[var(--text-primary)]">{filtered.length}</strong> of{" "}
              {items.length} labs
            </span>
          </div>
        </div>

        {/* Volume Filter Row */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] mr-1">
            Subject:
          </span>
          <button
            type="button"
            onClick={() => setActiveVolume("all")}
            aria-pressed={activeVolume === "all"}
            className={`px-2.5 py-1 text-xs font-tabular-mono border transition-colors cursor-pointer ${
              activeVolume === "all"
                ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            All ({items.length})
          </button>
          {volumeFilters.map((vf) => (
            <button
              key={vf.slug}
              type="button"
              onClick={() => setActiveVolume(vf.slug)}
              aria-pressed={activeVolume === vf.slug}
              className={`px-2.5 py-1 text-xs font-tabular-mono border transition-colors cursor-pointer ${
                activeVolume === vf.slug
                  ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {vf.label} ({vf.count})
            </button>
          ))}
        </div>

        {/* Dimension Filter Row */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] mr-1">
            Mode:
          </span>
          {DIMENSION_FILTERS.map((dim) => (
            <button
              key={dim}
              type="button"
              onClick={() => setActiveDim(dim)}
              aria-pressed={activeDim === dim}
              className={`px-2.5 py-1 text-xs font-tabular-mono border transition-colors cursor-pointer ${
                activeDim === dim
                  ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--math-ink-z)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {dim}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-8 text-center space-y-3">
          <p className="font-math-serif text-lg text-[var(--text-primary)]">
            No interactive labs matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveVolume("all");
              setActiveDim("All");
            }}
            className="px-4 py-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-tabular-mono text-[var(--text-primary)] cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const ink = getAdaptiveAccentInk(item.accentHex);
            return (
              <article
                key={item.id}
                className="min-w-0 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 flex flex-col justify-between gap-3 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-tabular-mono">
                    <span
                      className="px-2 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-semibold truncate"
                      style={{ color: ink }}
                    >
                      {item.volumeShortLabel} · Ch. {item.chapterId}
                    </span>
                    <span className="text-[var(--text-muted)] shrink-0 inline-flex items-center gap-1">
                      <Layers className="w-3 h-3" aria-hidden="true" />
                      {item.dimensionBadge}
                    </span>
                  </div>

                  <h2 className="font-math-serif text-lg font-semibold text-[var(--text-primary)] leading-snug">
                    <SafeLink
                      href={`${item.chapterHref}#${item.labSlug}`}
                      className="hover:underline underline-offset-4"
                    >
                      {item.labTitle}
                    </SafeLink>
                  </h2>

                  <p className="font-math-serif text-xs text-[var(--text-secondary)] leading-relaxed">
                    {item.labSummary}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs">
                  {item.formulaHref ? (
                    <SafeLink
                      href={item.formulaHref}
                      className="min-w-0 font-tabular-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:underline underline-offset-4 truncate"
                    >
                      Formula Sheet
                    </SafeLink>
                  ) : (
                    <span className="min-w-0 text-[11px] font-tabular-mono text-[var(--text-muted)] truncate">
                      {item.chapterTitle}
                    </span>
                  )}

                  <SafeLink
                    href={`${item.chapterHref}#${item.labSlug}`}
                    className="px-2.5 py-1 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] font-tabular-mono text-[11px] font-medium text-[var(--text-primary)] inline-flex items-center gap-1 shrink-0"
                  >
                    <span>Open Lab</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </SafeLink>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
