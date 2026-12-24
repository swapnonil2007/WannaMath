"use client";

import React, { useEffect, useState } from "react";
import { Snowflake, X } from "lucide-react";
import { CHRISTMAS_THEME_ENABLED } from "@/config/seasonal";

interface SnowFlakeSpec {
  glyph: string;
  leftPct: number;
  sizePx: number;
  durationS: number;
  delayS: number;
  driftPx: number;
  opacity: number;
  alt: boolean;
}

// Deterministic specs so SSR and client hydration always match with zero layout shift
const SNOWFLAKES: SnowFlakeSpec[] = [
  { glyph: "❄", leftPct: 3, sizePx: 12, durationS: 16, delayS: -2, driftPx: 24, opacity: 0.42, alt: false },
  { glyph: "·", leftPct: 7, sizePx: 16, durationS: 12, delayS: -8, driftPx: -18, opacity: 0.48, alt: true },
  { glyph: "✶", leftPct: 12, sizePx: 11, durationS: 19, delayS: -14, driftPx: 30, opacity: 0.36, alt: false },
  { glyph: "π", leftPct: 16, sizePx: 12, durationS: 21, delayS: -5, driftPx: -22, opacity: 0.28, alt: true },
  { glyph: "❄", leftPct: 21, sizePx: 14, durationS: 15, delayS: -11, driftPx: 20, opacity: 0.38, alt: false },
  { glyph: "•", leftPct: 26, sizePx: 10, durationS: 13, delayS: -3, driftPx: -16, opacity: 0.44, alt: false },
  { glyph: "✶", leftPct: 30, sizePx: 12, durationS: 18, delayS: -17, driftPx: 26, opacity: 0.34, alt: true },
  { glyph: "·", leftPct: 35, sizePx: 15, durationS: 14, delayS: -7, driftPx: -24, opacity: 0.46, alt: false },
  { glyph: "∫", leftPct: 40, sizePx: 13, durationS: 22, delayS: -12, driftPx: 18, opacity: 0.26, alt: true },
  { glyph: "❄", leftPct: 45, sizePx: 11, durationS: 17, delayS: -1, driftPx: -20, opacity: 0.4, alt: false },
  { glyph: "·", leftPct: 50, sizePx: 14, durationS: 11, delayS: -9, driftPx: 22, opacity: 0.46, alt: false },
  { glyph: "✶", leftPct: 54, sizePx: 13, durationS: 20, delayS: -15, driftPx: -28, opacity: 0.34, alt: true },
  { glyph: "❄", leftPct: 59, sizePx: 10, durationS: 14, delayS: -4, driftPx: 16, opacity: 0.42, alt: false },
  { glyph: "Σ", leftPct: 63, sizePx: 12, durationS: 21, delayS: -16, driftPx: -18, opacity: 0.26, alt: true },
  { glyph: "•", leftPct: 68, sizePx: 11, durationS: 13, delayS: -6, driftPx: 26, opacity: 0.42, alt: false },
  { glyph: "✶", leftPct: 72, sizePx: 12, durationS: 18, delayS: -19, driftPx: -22, opacity: 0.36, alt: true },
  { glyph: "❄", leftPct: 77, sizePx: 13, durationS: 16, delayS: -10, driftPx: 20, opacity: 0.4, alt: false },
  { glyph: "·", leftPct: 81, sizePx: 15, durationS: 12, delayS: -13, driftPx: -16, opacity: 0.44, alt: false },
  { glyph: "π", leftPct: 86, sizePx: 11, durationS: 20, delayS: -2, driftPx: 22, opacity: 0.28, alt: true },
  { glyph: "❄", leftPct: 90, sizePx: 12, durationS: 15, delayS: -8, driftPx: -24, opacity: 0.38, alt: false },
  { glyph: "✶", leftPct: 94, sizePx: 11, durationS: 17, delayS: -11, driftPx: 16, opacity: 0.36, alt: true },
  { glyph: "•", leftPct: 97, sizePx: 10, durationS: 13, delayS: -5, driftPx: -14, opacity: 0.44, alt: false },
  { glyph: "❄", leftPct: 48, sizePx: 12, durationS: 19, delayS: -18, driftPx: -26, opacity: 0.35, alt: false },
  { glyph: "·", leftPct: 23, sizePx: 14, durationS: 12, delayS: -14, driftPx: 18, opacity: 0.44, alt: true },
];

const GARLAND_BULBS: Array<{ cx: number; cy: number; color: string; alt: boolean }> = [
  { cx: 35, cy: 10, color: "#B95869", alt: false },
  { cx: 105, cy: 13, color: "#96B898", alt: true },
  { cx: 175, cy: 9, color: "var(--math-plot-diff)", alt: false },
  { cx: 245, cy: 13, color: "#029091", alt: true },
  { cx: 315, cy: 9, color: "#D35323", alt: false },
  { cx: 385, cy: 13, color: "#B95869", alt: true },
  { cx: 455, cy: 9, color: "#96B898", alt: false },
  { cx: 525, cy: 13, color: "var(--math-plot-diff)", alt: true },
  { cx: 595, cy: 9, color: "#029091", alt: false },
  { cx: 665, cy: 13, color: "#D35323", alt: true },
  { cx: 735, cy: 9, color: "#B95869", alt: false },
  { cx: 805, cy: 13, color: "#96B898", alt: true },
  { cx: 875, cy: 9, color: "var(--math-plot-diff)", alt: false },
  { cx: 945, cy: 13, color: "#029091", alt: true },
  { cx: 1015, cy: 9, color: "#D35323", alt: false },
  { cx: 1085, cy: 13, color: "#B95869", alt: true },
  { cx: 1155, cy: 9, color: "#96B898", alt: false },
];

const SNOW_STORAGE_KEY = "wm-xmas-snow";
const BANNER_STORAGE_KEY = "wm-xmas-banner-dismissed";

export function ChristmasDecorations() {
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [bannerVisible, setBannerVisible] = useState(true);

  useEffect(() => {
    try {
      const savedSnow = localStorage.getItem(SNOW_STORAGE_KEY);
      if (savedSnow === "off") setSnowEnabled(false);
    } catch {
      // ignore storage errors
    }
    try {
      if (sessionStorage.getItem(BANNER_STORAGE_KEY) === "1") {
        setBannerVisible(false);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  if (!CHRISTMAS_THEME_ENABLED) {
    return null;
  }

  const toggleSnow = () => {
    setSnowEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SNOW_STORAGE_KEY, next ? "on" : "off");
      } catch {
        // ignore
      }
      return next;
    });
  };

  const dismissBanner = () => {
    setBannerVisible(false);
    try {
      sessionStorage.setItem(BANNER_STORAGE_KEY, "1");
    } catch {
      // ignore
    }
  };

  return (
    <>
      {bannerVisible && (
        <div
          role="region"
          aria-label="Christmas greeting"
          className="christmas-seasonal print-hide border-b border-[var(--border-subtle)] bg-[var(--bg-panel)]"
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-2 min-w-0">
            <div className="flex items-center gap-2 min-w-0">
              {/* Crisp flat holly & pine-star emblem */}
              <svg
                viewBox="0 0 20 20"
                className="w-4 h-4 shrink-0"
                aria-hidden="true"
              >
                <path
                  d="M10 10C6.5 9.8 3.6 7.4 2.5 4.2c3.2.5 6.2 2.2 7.5 5.8Z"
                  fill="#96B898"
                  stroke="var(--border-strong)"
                  strokeWidth="0.9"
                />
                <path
                  d="M10 10c3.5-.2 6.4-2.6 7.5-5.8-3.2.5-6.2 2.2-7.5 5.8Z"
                  fill="#029091"
                  stroke="var(--border-strong)"
                  strokeWidth="0.9"
                />
                <circle cx="8.4" cy="11.8" r="2.2" fill="#B95869" />
                <circle cx="11.6" cy="11.8" r="2.2" fill="#B95869" />
                <circle cx="10" cy="14.4" r="2.2" fill="#D35323" />
              </svg>

              <p className="text-xs sm:text-[13px] font-math-serif text-[var(--text-primary)] truncate">
                <strong className="font-semibold">
                  Merry Christmas from wanna math
                </strong>
                <span className="hidden sm:inline text-[var(--text-secondary)]">
                  {" "}
                  — wishing you cozy winter derivations &amp; clean proofs.
                </span>
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={toggleSnow}
                aria-pressed={snowEnabled}
                aria-label={snowEnabled ? "Turn snow off" : "Turn snow on"}
                className="min-h-[28px] px-2 py-0.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-[11px] font-tabular-mono text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Snowflake
                  className="w-3 h-3 text-[var(--math-ink-x)] shrink-0"
                  aria-hidden="true"
                />
                <span>{snowEnabled ? "Snow On" : "Snow Off"}</span>
              </button>

              <button
                type="button"
                onClick={dismissBanner}
                aria-label="Dismiss holiday banner"
                className="min-h-[28px] min-w-[28px] p-1 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Flat drafting-wire fairy-light garland */}
          <svg
            viewBox="0 0 1200 18"
            preserveAspectRatio="none"
            className="w-full h-[14px] block bg-[var(--bg-canvas)] border-t border-[var(--border-subtle)] pointer-events-none"
            aria-hidden="true"
          >
            <path
              d="M0,4 Q70,15 140,4 T280,4 T420,4 T560,4 T700,4 T840,4 T980,4 T1120,4 T1260,4"
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="1"
              strokeOpacity="0.6"
            />
            {GARLAND_BULBS.map((b, i) => (
              <circle
                key={i}
                cx={b.cx}
                cy={b.cy}
                r="2.9"
                fill={b.color}
                className={b.alt ? "xmas-bulb-b" : "xmas-bulb-a"}
              />
            ))}
          </svg>
        </div>
      )}

      {snowEnabled && (
        <div
          className="christmas-seasonal christmas-snow-layer print-hide fixed inset-0 pointer-events-none z-40 overflow-hidden"
          aria-hidden="true"
        >
          {SNOWFLAKES.map((flake, i) => (
            <span
              key={i}
              className="xmas-snowflake"
              style={
                {
                  left: `${flake.leftPct}%`,
                  fontSize: `${flake.sizePx}px`,
                  color: flake.alt
                    ? "var(--xmas-snow-alt)"
                    : "var(--xmas-snow-color)",
                  opacity: flake.opacity,
                  animationDuration: `${flake.durationS}s`,
                  animationDelay: `${flake.delayS}s`,
                  "--xmas-drift": `${flake.driftPx}px`,
                } as React.CSSProperties
              }
            >
              {flake.glyph}
            </span>
          ))}
        </div>
      )}
    </>
  );
}
