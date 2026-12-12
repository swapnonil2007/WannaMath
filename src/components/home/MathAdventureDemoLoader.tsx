"use client";

import { lazy, Suspense } from "react";
import { LabLoadingSkeleton } from "@/components/visualizations/LabLoadingSkeleton";

const MathAdventureDemo = lazy(() =>
  import("@/components/home/MathAdventureDemo").then((mod) => ({
    default: mod.MathAdventureDemo,
  }))
);

export function MathAdventureDemoLoader() {
  return (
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
  );
}
