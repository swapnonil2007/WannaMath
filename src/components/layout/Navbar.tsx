"use client";

import React, { useEffect, useId, useState } from "react";
import { SafeLink } from "@/components/navigation/SafeLink";
import { usePathname } from "next/navigation";
import { Sun, Moon, Map, BookOpen, FileText, Info, Heart, Menu, X } from "lucide-react";
import { TextbookSidebar } from "@/components/layout/TextbookSidebar";
import { StatisticsSidebar } from "@/components/layout/StatisticsSidebar";
import { NavbarSearch } from "@/components/layout/NavbarSearch";
import { WannaMathLogo } from "@/components/brand/WannaMathLogo";
import { CHRISTMAS_THEME_ENABLED } from "@/config/seasonal";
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

    if (typeof mql.addEventListener === "function") {
      mql.addEventListener("change", handleMediaChange);
    } else if (typeof mql.addListener === "function") {
      mql.addListener(handleMediaChange);
    }
    window.addEventListener("storage", handleStorageChange);
    return () => {
      if (typeof mql.removeEventListener === "function") {
        mql.removeEventListener("change", handleMediaChange);
      } else if (typeof mql.removeListener === "function") {
        mql.removeListener(handleMediaChange);
      }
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
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 min-h-16 py-2 sm:py-0 sm:h-16 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-2 gap-y-2 sm:gap-3 lg:gap-4">
        {/* Row 1 Left: Brand Logo/Name/Tagline */}
        <SafeLink
          href="/"
          className="order-1 min-w-0 flex-1 sm:flex-initial sm:shrink-0 flex items-center gap-2.5 sm:gap-3 group"
        >
          <span className="relative inline-flex shrink-0">
            <WannaMathLogo className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />
            {CHRISTMAS_THEME_ENABLED && (
              <svg
                viewBox="0 0 24 24"
                className="christmas-seasonal print-hide w-4 h-4 absolute -top-1.5 -right-1.5 pointer-events-none rotate-12"
                aria-hidden="true"
              >
                <path
                  d="M3 16L13 4c2.8 1 6.5 4.8 8 8l-3 1c-.8-1.5-2.6-3.2-4.6-4.2L10 16Z"
                  fill="#B95869"
                  stroke="#1E1F22"
                  strokeWidth="1"
                  strokeLinejoin="round"
                />
                <rect
                  x="2"
                  y="15"
                  width="12.5"
                  height="3.2"
                  rx="1.6"
                  fill="#FFFBE4"
                  stroke="#1E1F22"
                  strokeWidth="0.9"
                />
                <circle
                  cx="20.5"
                  cy="12.5"
                  r="2.1"
                  fill="#FFFBE4"
                  stroke="#1E1F22"
                  strokeWidth="0.9"
                />
              </svg>
            )}
          </span>
          <div className="min-w-0 flex flex-col justify-center">
            <span className="font-math-serif text-base sm:text-xl font-semibold tracking-tight text-[var(--text-primary)] block leading-none">
              {BRAND_DISPLAY_NAME}
            </span>
            <span className="text-[10px] sm:text-[11px] font-sans font-medium tracking-normal text-[var(--text-muted)] block mt-0.5 leading-[1.2] sm:whitespace-nowrap">
              {BRAND_TAGLINE}
            </span>
          </div>
        </SafeLink>

        {/* Row 2 Mobile / Row 1 Center Desktop: TOC Drawers & Primary Navigation */}
        <div className="order-3 sm:order-2 sm:mr-auto w-full sm:w-auto flex flex-wrap sm:flex-nowrap items-center gap-1.5 sm:gap-2 lg:gap-3.5 pt-2 border-t border-[var(--border-subtle)] sm:pt-0 sm:border-t-0 sm:pl-3 sm:border-l min-w-0">
          <TextbookSidebar volumes={tocVolumes} />
          <StatisticsSidebar volume={statisticsVolume} />

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-1 pl-2.5 lg:pl-3 border-l border-[var(--border-subtle)] min-w-0"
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

        {/* Row 1 Right: Quick Search, Dark/Light Mode Toggle & Mobile Drawer */}
        <div className="order-2 sm:order-3 flex items-center gap-2 sm:gap-2.5 shrink-0">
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
          className="md:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-panel)] px-4 py-3 space-y-2 max-h-[calc(100dvh-7.5rem)] overflow-y-auto overscroll-y-contain"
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
