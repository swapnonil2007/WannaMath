# Architecture Overview — wanna math (`WannaMath` v2.0)

This document explains how **wanna math** (`v2.0`) organizes its **7-Volume (6 Core Engineering Math + Statistics Volume S), 31-Module, 116-Chapter, 135-Lab, 22-Formula-Sheet** interactive textbook using Next.js 15 App Router with pure static export (`output: "export"` → `./out`) hosted on **Cloudflare Workers Static Assets**, a central TypeScript curriculum registry, shared 2D/3D mathematical primitives, and on-demand WebGL rendering.

---

## 1. 4-Tier Pedagogical Taxonomy & Routing

The platform mirrors an academic engineering mathematics and statistics textbook along a strict 4-tier hierarchy:

```text
Volume (7)  ──▶  Module (31)  ──▶  Chapter (116)  ──▶  Interactive Laboratory (135)
```

| Tier | Route Pattern | Page Implementation | Data Source |
| :--- | :--- | :--- | :--- |
| **Root Overview** | `/` | [`src/app/page.tsx`](../src/app/page.tsx) | `getAllVolumes()`, `getStatisticsVolume()`, `getAllFormulaSheets()` |
| **Visualizations Atlas** | `/visualizations` | [`src/app/visualizations/page.tsx`](../src/app/visualizations/page.tsx) | `getAllResolvedChapters()` (135 labs) |
| **Visual Math Glossary** | `/glossary` | [`src/app/glossary/page.tsx`](../src/app/glossary/page.tsx) | `src/lib/seo/glossaryData.ts` (109 terms) |
| **Formula Sheets Library** | `/formulas`, `/formulas/[slug]` | [`src/app/formulas/page.tsx`](../src/app/formulas/page.tsx), [`[slug]/page.tsx`](../src/app/formulas/%5Bslug%5D/page.tsx) | `getAllFormulaSheets()` (22 verified sheets) |
| **Master Syllabus** | `/roadmap` | [`src/app/roadmap/page.tsx`](../src/app/roadmap/page.tsx) | `getAllVolumes()` |
| **How to Use Guide** | `/how-to-use` | [`src/app/how-to-use/page.tsx`](../src/app/how-to-use/page.tsx) | Static guide + `HowToUseInteractiveDemo` |
| **About & Creator** | `/about` | [`src/app/about/page.tsx`](../src/app/about/page.tsx) | Static mission & creator profile |
| **Tier 1: Volume** | `/[volume]` | [`src/app/[volume]/page.tsx`](../src/app/%5Bvolume%5D/page.tsx) | `getVolumeBySlug()` |
| **Tier 2: Module** | `/[volume]/[module]` | [`src/app/[volume]/[module]/page.tsx`](../src/app/%5Bvolume%5D/%5Bmodule%5D/page.tsx) | `getModuleBySlugs()` |
| **Tier 3 & 4: Chapter & Labs** | `/[volume]/[module]/[chapter]` | [`src/app/[volume]/[module]/[chapter]/page.tsx`](../src/app/%5Bvolume%5D/%5Bmodule%5D/%5Bchapter%5D/page.tsx) | `getChapterBySlugs()`, `DynamicLabRenderer`, `Vol1..VolSWrittenLessons` |
| **GEO / Search / Metadata** | `/llms.txt`, `/llms-full.txt`, `/llms/[slug]`, `/search-index.json`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | Route handlers (`force-static`) & metadata files | `src/registry/index.ts`, `src/lib/formulas/`, `src/lib/seo/` |

Every route is statically pre-rendered at build time via `generateStaticParams` (`352` total static routes: `189` HTML pages, `146` dynamic Satori OG PNGs + `twitter-image`, and `17` XML/JSON/Markdown/Manifest routes) and served as static assets from `./out`.

---

## 2. System Data Flow

```mermaid
flowchart TD
    R["Curriculum Registry (src/registry/vol1..vol6 + vol-statistics)"] --> IDX["Registry Helpers (src/registry/index.ts)"]
    IDX --> NAV["Navbar (Engineering Math + Statistics Drawers + NavbarSearch)"]
    IDX --> PAGES["Static App Router Pages (/ , /visualizations , /glossary , /formulas , /roadmap , /[volume]/[module]/[chapter])"]
    IDX --> SEO["SEO & GEO Generators (sitemap.ts , robots.ts , llms*.txt , search-index.json , structuredData.ts)"]
    PAGES --> SHELL["TopicPageShell (Unified Prereq/Cross-Vol Strip + heroIntro + 4-Step Rhythm)"]
    SHELL --> LESSONS["Pure Server-Component Lessons (Vol1..VolS + VectorIntegralTheoremsLessons)"]
    SHELL --> DYN["DynamicLabRenderer (React.lazy + Suspense + LabLoadingSkeleton)"]
    DYN --> LABS["135 Interactive 2D/3D Labs"]
    LABS --> PRIM["Shared Primitives (ThreeOrbitViewport , SvgCoordinatePlane2D , quadrature , mathParser)"]
    PRIM --> LOOP["Demand-Driven WebGL Loop (demandRenderLoop.ts)"]
    PAGES --> CF["Cloudflare Workers Static Assets (out/ + _headers + _redirects)"]
```

---

## 3. Typed Curriculum Registry (`src/registry/`)

All syllabus structure, navigation drawers, prerequisite badges, cross-volume links, equations, SEO feeds, and lab mappings derive from [`src/registry/types.ts`](../src/registry/types.ts) and [`src/registry/index.ts`](../src/registry/index.ts):

- **Volume Manifests:**
  - `src/registry/vol1-single-variable.ts` — Volume I (`single-variable-calculus`, 17 chapters, 17 labs)
  - `src/registry/vol2-linear-algebra.ts` — Volume II (`linear-algebra`, 12 chapters, 12 labs)
  - `src/registry/vol3-multivariable.ts` — Volume III (`multivariable-calculus`, 26 chapters, 42 labs)
  - `src/registry/vol4-differential-equations.ts` — Volume IV (`differential-equations`, 13 chapters, 13 labs)
  - `src/registry/vol5-transforms-complex.ts` — Volume V (`transforms-complex-analysis`, 10 chapters, 11 labs)
  - `src/registry/vol6-probability-numerical.ts` — Volume VI (`probability-numerical-methods`, 7 chapters, 9 labs)
  - `src/registry/vol-statistics.ts` — Statistics Volume S (`statistics`, 11 modules, 31 chapters, 31 labs)
- **Key `ChapterMetadata` Fields:**
  - `id`, `slug`, `title`, `subtitle`, `status`, `estimatedMinutes`, `prerequisites`, `relatedChapters`, `keyEquationsLatex`, `heroIntro` (`questionToAsk` + `briefExplanation`), `heroActionLinks`, `pedagogicalRhythm`, optional `subParent` grouping (used for *Mean Value Theorems* `1.2.5a–c`, *Differential Equations* `3.1.9–3.1.11`, and *Vector Integral Theorems* `3.3.7a–b`), and `labs[]`.
- **Exported Helpers (`src/registry/index.ts`):**
  - `getAllVolumes()`, `getTextbookVolumes()`, `getStatisticsVolume()`, `getTocVolumes()`, `getStatisticsTocVolume()`, `getVolumeBySlug()`, `getModuleBySlugs()`, `getChapterRoute()`, `getAllResolvedChapters()`, `getChapterBySlugs()`, `getChapterById()`, `getAdjacentChapters()`, `getPrerequisiteChapters()`, and `getRelatedChapters()`.
- **v1.0 Compatibility Layer:** `src/registry/curriculum.ts` exports `SEMANTIC_MATH_PALETTE` and legacy topic helpers retained cleanly for the palette strip and `/calculus/*` static fallbacks.

---

## 4. Layout, Navigation & Pedagogical Chapter Shell

1. **Root Shell ([`src/app/layout.tsx`](../src/app/layout.tsx)):**
   - Loads `Newsreader` (`--font-serif`), `IBM_Plex_Sans` (`--font-sans`), and `JetBrains_Mono` (`--font-mono`) via `next/font/google` with `display: "swap"`.
   - Injects `<meta name="color-scheme" content="light dark" />` plus an inline pre-paint script synchronizing `localStorage.getItem("color-scheme")` so Light or Dark mode applies with zero flash.
   - Wraps pages with `<Navbar tocVolumes={tocVolumes} statisticsVolume={statisticsVolume} />`, `<main className="flex-1">`, and `<Footer />` (zero Vercel analytics/speed-insights scripts; Cloudflare Web Analytics handles RUM).
2. **Global Header, Dual Drawers & Quick Search ([`Navbar.tsx`](../src/components/layout/Navbar.tsx), [`TextbookSidebar.tsx`](../src/components/layout/TextbookSidebar.tsx), [`StatisticsSidebar.tsx`](../src/components/layout/StatisticsSidebar.tsx), [`NavbarSearch.tsx`](../src/components/layout/NavbarSearch.tsx)):**
   - Brand lockup (`∬ wanna math` + tagline `"Math ain't scary (not anymore)"`), dual native `<dialog>` TOC drawers (**`Engineering Math`** Volumes I–VI and **`Statistics`** Modules `S.1`–`S.11`), primary links (`Formula Sheets`, `All Topics`, `How to Use`, `About`), icon-only anchored hover/click search popover (`popover="auto"`, `Ctrl+K` / `⌘K`, lazy-fetching `/search-index.json`), and Light/Dark theme toggle.
3. **Prefetch Control ([`SafeLink.tsx`](../src/components/navigation/SafeLink.tsx)):**
   - Server-compatible wrapper around `next/link` defaulting `prefetch={false}` (`0 B` extra hydration overhead) across drawers, directories, volume/module cards, formula grids, and footer so opening menus or scrolling matrices never fires dozens of background `.txt` RSC fetches. Sequential **Previous / Next Chapter** buttons in `TopicPageShell.tsx` explicitly opt in with `prefetch={true}`.
4. **Chapter Frame ([`TopicPageShell.tsx`](../src/components/layout/TopicPageShell.tsx)):**
   - Compact top chrome (`pt-3.5 pb-6 space-y-4`) pairing the 4-tier breadcrumb & sibling pill bar with a single unified **Prerequisite Chapters / Cross-Volume Connections** strip (`divide-y`).
   - Academic Hero with compact `44×38` badge doodle, **"Jump straight to lab"** (`#chapter-labs`) CTA, `heroActionLinks` to `/formulas`, `Key Equations` cards, box-free `heroIntro` prose (`The Question You Should Ask` & `In Simple Words & Math`), **4-Step Pedagogical Chapter Rhythm**, pure Server-Component written lessons (`Vol1..VolSWrittenLessons`, `VectorIntegralTheoremsLessons`), `<DynamicLabRenderer />` laboratories, quiet closing `<Doodle />`, and Previous/Next chapter navigation.

---

## 5. Cloudflare Workers Static Assets & Legacy Redirects

Configured for pure static export in [`next.config.ts`](../next.config.ts) (`output: "export"`, `trailingSlash: false`, `images: { unoptimized: true }`) and [`wrangler.jsonc`](../wrangler.jsonc) (`name: "wannamath"`, `workers_dev: false`, `preview_urls: false`, `assets: { directory: "./out", html_handling: "auto-trailing-slash", not_found_handling: "404-page" }`).

Permanent `301` redirects run natively at Cloudflare's edge via [`public/_redirects`](../public/_redirects) (zero Worker invocations):

| Legacy Source Pattern | Canonical Destination |
| :--- | :--- |
| `/visualization` | `/visualizations` |
| `/calculus` | `/multivariable-calculus` |
| `/calculus/:slug` | `/multivariable-calculus/integral-calculus/:slug` |
| `/multivariable-calculus/multiple-integrals` | `/multivariable-calculus/integral-calculus` |
| `/multivariable-calculus/multiple-integrals/:slug` | `/multivariable-calculus/integral-calculus/:slug` |
| `/multivariable-calculus/multivariable-differentiation` | `/multivariable-calculus/differential-calculus` |
| `/multivariable-calculus/multivariable-differentiation/:slug` | `/multivariable-calculus/differential-calculus/:slug` |

Edge security headers, `Cache-Control` rules (`/_next/static/*` immutable 1-year, doodles 30-day), `X-Robots-Tag: all` on crawler/LLM endpoints, and `Content-Type: image/png` on all 147 extensionless `opengraph-image` / `twitter-image` files live in [`public/_headers`](../public/_headers). Static fallback routes under `src/app/calculus/` remain valid build outputs.

---

## 6. Code-Splitting & Lab Dispatching

To keep initial JavaScript minimal and prevent Next.js 15 `useId()` SSR/CSR hydration mismatches:

- **Landing Page Preview:** [`HeroIntegralPreviewLoader.tsx`](../src/components/visualizations/HeroIntegralPreviewLoader.tsx) wraps `HeroIntegralPreview` with `React.lazy` + `<Suspense>` and renders [`LabLoadingSkeleton.tsx`](../src/components/visualizations/LabLoadingSkeleton.tsx) during hydration; `HeroIntegralPreview` defers loading `three` and `OrbitControls` inside [`HeroIntegral3DViewport.tsx`](../src/components/visualizations/HeroIntegral3DViewport.tsx) until after first paint or user pointer interaction.
- **Chapter Laboratories:** [`DynamicLabRenderer.tsx`](../src/components/visualizations/DynamicLabRenderer.tsx) registers all **135** interactive labs behind `lazyLab(...)` (`React.lazy` + `<Suspense>` with `LabLoadingSkeleton`), ensuring only the active chapter's lab chunk is downloaded on visit.
