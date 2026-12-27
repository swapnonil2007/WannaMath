import React from "react";

export interface WannaMathLogoProps {
  className?: string;
  decorative?: boolean;
}

/**
 * Pure-CSS theme-aware brand mark using the finalized Butterfly-W SVGs.
 * Works inside Server Components with zero client JS and zero hydration flicker.
 */
export function WannaMathLogo({
  className = "w-9 h-9",
  decorative = true,
}: WannaMathLogoProps) {
  return (
    <span
      className={`inline-block shrink-0 ${className}`.trim()}
      aria-hidden={decorative ? true : undefined}
    >
      <img
        src="/images/logo/wanna-math-logo-light.svg"
        alt={decorative ? "" : "wanna math logo"}
        width={64}
        height={64}
        decoding="async"
        className="wm-logo-light w-full h-full block"
      />
      <img
        src="/images/logo/wanna-math-logo-dark.svg"
        alt={decorative ? "" : "wanna math logo"}
        width={64}
        height={64}
        decoding="async"
        className="wm-logo-dark w-full h-full block"
      />
    </span>
  );
}

export interface WannaMathButterflyMarkProps {
  className?: string;
  decorative?: boolean;
}

/**
 * Frameless, gradient-free Butterfly-W mark cropped tightly to the wings
 * for large hero display. Uses theme-adaptive tokens for Light & Dark modes.
 */
export function WannaMathButterflyMark({
  className = "w-full max-w-[320px] h-auto",
  decorative = true,
}: WannaMathButterflyMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="6 13 52 36"
      fill="none"
      className={className}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "wanna math butterfly mark"}
      aria-hidden={decorative ? true : undefined}
    >
      <path
        d="M 32 31.2 C 25.2 14.4, 11.4 13.6, 10 26.2 C 8.6 38.8, 20.5 51.8, 32 38.2 Z"
        fill="var(--math-ink-x)"
        fillOpacity="0.14"
      />
      <path
        d="M 32 31.2 C 38.8 14.4, 52.6 13.6, 54 26.2 C 55.4 38.8, 43.5 51.8, 32 38.2 Z"
        fill="var(--math-ink-z)"
        fillOpacity="0.14"
      />
      <path
        d="M 31.2 31.2 C 25.2 14.4, 11.4 13.6, 10 26.2"
        stroke="var(--math-ink-x)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M 32.8 31.2 C 38.8 14.4, 52.6 13.6, 54 26.2"
        stroke="var(--math-ink-z)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M 10 26.2 C 8.6 38.8, 20.5 51.8, 32 38.2 C 43.5 51.8, 55.4 38.8, 54 26.2"
        stroke="var(--text-primary)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 31 23.6 C 29.5 18.8, 27.6 16.4, 25.4 16.6"
        stroke="var(--math-ink-diff)"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="25.2" cy="16.6" r="0.95" fill="var(--math-ink-diff)" />
      <path
        d="M 33 23.6 C 34.5 18.8, 36.4 16.4, 38.6 16.6"
        stroke="var(--math-ink-diff)"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="38.8" cy="16.6" r="0.95" fill="var(--math-ink-diff)" />
      <path
        d="M 32 29.8 C 33.4 31.8, 33.2 36.2, 32 39.8 C 30.8 36.2, 30.6 31.8, 32 29.8 Z"
        fill="var(--text-primary)"
      />
      <circle cx="32" cy="26.1" r="2.2" fill="var(--math-ink-sweep)" />
    </svg>
  );
}
