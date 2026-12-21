"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { SafeLink } from "@/components/navigation/SafeLink";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  ChevronDown,
  ChevronRight,
  X,
} from "lucide-react";
import { getAdaptiveAccentInk } from "@/lib/accentInk";
import { stripMathDelimiters } from "@/lib/mathText";
import { Doodle } from "@/components/doodles/Doodle";
import type { TocVolumeItem } from "@/registry/types";

export function StatisticsSidebar({ volume }: { volume: TocVolumeItem }) {
  const pathname = usePathname();
  const dialogId = useId();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  // Default expand all published Modules dynamically from volume.modules
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(
    () => Object.fromEntries(volume.modules.map((m) => [m.slug, true]))
  );

  const openDrawer = () => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (!dlg.open) {
      dlg.showModal();
    }
    setIsOpen(true);
  };

  const closeDrawer = () => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (dlg.open) {
      dlg.close();
    }
    setIsOpen(false);
  };

  // Close drawer automatically on route change
  useEffect(() => {
    closeDrawer();
  }, [pathname]);

  const toggleModuleExpand = (modSlug: string) => {
    setExpandedModules((prev) => ({
      ...prev,
      [modSlug]: !prev[modSlug],
    }));
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
      closeDrawer();
    }
  };

  const totalChapters = volume.modules.reduce(
    (sum, mod) => sum + mod.chapters.length,
    0
  );

  return (
    <>
      <button
        type="button"
        onClick={openDrawer}
        aria-expanded={isOpen}
        aria-controls={dialogId}
        className="min-h-[36px] px-2.5 sm:px-3 py-1.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-tabular-mono font-medium text-[var(--text-primary)] flex items-center gap-1.5 sm:gap-2 cursor-pointer transition-colors whitespace-nowrap"
      >
        <BarChart3
          className="w-3.5 h-3.5 text-[var(--math-ink-x)]"
          aria-hidden="true"
        />
        <span>Statistics</span>
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-label="Statistics Volume Table of Contents"
        onClick={handleBackdropClick}
        onClose={() => setIsOpen(false)}
        className="m-0 p-0 max-w-none max-h-none w-full h-full bg-transparent backdrop:bg-black/60 open:flex"
      >
        <div
          ref={sheetRef}
          className="w-[min(26rem,88dvw)] h-[100svh] bg-[var(--bg-panel)] text-[var(--text-primary)] border-r border-[var(--border-strong)] flex flex-col overflow-hidden"
        >
          {/* Drawer Header */}
          <div className="p-4 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="min-w-0">
                <span className="text-[10px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
                  Browse {volume.modules.length} Modules • {totalChapters} Chapters
                </span>
                <h2 className="font-math-serif text-lg font-semibold text-[var(--text-primary)]">
                  Statistics &amp; Inference (S.1–S.{volume.modules.length})
                </h2>
              </div>
              <Doodle
                id="dice"
                maxWidth={44}
                maxHeight={30}
                lowPriority
                showWhisper={false}
                className="hidden min-[380px]:inline-flex"
              />
            </div>

            <button
              type="button"
              onClick={closeDrawer}
              autoFocus
              aria-label="Close statistics table of contents"
              className="p-2 border border-[var(--border-strong)] bg-[var(--bg-panel)] hover:bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Statistics Volume Tree */}
          <nav
            aria-label="Statistics Modules and Chapters"
            className="flex-1 overflow-y-auto p-4 space-y-3"
          >
            {/* Volume S Overview Link Card */}
            <SafeLink
              href={`/${volume.slug}`}
              aria-current={pathname === `/${volume.slug}` ? "page" : undefined}
              className="block p-3 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="text-[11px] font-tabular-mono font-semibold px-1.5 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
                  style={{ color: getAdaptiveAccentInk(volume.accentHex) }}
                >
                  VOL. {volume.volumeNumber}
                </span>
                <span className="text-[10px] font-tabular-mono text-[var(--text-muted)]">
                  {volume.modules.length} Modules
                </span>
              </div>
              <span className="font-math-serif text-sm font-semibold text-[var(--text-primary)] block mt-1.5">
                {volume.title}
              </span>
            </SafeLink>

            {volume.modules.map((mod) => {
              const isExpanded = Boolean(expandedModules[mod.slug]);
              const panelId = `toc-stat-mod-${mod.slug}`;

              return (
                <div
                  key={mod.id}
                  className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                >
                  {/* Module Row */}
                  <div className="p-3 flex items-center justify-between gap-2">
                    <SafeLink
                      href={`/${volume.slug}/${mod.slug}`}
                      aria-current={
                        pathname === `/${volume.slug}/${mod.slug}`
                          ? "page"
                          : undefined
                      }
                      className="flex-1 min-w-0 group"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="text-[11px] font-tabular-mono font-semibold px-1.5 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
                          style={{ color: getAdaptiveAccentInk(volume.accentHex) }}
                        >
                          MOD. {mod.numberLabel}
                        </span>
                        <span className="text-[10px] font-tabular-mono text-[var(--text-muted)]">
                          {mod.chapters.length} Chapters
                        </span>
                      </div>
                      <span className="font-math-serif text-sm font-semibold text-[var(--text-primary)] group-hover:underline block mt-1 truncate">
                        {mod.title}
                      </span>
                    </SafeLink>

                    <button
                      type="button"
                      onClick={() => toggleModuleExpand(mod.slug)}
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      aria-label={`Toggle chapters in Module ${mod.numberLabel}: ${mod.title}`}
                      className="p-1.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {/* Chapters Subtree */}
                  <div
                    id={panelId}
                    hidden={!isExpanded}
                    className="border-t border-[var(--border-subtle)] bg-[var(--bg-panel)] p-3"
                  >
                    <ul className="space-y-1 pl-2 border-l border-[var(--border-subtle)]">
                      {mod.chapters.map((ch) => {
                        const chRoute = `/${volume.slug}/${mod.slug}/${ch.slug}`;
                        const active = pathname === chRoute;

                        return (
                          <li key={ch.id}>
                            <SafeLink
                              href={chRoute}
                              aria-current={active ? "page" : undefined}
                              className={`px-2 py-1.5 text-xs flex items-center justify-between gap-2 border transition-colors ${
                                active
                                  ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                                  : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-canvas)]"
                              }`}
                            >
                              <span className="truncate">
                                <span
                                  className="font-tabular-mono mr-1.5"
                                  style={{
                                    color: getAdaptiveAccentInk(
                                      ch.accentHex ?? volume.accentHex
                                    ),
                                  }}
                                >
                                  {ch.id}
                                </span>
                                {stripMathDelimiters(ch.title)}
                              </span>
                            </SafeLink>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              );
            })}
          </nav>

          {/* Drawer Footer */}
          <div className="p-3.5 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex items-center justify-between text-xs font-tabular-mono">
            <span className="text-[var(--text-muted)]">
              {volume.modules.length} Modules • {totalChapters} Chapters
            </span>
            <SafeLink
              href={`/${volume.slug}`}
              className="text-[var(--math-ink-x)] hover:underline"
            >
              Statistics Index →
            </SafeLink>
          </div>
        </div>
      </dialog>
    </>
  );
}
