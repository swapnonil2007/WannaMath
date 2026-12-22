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
