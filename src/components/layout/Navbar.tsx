"use client";

import React, { useEffect, useId, useState } from "react";
import { SafeLink } from "@/components/navigation/SafeLink";
import { usePathname } from "next/navigation";
import { Sun, Moon, Map, BookOpen, FileText, Info, Heart, Menu, X } from "lucide-react";
import { TextbookSidebar } from "@/components/layout/TextbookSidebar";
import { StatisticsSidebar } from "@/components/layout/StatisticsSidebar";
import { NavbarSearch } from "@/components/layout/NavbarSearch";
import { BRAND_DISPLAY_NAME, BRAND_TAGLINE } from "@/lib/seo/siteConfig";
import type { TocVolumeItem } from "@/registry/types";

export function Navbar({
  tocVolumes,
  statisticsVolume,
}: {
  tocVolumes: TocVolumeItem[];
  statisticsVolume: TocVolumeItem;
}) {
  const pathname = usePathname();
  const mobileMenuId = useId();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [renderedScheme, setRenderedScheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const getSystemScheme = (): "dark" | "light" =>
      window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

    const computeCurrentRendered = (): "dark" | "light" => {
      try {
        const stored = localStorage.getItem("color-scheme");
        if (stored === "dark" || stored === "light") {
          return stored;
        }
      } catch {
        // ignore storage errors
      }
      return getSystemScheme();
    };

    const syncState = () => {
      setRenderedScheme(computeCurrentRendered());
    };

    syncState();

    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const handleMediaChange = () => {
      syncState();
    };

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "color-scheme" || e.key === null) {
        const meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) {
          meta.setAttribute("content", e.newValue ?? "light dark");
        }
        syncState();
      }
    };

    mql.addEventListener("change", handleMediaChange);
    window.addEventListener("storage", handleStorageChange);
    return () => {
      mql.removeEventListener("change", handleMediaChange);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleToggleColorScheme = () => {
    const systemScheme: "dark" | "light" = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches
      ? "dark"
      : "light";

    let current: "dark" | "light" = systemScheme;
    try {
      const stored = localStorage.getItem("color-scheme");
      if (stored === "dark" || stored === "light") {
        current = stored;
      }
    } catch {
      // ignore
    }

    const target: "dark" | "light" = current === "dark" ? "light" : "dark";
    const meta = document.querySelector('meta[name="color-scheme"]');

    try {
      if (target === systemScheme) {
        localStorage.removeItem("color-scheme");
        if (meta) meta.setAttribute("content", "light dark");
      } else {
        localStorage.setItem("color-scheme", target);
        if (meta) meta.setAttribute("content", target);
      }
    } catch {
      if (meta) meta.setAttribute("content", target);
    }

    setRenderedScheme(target);
    window.dispatchEvent(
      new CustomEvent("wanna-math-theme-change", { detail: { scheme: target } })
    );
  };

  const navLinks: Array<{
    href: string;
    label: string;
    icon: React.ReactNode;
    accentHex: string;
    desktopOnlyXl?: boolean;
  }> = [
    {
      href: "/formulas",
      label: "Formula Sheets",
      icon: (
        <FileText
          className="w-3.5 h-3.5 text-[var(--math-ink-z)]"
          aria-hidden="true"
        />
      ),
      accentHex: "var(--math-ink-z)",
    },
    {
      href: "/roadmap",
      label: "All Topics",
      icon: (
        <Map
          className="w-3.5 h-3.5 text-[var(--math-ink-grid)]"
          aria-hidden="true"
        />
      ),
      accentHex: "var(--math-ink-grid)",
    },
    {
      href: "/how-to-use",
      label: "How to Use",
      icon: (
        <BookOpen
          className="w-3.5 h-3.5 text-[var(--math-ink-y)]"
          aria-hidden="true"
        />
      ),
      accentHex: "var(--math-ink-y)",
    },
    {
      href: "/about",
      label: "About",
      icon: (
        <Info
          className="w-3.5 h-3.5 text-[var(--math-ink-x)]"
          aria-hidden="true"
        />
      ),
      accentHex: "var(--math-ink-x)",
    },
    {
      href: "/donate",
      label: "Support",
      icon: (
        <Heart
          className="w-3.5 h-3.5 text-[var(--math-ink-lower)]"
          aria-hidden="true"
        />
      ),
      accentHex: "var(--math-ink-lower)",
      desktopOnlyXl: true,
    },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-panel)]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 min-h-16 py-2 sm:py-0 sm:h-16 flex items-center justify-between gap-2 sm:gap-3 lg:gap-4">
        {/* Left Cluster: 1. Brand Logo/Name/Tagline, 2. 6-Volume TOC & Statistics TOC, 3–4. Syllabus Matrix & About */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3 lg:gap-3.5 min-w-0">
          <SafeLink
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink sm:shrink-0 group"
          >
            <div
              className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 flex items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-canvas)] font-math-serif text-base sm:text-lg font-semibold tracking-tight text-[var(--math-ink-x)]"
              aria-hidden="true"
            >
              ∬
            </div>
            <div className="min-w-0 flex flex-col justify-center">
              <span className="font-math-serif text-base sm:text-xl font-semibold tracking-tight text-[var(--text-primary)] block leading-none">
                {BRAND_DISPLAY_NAME}
              </span>
              <span className="text-[10px] sm:text-[11px] font-sans font-medium tracking-normal text-[var(--text-muted)] block mt-0.5 leading-[1.2] sm:whitespace-nowrap">
                {BRAND_TAGLINE}
              </span>
            </div>
          </SafeLink>

          <span
            className="hidden sm:block h-6 w-px bg-[var(--border-subtle)] shrink-0"
            aria-hidden="true"
          />

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <TextbookSidebar volumes={tocVolumes} />
            <StatisticsSidebar volume={statisticsVolume} />
          </div>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-1 pl-2.5 lg:pl-3 border-l border-[var(--border-subtle)]"
          >
            <ul className="flex items-center gap-1">
              {navLinks.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li
                    key={item.href}
                    className={
                      item.desktopOnlyXl ? "hidden xl:list-item" : undefined
                    }
                  >
                    <SafeLink
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`min-h-[36px] px-2.5 lg:px-3 py-1.5 text-xs font-medium transition-colors flex items-center gap-1.5 border whitespace-nowrap ${
                        isActive
                          ? "bg-[var(--bg-canvas)] text-[var(--text-primary)] border-[var(--border-strong)] font-semibold"
                          : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-panel-elevated)] hover:border-[var(--border-subtle)]"
                      }`}
                      style={
                        isActive
                          ? { boxShadow: `inset 0 -2px 0 ${item.accentHex}` }
                          : undefined
                      }
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </SafeLink>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Right Cluster: Quick Search, Dark/Light Mode Toggle & Mobile Drawer */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <NavbarSearch
            tocVolumes={tocVolumes}
            statisticsVolume={statisticsVolume}
          />

          <button
            type="button"
            onClick={handleToggleColorScheme}
            aria-label={
              renderedScheme === "dark"
                ? "Switch to Paper Light mode"
                : "Switch to Drafting Dark mode"
            }
            title={
              renderedScheme === "dark"
                ? "Switch to Paper Light mode"
                : "Switch to Drafting Dark mode"
            }
            className="w-9 h-9 min-h-[36px] min-w-[36px] p-0 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] flex items-center justify-center cursor-pointer transition-colors shrink-0"
          >
            {renderedScheme === "dark" ? (
              <Sun
                className="w-4 h-4 text-[var(--math-ink-diff)] shrink-0"
                aria-hidden="true"
              />
            ) : (
              <Moon
                className="w-4 h-4 text-[var(--math-ink-x)] shrink-0"
                aria-hidden="true"
              />
            )}
          </button>

          {/* Mobile Menu Toggle (< md) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden min-h-[36px] min-w-[36px] p-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
            aria-expanded={mobileOpen}
            aria-controls={mobileMenuId}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Narrow Screen Drawer (< md) */}
      {mobileOpen && (
        <nav
          id={mobileMenuId}
          aria-label="Primary"
          className="md:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-panel)] px-4 py-3 space-y-2"
        >
          <ul className="space-y-1">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <SafeLink
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`min-h-[40px] flex items-center gap-2.5 px-3 py-2 text-sm font-medium border transition-colors ${
                      isActive
                        ? "bg-[var(--bg-canvas)] text-[var(--text-primary)] border-[var(--border-strong)] font-semibold"
                        : "border-transparent text-[var(--text-primary)] hover:bg-[var(--bg-panel-elevated)]"
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </SafeLink>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
