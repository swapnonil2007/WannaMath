"use client";

import React from "react";
import * as THREE from "three";
import { AlertTriangle, MonitorOff, RotateCw } from "lucide-react";

/**
 * Safely instantiates a Three.js WebGLRenderer, retrying once with conservative
 * options before returning null so disabled/unavailable WebGL never crashes the page.
 */
export function createSafeWebGLRenderer(
  options?: THREE.WebGLRendererParameters
): THREE.WebGLRenderer | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    return new THREE.WebGLRenderer({ antialias: true, ...options });
  } catch {
    try {
      return new THREE.WebGLRenderer({
        ...options,
        antialias: false,
        powerPreference: "default",
      });
    } catch {
      return null;
    }
  }
}

/**
 * Attaches WebGL context loss and restoration listeners to a renderer canvas
 * and returns a cleanup function that removes both listeners.
 */
export function attachWebGLContextListeners(
  renderer: THREE.WebGLRenderer,
  onLost: () => void,
  onRestored?: () => void
): () => void {
  const domElement = renderer.domElement;

  const handleContextLost = (event: Event) => {
    event.preventDefault();
    onLost();
  };

  const handleContextRestored = () => {
    onRestored?.();
  };

  domElement.addEventListener("webglcontextlost", handleContextLost);
  domElement.addEventListener("webglcontextrestored", handleContextRestored);

  return () => {
    domElement.removeEventListener("webglcontextlost", handleContextLost);
    domElement.removeEventListener(
      "webglcontextrestored",
      handleContextRestored
    );
  };
}

export interface WebGLFallbackNoticeProps {
  heightClassName?: string;
  contextLost?: boolean;
  title?: string;
}

export function WebGLFallbackNotice({
  heightClassName = "h-[350px]",
  contextLost = false,
  title,
}: WebGLFallbackNoticeProps) {
  const resolvedTitle =
    title ??
    (contextLost
      ? "3D Viewport Context Lost"
      : "3D WebGL Preview Unavailable");

  return (
    <div
      role="status"
      aria-live="polite"
      className={`w-full ${heightClassName} bg-[#18191C] text-[#FFFBE4] flex flex-col items-center justify-center p-6 text-center`}
    >
      <div className="max-w-md space-y-3">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#D35323] bg-[#25272C] text-[11px] font-tabular-mono uppercase tracking-wider text-[#EF7547]">
          {contextLost ? (
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <MonitorOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          )}
          <span>
            {contextLost
              ? "3D WEBGL CONTEXT LOST"
              : "3D WEBGL UNAVAILABLE"}
          </span>
        </span>

        <h3 className="font-math-serif text-lg sm:text-xl font-semibold text-[#FFFBE4]">
          {resolvedTitle}
        </h3>

        <p className="font-math-serif text-xs sm:text-sm text-[#C9C5B5] leading-relaxed">
          Your browser has WebGL or graphics acceleration disabled (or the GPU
          context was lost). All 2D plots, sliders, KaTeX equations, and written
          lessons on this page continue to work normally.
        </p>

        <p className="font-sans text-[11px] sm:text-xs text-[#969283] leading-relaxed border-t border-[#383B43] pt-2.5">
          To restore 3D views: enable{" "}
          <strong className="text-[#C9C5B5] font-medium">
            &ldquo;Use graphics acceleration when available&rdquo;
          </strong>{" "}
          in Chrome, Edge, or Brave (<span className="font-tabular-mono">Settings → System</span>)
          and relaunch—or set{" "}
          <span className="font-tabular-mono">webgl.disabled = false</span> in
          Firefox <span className="font-tabular-mono">about:config</span>.
        </p>

        <div className="pt-1">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="min-h-[34px] px-3.5 py-1.5 border border-[#555963] bg-[#25272C] hover:bg-[#2C2F36] text-[#FFFBE4] text-xs font-tabular-mono inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <RotateCw className="w-3.5 h-3.5 text-[#8D9FCE]" aria-hidden="true" />
            <span>Reload Page</span>
          </button>
        </div>
      </div>
    </div>
  );
}
