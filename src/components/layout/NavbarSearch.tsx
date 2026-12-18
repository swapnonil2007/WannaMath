"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, BookOpen, FileText, Search, Sigma, X } from "lucide-react";
import { getAdaptiveAccentInk } from "@/lib/accentInk";
import { stripMathDelimiters } from "@/lib/mathText";
import type { SearchIndexItem } from "@/lib/seo/searchIndex";
import type { TocVolumeItem } from "@/registry/types";

const QUICK_PICKS = [
  { label: "Linear Regression & OLS", href: "/statistics/regression-bayesian-modeling/correlation-ols-linear-regression" },
  { label: "Eigenvalues & Eigenvectors", href: "/linear-algebra/eigen-systems-svd/eigenvalues-eigenvectors" },
  { label: "Double Integrals 3D", href: "/multivariable-calculus/integral-calculus/double-integrals" },
  { label: "Bayes' Theorem", href: "/statistics/probability-axioms-bayes/conditional-multiplication-total-probability-bayes" },
  { label: "Central Limit Theorem", href: "/statistics/sampling-distributions-clt/law-of-large-numbers-central-limit-theorem" },
  { label: "Fourier Transform", href: "/transforms-complex-analysis/fourier-analysis/fourier-transform-spectra" },
];

function buildFallbackItems(
  tocVolumes: TocVolumeItem[],
  statisticsVolume: TocVolumeItem
): SearchIndexItem[] {
  const all = [...tocVolumes, statisticsVolume];
  const items: SearchIndexItem[] = [];
  for (const vol of all) {
    for (const mod of vol.modules) {
      for (const ch of mod.chapters) {
        const cleanTitle = stripMathDelimiters(ch.title);
        items.push({
          id: `ch-${ch.id}`,
          kind: "chapter",
          title: cleanTitle,
          subtitle: `${stripMathDelimiters(mod.title)} · Vol. ${vol.volumeNumber}`,
          badge: `Ch. ${ch.id} · ${vol.title}`,
          href: `/${vol.slug}/${mod.slug}/${ch.slug}`,
          accentHex: ch.accentHex ?? vol.accentHex,
          keywords: [ch.id, cleanTitle, stripMathDelimiters(mod.title), vol.title],
        });
      }
    }
  }
  return items;
}

export function NavbarSearch({
  tocVolumes,
  statisticsVolume,
}: {
  tocVolumes: TocVolumeItem[];
  statisticsVolume: TocVolumeItem;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const dialogId = useId();
  const titleId = useId();
  const inputId = useId();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedItems, setLoadedItems] = useState<SearchIndexItem[] | null>(null);

  const fallbackItems = useMemo(
    () => buildFallbackItems(tocVolumes, statisticsVolume),
    [tocVolumes, statisticsVolume]
  );
  const searchPool = loadedItems ?? fallbackItems;

  const openModal = () => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (!dlg.open) {
      dlg.showModal();
    }
    setIsOpen(true);
    setActiveIndex(0);
    window.setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };

  const closeModal = () => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (dlg.open) {
      dlg.close();
    }
    setIsOpen(false);
  };

  // Lazy-fetch full static search index on first open
  useEffect(() => {
    if (!isOpen || loadedItems !== null) return;
    let cancelled = false;
    fetch("/search-index.json")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: SearchIndexItem[] | null) => {
        if (!cancelled && Array.isArray(data)) {
          setLoadedItems(data);
        }
      })
      .catch(() => {
        // Fallback items remain active if offline
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen, loadedItems]);

  // Close search modal on route change
  useEffect(() => {
    closeModal();
  }, [pathname]);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const dlg = dialogRef.current;
        if (dlg?.open) {
          closeModal();
        } else {
          openModal();
        }
      }
    };
    window.addEventListener("keydown", onGlobalKeyDown);
    return () => window.removeEventListener("keydown", onGlobalKeyDown);
  }, []);

  // Safari fallback for <dialog closedby="any"> light-dismiss
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg || "closedBy" in HTMLDialogElement.prototype) return;
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dlg.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dlg.close();
      }
    };
    dlg.addEventListener("pointerdown", onPointerDown);
    dlg.addEventListener("pointerup", onPointerUp);
    return () => {
      dlg.removeEventListener("pointerdown", onPointerDown);
      dlg.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    const scored: Array<{ item: SearchIndexItem; score: number }> = [];

    for (const item of searchPool) {
      const titleLower = item.title.toLowerCase();
      const subtitleLower = item.subtitle.toLowerCase();
      const badgeLower = item.badge.toLowerCase();
      const kwJoined = item.keywords.join(" ").toLowerCase();

      const allMatch = tokens.every(
        (tok) =>
          titleLower.includes(tok) ||
          subtitleLower.includes(tok) ||
          badgeLower.includes(tok) ||
          kwJoined.includes(tok)
      );
      if (!allMatch) continue;

      let score = 0;
      if (titleLower === q) score += 120;
      else if (titleLower.startsWith(q)) score += 70;
      else if (titleLower.includes(q)) score += 45;
      if (badgeLower.includes(q)) score += 30;
      if (kwJoined.includes(q)) score += 25;
      if (item.kind === "chapter") score += 12;
      else if (item.kind === "formula") score += 8;

      scored.push({ item, score });
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 14).map((s) => s.item);
  }, [query, searchPool]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" && results.length > 0) {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
      return;
    }
    if (e.key === "ArrowUp" && results.length > 0) {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
      return;
    }
    if (e.key === "Enter") {
      if (e.nativeEvent.isComposing || e.keyCode === 229) return;
      if (results.length > 0) {
        e.preventDefault();
        const target = results[Math.min(activeIndex, results.length - 1)];
        closeModal();
        router.push(target.href);
      } else if (query.trim()) {
        e.preventDefault();
        closeModal();
        router.push(`/visualizations?q=${encodeURIComponent(query.trim())}`);
      }
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        aria-expanded={isOpen}
        aria-controls={dialogId}
        aria-label="Search chapters, visualizations, and formula sheets"
        className="min-h-[36px] px-2.5 sm:px-3 py-1.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-medium text-[var(--text-primary)] flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
      >
        <Search className="w-3.5 h-3.5 text-[var(--math-ink-z)] shrink-0" aria-hidden="true" />
        <span className="sr-only sm:not-sr-only">Search</span>
        <kbd className="hidden xl:inline-block px-1.5 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] font-tabular-mono text-[10px] text-[var(--text-muted)]">
          Ctrl K
        </kbd>
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-labelledby={titleId}
        onClose={() => setIsOpen(false)}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto p-0 w-[min(42rem,94vw)] max-h-[82dvh] bg-[var(--bg-panel)] text-[var(--text-primary)] border border-[var(--border-strong)] backdrop:bg-black/65 open:flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[10px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
              Quick Topic Jump · 116 Chapters · 22 Formula Sheets · 109 Glossary Terms
            </span>
            <h1
              id={titleId}
              className="font-math-serif text-base font-semibold text-[var(--text-primary)]"
            >
              Search Wanna Math
            </h1>
          </div>

          <button
            type="button"
            onClick={closeModal}
            aria-label="Close search"
            className="p-2 border border-[var(--border-strong)] bg-[var(--bg-panel)] hover:bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Search Input */}
        <div className="p-4 border-b border-[var(--border-subtle)] bg-[var(--bg-panel)]">
          <label htmlFor={inputId} className="sr-only">
            Search chapters, visualizations, formula sheets, and glossary terms
          </label>
          <div className="relative">
            <Search
              className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              id={inputId}
              type="search"
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleInputKeyDown}
              placeholder="Type any topic: linear regression, eigenvalues, curl, Laplace, Bayes, RK4..."
              className="w-full min-h-[42px] pl-9 pr-3 py-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm font-sans text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-2 focus:outline-[var(--math-ink-x)]"
            />
          </div>
        </div>

        {/* Results / Quick Picks */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {!query.trim() ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
                  Popular Interactive Visualizations
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {QUICK_PICKS.map((pick) => (
                    <Link
                      key={pick.href}
                      href={pick.href}
                      onClick={closeModal}
                      className="px-3 py-2 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-sans font-medium text-[var(--text-primary)] flex items-center justify-between gap-2 transition-colors"
                    >
                      <span className="truncate">{pick.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-3 gap-2">
                <Link
                  href="/visualizations"
                  onClick={closeModal}
                  className="px-3 py-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)] text-xs font-tabular-mono text-[var(--math-ink-z)] flex items-center justify-between"
                >
                  <span>All 135 Labs</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </Link>
                <Link
                  href="/glossary"
                  onClick={closeModal}
                  className="px-3 py-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)] text-xs font-tabular-mono text-[var(--math-ink-x)] flex items-center justify-between"
                >
                  <span>Visual Glossary</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </Link>
                <Link
                  href="/formulas"
                  onClick={closeModal}
                  className="px-3 py-2 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)] text-xs font-tabular-mono text-[var(--math-ink-y)] flex items-center justify-between"
                >
                  <span>22 Formula Sheets</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-6 text-center space-y-3">
              <p className="font-math-serif text-base text-[var(--text-secondary)]">
                No direct matches for &ldquo;{query}&rdquo;.
              </p>
              <Link
                href={`/visualizations?q=${encodeURIComponent(query.trim())}`}
                onClick={closeModal}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--text-primary)]"
              >
                <span>Browse All Visualizations</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-2" aria-label="Search results">
              {results.map((item, idx) => {
                const ink = getAdaptiveAccentInk(item.accentHex);
                const isSelected = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={closeModal}
                      className={`block p-3 border transition-colors ${
                        isSelected
                          ? "border-[var(--border-strong)] bg-[var(--bg-panel-elevated)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-tabular-mono mb-1">
                        <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: ink }}>
                          {item.kind === "chapter" && (
                            <Sigma className="w-3 h-3 shrink-0" aria-hidden="true" />
                          )}
                          {item.kind === "formula" && (
                            <FileText className="w-3 h-3 shrink-0" aria-hidden="true" />
                          )}
                          {item.kind === "glossary" && (
                            <BookOpen className="w-3 h-3 shrink-0" aria-hidden="true" />
                          )}
                          <span>{item.badge}</span>
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
                      </div>
                      <div className="font-math-serif text-base font-semibold text-[var(--text-primary)]">
                        {item.title}
                      </div>
                      <div className="font-math-serif text-xs text-[var(--text-secondary)] line-clamp-2 mt-0.5">
                        {item.subtitle}
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </dialog>
    </>
  );
}
