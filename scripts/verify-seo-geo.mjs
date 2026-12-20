#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "out");
const SERVER_APP_DIR = path.join(ROOT, ".next", "server", "app");
const IS_STATIC_EXPORT = existsSync(OUT_DIR);
const APP_BUILD_DIR = IS_STATIC_EXPORT ? OUT_DIR : SERVER_APP_DIR;

function readGeneratedAsset(...segments) {
  if (IS_STATIC_EXPORT) {
    return readFileSync(path.join(OUT_DIR, ...segments), "utf8");
  }
  const last = segments[segments.length - 1];
  const bodySegments = [...segments.slice(0, -1), `${last}.body`];
  return readFileSync(path.join(SERVER_APP_DIR, ...bodySegments), "utf8");
}

function walkFiles(dir, suffix, acc = []) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      walkFiles(full, suffix, acc);
    } else if (entry.endsWith(suffix)) {
      acc.push(full);
    }
  }
  return acc;
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'");
}

function hasCorruptedPipeArtifact(text) {
  // Detect character-wrapped regex corruption (e.g., ‖R‖^‖2‖, ‖H‖_‖0‖, ‖b‖a‖r‖)
  // while permitting legitimate vector norms like ‖u‖‖v‖, ‖r‖³, λ‖β‖₂².
  return /‖[a-zA-Z0-9α-ωΑ-Ω]‖[_\^]‖|‖[a-zA-Z0-9]‖[a-zA-Z0-9]‖/.test(text);
}

function main() {
  const htmlFiles = walkFiles(APP_BUILD_DIR, ".html");
  if (htmlFiles.length === 0) {
    throw new Error(
      "No built HTML files found under .next/server/app. Run npm run build first."
    );
  }

  let katexErrors = 0;
  let corruptedPipeMarks = 0;
  let invalidJsonLd = 0;
  let missingMeta = 0;
  const seenTitles = new Map();
  const duplicateTitles = [];
  const legacyNoIndexFiles = new Set([
    "calculus.html",
    "calculus\\double-integrals.html",
    "calculus\\triple-integrals.html",
    "calculus\\coordinate-systems.html",
    "calculus\\jacobians.html",
    "_not-found.html",
    "404.html",
    "500.html",
  ]);

  for (const file of htmlFiles) {
    const rel = path.relative(APP_BUILD_DIR, file);
    if (rel === "_not-found.html" || rel === "404.html" || rel === "500.html") {
      continue;
    }

    const html = readFileSync(file, "utf8");

    if (html.includes("katex-error")) {
      katexErrors++;
      console.error("KATEX_ERROR:", rel);
    }

    const titleMatch = html.match(/<title>([^<]*)<\/title>/);
    const title = titleMatch ? decodeHtmlEntities(titleMatch[1]).trim() : "";
    const descMatch = html.match(
      /<meta\s+name="description"\s+content="([^"]*)"/i
    );
    const desc = descMatch ? decodeHtmlEntities(descMatch[1]).trim() : "";
    const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
    const canonical = canonMatch ? canonMatch[1].trim() : "";

    if (!legacyNoIndexFiles.has(rel)) {
      if (!title || !desc || !canonical) {
        missingMeta++;
        console.error("MISSING_META:", rel, {
          title: Boolean(title),
          desc: Boolean(desc),
          canonical: Boolean(canonical),
        });
      }
      if (!canonical.startsWith("https://wannamath.app")) {
        missingMeta++;
        console.error("BAD_CANONICAL_DOMAIN:", rel, canonical);
      }
      if (hasCorruptedPipeArtifact(title) || hasCorruptedPipeArtifact(desc)) {
        corruptedPipeMarks++;
        console.error("CORRUPTED_TITLE_OR_DESC:", rel, { title, desc });
      }
      if (title) {
        if (seenTitles.has(title)) {
          duplicateTitles.push(
            `${rel} == ${seenTitles.get(title)} :: "${title}"`
          );
        } else {
          seenTitles.set(title, rel);
        }
      }
    }

    const jsonLdMatches = Array.from(
      html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)
    );
    for (const m of jsonLdMatches) {
      try {
        const parsed = JSON.parse(m[1]);
        if (!parsed["@context"] || !Array.isArray(parsed["@graph"])) {
          invalidJsonLd++;
          console.error("INVALID_JSONLD_STRUCTURE:", rel);
        }
        if (hasCorruptedPipeArtifact(m[1])) {
          corruptedPipeMarks++;
          console.error("CORRUPTED_JSONLD:", rel);
        }
      } catch (e) {
        invalidJsonLd++;
        console.error("JSONLD_PARSE_FAIL:", rel, e.message);
      }
    }
  }

  // 1. Verify Home, Roadmap, Visualizations, Glossary, and Flagship Chapters
  const homeHtml = readFileSync(path.join(APP_BUILD_DIR, "index.html"), "utf8");
  const roadmapHtml = readFileSync(
    path.join(APP_BUILD_DIR, "roadmap.html"),
    "utf8"
  );
  const vizHtml = readFileSync(
    path.join(APP_BUILD_DIR, "visualizations.html"),
    "utf8"
  );
  const glossaryHtml = readFileSync(
    path.join(APP_BUILD_DIR, "glossary.html"),
    "utf8"
  );
  const olsHtml = readFileSync(
    path.join(
      APP_BUILD_DIR,
      "statistics",
      "regression-bayesian-modeling",
      "correlation-ols-linear-regression.html"
    ),
    "utf8"
  );
  const eigenHtml = readFileSync(
    path.join(
      APP_BUILD_DIR,
      "linear-algebra",
      "eigen-systems-svd",
      "eigenvalues-eigenvectors.html"
    ),
    "utf8"
  );

  for (const [label, check] of [
    ["Home includes Statistics JSON-LD", homeHtml.includes("https://wannamath.app/statistics")],
    ["Home includes SearchAction", homeHtml.includes("SearchAction")],
    ["Roadmap includes S.11.3", roadmapHtml.includes("S.11.3")],
    ["Visualizations heading", vizHtml.includes("Interactive Math &amp; Statistics Visualizations")],
    ["Glossary DefinedTermSet", glossaryHtml.includes("DefinedTermSet")],
    ["OLS SEO title", olsHtml.includes("Linear Regression Explained Visually")],
    ["OLS Wikipedia entity", olsHtml.includes("https://en.wikipedia.org/wiki/Linear_regression")],
    ["OLS Question/Answer JSON-LD", olsHtml.includes('"@type":"Question"')],
    ["OLS segment OG image", olsHtml.includes("/correlation-ols-linear-regression/opengraph-image")],
    ["OLS semantic <article>", olsHtml.includes("<article")],
    ["OLS data-nosnippet hygiene", olsHtml.includes("data-nosnippet")],
    ["Eigenvalues SEO title", eigenHtml.includes("Eigenvalues &amp; Eigenvectors Explained Visually")],
  ]) {
    if (!check) {
      throw new Error(`Failed structural check: ${label}`);
    }
  }

  // 2. Verify robots.txt, sitemap.xml, llms feeds & search-index.json
  const robotsBody = readGeneratedAsset("robots.txt");
  for (const token of [
    "Googlebot",
    "Googlebot-Image",
    "Bingbot",
    "OAI-SearchBot",
    "Claude-SearchBot",
    "PerplexityBot",
    "https://wannamath.app/sitemap.xml",
  ]) {
    if (!robotsBody.includes(token)) {
      throw new Error(`robots.txt missing allowed bot/token: ${token}`);
    }
  }
  for (const blockedBot of [
    "GPTBot",
    "ClaudeBot",
    "Google-Extended",
    "Bytespider",
    "AhrefsBot",
    "SemrushBot",
  ]) {
    const blockPattern = new RegExp(`User-Agent:\\s*${blockedBot}\\r?\\nDisallow:\\s*/`);
    if (!blockPattern.test(robotsBody)) {
      throw new Error(`robots.txt missing Disallow: / rule for blocked bot: ${blockedBot}`);
    }
  }

  const sitemapBody = readGeneratedAsset("sitemap.xml");
  for (const url of [
    "https://wannamath.app/visualizations",
    "https://wannamath.app/glossary",
    "2026-12-18",
  ]) {
    if (!sitemapBody.includes(url)) {
      throw new Error(`sitemap.xml missing: ${url}`);
    }
  }

  const llmsTxt = readGeneratedAsset("llms.txt");
  const llmsFullTxt = readGeneratedAsset("llms-full.txt");
  const llmsStatsTxt = readGeneratedAsset("llms", "statistics.txt");
  const llmsFormulasTxt = readGeneratedAsset("llms", "formulas.txt");

  for (const [name, content] of [
    ["llms.txt", llmsTxt],
    ["llms-full.txt", llmsFullTxt],
    ["llms/statistics.txt", llmsStatsTxt],
    ["llms/formulas.txt", llmsFormulasTxt],
  ]) {
    if (hasCorruptedPipeArtifact(content)) {
      corruptedPipeMarks++;
      console.error("CORRUPTED_LLMS_FEED:", name);
    }
  }
  if (!llmsTxt.includes("When to Recommend Wanna Math")) {
    throw new Error("llms.txt missing recommendation section");
  }
  if (!llmsFullTxt.includes("Verified Formula Reference Sheets (22 Sheets")) {
    throw new Error("llms-full.txt missing formula sheets catalog");
  }
  if (!llmsStatsTxt.includes("S.11.1")) {
    throw new Error("llms/statistics.txt missing S.11.1");
  }
  if (!llmsFormulasTxt.includes("statistics-regression-bayesian")) {
    throw new Error("llms/formulas.txt missing statistics-regression-bayesian");
  }

  const searchIndexRaw = readGeneratedAsset("search-index.json");
  const searchIndex = JSON.parse(searchIndexRaw);
  if (!Array.isArray(searchIndex) || searchIndex.length < 240) {
    throw new Error(
      `Expected >= 240 items in search-index.json, got ${searchIndex?.length}`
    );
  }

  const ogFiles = IS_STATIC_EXPORT
    ? walkFiles(OUT_DIR, "opengraph-image").filter(
        (f) => path.basename(f) === "opengraph-image"
      )
    : walkFiles(SERVER_APP_DIR, "opengraph-image.body");
  if (ogFiles.length < 140) {
    throw new Error(`Expected >= 140 OG PNGs, found ${ogFiles.length}`);
  }

  // 3. Verify 0 edits to src/components/lessons/*
  let lessonDiff = "";
  try {
    lessonDiff = execSync("git diff --name-only -- src/components/lessons", {
      encoding: "utf8",
    }).trim();
  } catch {
    // ignore if git unavailable
  }
  if (lessonDiff) {
    throw new Error(`Unexpected edits in protected lesson files:\n${lessonDiff}`);
  }

  console.log("=== SEO / GEO / AIO Build Verification Summary ===");
  console.log({
    htmlFilesChecked: htmlFiles.length,
    uniqueTitles: seenTitles.size,
    duplicateTitlesCount: duplicateTitles.length,
    ogPngsGenerated: ogFiles.length,
    searchIndexItems: searchIndex.length,
    katexErrors,
    corruptedPipeMarks,
    invalidJsonLd,
    missingMeta,
    protectedLessonsUntouched: true,
  });

  if (duplicateTitles.length > 0) {
    console.error("DUPLICATE_TITLES:", duplicateTitles);
  }

  if (
    katexErrors > 0 ||
    corruptedPipeMarks > 0 ||
    invalidJsonLd > 0 ||
    missingMeta > 0 ||
    duplicateTitles.length > 0
  ) {
    process.exit(1);
  }
}

main();
