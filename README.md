# wanna math (`WannaMath`)

> **Math ain't scary (not anymore)** - Interactive Engineering Mathematics & Statistics Playground (`v2.0`)

An open-source, interactive **7-Volume Engineering Mathematics & Statistics Textbook Platform** (6 Core Engineering Math Volumes + 1 Companion Statistics Volume) built to make university-level mathematics intuitive, visual, and fast to grasp for students and engineers. Every chapter pairs box-free intuitive prose and traditional $\KaTeX$ symbolic notation with pure Server-Component written lessons, synchronized 2D SVG plots, 3D WebGL viewports, and verified formula reference sheets inside a structured **Volume → Module → Chapter → Lab** architecture across **`352` statically generated routes** (`https://wannamath.app`).

---

## Documentation Hub

| Guide | What It Covers |
| :--- | :--- |
| **[`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md)** | 4-tier Next.js 15 App Router architecture, pure static export (`352` routes on Cloudflare Workers Static Assets), typed registries (`vol1`–`vol6` + `vol-statistics`), `<SafeLink>`, `TopicPageShell`, legacy redirects (`public/_redirects`), and `React.lazy` + `<Suspense>` (`lazyLab`) lab code splitting |
| **[`docs/CURRICULUM_CATALOG.md`](./docs/CURRICULUM_CATALOG.md)** | Complete index of all **7 Volumes, 31 Modules, 116 Chapters, 135 Interactive Labs, and 22 Formula Sheets** with canonical URLs, study estimates, and component keys |
| **[`docs/VISUALIZATION_AND_MATH_ENGINE.md`](./docs/VISUALIZATION_AND_MATH_ENGINE.md)** | Butterfly palette tokens, zero-gradient flat design, Light/Dark WCAG AA adaptive inks (`--math-ink-*`), tree-shaken `mathjs/number` compiler, and shared 2D/3D primitives |
| **[`docs/SEO_GEO_PERFORMANCE.md`](./docs/SEO_GEO_PERFORMANCE.md)** | Technical SEO (`sitemap.xml`, `robots.txt`, OG/Twitter, static `favicon_io` icons), GEO (`/llms.txt`, `/llms-full.txt`, Schema.org JSON-LD `@graph`), CWV/CLS engineering, & automated verification |
| **[`docs/CONTRIBUTING_AND_DEPLOYMENT.md`](./docs/CONTRIBUTING_AND_DEPLOYMENT.md)** | Local setup, environment variables (`NEXT_PUBLIC_SITE_URL`), chapter/lab authoring workflow, accessibility/design rules, and Cloudflare Workers Static Assets deployment checklist |

*(Internal architectural rules and historical milestone logs remain preserved in [`AGENTS.md`](./AGENTS.md) and [`archive/`](./archive/).)*

---

## Textbook Scope (100% Complete: 7 Volumes • 31 Modules • 116 Chapters • 135 Labs • 22 Formula Sheets)

| Volume | Route Base | Topics Covered | Modules | Chapters | Interactive Labs | Formula Sheets |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: |
| **Vol. I: Single-Variable Calculus** | `/single-variable-calculus` | One-sided LHL/RHL & $\varepsilon$-$\delta$ limits, continuity & IVT, secant/tangent homotopy, Newton–Raphson, chain rule, Taylor curvature, Mean Value Theorems (Rolle, Lagrange, Cauchy), Riemann sums, FTC, $u$-sub & IBP, solids of revolution, series & power series | 4 | 17 | 17 | 4 |
| **Vol. II: Linear Algebra & Space Geometry** | `/linear-algebra` | Vector span, change of basis, four fundamental subspaces, Gauss–Jordan RREF, matrix transformations, determinants & volume scaling, least-squares projection, inner products & Cauchy–Schwarz, eigenvectors, quadratic forms, 3-stage SVD, Hermitian/Unitary spectra & Cayley–Hamilton | 3 | 12 | 12 | 2 |
| **Vol. III: Multivariable & Vector Calculus** | `/multivariable-calculus` | Surfaces & level curves, multivariable limits/differentiability, partial derivatives & tangent planes, Taylor & Hessian extrema, Euler's theorem, Lagrange multipliers, first/higher-order ODEs, double/triple integrals, curvilinear coordinates, Jacobians, improper integrals, Gamma/Beta, $\nabla\phi$, directional derivatives, divergence & curl, line/surface/Green's/Stokes'/Divergence theorems | 3 | 26 | 42 | 5 |
| **Vol. IV: Differential Equations & Dynamical Systems** | `/differential-equations` | Direction fields & Picard iterates, separable & exact ODEs, damped/forced resonance, higher-order constant-coefficient ODEs, variation of parameters, Cauchy–Euler, power series & Frobenius, trace–determinant portraits, nonlinear nullclines & limit cycles, 1D heat diffusion & 1D/2D wave normal modes | 4 | 13 | 13 | 2 |
| **Vol. V: Transforms & Complex Analysis** | `/transforms-complex-analysis` | Euler helix & phasors, complex limits, Cauchy–Riemann & harmonic conjugates, complex line integrals, Cauchy integral formula, Taylor/Laurent annuli & residues, 3D Laplace $s$-plane surfaces & convolution, Fourier series & Gibbs phenomenon, Fourier transform winding | 4 | 10 | 11 | 2 |
| **Vol. VI: Probability, Statistics & Numerical Methods** | `/probability-numerical-methods` | Continuous PDFs/CDFs & moments, 3D bivariate Gaussian marginals & covariance ellipses, Jacobi/Gauss–Seidel solvers, bracketing & open root-finding, finite differences & Lagrange interpolation, quadrature error slopes, Euler/Heun/RK4 slope probes | 2 | 7 | 9 | 2 |
| **Subtotal (Engineering Math I–VI)** | **`/[volume]/[module]/[chapter]`** | **6 Core Engineering Mathematics Volumes** | **20** | **85** | **104** | **17** |
| **Vol. S: Statistics & Probability** *(Dedicated `Statistics` drawer)* | `/statistics` | EDA & histograms, mean/median optimality, dispersion & Bessel's correction, probability axioms & Bayes' theorem, RVs/MGFs/Chebyshev, discrete & continuous laws, system reliability, $Y = g(X)$ & PIT, joint laws & Bivariate Normal, 2D Jacobians & convolutions, LLN/CLT, $t/\chi^2/F$ sampling, MLE/CIs, hypothesis power, Welch/categorical/ANOVA, OLS/Ridge/Lasso & Bayesian updating | 11 | 31 | 31 | 5 |
| **Total (Textbook-Wide)** | **`7` Volumes** | **Complete Engineering Math + Interactive Statistics Curriculum** | **31** | **116** | **135** | **22** |

→ See [`docs/CURRICULUM_CATALOG.md`](./docs/CURRICULUM_CATALOG.md) for every chapter URL and lab component key.

---

## Key Platform Capabilities

- **Synchronized 2D + 3D Interactive Laboratories:** Manipulate bounds, sliders, 2D clickable SVG coordinate planes (`SvgCoordinatePlane2D`), and orbitable Three.js WebGL viewports (`ThreeOrbitViewport`) powered by demand-driven rendering (`createDemandDrivenRenderLoop` - zero idle animation loop burn).
- **Interactive Onboarding, Hubs & Quick Search:** Start directly on the Home Page's **4-Stop Interactive Demo** (`MathAdventureDemo`), filter all 135 labs inside **`/visualizations`**, browse 109 plain-English concepts in **`/glossary`**, press **`Ctrl+K` / `⌘K`** for the anchored `NavbarSearch` popover, test syntax inside **`/how-to-use`**, or open **`/formulas`** (`22` verified reference sheets with Print/PDF export and one-click Copy LaTeX).
- **Shareable Labs & Static Edge Hosting:** Interactive labs support shareable URL state and PNG/SVG export, deployed as a pure Next.js static export (`output: "export"` → `./out`) on **Cloudflare Workers Static Assets** (`wrangler.jsonc`, `public/_headers`, `public/_redirects`, `workers_dev: false`, `preview_urls: false`) with `<SafeLink>` (`prefetch={false}` default) eliminating navigation prefetch floods.
- **4-Step Chapter Rhythm & Direct Lab Jump:** Every chapter pairs box-free `heroIntro` prose, a **"Jump straight to lab"** (`#chapter-labs`) quick-scroll CTA, a compact unified prerequisite/cross-volume strip, and pure Server-Component written lessons (`Vol1WrittenLessons`–`VolSWrittenLessons`, `0 B` client JS) with `React.lazy` + `<Suspense>` (`lazyLab`) lab splitting (`TopicPageShell`).
- **Dual-Drawer Curriculum Navigation:** Browse Volumes I–VI via **`Engineering Math`** (`TextbookSidebar`) and Modules `S.1`–`S.11` via **`Statistics`** (`StatisticsSidebar`), plus a custom **`404`** experience (`not-found.tsx`).
- **Editorial Doodle System (`0 B` Client JS):** `92` pre-compressed `.webp` assets (`819 KB` total, avg `8.9 KB`) in `public/images/doodles/` (`82` cataloged in `src/lib/doodles/catalog.ts`), placed with strict gaze alignment (`<DoodleGazeRow />`), pure-CSS multi-line hover whispers, and automatic dark-mode chalk inversion (`--doodle-ink-filter`) without ever overlapping labs.
- **Live Symbolic Expression Parsing & Ligature-Free Plots:** Custom equation inputs (`MathExpressionInput`) powered by a tree-shaken `mathjs/number` compiler (`compileMathExpression`) validate domains cleanly and typeset into adaptive-contrast `KaTeXMath` (`role="math"`), with `font-variant-ligatures: none` enforced across SVG/canvas/mono math labels (preventing `!=` from rendering as `≠`).
- **Academic Typography & Accessible Light/Dark Themes:** Combines `Newsreader` prose, `KaTeX` equations, `IBM Plex Sans` controls, and `JetBrains Mono` (`tabular-nums`) readouts across **Drafting Dark Mode** (`#1E1F22`) and **Warm Textbook Paper Light Mode** (`#FFFBE4`), enforcing flat solid surfaces (zero decorative gradients) and WCAG-tuned `--math-ink-*` variable remapping.
- **SEO, GEO & AIO Discovery Ready:** Emits Schema.org `@graph` JSON-LD (with Wikipedia `sameAs` entities, aligned `heroIntro` Q&A, `SearchAction`, and `DefinedTermSet`) across every route, auto-generated `/sitemap.xml` & `/robots.txt` (allowing search engines + live AI-search/citation bots while blocking 30 AI training & parasitic SEO scrapers), static `/llms.txt`, `/llms-full.txt`, and per-volume `/llms/[slug]` Markdown feeds, 146 dynamic Satori `opengraph-image` PNG cards (`Content-Type: image/png` via `public/_headers`), `/search-index.json`, `public/BingSiteAuth.xml`, IndexNow (`scripts/submit-indexnow.mjs`), and `/manifest.webmanifest`.

---

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, `generateStaticParams` SSG, `React.lazy` + `<Suspense>` lab chunk splitting)
- **UI & Language:** [React 19](https://react.dev/), [TypeScript 5](https://www.typescriptlang.org/), [Tailwind CSS v4](https://tailwindcss.com/)
- **3D & 2D Graphics:** [Three.js](https://threejs.org/) (`OrbitControls` + recursive GPU resource disposal) & custom accessible SVG geometry
- **Math Typesetting & Parsing:** [KaTeX](https://katex.org/) & [mathjs](https://mathjs.org/) (`mathjs/number` tree-shaken scope)
- **Icons:** [Lucide React](https://lucide.dev/)

---

## Project Structure

```text
├── docs/                                   # GitHub engineering & curriculum documentation
│   ├── ARCHITECTURE.md                     # 4-tier routing, SSG registry, shell & code-splitting
│   ├── CURRICULUM_CATALOG.md               # Complete 7-Vol, 31-Mod, 116-Ch, 135-Lab directory
│   ├── VISUALIZATION_AND_MATH_ENGINE.md    # Butterfly palette, light-dark inks, mathParser & primitives
│   ├── SEO_GEO_PERFORMANCE.md              # SEO/GEO endpoints, JSON-LD, CWV/CLS & Lighthouse results
│   └── CONTRIBUTING_AND_DEPLOYMENT.md      # Local dev, adding topics, env vars & deployment checklist
├── src/
│   ├── app/
│   │   ├── [volume]/[module]/[chapter]/    # 4-tier Volume → Module → Chapter dispatcher
│   │   ├── calculus/                       # Permanent-redirected v1.0 static fallback routes
│   │   ├── formulas/                       # Multi-volume /formulas index & 22 [slug] reference sheets
│   │   ├── glossary/                       # Visual Math Glossary (/glossary, 109 terms)
│   │   ├── how-to-use/                     # Interactive syntax & control guide (/how-to-use)
│   │   ├── visualizations/                 # Interactive 135-lab atlas (/visualizations)
│   │   ├── roadmap/                        # Master Syllabus Matrix (/roadmap)
│   │   ├── about/                          # Project mission, open-source overview & creator bio (/about)
│   │   ├── not-found.tsx                   # Custom KaTeX & doodle 404 page
│   │   ├── llms.txt/, llms-full.txt/ & llms/[slug]/  # Static GEO Markdown textbook feeds
│   │   ├── search-index.json/              # Static Ctrl+K search index (247 items)
│   │   ├── opengraph-image.tsx             # Satori 1200×630 OpenGraph social card (+ twitter-image.tsx)
│   │   ├── robots.ts, sitemap.ts, manifest.ts
│   │   ├── layout.tsx                      # Root fonts, color-scheme boot script & site metadata
│   │   └── globals.css                     # Butterfly tokens, light-dark(), ligature-free & doodle CSS
│   ├── components/
│   │   ├── doodles/                        # Pure Server-Component <Doodle /> & <DoodleGazeRow />
│   │   ├── formulas/                       # FormulaSheetPageView & Print/Copy LaTeX actions
│   │   ├── home/                           # Home 4-stop MathAdventureDemo & loader
│   │   ├── layout/                         # Navbar, NavbarSearch, TextbookSidebar, StatisticsSidebar, TopicPageShell, Footer
│   │   ├── navigation/                     # SafeLink.tsx (prefetch={false} default wrapper)
│   │   ├── lessons/                        # Pure Server-Component Vol1..Vol6, VolS & VectorIntegralTheoremsLessons
│   │   ├── math/                           # KaTeXMath, MathRichText, UnifiedMathFormulaBar & MathExpressionInput
│   │   ├── seo/                            # JsonLd & GlossaryFilterClient
│   │   └── visualizations/
│   │       ├── DynamicLabRenderer.tsx      # 135 React.lazy (<Suspense>) lazy-loaded lab chunks
│   │       ├── HeroIntegralPreviewLoader.tsx / HeroIntegral3DViewport.tsx / HowToUseInteractiveDemo.tsx
│   │       ├── primitives/                 # ThreeOrbitViewport, demandRenderLoop, threeScenePrimitives,
│   │       │                               # core2d, SvgCoordinatePlane2D, contourMarchingSquares, quadrature
│   │       ├── single-variable/            # Volume I labs
│   │       ├── linear-algebra/             # Volume II labs
│   │       ├── multivariable-differentiation/, integral-calculus/, double-integrals/,
│   │       │   triple-integrals/, coordinate-systems/, jacobians/, vector-calculus/  # Volume III labs
│   │       ├── differential-equations/     # Volume IV labs
│   │       ├── transforms-complex/         # Volume V labs
│   │       ├── probability-numerical/      # Volume VI labs
│   │       └── statistics/                 # Volume S labs (31 interactive statistics simulators)
│   ├── lib/
│   │   ├── doodles/                        # catalog.ts (82 doodles) & placements.ts
│   │   ├── formulas/                       # 22 verified formula sheet definitions & index
│   │   ├── seo/                            # siteConfig.ts & structuredData.ts
│   │   ├── accentInk.ts                    # Adaptive WCAG AA Butterfly ink mapping
│   │   ├── mathText.ts                     # Delimiter & text normalization helpers
│   │   └── mathParser.ts                   # Tree-shaken mathjs/number expression compiler
│   └── registry/                           # 7-volume typed curriculum manifests (vol1..vol6, vol-statistics)
├── public/
│   ├── _headers & _redirects               # Cloudflare Workers edge headers & 7 legacy 301 redirects
│   ├── BingSiteAuth.xml & wannamath-indexnow-*.txt  # Bing & IndexNow verification files
│   ├── favicon.ico & images/favicon_io/    # Static favicons & PWA icons
│   └── images/doodles/                     # 92 pre-compressed .webp doodles & creator portrait
├── scripts/                                # verify-seo-geo.mjs & submit-indexnow.mjs
├── .github/workflows/                      # ci.yml & indexnow.yml
├── wrangler.jsonc                          # Cloudflare Workers Static Assets config
├── archive/                                # Internal design tokens, topic guide & milestone logs
└── AGENTS.md                               # AI/developer handoff & architectural rules
```

---

## Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/swapnonil2007/WannaMath.git
cd WannaMath

# 2. Install dependencies
npm install

# 3. Start the development server (http://localhost:3000)
npm run dev

# 4. Run typecheck, lint, static export build, and SEO/GEO checks
npx tsc --noEmit
npm run lint
npm run build
node scripts/verify-seo-geo.mjs

# 5. Preview the static export locally via Cloudflare Wrangler
npm run preview:cf

# 6. Deploy to Cloudflare Workers Static Assets
npx wrangler deploy
```

Optional environment variable (for custom production domains outside `https://wannamath.app`):
```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

---

## Contributing

Contributions, bug fixes, visual polish, and new interactive laboratories are welcome. Before submitting a PR, read [`docs/CONTRIBUTING_AND_DEPLOYMENT.md`](./docs/CONTRIBUTING_AND_DEPLOYMENT.md) and [`AGENTS.md`](./AGENTS.md) to verify color-token, zero-gradient, accessibility (`aria-label` / `role="math"` / `role="img"`), and `CLS` standards.

---

## Creator

Developed by **Swapnonil Nath** - 1st-year UG B.Tech in Ocean Engineering and Naval Architecture at IIT Kharagpur.

- Website: [spotmybusiness.in](https://spotmybusiness.in)
- GitHub: [@swapnonil2007](https://github.com/swapnonil2007)
- LinkedIn: [Swapnonil Nath](https://www.linkedin.com/in/swapnonil-nath-gmb-expert/)
