"use client";

import { Suspense } from "react";
import { LabLoadingSkeleton } from "@/components/visualizations/LabLoadingSkeleton";
import { LabErrorBoundary } from "@/components/visualizations/LabErrorBoundary";
import { lazyWithRetry } from "@/lib/lazyWithRetry";

const MathAdventureDemo = lazyWithRetry(() =>
  import("@/components/home/MathAdventureDemo").then((mod) => ({
    default: mod.MathAdventureDemo,
  }))
);

export function MathAdventureDemoLoader() {
  return (
    <LabErrorBoundary
      labName="Interactive Sandbox"
      minHeightClass="min-h-[420px]"
    >
      <Suspense
        fallback={
          <LabLoadingSkeleton
            title="Interactive Sandbox"
            heightClass="min-h-[480px]"
          />
        }
      >
        <MathAdventureDemo />
      </Suspense>
    </LabErrorBoundary>
  );
}
