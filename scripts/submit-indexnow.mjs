#!/usr/bin/env node
/**
 * Submits all canonical Wanna Math URLs from /sitemap.xml to IndexNow
 * (instant indexing for Bing, ChatGPT Search, Copilot, DuckDuckGo, and Yandex).
 *
 * Usage:
 *   node scripts/submit-indexnow.mjs --dry-run
 *   node scripts/submit-indexnow.mjs
 */

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://wannamath.app").replace(/\/+$/, "");
const INDEXNOW_KEY = "wannamath-indexnow-b7e4c9a2f1d84e60";
const KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
const DRY_RUN = process.argv.includes("--dry-run");

async function main() {
  const sitemapUrl = `${SITE_URL}/sitemap.xml`;
  console.log(`Fetching sitemap: ${sitemapUrl}`);
  const res = await fetch(sitemapUrl);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${sitemapUrl}: HTTP ${res.status}`);
  }
  const xml = await res.text();
  const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) =>
    m[1].trim()
  );

  if (urls.length === 0) {
    throw new Error("No <loc> URLs found in sitemap.xml");
  }

  const host = new URL(SITE_URL).host;
  const payload = {
    host,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  };

  console.log(`Collected ${urls.length} URLs for host ${host}.`);
  if (DRY_RUN) {
    console.log("Dry run complete. Sample URLs:", urls.slice(0, 5));
    return;
  }

  const submitRes = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  console.log(`IndexNow response: HTTP ${submitRes.status} ${submitRes.statusText}`);
  if (!submitRes.ok) {
    const body = await submitRes.text();
    throw new Error(`IndexNow submission failed: ${body}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
