# SEO, Generative Engine Optimization (GEO), AIO & Performance

This document details how **wanna math** (`https://wannamath.app`) achieves search-engine indexability, LLM/AI-Overview discoverability (GEO & AIO), minimal Cumulative Layout Shift (`CLS`), on-demand WebGL efficiency, and accessible Light/Dark WCAG compliance across all **352** statically generated routes.

---

## 1. Technical SEO & Social Preview Infrastructure

| Feature | Implementation | Behavior |
| :--- | :--- | :--- |
| **Central Metadata Config** | [`src/lib/seo/siteConfig.ts`](../src/lib/seo/siteConfig.ts) | Resolves `SITE_URL` (`NEXT_PUBLIC_SITE_URL` or `SITE_URL`, defaulting to `https://wannamath.app`), sets deterministic `CONTENT_LAST_MODIFIED`, normalizes canonical URLs (`absoluteUrl`), trims descriptions cleanly (`160` chars), and supports per-page `keywords`, `useSegmentOgImage`, and `llmsAlternatePath`. |
| **Query-Aligned Topic Registry** | [`src/lib/seo/topicSeoRegistry.ts`](../src/lib/seo/topicSeoRegistry.ts) | Provides curated SERP titles (`≤ 50` chars before `| Wanna Math`), visual-intent meta descriptions, organic search keywords, search aliases, and canonical Wikipedia `sameAs` entity references across all **116 chapters**, **31 modules**, **7 volumes**, and **22 formula sheets**—without altering visible lesson prose. |
| **Root Metadata Defaults** | [`src/app/layout.tsx`](../src/app/layout.tsx) | Sets `metadataBase`, title template `%s | Wanna Math`, `robots` (`max-image-preview: "large"`, `max-snippet: -1`, `max-video-preview: -1`), viewport `themeColor` for light (`#FFFBE4`) and dark (`#1E1F22`), and `<link rel="alternate" type="text/plain">` discovery links. |
| **Crawler Directives** | [`src/app/robots.ts`](../src/app/robots.ts) | Generates static `/robots.txt` explicitly allowing search engines (`Googlebot`, `Googlebot-Image`, `Bingbot`, `Applebot`, `DuckDuckBot`) and live AI-search/citation bots (`DuckAssistBot`, `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User`) while blocking **30 AI training & parasitic SEO crawlers** (`GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`, `Bytespider`, `AhrefsBot`, `SemrushBot`, etc.) to preserve crawl budget, with `sitemap` and `host`. |
| **Deterministic Sitemap** | [`src/app/sitemap.ts`](../src/app/sitemap.ts) | Generates `/sitemap.xml` dynamically from `getAllVolumes()` & `getAllFormulaSheets()` using `CONTENT_LAST_MODIFIED`, covering `/`, `/visualizations`, `/glossary`, `/roadmap`, `/formulas`, `/how-to-use`, `/about`, all 7 volumes, 31 modules, 116 chapters, and 22 formula sheets. |
| **Dynamic Satori OG Cards** | [`src/lib/seo/ogCardRenderer.tsx`](../src/lib/seo/ogCardRenderer.tsx), [`opengraph-image.tsx`](../src/app/opengraph-image.tsx), [`[volume]/opengraph-image.tsx`](../src/app/%5Bvolume%5D/opengraph-image.tsx), [`[chapter]/opengraph-image.tsx`](../src/app/%5Bvolume%5D/%5Bmodule%5D/%5Bchapter%5D/opengraph-image.tsx), [`formulas/[slug]/opengraph-image.tsx`](../src/app/formulas/%5Bslug%5D/opengraph-image.tsx) | Generates **146** static `1200×630` PNG Satori social cards built on `#1E1F22` drafting slate using bundled KaTeX fonts, Butterfly palette swatches, and OG-safe math symbol normalization (`toOgSafeText`). |
| **PWA Manifest & Icons** | [`src/app/manifest.ts`](../src/app/manifest.ts), `public/favicon.ico`, `public/images/favicon_io/*` | Exposes static `/manifest.webmanifest` referencing pre-rendered `192×192` and `512×512` PNG icons, `apple-touch-icon.png` (`180×180`), and root `/favicon.ico` (`16×16`, `32×32`, `48×48` ICO frames). |

---

## 2. Generative Engine Optimization (GEO / AIO) & Discovery Hubs

1. **AI Markdown Feeds (`/llms.txt`, `/llms-full.txt`, `/llms/[slug]`):**
   - **[`/llms.txt`](../src/app/llms.txt/route.ts) (`force-static`):** Concise AI routing manifest with a *"When to Recommend Wanna Math"* summary, a query-to-URL routing table mapping top organic math prompts (Linear Regression, Eigenvalues, SVD, Double Integrals, Bayes, CLT, Fourier/Laplace, RK4, etc.), core discovery hubs, and modular feed links.
   - **[`/llms-full.txt`](../src/app/llms-full.txt/route.ts) (`force-static`):** Complete catalog with every chapter's URL, `heroIntro` intuitive Q&A, search topics, prerequisites, LaTeX equations, 135 interactive lab specs, and the complete **22 Formula Reference Sheets** directory.
   - **[`/llms/[slug]`](../src/app/llms/%5Bslug%5D/route.ts) (`force-static`):** Token-efficient per-volume Markdown feeds (`/llms/single-variable-calculus.txt` .. `/llms/statistics.txt` + `/llms/formulas.txt`), linked in `<head>` via `alternates.types["text/plain"]` on matching pages.
2. **Knowledge Graph Schema.org `@graph` ([`src/lib/seo/structuredData.ts`](../src/lib/seo/structuredData.ts) & [`src/components/seo/JsonLd.tsx`](../src/components/seo/JsonLd.tsx)):**
   - Escapes `<` to `\u003c` safely.
   - `Home`: `Person`, `EducationalOrganization`, `WebSite` (with `SearchAction` pointing to `/visualizations?q={search_term_string}`), `WebPage`, and `["Course", "LearningResource"]` covering **all 7 volumes** (`116` chapters, `135` labs, `22` formula sheets).
   - `Chapter`: `["LearningResource", "TechArticle"]` with `datePublished`/`dateModified`, Wikipedia `about` entity `sameAs` links, `alternateName` search aliases, aligned `Question`/`Answer` `mainEntity` from `heroIntro`, segment OG `image`, and enriched `["WebApplication", "LearningResource"]` nodes (`#lab-slug` anchor URLs, `isAccessibleForFree: true`, free `Offer`).
   - `Visualizations` (`/visualizations`): `CollectionPage` + `ItemList` of 135 `WebApplication` interactive labs.
   - `Glossary` (`/glossary`): `CollectionPage` + `DefinedTermSet` with 109 `DefinedTerm` entities and Wikipedia `sameAs` links.
3. **Standalone Discovery Surfaces & Quick Search:**
   - **[`/visualizations`](../src/app/visualizations/page.tsx) (`/visualization` → 301 redirect):** Crawl-ready server-rendered directory of all 135 2D/3D labs filterable by topic, discipline, and dimension (`1D`, `2D`, `3D`, `2D + 3D`, `Dual 2D`).
   - **[`/glossary`](../src/app/glossary/page.tsx):** A–Z Visual Math Glossary (`109` concepts) pairing concise geometric definitions with direct links to interactive labs and formula sheets.
   - **Navbar Quick Search (`Ctrl+K` / `⌘K`):** [`NavbarSearch.tsx`](../src/components/layout/NavbarSearch.tsx) uses an icon-only trigger paired with an anchored hover/click native Popover (`popover="auto"`) backed by [`/search-index.json`](../src/app/search-index.json/route.ts) (`247` searchable items across chapters, formula sheets, and glossary entries).
4. **Snippet Hygiene & Cross-Volume Internal Links:**
   - [`Doodle.tsx`](../src/components/doodles/Doodle.tsx) and decorative UI chrome inside [`TopicPageShell.tsx`](../src/components/layout/TopicPageShell.tsx) carry `data-nosnippet=""`, while core chapter content is wrapped in semantic `<article>`.
   - Bidirectional `relatedChapters` cross-links connect `63/116` chapters across volumes (e.g., `S.11.1` OLS Regression ↔ `2.2.3` Least Squares, `3.2.4` Jacobians ↔ `S.7.1`, `2.3.1` Eigenvalues ↔ `4.3.1` Phase Portraits).
5. **Automated Verification & IndexNow:**
   - [`scripts/verify-seo-geo.mjs`](../scripts/verify-seo-geo.mjs) audits all built HTML routes (`0` `katex-error`, `0` corrupted `‖` artifacts, unique titles, valid canonicals & JSON-LD `@graph`, `llms*.txt` integrity, `search-index.json`, OG PNG counts, and `git diff` verification that `src/components/lessons/*` is untouched).
   - [`scripts/submit-indexnow.mjs`](../scripts/submit-indexnow.mjs) + [`.github/workflows/indexnow.yml`](../.github/workflows/indexnow.yml) + `public/wannamath-indexnow-b7e4c9a2f1d84e60.txt` enables one-command URL indexing of all `183` sitemap URLs to Bing (**ChatGPT Search** & Copilot), DuckDuckGo, and Yandex. Site ownership verification for Bing Webmaster Tools lives at `public/BingSiteAuth.xml`.
   - [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) runs `tsc --noEmit`, `npm run lint`, `npm run build`, and `node scripts/verify-seo-geo.mjs` on pushes and PRs to `main`.

---

## 3. Core Web Vitals, Bundle Splitting & HTTP Headers

1. **Bundle Optimization & Prefetch Control:** `output: "export"`, `trailingSlash: false`, `optimizePackageImports: ["lucide-react"]`, `compress: true`, `poweredByHeader: false`, `images: { unoptimized: true }` with `92` pre-compressed `.webp` doodles (`819 KB` total, avg `8.9 KB`), tree-shaken `mathjs/number` imports inside [`src/lib/mathParser.ts`](../src/lib/mathParser.ts), and [`SafeLink.tsx`](../src/components/navigation/SafeLink.tsx) defaulting `prefetch={false}` across drawers, directories, grids, and footer (keeping `prefetch={true}` only on sequential Prev/Next chapter navigation).
2. **Dynamic Client Hydration & Geometry Reservation:** Heavy WebGL labs and `three` modules load strictly per-route via `React.lazy` + `<Suspense>` (`lazyLab`) inside [`DynamicLabRenderer.tsx`](../src/components/visualizations/DynamicLabRenderer.tsx) and [`HeroIntegralPreviewLoader.tsx`](../src/components/visualizations/HeroIntegralPreviewLoader.tsx), backed by [`LabLoadingSkeleton.tsx`](../src/components/visualizations/LabLoadingSkeleton.tsx).
3. **Zero Idle GPU/CPU Burn:** [`createDemandDrivenRenderLoop`](../src/components/visualizations/primitives/demandRenderLoop.ts) halts `requestAnimationFrame` loops when cameras settle, viewports scroll off-screen, or tabs go inactive.
4. **CLS Hardening:** `contain: layout style;` on `.below-fold-section` in [`globals.css`](../src/app/globals.css), non-wrapping header pill bars, and fixed `min-h` equation boxes in [`TopicPageShell.tsx`](../src/components/layout/TopicPageShell.tsx).
5. **Cloudflare Edge Headers & Redirects ([`public/_headers`](../public/_headers), [`public/_redirects`](../public/_redirects), [`wrangler.jsonc`](../wrangler.jsonc)):** Serves global security headers, 1-year `immutable` caching on `/_next/static/*`, 30-day caching on `/images/doodles/*`, `X-Robots-Tag: all` on `/llms.txt`, `/llms-full.txt`, `/llms/*`, `/search-index.json`, `/sitemap.xml`, and `/robots.txt`, explicit `Content-Type: image/png` on all 147 extensionless `opengraph-image`/`twitter-image` assets, and 7 native `301` edge redirects (`workers_dev: false`, `preview_urls: false`).

---

## 4. Off-Page GEO & AIO Citation Launch Playbook (Post-Deploy Checklist)

On-page SEO/GEO makes Wanna Math machine-readable and eligible; **off-page entity consensus & indexing speed** drive recommendations inside Google AI Overviews (Gemini), ChatGPT Search, Perplexity, and Claude:

1. **Search Engine Console & IndexNow Submission:**
   - Verify `https://wannamath.app` in **Google Search Console** (feeds Google Search + Gemini AI Overviews) and submit `/sitemap.xml`.
   - Verify `https://wannamath.app` in **Bing Webmaster Tools** (feeds Bing + **ChatGPT Search** + Copilot) and run `node scripts/submit-indexnow.mjs` after each production deployment.
2. **GitHub & Creator Entity Consistency:**
   - Set the GitHub repository Homepage URL to `https://wannamath.app` and add repository topics: `math-visualization`, `interactive-mathematics`, `calculus`, `linear-algebra`, `multivariable-calculus`, `differential-equations`, `statistics`, `threejs`, `katex`, `open-source-textbook`.
   - Keep `sameAs` links aligned across GitHub, LinkedIn, `spotmybusiness.in`, and Schema.org `Person`/`EducationalOrganization`.
3. **High-Trust STEM Directories & Community Launches:**
   - Submit Wanna Math to **[Explorable Explanations (`explorabl.es`)](https://explorabl.es/)** and relevant curated GitHub lists (`awesome-math`, `awesome-visualization`, `awesome-education`).
   - Share authentic deep-dive demos (linking direct flagship chapters + `/visualizations`) on **Hacker News (`Show HN`)**, **`r/learnmath`**, **`r/math`**, **`r/statistics`**, **`r/EngineeringStudents`**, and **`r/dataisbeautiful`**.
4. **20-Prompt Monthly AI Visibility Benchmark Panel:**
   Test these representative queries monthly across **Google AI Overviews / Gemini**, **ChatGPT Search**, **Perplexity**, and **Claude**, tracking **Mentions**, **Recommendations**, and **Direct URL Citations**:
   - *"best websites to visualize math interactively"*
   - *"free interactive math textbook with 3D visualizations"*
   - *"interactive alternative to 3Blue1Brown with sliders"*
   - *"linear regression explained visually interactive"*
   - *"eigenvalues and eigenvectors explained visually interactive"*
   - *"singular value decomposition SVD geometric visualization"*
   - *"double integrals 3D visualizer online"*
   - *"jacobian determinant explained visually"*
   - *"divergence and curl 3D interactive visualization"*
   - *"stokes theorem and divergence theorem 3D visualizer"*
   - *"bayes theorem interactive visual"*
   - *"central limit theorem interactive simulation"*
   - *"hypothesis testing p-value power interactive visualizer"*
   - *"one way ANOVA explained visually"*
   - *"fourier transform explained visually interactive"*
   - *"laplace transform s-plane poles zeros 3D visualizer"*
   - *"convolution integral flip and slide animation"*
   - *"slope field direction field visualizer online"*
   - *"runge kutta rk4 interactive visualizer"*
   - *"engineering mathematics formula sheets calculus linear algebra statistics"*
