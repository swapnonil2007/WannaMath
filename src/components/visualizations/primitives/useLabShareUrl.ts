"use client";

export type ShareParamValue = string | number | boolean | undefined | null;

/**
 * Reads URL search parameters only when `?lab=<labId>` matches the requesting lab,
 * preventing cross-lab collisions on multi-lab chapters.
 */
export function readLabUrlParams(labId: string): URLSearchParams | null {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  if (params.get("lab") !== labId) return null;
  return params;
}

export function parseParamNumber(
  params: URLSearchParams,
  key: string,
  min: number,
  max: number,
  fallback: number
): number {
  const raw = params.get(key);
  if (raw === null || raw.trim() === "") return fallback;
  const num = Number(raw);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, num));
}

export function parseParamInt(
  params: URLSearchParams,
  key: string,
  min: number,
  max: number,
  fallback: number
): number {
  const raw = params.get(key);
  if (raw === null || raw.trim() === "") return fallback;
  const num = Math.round(Number(raw));
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, num));
}

export function parseParamEnum<T extends string>(
  params: URLSearchParams,
  key: string,
  allowed: readonly T[],
  fallback: T
): T {
  const raw = params.get(key);
  if (raw && (allowed as readonly string[]).includes(raw)) {
    return raw as T;
  }
  return fallback;
}

export function parseParamBool(
  params: URLSearchParams,
  key: string,
  fallback: boolean
): boolean {
  const raw = params.get(key);
  if (raw === "1" || raw === "true") return true;
  if (raw === "0" || raw === "false") return false;
  return fallback;
}

export function parseParamString(
  params: URLSearchParams,
  key: string,
  maxLen: number,
  fallback: string
): string {
  const raw = params.get(key);
  if (raw === null) return fallback;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > maxLen) return fallback;
  return trimmed;
}

export function parseParamMatrix2x2(
  params: URLSearchParams,
  key: string,
  fallback: [number, number, number, number],
  min = -5,
  max = 5
): [number, number, number, number] {
  const raw = params.get(key);
  if (!raw) return fallback;
  const parts = raw.split(",").map((s) => Number(s.trim()));
  if (parts.length !== 4 || parts.some((n) => !Number.isFinite(n))) {
    return fallback;
  }
  return [
    Math.max(min, Math.min(max, parts[0])),
    Math.max(min, Math.min(max, parts[1])),
    Math.max(min, Math.min(max, parts[2])),
    Math.max(min, Math.min(max, parts[3])),
  ];
}

export function formatParamNum(value: number, digits = 3): string {
  if (!Number.isFinite(value)) return "0";
  return Number(value.toFixed(digits)).toString();
}

export function buildLabShareUrl(
  labId: string,
  state: Record<string, ShareParamValue>,
  hash = "#chapter-labs"
): string {
  if (typeof window === "undefined") return "";
  const url = new URL(window.location.href);
  const params = new URLSearchParams();
  params.set("lab", labId);
  for (const [key, value] of Object.entries(state)) {
    if (value === undefined || value === null || value === "") continue;
    if (typeof value === "boolean") {
      params.set(key, value ? "1" : "0");
    } else if (typeof value === "number") {
      params.set(key, formatParamNum(value, 4));
    } else {
      params.set(key, value);
    }
  }
  url.search = params.toString();
  url.hash = hash;
  return url.toString();
}
