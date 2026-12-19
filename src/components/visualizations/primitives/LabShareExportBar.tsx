"use client";

import React, { useRef, useState } from "react";
import { Check, Download, FileCode2, Link2 } from "lucide-react";
import {
  downloadSvgAsPng,
  downloadSvgElement,
  downloadWebglDataUrlWithAttribution,
  findPrimaryPlotSvg,
} from "./plotExport";
import { buildLabShareUrl, type ShareParamValue } from "./useLabShareUrl";

export interface LabShareExportBarProps {
  labId: string;
  exportBaseName: string;
  containerRef: React.RefObject<HTMLElement | null>;
  getShareParams: () => Record<string, ShareParamValue>;
  /** Optional synchronous WebGL PNG capture callback for 3D labs */
  onCaptureCanvas?: () => string | null;
  /** Whether to show the SVG export button (defaults to true) */
  hasSvg?: boolean;
  className?: string;
}

let lastLabAnnouncement = "";

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    field.remove();
    previousFocus?.focus?.({ preventScroll: true });
  }
}

export function LabShareExportBar({
  labId,
  exportBaseName,
  containerRef,
  getShareParams,
  onCaptureCanvas,
  hasSvg = true,
  className = "",
}: LabShareExportBarProps) {
  const [shareState, setShareState] = useState<"idle" | "copied" | "failed">("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  const announce = (msg: string, nextState?: "copied" | "failed") => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    let text = msg;
    if (text === lastLabAnnouncement) {
      text += "\u00A0";
    }
    lastLabAnnouncement = text;
    if (nextState) setShareState(nextState);
    setStatusMessage(text);
    timerRef.current = window.setTimeout(() => {
      setShareState("idle");
      setStatusMessage("");
      timerRef.current = null;
    }, 2200);
  };

  const handleShare = async () => {
    const shareUrl = buildLabShareUrl(labId, getShareParams());
    if (!shareUrl) return;
    try {
      window.history.replaceState(null, "", shareUrl);
    } catch {
      // Ignore history restrictions
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else if (!legacyCopy(shareUrl)) {
        throw new Error("Clipboard unavailable");
      }
      announce("Link copied", "copied");
    } catch {
      if (legacyCopy(shareUrl)) {
        announce("Link copied", "copied");
      } else {
        announce("Copy failed", "failed");
      }
    }
  };

  const handleExportPng = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      const canvasDataUrl = onCaptureCanvas?.() ?? null;
      if (canvasDataUrl) {
        await downloadWebglDataUrlWithAttribution(canvasDataUrl, exportBaseName);
        announce("PNG saved");
        return;
      }
      const svgEl = findPrimaryPlotSvg(containerRef.current);
      if (svgEl) {
        await downloadSvgAsPng(svgEl, exportBaseName, 2);
        announce("PNG saved");
      } else {
        announce("No plot found");
      }
    } catch {
      announce("PNG export failed");
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportSvg = () => {
    const svgEl = findPrimaryPlotSvg(containerRef.current);
    if (!svgEl) {
      announce("No SVG plot");
      return;
    }
    try {
      downloadSvgElement(svgEl, exportBaseName);
      announce("SVG saved");
    } catch {
      announce("SVG export failed");
    }
  };

  return (
    <div
      className={`print-hide inline-flex flex-wrap items-center gap-1.5 ${className}`.trim()}
      role="group"
      aria-label="Share and export laboratory plot"
    >
      <button
        type="button"
        onClick={handleShare}
        className="min-h-[28px] px-2.5 py-1 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-[11px] font-tabular-mono text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
        title="Copy a shareable link with current lab parameters"
      >
        {shareState === "copied" ? (
          <Check
            className="w-3 h-3 text-[var(--math-ink-y)] shrink-0"
            aria-hidden="true"
          />
        ) : (
          <Link2
            className="w-3 h-3 text-[var(--math-ink-x)] shrink-0"
            aria-hidden="true"
          />
        )}
        <span>{shareState === "copied" ? "Copied" : "Share"}</span>
      </button>

      <button
        type="button"
        onClick={handleExportPng}
        className="min-h-[28px] px-2.5 py-1 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-[11px] font-tabular-mono text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
        title="Download plot as high-resolution PNG"
      >
        <Download
          className="w-3 h-3 text-[var(--math-ink-z)] shrink-0"
          aria-hidden="true"
        />
        <span>PNG</span>
      </button>

      {hasSvg && (
        <button
          type="button"
          onClick={handleExportSvg}
          className="min-h-[28px] px-2.5 py-1 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-[11px] font-tabular-mono text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          title="Download plot as crisp vector SVG"
        >
          <FileCode2
            className="w-3 h-3 text-[var(--math-ink-grid)] shrink-0"
            aria-hidden="true"
          />
          <span>SVG</span>
        </button>
      )}

      <span
        role="status"
        className={`text-[11px] font-tabular-mono transition-opacity duration-150 ${
          statusMessage
            ? shareState === "failed"
              ? "opacity-100 text-[var(--math-ink-upper)]"
              : "opacity-100 text-[var(--math-ink-y)]"
            : "opacity-0 pointer-events-none w-0 overflow-hidden"
        }`}
      >
        {statusMessage}
      </span>
    </div>
  );
}
