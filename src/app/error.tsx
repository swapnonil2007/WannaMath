"use client";

import React from "react";
import { SafeLink } from "@/components/navigation/SafeLink";
import { AlertTriangle, ArrowLeft, RotateCcw, RotateCw } from "lucide-react";
import { isChunkLoadError } from "@/lib/lazyWithRetry";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const chunkErr = isChunkLoadError(error);
  const webglErr =
    !chunkErr &&
    /webgl|gl_renderer|gl_vendor|three\.webglrenderer/i.test(error.message);

  const badge = chunkErr
    ? "OUTDATED PAGE ASSETS"
    : webglErr
      ? "3D GRAPHICS ERROR"
      : "CLIENT ERROR";

  const heading = chunkErr
    ? "A Fresh Version of Wanna Math Is Ready"
    : webglErr
      ? "3D Graphics Could Not Start in This Browser"
      : "Something Interrupted This Page";

  const description = chunkErr
    ? "Your tab tried to load an older script bundle after a site update. Reloading the page fetches the latest assets cleanly."
    : webglErr
      ? "This view encountered a WebGL error. Enabling graphics acceleration in your browser settings restores 3D viewports, or you can return home and browse 2D lessons and formula sheets."
      : "An unexpected client-side error prevented this page from finishing rendering. Try rendering again or reload the page.";

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <section
        role="alert"
        className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-6 sm:p-10 space-y-6"
      >
        <div className="space-y-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)]">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{badge}</span>
          </span>

          <h1 className="font-math-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] tracking-tight leading-tight">
            {heading}
          </h1>

          <p className="font-math-serif text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={reset}
            className="min-h-[42px] px-4 py-2.5 border border-[var(--border-strong)] bg-[#8D9FCE] text-[#1E1F22] hover:opacity-95 text-xs font-tabular-mono font-semibold inline-flex items-center gap-2 cursor-pointer transition-opacity"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Try Again</span>
          </button>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="min-h-[42px] px-4 py-2.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] text-xs font-tabular-mono font-medium inline-flex items-center gap-2 cursor-pointer transition-colors"
          >
            <RotateCw
              className="w-3.5 h-3.5 text-[var(--math-ink-z)] shrink-0"
              aria-hidden="true"
            />
            <span>Reload Page</span>
          </button>

          <SafeLink
            href="/"
            className="min-h-[42px] px-4 py-2.5 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs font-tabular-mono inline-flex items-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Back to Home</span>
          </SafeLink>
        </div>
      </section>
    </div>
  );
}
