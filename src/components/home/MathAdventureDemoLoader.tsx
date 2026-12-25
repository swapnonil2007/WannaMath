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
      labName="Interactive 4-Stop Math Adventure"
      minHeightClass="min-h-[420px]"
    >
      <Suspense
        fallback={
          <LabLoadingSkeleton
            title="Interactive 4-Stop Math Adventure"
            heightClass="min-h-[480px]"
          />
        }
      >
        <MathAdventureDemo />
      </Suspense>
    </LabErrorBoundary>
  );
}
