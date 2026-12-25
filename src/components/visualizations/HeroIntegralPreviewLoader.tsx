"use client";

import { Suspense } from "react";
import { LabLoadingSkeleton } from "@/components/visualizations/LabLoadingSkeleton";
import { LabErrorBoundary } from "@/components/visualizations/LabErrorBoundary";
import { lazyWithRetry } from "@/lib/lazyWithRetry";

const HeroIntegralPreview = lazyWithRetry(() =>
  import("@/components/visualizations/HeroIntegralPreview").then((mod) => ({
    default: mod.HeroIntegralPreview,
  }))
);

export function HeroIntegralPreviewLoader() {
  return (
    <LabErrorBoundary
      labName="2D/3D Riemann Preview"
      minHeightClass="min-h-[420px]"
    >
      <Suspense
        fallback={
          <LabLoadingSkeleton
            title="2D/3D Riemann Preview"
            heightClass="min-h-[540px]"
          />
        }
      >
        <HeroIntegralPreview />
      </Suspense>
    </LabErrorBoundary>
  );
}
