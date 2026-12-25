"use client";

import React from "react";
import { AlertTriangle, RotateCcw, RotateCw } from "lucide-react";
import { isChunkLoadError } from "@/lib/lazyWithRetry";

interface LabErrorBoundaryProps {
  children: React.ReactNode;
  labName?: string;
  minHeightClass?: string;
}

interface LabErrorBoundaryState {
  error: Error | null;
  retryCount: number;
}

function isWebGLError(error: Error): boolean {
  return /webgl|gl_renderer|gl_vendor|three\.webglrenderer/i.test(
    error.message
  );
}

export class LabErrorBoundary extends React.Component<
  LabErrorBoundaryProps,
  LabErrorBoundaryState
> {
  constructor(props: LabErrorBoundaryProps) {
    super(props);
    this.state = { error: null, retryCount: 0 };
  }

  static getDerivedStateFromError(error: Error): Partial<LabErrorBoundaryState> {
    return { error };
  }

  private handleRetry = () => {
    this.setState((prev) => ({
      error: null,
      retryCount: prev.retryCount + 1,
    }));
  };

  render() {
    const { error, retryCount } = this.state;
    const { children, labName, minHeightClass = "min-h-[260px]" } = this.props;

    if (error) {
      const chunkErr = isChunkLoadError(error);
      const webglErr = !chunkErr && isWebGLError(error);

      const badge = chunkErr
        ? "UPDATE AVAILABLE"
        : webglErr
          ? "GRAPHICS / WEBGL ERROR"
          : "LAB RENDER ERROR";

      const heading = chunkErr
        ? "This interactive lab could not load"
        : webglErr
          ? "3D graphics could not initialize"
          : "Something went wrong in this lab";

      const explanation = chunkErr
        ? "A newer version of Wanna Math may have been deployed while this tab was open, so the browser requested an outdated script file."
        : webglErr
          ? "Your browser could not start a WebGL graphics context. Enable hardware/graphics acceleration in browser settings to view 3D scenes."
          : "An unexpected browser error interrupted this interactive module.";

      return (
        <div
          role="alert"
          className={`w-full ${minHeightClass} border border-[var(--border-strong)] bg-[var(--bg-panel)] p-6 flex flex-col justify-center space-y-4`}
        >
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)]">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {badge}
                {labName ? ` • ${labName}` : ""}
              </span>
            </span>

            <h2 className="font-math-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
              {heading}
            </h2>

            <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
              {explanation} The rest of this chapter&apos;s equations and written
              lesson remain completely intact.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={this.handleRetry}
              className="min-h-[38px] px-4 py-2 border border-[var(--border-strong)] bg-[#8D9FCE] text-[#1E1F22] hover:opacity-95 text-xs font-tabular-mono font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-opacity"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Retry Lab</span>
            </button>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[38px] px-4 py-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] text-xs font-tabular-mono font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <RotateCw
                className="w-3.5 h-3.5 text-[var(--math-ink-z)] shrink-0"
                aria-hidden="true"
              />
              <span>Reload Page</span>
            </button>
          </div>
        </div>
      );
    }

    return <React.Fragment key={retryCount}>{children}</React.Fragment>;
  }
}
