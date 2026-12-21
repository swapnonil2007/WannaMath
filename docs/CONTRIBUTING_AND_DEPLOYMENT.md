# Developer Setup, Contributing & Deployment Guide

This guide covers running **wanna math** (`WannaMath`) locally, configuring environment variables, adding new chapters or laboratories without breaking design or accessibility invariants, and deploying to **Cloudflare Workers Static Assets**.

---

## 1. Local Development Setup

### Prerequisites
- **Node.js** (v20+ / v22+ / v24 recommended) & **npm**

### Commands
```bash
# 1. Clone the repository
git clone https://github.com/swapnonil2007/WannaMath.git
cd WannaMath

# 2. Install dependencies
npm install

# 3. Start local development server (http://localhost:3000)
npm run dev

# 4. Run ESLint / Next.js lint checks
npm run lint

# 5. Typecheck & build all 352 static routes into ./out
npx tsc --noEmit
npm run build

# 6. Verify SEO, GEO, JSON-LD, KaTeX & protected lessons
node scripts/verify-seo-geo.mjs

# 7. Preview the exported ./out site via Cloudflare Wrangler
npm run preview:cf
```

*(Because `next.config.ts` sets `output: "export"`, use `npm run preview:cf` (`npx wrangler dev`) instead of `npm run start` to test production routing, `public/_headers`, `public/_redirects`, and `404.html` locally.)*

---

## 2. Environment Variables

All canonical URLs, `sitemap.xml`, `robots.txt`, JSON-LD `@id`s, OpenGraph URLs, and `/llms.txt` feeds resolve `SITE_URL` in [`src/lib/seo/siteConfig.ts`](../src/lib/seo/siteConfig.ts) using the following fallback chain:

1. `NEXT_PUBLIC_SITE_URL` *(optional override for custom domains)*
2. `SITE_URL`
3. Default fallback: `https://wannamath.app`

Example `.env.local` for a custom production domain:
```env
NEXT_PUBLIC_SITE_URL=https://your-custom-domain.com
```

---

## 3. Adding or Updating Chapters & Laboratories

For full step-by-step instructions and curriculum templates, see [`archive/03_ADDING_NEW_TOPICS_GUIDE.md`](../archive/03_ADDING_NEW_TOPICS_GUIDE.md), [`skills.md`](../skills.md), and [`AGENTS.md`](../AGENTS.md).

### Architectural Workflow
1. **Register Metadata:** Add or update the chapter (`heroIntro`, `heroActionLinks`, `labs[]`, `prerequisites`, `relatedChapters`, `keyEquationsLatex`, optional `pedagogicalRhythm`) inside the target manifest (`src/registry/vol1-*.ts` .. `vol6-*.ts` or `vol-statistics.ts`).
2. **Build the Laboratory Component:** Place interactive components in `src/components/visualizations/<domain>/` using shared helpers from [`src/components/visualizations/primitives/`](../src/components/visualizations/primitives/index.ts):
   - Use `ThreeOrbitViewport` (or `createDemandDrivenRenderLoop` + `disposeThreeObject`) for 3D WebGL viewports.
   - Use `SvgCoordinatePlane2D` / `core2d` for interactive 2D SVG geometry.
   - Use `MathExpressionInput` / `UnifiedMathFormulaBar` + `compileMathExpression` for user-editable formulas.
3. **Register Lazy Import:** Map the new `componentKey` via `lazyLab(...)` (`React.lazy` + `<Suspense>`) inside `LAB_COMPONENTS` in [`src/components/visualizations/DynamicLabRenderer.tsx`](../src/components/visualizations/DynamicLabRenderer.tsx) (never `next/dynamic` with `ssr: true`, which triggers React 15 `useId()` hydration mismatches).
4. **Navigation & Links:** Always import `SafeLink` from `@/components/navigation/SafeLink` (defaults `prefetch={false}`) instead of raw `next/link` in new layouts, drawers, directories, and cards.
5. **Update Chapter Route Dispatcher:** Wire bespoke sections inside [`src/app/[volume]/[module]/[chapter]/page.tsx`](../src/app/%5Bvolume%5D/%5Bmodule%5D/%5Bchapter%5D/page.tsx). Note: [`scripts/verify-seo-geo.mjs`](../scripts/verify-seo-geo.mjs) asserts `src/components/lessons/*` stays untouched during SEO/infra PRs unless intentionally authoring lesson prose.

### Non-Negotiable UI, Design & Accessibility Standards
- **Zero Gradients:** Flat solid hex surfaces (`#1E1F22` / `#25272C` Dark; `#FFFBE4` / `#F6F0D2` Light) and crisp `1px` borders only.
- **WCAG AA Adaptive Ink Tokens:** Use `var(--math-ink-*)` (or `getAdaptiveAccentInk(hex)` from `src/lib/accentInk.ts`) for text, badges, and headings—never raw pastel hex codes directly on Light Mode paper backgrounds.
- **Explicit Accessibility Semantics:**
  - Every `<input>`, `<select>`, `<textarea>`, and icon-only `<button>` must have an accessible label (`aria-label` or associated `<label>`).
  - Decorative Lucide icons inside labeled buttons must include `aria-hidden="true"`.
  - Stateful toggle/mode/preset buttons carry `aria-pressed`.
  - All `<KaTeXMath />` renders retain `role="math"`, and domain SVG diagrams declare `role="img"` + descriptive `aria-label`.
  - Keep fixed minimum heights or skeletons on dynamic blocks to preserve near-zero `CLS`.

---

## 4. Git & Maintenance Workflow

Per [`AGENTS.md`](../AGENTS.md):
1. Use your own configured local Git identity (`git config user.name` / `user.email`); never overwrite another contributor's Git config.
2. External contributors should work on a feature branch (or fork) and open a Pull Request against `main`.
3. Every PR/push to `main` runs [`.github/workflows/ci.yml`](../.github/workflows/ci.yml): `npx tsc --noEmit`, `npm run lint`, `npm run build`, and `node scripts/verify-seo-geo.mjs`.
4. Update milestone records in [`archive/01_CURRENT_STATUS.md`](../archive/01_CURRENT_STATUS.md) and [`archive/01_GLOBAL_STATUS.md`](../archive/01_GLOBAL_STATUS.md) when shipping significant curriculum or platform changes.

---

## 5. Production Deployment Checklist (Cloudflare Workers Static Assets)

The project deploys as pure static assets from `./out` using [`wrangler.jsonc`](../wrangler.jsonc) (`workers_dev: false`, `preview_urls: false`, `html_handling: "auto-trailing-slash"`, `not_found_handling: "404-page"`):

1. **Cloudflare Workers Builds Settings:**
   - **Production branch:** `main`
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
   - **Custom domain:** `wannamath.app` (duplicate `*.workers.dev` and preview URLs are disabled by `wrangler.jsonc`).
2. **Edge Headers & Redirects:** Managed automatically via [`public/_headers`](../public/_headers) and [`public/_redirects`](../public/_redirects) (no manual dashboard redirect rules required).
3. **Analytics:** Enable **Cloudflare Web Analytics** in the dashboard for free Core Web Vitals RUM (no Vercel scripts remain in the bundle).
4. **AI Crawl Control Warning:** Do **not** enable Cloudflare's blanket "Block AI Scrapers" / Managed `robots.txt` toggle unless you verify `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, and `Perplexity-User` remain allowed so live AI-search citations aren't accidentally blocked.
5. **Post-Deploy Verification:** Confirm `200 OK` (and expected headers) on:
   - `/robots.txt` (`X-Robots-Tag: all`, no Cloudflare-managed block prepended)
   - `/sitemap.xml` (`Content-Type: application/xml`, `X-Robots-Tag: all`)
   - `/llms.txt` & `/llms-full.txt` (`X-Robots-Tag: all`)
   - `/manifest.webmanifest`, `/opengraph-image`, `/twitter-image` (`Content-Type: image/png`), `/favicon.ico`, and `/images/favicon_io/android-chrome-192x192.png`
   - `/BingSiteAuth.xml` and `/wannamath-indexnow-b7e4c9a2f1d84e60.txt`
6. **Search Indexing:** Submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools, and run `node scripts/submit-indexnow.mjs` (or [`.github/workflows/indexnow.yml`](../.github/workflows/indexnow.yml)).
