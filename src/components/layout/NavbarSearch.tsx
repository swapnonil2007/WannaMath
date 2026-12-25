"use client";

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { SafeLink } from "@/components/navigation/SafeLink";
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
  const popoverId = useId();
  const titleId = useId();
  const inputId = useId();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const pinnedRef = useRef(false);

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedItems, setLoadedItems] = useState<SearchIndexItem[] | null>(null);

  const fallbackItems = useMemo(
    () => buildFallbackItems(tocVolumes, statisticsVolume),
    [tocVolumes, statisticsVolume]
  );
  const searchPool = loadedItems ?? fallbackItems;

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openPopover = useCallback(
    (focusInput: boolean, pin: boolean) => {
      clearCloseTimer();
      if (pin) {
        pinnedRef.current = true;
      }
      const dlg = dialogRef.current;
      if (!dlg) return;

      try {
        if (typeof dlg.showPopover === "function") {
          if (!dlg.matches(":popover-open")) {
            dlg.showPopover();
          }
        } else if (!dlg.open) {
          dlg.show();
        }
      } catch {
        try {
          if (!dlg.open) {
            dlg.show();
          }
        } catch {
          // ignore unsupported dialog/popover errors on restricted WebViews
        }
      }

      setIsOpen(true);
      setActiveIndex(0);

      if (focusInput) {
        window.setTimeout(() => {
          inputRef.current?.focus();
        }, 0);
      }
    },
    [clearCloseTimer]
  );

  const closePopover = useCallback(() => {
    clearCloseTimer();
    pinnedRef.current = false;
    const dlg = dialogRef.current;
    if (!dlg) return;

    try {
      if (typeof dlg.hidePopover === "function") {
        if (dlg.matches(":popover-open")) {
          dlg.hidePopover();
        }
      } else if (dlg.open) {
        dlg.close();
      }
    } catch {
      try {
        if (dlg.open) {
          dlg.close();
        }
      } catch {
        // ignore unsupported dialog/popover errors on restricted WebViews
      }
    }
    setIsOpen(false);
  }, [clearCloseTimer]);

  const scheduleHoverClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      const dlg = dialogRef.current;
      const focusInside = Boolean(dlg && dlg.contains(document.activeElement));
      if (!pinnedRef.current && !focusInside) {
        closePopover();
      }
    }, 180);
  }, [clearCloseTimer, closePopover]);

  // Sync open/pinned state from native Popover toggle events
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const onToggle = (e: Event) => {
      const toggleEvent = e as ToggleEvent;
      const nextOpen = toggleEvent.newState === "open";
      setIsOpen(nextOpen);
      if (!nextOpen) {
        pinnedRef.current = false;
        clearCloseTimer();
      }
    };
    dlg.addEventListener("toggle", onToggle);
    return () => dlg.removeEventListener("toggle", onToggle);
  }, [clearCloseTimer]);

  // Fallback outside-click & Escape dismiss only if native Popover API is unavailable
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg || typeof dlg.showPopover === "function") return;
    const onDocPointerDown = (e: PointerEvent) => {
      if (!dlg.open) return;
      const target = e.target as Node;
      if (!dlg.contains(target) && !triggerRef.current?.contains(target)) {
        closePopover();
      }
    };
    const onDocKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && dlg.open) {
        closePopover();
      }
    };
    document.addEventListener("pointerdown", onDocPointerDown);
    document.addEventListener("keydown", onDocKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onDocPointerDown);
      document.removeEventListener("keydown", onDocKeyDown);
    };
  }, [closePopover]);

  // Cleanup timer on unmount
  useEffect(() => clearCloseTimer, [clearCloseTimer]);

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

  // Close search popover on route change
  useEffect(() => {
    closePopover();
  }, [pathname, closePopover]);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen && pinnedRef.current) {
          closePopover();
        } else {
          openPopover(true, true);
        }
      }
    };
    window.addEventListener("keydown", onGlobalKeyDown);
    return () => window.removeEventListener("keydown", onGlobalKeyDown);
  }, [isOpen, openPopover, closePopover]);

  const handleTriggerClick = () => {
    if (isOpen && pinnedRef.current) {
      closePopover();
    } else {
      openPopover(true, true);
    }
  };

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
        closePopover();
        router.push(target.href);
      } else if (query.trim()) {
        e.preventDefault();
        closePopover();
        router.push(`/visualizations?q=${encodeURIComponent(query.trim())}`);
      }
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={handleTriggerClick}
        onMouseEnter={() => openPopover(false, false)}
        onMouseLeave={scheduleHoverClose}
        aria-expanded={isOpen}
        aria-controls={popoverId}
        aria-label="Search chapters, visualizations, and formula sheets (Ctrl+K)"
        title="Search (Ctrl+K)"
        style={{ anchorName: "--navbar-search-trigger" } as React.CSSProperties}
        className="w-9 h-9 min-h-[36px] min-w-[36px] p-0 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] flex items-center justify-center cursor-pointer transition-colors shrink-0"
      >
        <Search className="w-4 h-4 text-[var(--math-ink-z)] shrink-0" aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        id={popoverId}
        popover="auto"
        aria-labelledby={titleId}
        onMouseEnter={clearCloseTimer}
        onMouseLeave={scheduleHoverClose}
        style={{ positionAnchor: "--navbar-search-trigger" } as React.CSSProperties}
        className="navbar-search-popover w-[min(28rem,calc(100vw-1.5rem))] max-h-[72dvh] bg-[var(--bg-panel)] text-[var(--text-primary)] border border-[var(--border-strong)] shadow-lg open:flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="px-3.5 py-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="text-[10px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block truncate">
              116 Chapters · 22 Formula Sheets · Ctrl K
            </span>
            <h2
              id={titleId}
              className="font-math-serif text-sm font-semibold text-[var(--text-primary)]"
            >
              Search Wanna Math
            </h2>
          </div>

          <button
            type="button"
            onClick={closePopover}
            aria-label="Close search"
            className="p-1.5 border border-[var(--border-strong)] bg-[var(--bg-panel)] hover:bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Search Input */}
        <div className="p-3 border-b border-[var(--border-subtle)] bg-[var(--bg-panel)]">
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
              value={query}
              onFocus={() => {
                pinnedRef.current = true;
                clearCloseTimer();
              }}
              onChange={(e) => {
                pinnedRef.current = true;
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleInputKeyDown}
              placeholder="Type a topic: linear regression, eigenvalues, curl, Bayes..."
              className="w-full min-w-0 min-h-[38px] pl-9 pr-3 py-1.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm font-sans text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-2 focus:outline-[var(--math-ink-x)]"
            />
          </div>
        </div>

        {/* Results / Quick Picks */}
        <div className="flex-1 min-w-0 overflow-y-auto overscroll-y-contain p-3 space-y-3">
          {!query.trim() ? (
            <div className="space-y-3 min-w-0">
              <div className="space-y-1.5 min-w-0">
                <span className="text-[10px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
                  Popular Visualizations
                </span>
                <div className="grid grid-cols-1 gap-1.5 min-w-0">
                  {QUICK_PICKS.map((pick) => (
                    <SafeLink
                      key={pick.href}
                      href={pick.href}
                      onClick={closePopover}
                      className="min-w-0 px-2.5 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-sans font-medium text-[var(--text-primary)] flex items-center justify-between gap-2 transition-colors"
                    >
                      <span className="truncate min-w-0">{pick.label}</span>
                      <ArrowRight className="w-3 h-3 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
                    </SafeLink>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-[var(--border-subtle)] grid grid-cols-3 gap-1.5 min-w-0">
                <SafeLink
                  href="/visualizations"
                  onClick={closePopover}
                  className="min-w-0 px-2 py-1.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)] text-[11px] font-tabular-mono text-[var(--math-ink-z)] text-center truncate"
                >
                  135 Labs
                </SafeLink>
                <SafeLink
                  href="/glossary"
                  onClick={closePopover}
                  className="min-w-0 px-2 py-1.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)] text-[11px] font-tabular-mono text-[var(--math-ink-x)] text-center truncate"
                >
                  Glossary
                </SafeLink>
                <SafeLink
                  href="/formulas"
                  onClick={closePopover}
                  className="min-w-0 px-2 py-1.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)] text-[11px] font-tabular-mono text-[var(--math-ink-y)] text-center truncate"
                >
                  Formulas
                </SafeLink>
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-4 text-center space-y-2.5 min-w-0">
              <p className="font-math-serif text-sm text-[var(--text-secondary)] break-words">
                No direct matches for &ldquo;{query}&rdquo;.
              </p>
              <SafeLink
                href={`/visualizations?q=${encodeURIComponent(query.trim())}`}
                onClick={closePopover}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--text-primary)] max-w-full"
              >
                <span>Browse All Visualizations</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </SafeLink>
            </div>
          ) : (
            <ul className="space-y-1.5 min-w-0" aria-label="Search results">
              {results.map((item, idx) => {
                const ink = getAdaptiveAccentInk(item.accentHex);
                const isSelected = idx === activeIndex;
                return (
                  <li key={item.id} className="min-w-0">
                    <SafeLink
                      href={item.href}
                      onClick={closePopover}
                      className={`block min-w-0 p-2.5 border transition-colors ${
                        isSelected
                          ? "border-[var(--border-strong)] bg-[var(--bg-panel-elevated)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 min-w-0 text-[10px] font-tabular-mono mb-0.5">
                        <span className="inline-flex items-center gap-1.5 font-semibold min-w-0 truncate" style={{ color: ink }}>
                          {item.kind === "chapter" && (
                            <Sigma className="w-3 h-3 shrink-0" aria-hidden="true" />
                          )}
                          {item.kind === "formula" && (
                            <FileText className="w-3 h-3 shrink-0" aria-hidden="true" />
                          )}
                          {item.kind === "glossary" && (
                            <BookOpen className="w-3 h-3 shrink-0" aria-hidden="true" />
                          )}
                          <span className="truncate min-w-0">{item.badge}</span>
                        </span>
                        <ArrowRight className="w-3 h-3 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
                      </div>
                      <div className="font-math-serif text-sm font-semibold text-[var(--text-primary)] break-words">
                        {item.title}
                      </div>
                      <div className="font-math-serif text-xs text-[var(--text-secondary)] line-clamp-1 break-words mt-0.5">
                        {item.subtitle}
                      </div>
                    </SafeLink>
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
