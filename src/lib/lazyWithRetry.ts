import {
  lazy,
  type ComponentType,
  type LazyExoticComponent,
} from "react";

const CHUNK_ERROR_PATTERN =
  /Loading chunk|Failed to fetch dynamically imported module|Importing a module script failed/i;

export function isChunkLoadError(error: unknown): boolean {
  if (!(error instanceof Error)) {
    return false;
  }
  return (
    error.name === "ChunkLoadError" || CHUNK_ERROR_PATTERN.test(error.message)
  );
}

/**
 * Wraps React.lazy so a stale-deploy chunk miss triggers one session-guarded
 * page reload instead of leaving the user on an error screen.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function lazyWithRetry<T extends ComponentType<any>>(
  loader: () => Promise<{ default: T }>
): LazyExoticComponent<T> {
  return lazy(() =>
    loader().catch((error: unknown) => {
      if (typeof window !== "undefined" && isChunkLoadError(error)) {
        const storageKey = `wm-chunk-reloaded:${window.location.pathname}`;
        let alreadyReloaded = false;

        try {
          alreadyReloaded = window.sessionStorage.getItem(storageKey) === "1";
          if (!alreadyReloaded) {
            window.sessionStorage.setItem(storageKey, "1");
          }
        } catch {
          // If sessionStorage is blocked, avoid an infinite reload loop
          alreadyReloaded = true;
        }

        if (!alreadyReloaded) {
          window.location.reload();
          return new Promise<{ default: T }>(() => {
            // Keep Suspense pending while the browser reloads fresh assets
          });
        }
      }

      throw error;
    })
  );
}
