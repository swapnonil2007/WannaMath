import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/siteConfig";

export const dynamic = "force-static";

/** Search engines and live AI-search assistants (essential for discovery & citations). */
const ALLOWED_SEARCH_AND_AI_SEARCH_BOTS = [
  "Googlebot",
  "Googlebot-Image",
  "Bingbot",
  "Applebot",
  "DuckDuckBot",
  "DuckAssistBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
];

/** AI training scrapers and parasitic/SEO bulk crawlers (blocked to save crawl & CDN budget). */
const BLOCKED_TRAINING_AND_SCRAPER_BOTS = [
  // AI training scrapers
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "FacebookBot",
  "cohere-ai",
  "Diffbot",
  "Omgilibot",
  "Omgili",
  "YouBot",
  "AI2Bot",
  "iaskspider",
  // Parasitic / SEO / bulk scrapers
  "Bytespider",
  "Amazonbot",
  "AhrefsBot",
  "SemrushBot",
  "MJ12bot",
  "DotBot",
  "DataForSeoBot",
  "PetalBot",
  "BLEXBot",
  "Scrapy",
  "YandexBot",
  "Baiduspider",
  "Sogou",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      ...ALLOWED_SEARCH_AND_AI_SEARCH_BOTS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: ["/api/"],
      })),
      ...BLOCKED_TRAINING_AND_SCRAPER_BOTS.map((userAgent) => ({
        userAgent,
        disallow: "/",
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
