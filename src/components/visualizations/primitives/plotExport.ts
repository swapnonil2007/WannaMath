"use client";

export interface StandaloneSvgOptions {
  attribution?: string;
}

const DEFAULT_ATTRIBUTION = "wanna math · wannamath.app";

export function sanitizeExportFilename(base: string, ext: "png" | "svg"): string {
  const clean = base
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const prefixed = clean.startsWith("wanna-math-")
    ? clean
    : `wanna-math-${clean || "plot"}`;
  return `${prefixed}.${ext}`;
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadDataUrl(dataUrl: string, filename: string): void {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function readCssVar(
  name: string,
  primaryStyle: CSSStyleDeclaration,
  rootStyle: CSSStyleDeclaration
): string | null {
  const direct = primaryStyle.getPropertyValue(name).trim();
  if (direct) return direct;
  const fromRoot = rootStyle.getPropertyValue(name).trim();
  return fromRoot || null;
}

function resolveCssVarsInString(
  value: string,
  primaryStyle: CSSStyleDeclaration,
  rootStyle: CSSStyleDeclaration,
  depth = 0
): string {
  if (!value.includes("var(") || depth > 5) return value;
  const replaced = value.replace(
    /var\(\s*(--[a-zA-Z0-9_-]+)\s*(?:,\s*([^)]+))?\)/g,
    (_match, varName: string, fallback?: string) => {
      const resolved = readCssVar(varName, primaryStyle, rootStyle);
      if (resolved) return resolved;
      return fallback ? fallback.trim() : _match;
    }
  );
  if (replaced !== value && replaced.includes("var(")) {
    return resolveCssVarsInString(replaced, primaryStyle, rootStyle, depth + 1);
  }
  return replaced;
}

const SVG_STYLE_ATTRS = [
  "fill",
  "stroke",
  "color",
  "stop-color",
  "flood-color",
  "lighting-color",
  "font-family",
];

function isLightBackground(bgColor: string): boolean {
  const m = bgColor.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i);
  if (m) {
    const r = Number(m[1]);
    const g = Number(m[2]);
    const b = Number(m[3]);
    return 0.299 * r + 0.587 * g + 0.114 * b > 140;
  }
  const hex = bgColor.trim().replace("#", "");
  if (hex.length === 6) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return 0.299 * r + 0.587 * g + 0.114 * b > 140;
    }
  }
  return false;
}

/**
 * Selects the primary plot `<svg>` inside a lab container while skipping small UI icons.
 */
export function findPrimaryPlotSvg(container: HTMLElement | null): SVGSVGElement | null {
  if (!container) return null;
  const svgs = Array.from(container.querySelectorAll("svg"));
  let best: SVGSVGElement | null = null;
  let bestScore = 0;

  for (const svg of svgs) {
    const rect = svg.getBoundingClientRect();
    if (rect.width < 160 || rect.height < 100) continue;
    const roleBonus = svg.getAttribute("role") === "img" ? 50000 : 0;
    const area = rect.width * rect.height;
    const score = roleBonus + area;
    if (score > bestScore) {
      bestScore = score;
      best = svg;
    }
  }
  return best;
}

/**
 * Clones an SVG element, resolves all CSS custom properties against the active theme,
 * injects a solid theme-matched background, and appends a subtle attribution footer strip.
 */
export function resolveSvgForStandaloneExport(
  svgEl: SVGSVGElement,
  options: StandaloneSvgOptions = {}
): { svgMarkup: string; width: number; height: number } {
  const attribution = options.attribution ?? DEFAULT_ATTRIBUTION;
  const rootStyle = getComputedStyle(document.documentElement);
  const svgStyle = getComputedStyle(svgEl);

  let vx = 0;
  let vy = 0;
  let vw = 0;
  let vh = 0;

  const viewBoxAttr = svgEl.getAttribute("viewBox");
  if (viewBoxAttr) {
    const parts = viewBoxAttr
      .trim()
      .split(/[\s,]+/)
      .map(Number);
    if (parts.length === 4 && parts.every((n) => Number.isFinite(n))) {
      [vx, vy, vw, vh] = parts;
    }
  }

  if (vw <= 0 || vh <= 0) {
    const rect = svgEl.getBoundingClientRect();
    vw = Math.max(320, Math.round(rect.width || Number(svgEl.getAttribute("width")) || 640));
    vh = Math.max(200, Math.round(rect.height || Number(svgEl.getAttribute("height")) || 360));
  }

  const rawBg = svgStyle.backgroundColor;
  const hasSolidBg =
    rawBg &&
    rawBg !== "transparent" &&
    rawBg !== "rgba(0, 0, 0, 0)" &&
    !rawBg.startsWith("rgba(0, 0, 0, 0)");
  const bgFill = hasSolidBg
    ? rawBg
    : readCssVar("--bg-panel", svgStyle, rootStyle) ?? "#25272c";

  const isLight = isLightBackground(bgFill);
  const dividerColor =
    readCssVar("--border-subtle", svgStyle, rootStyle) ??
    (isLight ? "#d3ca9f" : "#383b43");
  const mutedColor =
    readCssVar("--text-muted", svgStyle, rootStyle) ??
    (isLight ? "#626055" : "#a39f90");
  const monoFallback = "ui-monospace, SFMono-Regular, Menlo, monospace";
  const fontMono =
    resolveCssVarsInString(
      readCssVar("--font-mono", svgStyle, rootStyle) ?? monoFallback,
      svgStyle,
      rootStyle
    ) || monoFallback;

  const stripH = attribution ? 26 : 0;
  const totalH = vh + stripH;

  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");
  clone.setAttribute("viewBox", `${vx} ${vy} ${vw} ${totalH}`);
  clone.setAttribute("width", String(Math.round(vw)));
  clone.setAttribute("height", String(Math.round(totalH)));
  clone.removeAttribute("class");

  const origNodes = [svgEl, ...Array.from(svgEl.querySelectorAll("*"))];
  const cloneNodes = [clone, ...Array.from(clone.querySelectorAll("*"))];

  for (let i = 0; i < cloneNodes.length; i++) {
    const srcNode = origNodes[i];
    const dstNode = cloneNodes[i];
    if (!srcNode || !dstNode) continue;

    const cs = getComputedStyle(srcNode);

    for (const attr of SVG_STYLE_ATTRS) {
      const val = dstNode.getAttribute(attr);
      if (val && val.includes("var(")) {
        const resolved = resolveCssVarsInString(val, cs, rootStyle);
        dstNode.setAttribute(attr, resolved);
      }
    }

    const inlineStyle = dstNode.getAttribute("style");
    if (inlineStyle && inlineStyle.includes("var(")) {
      dstNode.setAttribute(
        "style",
        resolveCssVarsInString(inlineStyle, cs, rootStyle)
      );
    }

    // Ensure resolved monospace font renders cleanly outside browser CSS vars
    if (dstNode.tagName.toLowerCase() === "text") {
      const ff = dstNode.getAttribute("font-family") ?? "";
      if (!ff || ff.includes("var(")) {
        dstNode.setAttribute("font-family", `${fontMono}`);
      }
    }
  }

  // Insert solid theme-matched background rect behind all plot artwork
  const ns = "http://www.w3.org/2000/svg";
  const bgRect = document.createElementNS(ns, "rect");
  bgRect.setAttribute("x", String(vx));
  bgRect.setAttribute("y", String(vy));
  bgRect.setAttribute("width", String(vw));
  bgRect.setAttribute("height", String(totalH));
  bgRect.setAttribute("fill", bgFill);
  clone.insertBefore(bgRect, clone.firstChild);

  if (attribution) {
    const stripY = vy + vh;
    const line = document.createElementNS(ns, "line");
    line.setAttribute("x1", String(vx));
    line.setAttribute("y1", String(stripY));
    line.setAttribute("x2", String(vx + vw));
    line.setAttribute("y2", String(stripY));
    line.setAttribute("stroke", dividerColor);
    line.setAttribute("stroke-width", "1");
    clone.appendChild(line);

    const text = document.createElementNS(ns, "text");
    text.setAttribute("x", String(vx + vw - 10));
    text.setAttribute("y", String(stripY + 17));
    text.setAttribute("text-anchor", "end");
    text.setAttribute("fill", mutedColor);
    text.setAttribute("font-size", "10");
    text.setAttribute("font-family", monoFallback);
    text.textContent = attribution;
    clone.appendChild(text);
  }

  const serializer = new XMLSerializer();
  const svgMarkup = serializer.serializeToString(clone);
  return { svgMarkup, width: vw, height: totalH };
}

export function downloadSvgElement(
  svgEl: SVGSVGElement,
  baseName: string,
  options?: StandaloneSvgOptions
): void {
  const { svgMarkup } = resolveSvgForStandaloneExport(svgEl, options);
  const blob = new Blob([svgMarkup], {
    type: "image/svg+xml;charset=utf-8",
  });
  downloadBlob(blob, sanitizeExportFilename(baseName, "svg"));
}

export async function downloadSvgAsPng(
  svgEl: SVGSVGElement,
  baseName: string,
  scale = 2,
  options?: StandaloneSvgOptions
): Promise<void> {
  const { svgMarkup, width, height } = resolveSvgForStandaloneExport(svgEl, options);
  const blob = new Blob([svgMarkup], {
    type: "image/svg+xml;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);

  try {
    const img = new Image();
    img.decoding = "sync";
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("Failed to rasterize SVG"));
      img.src = url;
    });

    const outW = Math.max(1, Math.round(width * scale));
    const outH = Math.max(1, Math.round(height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas 2D context unavailable");
    ctx.drawImage(img, 0, 0, outW, outH);
    downloadDataUrl(
      canvas.toDataURL("image/png"),
      sanitizeExportFilename(baseName, "png")
    );
  } finally {
    URL.revokeObjectURL(url);
  }
}

/**
 * Composites a raw WebGL data URL with a crisp dark bottom attribution strip
 * matching the always-dark 3D drafting viewport aesthetic.
 */
export async function downloadWebglDataUrlWithAttribution(
  rawDataUrl: string,
  baseName: string,
  attribution = DEFAULT_ATTRIBUTION
): Promise<void> {
  if (!rawDataUrl) return;
  const img = new Image();
  img.decoding = "sync";
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error("Failed to decode WebGL capture"));
    img.src = rawDataUrl;
  });

  const stripH = attribution ? Math.max(28, Math.round(img.height * 0.055)) : 0;
  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height + stripH;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    downloadDataUrl(rawDataUrl, sanitizeExportFilename(baseName, "png"));
    return;
  }

  ctx.drawImage(img, 0, 0);

  if (attribution && stripH > 0) {
    ctx.fillStyle = "#1E1F22";
    ctx.fillRect(0, img.height, img.width, stripH);
    ctx.fillStyle = "#383B43";
    ctx.fillRect(0, img.height, img.width, 1);
    const fontSize = Math.max(11, Math.round(stripH * 0.44));
    ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    ctx.fillStyle = "#A39F90";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(
      attribution,
      img.width - Math.round(stripH * 0.45),
      img.height + stripH / 2
    );
  }

  downloadDataUrl(
    canvas.toDataURL("image/png"),
    sanitizeExportFilename(baseName, "png")
  );
}
