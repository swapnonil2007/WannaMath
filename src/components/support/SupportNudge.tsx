import React from "react";
import { SafeLink } from "@/components/navigation/SafeLink";

interface SupportNudgeProps {
  className?: string;
}

export function SupportNudge({ className }: SupportNudgeProps) {
  return (
    <aside
      aria-label="Support Wanna Math"
      data-nosnippet=""
      className={`print-hide border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4${className ? ` ${className}` : ""}`}
    >
      <p className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
        Saved you time before an exam or lecture? Wanna Math stays 100% free and
        ad-free thanks to reader support.
      </p>
      <SafeLink
        href="/donate"
        className="font-tabular-mono text-xs font-medium text-[var(--math-ink-z)] hover:text-[var(--text-primary)] hover:underline underline-offset-4 inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap transition-colors"
      >
        <span>Support Wanna Math</span>
        <span aria-hidden="true">→</span>
      </SafeLink>
    </aside>
  );
}
