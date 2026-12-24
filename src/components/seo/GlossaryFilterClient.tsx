"use client";

import React, { useMemo, useState } from "react";
import { SafeLink } from "@/components/navigation/SafeLink";
import { ArrowRight, FileText, Search, X } from "lucide-react";
import { getAdaptiveAccentInk } from "@/lib/accentInk";

export interface ResolvedGlossaryItem {
  slug: string;
  term: string;
  category: string;
  visualDefinition: string;
  chapterId: string;
  chapterTitle: string;
  chapterRoute: string;
  accentHex: string;
  formulaHref?: string;
}

const CATEGORIES = [
  "All",
  "Calculus",
  "Linear Algebra",
  "Multivariable & Vector",
  "Differential Equations",
  "Complex & Transforms",
  "Numerical Methods",
  "Statistics & Probability",
] as const;

export function GlossaryFilterClient({
  items,
}: {
  items: ResolvedGlossaryItem[];
}) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeLetter, setActiveLetter] = useState<string>("All");

  const availableLetters = useMemo(() => {
    const set = new Set(items.map((i) => i.term.charAt(0).toUpperCase()));
    return Array.from(set).sort();
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (activeCategory !== "All" && item.category !== activeCategory) {
        return false;
      }
      if (
        activeLetter !== "All" &&
        item.term.charAt(0).toUpperCase() !== activeLetter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.visualDefinition.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.chapterTitle.toLowerCase().includes(q)
      );
    });
  }, [items, query, activeCategory, activeLetter]);

  return (
    <div className="space-y-6">
      <div className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <div className="relative flex-1 min-w-0">
            <label htmlFor="glossary-search" className="sr-only">
              Search visual math glossary terms
            </label>
            <Search
              className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="glossary-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search concepts (e.g. Jacobian, Bayes, Eigenvalue, OLS, Divergence, RK4)..."
              className="w-full min-h-[40px] pl-9 pr-9 py-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm font-sans text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-2 focus:outline-[var(--math-ink-x)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear glossary search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <span className="text-xs font-tabular-mono text-[var(--text-secondary)] shrink-0">
            Showing <strong className="text-[var(--text-primary)]">{filtered.length}</strong> of{" "}
            {items.length} concepts
          </span>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] mr-1">
            Subject:
          </span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={`px-2.5 py-1 text-xs font-tabular-mono border transition-colors cursor-pointer ${
                activeCategory === cat
                  ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* A–Z Letter Filter */}
        <div className="flex flex-wrap items-center gap-1">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] mr-1">
            A–Z:
          </span>
          <button
            type="button"
            onClick={() => setActiveLetter("All")}
            aria-pressed={activeLetter === "All"}
            className={`px-2 py-0.5 text-xs font-tabular-mono border cursor-pointer ${
              activeLetter === "All"
                ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            All
          </button>
          {availableLetters.map((letter) => (
            <button
              key={letter}
              type="button"
              onClick={() => setActiveLetter(letter)}
              aria-pressed={activeLetter === letter}
              className={`min-w-[26px] px-1.5 py-0.5 text-xs font-tabular-mono border cursor-pointer ${
                activeLetter === letter
                  ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--math-ink-x)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {letter}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-8 text-center space-y-3">
          <p className="font-math-serif text-lg text-[var(--text-primary)]">
            No glossary entries matched your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("All");
              setActiveLetter("All");
            }}
            className="px-4 py-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-tabular-mono text-[var(--text-primary)] cursor-pointer"
          >
            Show All {items.length} Terms
          </button>
        </div>
      ) : (
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => {
            const ink = getAdaptiveAccentInk(item.accentHex);
            return (
              <div
                key={item.slug}
                id={item.slug}
                className="min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-5 flex flex-col justify-between gap-3 scroll-mt-24"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-tabular-mono">
                    <span
                      className="px-2 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-semibold"
                      style={{ color: ink }}
                    >
                      {item.category}
                    </span>
                    <span className="text-[var(--text-muted)]">
                      Ch. {item.chapterId}
                    </span>
                  </div>
                  <dt className="font-math-serif text-xl font-semibold text-[var(--text-primary)]">
                    {item.term}
                  </dt>
                  <dd className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.visualDefinition}
                  </dd>
                </div>

                <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <SafeLink
                    href={item.chapterRoute}
                    className="font-tabular-mono font-medium text-[var(--text-primary)] hover:underline underline-offset-4 inline-flex items-center gap-1"
                    style={{ color: ink }}
                  >
                    <span>Explore Interactive Lab</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </SafeLink>

                  {item.formulaHref && (
                    <SafeLink
                      href={item.formulaHref}
                      className="font-tabular-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center gap-1"
                    >
                      <FileText className="w-3 h-3" aria-hidden="true" />
                      <span>Formula Sheet</span>
                    </SafeLink>
                  )}
                </div>
              </div>
            );
          })}
        </dl>
      )}
    </div>
  );
}
