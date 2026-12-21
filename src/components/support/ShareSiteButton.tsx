"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlertCircle, Check, Share2 } from "lucide-react";
import { SUPPORT_CONFIG } from "@/config/support";

type CopyStatus = "idle" | "copied" | "failed";

const RESET_DELAY_MS = 2000;

function legacyCopyText(text: string): boolean {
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

export function ShareSiteButton({
  url = SUPPORT_CONFIG.siteUrl,
}: {
  url?: string;
}) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const [announcement, setAnnouncement] = useState("");
  const timerRef = useRef<number | null>(null);
  const lastAnnouncementRef = useRef("");

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const report = (ok: boolean) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    let message = ok
      ? "Link copied to clipboard"
      : "Copy failed. Copy https://wannamath.app manually";
    if (message === lastAnnouncementRef.current) {
      message += "\u00A0";
    }
    lastAnnouncementRef.current = message;

    setStatus(ok ? "copied" : "failed");
    setAnnouncement("");
    window.requestAnimationFrame(() => {
      setAnnouncement(message);
    });

    timerRef.current = window.setTimeout(() => {
      setStatus("idle");
      setAnnouncement("");
      timerRef.current = null;
    }, RESET_DELAY_MS);
  };

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else if (!legacyCopyText(url)) {
        throw new Error("Clipboard unavailable");
      }
      report(true);
    } catch {
      if (legacyCopyText(url)) {
        report(true);
      } else {
        report(false);
      }
    }
  };

  const stateClass =
    status === "copied"
      ? "border-[var(--math-ink-y)] text-[var(--math-ink-y)]"
      : status === "failed"
        ? "border-[var(--math-ink-upper)] text-[var(--math-ink-upper)]"
        : "border-[var(--border-strong)] text-[var(--text-primary)]";

  return (
    <span className="inline-flex items-center">
      <button
        type="button"
        onClick={handleCopy}
        data-copied={status === "copied" ? "" : undefined}
        data-failed={status === "failed" ? "" : undefined}
        className={`min-h-[38px] px-3.5 py-2 border bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] font-tabular-mono text-xs font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${stateClass}`}
      >
        {status === "copied" ? (
          <>
            <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Link Copied ✓</span>
          </>
        ) : status === "failed" ? (
          <>
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Copy Failed</span>
          </>
        ) : (
          <>
            <Share2
              className="w-3.5 h-3.5 shrink-0 text-[var(--math-ink-x)]"
              aria-hidden="true"
            />
            <span>Share Wanna Math</span>
          </>
        )}
      </button>
      <span role="status" className="sr-only">
        {announcement}
      </span>
    </span>
  );
}
