"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { SafeLink } from "@/components/navigation/SafeLink";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  Sigma,
  X,
} from "lucide-react";
import { getAdaptiveAccentInk } from "@/lib/accentInk";
import { stripMathDelimiters } from "@/lib/mathText";
import { Doodle } from "@/components/doodles/Doodle";
import type { TocVolumeItem } from "@/registry/types";

export function TextbookSidebar({ volumes }: { volumes: TocVolumeItem[] }) {
  const pathname = usePathname();
  const dialogId = useId();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  // Default expand Volume III (active volume)
  const [expandedVolumes, setExpandedVolumes] = useState<Record<string, boolean>>({
    "multivariable-calculus": true,
  });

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

  const toggleVolumeExpand = (volSlug: string) => {
    setExpandedVolumes((prev) => ({
      ...prev,
      [volSlug]: !prev[volSlug],
    }));
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
      closeDrawer();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={openDrawer}
        aria-expanded={isOpen}
        aria-controls={dialogId}
        className="min-h-[36px] max-w-full min-w-0 px-2.5 sm:px-3 py-1.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-tabular-mono font-medium text-[var(--text-primary)] flex items-center gap-1.5 sm:gap-2 cursor-pointer transition-colors sm:whitespace-nowrap"
      >
        <Sigma className="w-3.5 h-3.5 text-[var(--math-ink-z)] shrink-0" aria-hidden="true" />
        <span className="min-w-0">Engineering Math</span>
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-label="Engineering Math Volumes Table of Contents"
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
                <span className="text-[10px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
                  Browse 6 Volumes • 85 Chapters
                </span>
                <h2 className="font-math-serif text-lg font-semibold text-[var(--text-primary)]">
                  Engineering Math Volumes I–VI
                </h2>
              </div>
              <Doodle
                id="butterfly"
                maxWidth={38}
                maxHeight={34}
                lowPriority
                showWhisper={false}
                className="hidden min-[380px]:inline-flex"
              />
            </div>

            <button
              type="button"
              onClick={closeDrawer}
              autoFocus
              aria-label="Close textbook table of contents"
              className="shrink-0 min-w-[36px] min-h-[36px] flex items-center justify-center p-2 border border-[var(--border-strong)] bg-[var(--bg-panel)] hover:bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable 6-Volume Tree */}
          <nav
            aria-label="Textbook Volumes and Chapters"
            className="flex-1 overflow-y-auto overscroll-y-contain p-4 space-y-3"
          >
            {volumes.map((vol) => {
              const isExpanded = Boolean(expandedVolumes[vol.slug]);
              const panelId = `toc-vol-${vol.slug}`;

              return (
                <div
                  key={vol.id}
                  className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                >
                  {/* Volume Row */}
                  <div className="p-3 flex items-center justify-between gap-2">
                    <SafeLink
                      href={`/${vol.slug}`}
                      aria-current={
                        pathname === `/${vol.slug}` ? "page" : undefined
                      }
                      className="flex-1 min-w-0 group"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="text-[11px] font-tabular-mono font-semibold px-1.5 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)]"
                          style={{ color: getAdaptiveAccentInk(vol.accentHex) }}
                        >
                          VOL. {vol.volumeNumber}
                        </span>
                        <span className="text-[10px] font-tabular-mono text-[var(--text-muted)]">
                          {vol.modules.length} Modules
                        </span>
                      </div>
                      <span className="font-math-serif text-sm font-semibold text-[var(--text-primary)] group-hover:underline block mt-1 truncate">
                        {vol.title}
                      </span>
                    </SafeLink>

                    <button
                      type="button"
                      onClick={() => toggleVolumeExpand(vol.slug)}
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      aria-label={`Toggle chapters in Volume ${vol.volumeNumber}: ${vol.title}`}
                      className="shrink-0 p-1.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {/* Modules & Chapters Subtree */}
                  <div
                    id={panelId}
                    hidden={!isExpanded}
                    className="border-t border-[var(--border-subtle)] bg-[var(--bg-panel)] p-3 space-y-3"
                  >
                    {vol.modules.map((mod) => (
                      <div key={mod.id} className="space-y-1.5">
                        <SafeLink
                          href={`/${vol.slug}/${mod.slug}`}
                          aria-current={
                            pathname === `/${vol.slug}/${mod.slug}`
                              ? "page"
                              : undefined
                          }
                          className="min-w-0 text-xs font-tabular-mono font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-between"
                        >
                          <span className="min-w-0 break-words">
                            Module {mod.numberLabel}: {mod.title}
                          </span>
                        </SafeLink>

                        <ul className="space-y-1 pl-2 border-l border-[var(--border-subtle)]">
                          {(() => {
                            const renderChapterLink = (ch: (typeof mod.chapters)[number]) => {
                              const chRoute = `/${vol.slug}/${mod.slug}/${ch.slug}`;
                              const active = pathname === chRoute;
                              return (
                                <li key={ch.id} className="min-w-0">
                                  <SafeLink
                                    href={chRoute}
                                    aria-current={active ? "page" : undefined}
                                    className={`min-w-0 px-2 py-1.5 text-xs flex items-center justify-between gap-2 border transition-colors ${
                                      active
                                        ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                                        : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-canvas)]"
                                    }`}
                                  >
                                    <span className="truncate min-w-0">
                                      <span
                                        className="font-tabular-mono mr-1.5"
                                        style={{
                                          color: getAdaptiveAccentInk(
                                            ch.accentHex ?? vol.accentHex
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
                            };

                            const direct = mod.chapters.filter((c) => !c.subParent);
                            const groups: { slug: string; title: string; items: typeof mod.chapters }[] = [];
                            for (const c of mod.chapters) {
                              if (!c.subParent) continue;
                              let g = groups.find((x) => x.slug === c.subParent!.slug);
                              if (!g) {
                                g = { slug: c.subParent.slug, title: c.subParent.title, items: [] };
                                groups.push(g);
                              }
                              g.items.push(c);
                            }

                            return (
                              <>
                                {direct.map(renderChapterLink)}
                                {groups.map((grp) => (
                                  <li key={grp.slug} className="pt-2 space-y-1">
                                    <div className="px-2 py-1 text-[10px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] border-b border-[var(--border-subtle)]">
                                      ↳ {grp.title}
                                    </div>
                                    <ul className="space-y-1 pl-2 border-l border-[var(--border-subtle)]">
                                      {grp.items.map(renderChapterLink)}
                                    </ul>
                                  </li>
                                ))}
                              </>
                            );
                          })()}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </nav>

          {/* Drawer Footer */}
          <div className="p-3.5 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-wrap items-center justify-between gap-2 text-xs font-tabular-mono">
            <span className="min-w-0 text-[var(--text-muted)]">
              {volumes.length} Volumes •{" "}
              {volumes.reduce((sum, v) => sum + v.modules.length, 0)} Modules •{" "}
              {volumes.reduce(
                (sum, v) =>
                  sum + v.modules.reduce((ms, m) => ms + m.chapters.length, 0),
                0
              )}{" "}
              Chapters
            </span>
            <SafeLink
              href="/roadmap"
              className="shrink-0 text-[var(--math-ink-diff)] hover:underline"
            >
              Full Matrix →
            </SafeLink>
          </div>
        </div>
      </dialog>
    </>
  );
}
