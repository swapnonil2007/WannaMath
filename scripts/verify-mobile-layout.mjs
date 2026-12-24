#!/usr/bin/env node
import http from "node:http";
import net from "node:net";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawn, execSync } from "node:child_process";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "out");
const DEFAULT_EDGE_PATH =
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const EDGE_PATH = process.env.EDGE_PATH || DEFAULT_EDGE_PATH;

const VIEWPORTS = [
  { name: "375x812", width: 375, height: 812 },
  { name: "390x844", width: 390, height: 844 },
  { name: "430x932", width: 430, height: 932 },
];

const CHAPTER_ROUTES = [
  "/differential-equations/first-order-odes/direction-fields-integral-curves",
  "/single-variable-calculus/differential-calculus/mean-value-theorems",
  "/single-variable-calculus/limits-continuity/continuity-ivt",
  "/single-variable-calculus/differential-calculus/local-linearity-differentials",
  "/linear-algebra/eigen-systems-svd/singular-value-decomposition",
  "/multivariable-calculus/differential-calculus/homogeneous-functions-eulers-theorem",
  "/multivariable-calculus/integral-calculus/double-integrals",
  "/multivariable-calculus/vector-calculus/gradient-of-scalar-fields",
  "/differential-equations/partial-differential-equations/heat-equation-diffusion",
  "/transforms-complex-analysis/laplace-transforms/impulse-response-convolution",
  "/transforms-complex-analysis/fourier-analysis/fourier-series-gibbs",
  "/probability-numerical-methods/numerical-methods/iterative-linear-solvers",
  "/statistics/exploratory-data-analysis/data-types-histograms-eda",
  "/statistics/regression-bayesian-modeling/correlation-ols-linear-regression",
];

const FORMULA_SHEET_ROUTES = [
  "/formulas/differential-equations-odes",
  "/formulas/complex-analysis",
  "/formulas/statistics-regression-bayesian",
  "/formulas/vector-calculus",
];

const ROUTES = [
  // Home
  "/",
  // Volume Indexes
  "/differential-equations",
  "/multivariable-calculus",
  "/statistics",
  // Module Indexes
  "/differential-equations/first-order-odes",
  "/multivariable-calculus/vector-calculus",
  // Chapter Chrome & Labs
  ...CHAPTER_ROUTES,
  // Formula Index & Reference Sheets
  "/formulas",
  ...FORMULA_SHEET_ROUTES,
  // Onboarding & Directories
  "/how-to-use",
  "/roadmap",
  "/visualizations",
  "/glossary",
  "/about",
  "/donate",
  "/calculus",
];

const CHAPTER_ROUTE_SET = new Set(CHAPTER_ROUTES);
const FORMULA_SHEET_ROUTE_SET = new Set(FORMULA_SHEET_ROUTES);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

function resolveStaticFile(urlPathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPathname);
  } catch {
    return null;
  }

  const clean = decoded.replace(/^\/+/, "");
  const normalized = path.normalize(clean);
  if (normalized.startsWith("..") || path.isAbsolute(normalized)) {
    return null;
  }

  const candidates =
    clean === ""
      ? [path.join(OUT_DIR, "index.html")]
      : [
          path.join(OUT_DIR, normalized),
          path.join(OUT_DIR, `${normalized}.html`),
          path.join(OUT_DIR, normalized, "index.html"),
        ];

  for (const candidate of candidates) {
    if (!candidate.startsWith(OUT_DIR)) continue;
    try {
      const st = fs.statSync(candidate);
      if (st.isFile()) {
        return candidate;
      }
    } catch {
      // try next candidate
    }
  }
  return null;
}

function startStaticServer() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const rawUrl = req.url || "/";
      const qIdx = rawUrl.indexOf("?");
      const hIdx = rawUrl.indexOf("#");
      const cut =
        qIdx !== -1 && hIdx !== -1
          ? Math.min(qIdx, hIdx)
          : Math.max(qIdx, hIdx);
      const pathname = cut === -1 ? rawUrl : rawUrl.slice(0, cut);

      const filePath = resolveStaticFile(pathname);
      if (!filePath) {
        const notFoundPath = path.join(OUT_DIR, "404.html");
        if (fs.existsSync(notFoundPath)) {
          res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
          fs.createReadStream(notFoundPath).pipe(res);
        } else {
          res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
          res.end("Not Found");
        }
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      const contentType = MIME_TYPES[ext] || "application/octet-stream";
      const isImmutable = pathname.startsWith("/_next/static/");
      res.writeHead(200, {
        "Content-Type": contentType,
        "Cache-Control": isImmutable ? "public, max-age=3600" : "no-store",
      });
      fs.createReadStream(filePath).pipe(res);
    });

    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      if (!addr || typeof addr === "string") {
        reject(new Error("Failed to bind static server port"));
        return;
      }
      resolve({
        server,
        baseUrl: `http://127.0.0.1:${addr.port}`,
      });
    });
  });
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const addr = srv.address();
      const port = typeof addr === "object" && addr ? addr.port : 0;
      srv.close((err) => (err ? reject(err) : resolve(port)));
    });
  });
}

async function launchEdge(userDataDir) {
  if (!fs.existsSync(EDGE_PATH)) {
    throw new Error(
      `Microsoft Edge executable not found at "${EDGE_PATH}". Set EDGE_PATH env var to override.`
    );
  }

  const debugPort = await getFreePort();
  const args = [
    "--headless=new",
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${userDataDir}`,
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-webgl",
    "--ignore-gpu-blocklist",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-background-networking",
    "--disable-sync",
    "--disable-extensions",
    "--mute-audio",
    "about:blank",
  ];

  const child = spawn(EDGE_PATH, args, {
    stdio: ["ignore", "pipe", "pipe"],
    windowsHide: true,
  });

  let stderrBuf = "";
  child.stderr.on("data", (chunk) => {
    stderrBuf += chunk.toString("utf8");
  });

  const versionUrl = `http://127.0.0.1:${debugPort}/json/version`;
  const deadline = Date.now() + 20000;
  let wsEndpoint = null;

  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(
        `Edge exited prematurely with code ${child.exitCode}.\nStderr:\n${stderrBuf}`
      );
    }
    try {
      const res = await fetch(versionUrl);
      if (res.ok) {
        const info = await res.json();
        if (info.webSocketDebuggerUrl) {
          wsEndpoint = info.webSocketDebuggerUrl;
          break;
        }
      }
    } catch {
      // Edge CDP not ready yet
    }
    await new Promise((r) => setTimeout(r, 150));
  }

  if (!wsEndpoint) {
    throw new Error(
      `Timed out waiting for Edge CDP on port ${debugPort}.\nStderr:\n${stderrBuf}`
    );
  }

  return { child, wsEndpoint };
}

class CdpClient {
  constructor(ws) {
    this.ws = ws;
    this.nextId = 1;
    this.pending = new Map();
    this.waiters = new Map();

    ws.addEventListener("message", (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.id !== undefined) {
        const entry = this.pending.get(msg.id);
        if (entry) {
          this.pending.delete(msg.id);
          clearTimeout(entry.timer);
          if (msg.error) {
            entry.reject(
              new Error(`CDP ${entry.method} error: ${msg.error.message}`)
            );
          } else {
            entry.resolve(msg.result);
          }
        }
      } else if (msg.method) {
        const key = `${msg.sessionId || ""}:${msg.method}`;
        const list = this.waiters.get(key);
        if (list && list.length > 0) {
          const remaining = [];
          for (const w of list) {
            if (!w.predicate || w.predicate(msg.params)) {
              clearTimeout(w.timer);
              w.resolve(msg.params);
            } else {
              remaining.push(w);
            }
          }
          if (remaining.length > 0) {
            this.waiters.set(key, remaining);
          } else {
            this.waiters.delete(key);
          }
        }
      }
    });

    ws.addEventListener("close", () => {
      for (const [, entry] of this.pending) {
        clearTimeout(entry.timer);
        entry.reject(new Error("CDP WebSocket closed"));
      }
      this.pending.clear();
    });
  }

  static connect(wsUrl) {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(wsUrl);
      const timer = setTimeout(() => {
        ws.close();
        reject(new Error("Timed out connecting to Edge CDP WebSocket"));
      }, 15000);
      ws.addEventListener("open", () => {
        clearTimeout(timer);
        resolve(new CdpClient(ws));
      });
      ws.addEventListener("error", (err) => {
        clearTimeout(timer);
        reject(err instanceof Error ? err : new Error("WebSocket error"));
      });
    });
  }

  send(method, params = {}, sessionId = undefined, timeoutMs = 20000) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP timeout waiting for ${method}`));
      }, timeoutMs);
      this.pending.set(id, { resolve, reject, timer, method });
      const payload = sessionId
        ? { id, method, params, sessionId }
        : { id, method, params };
      this.ws.send(JSON.stringify(payload));
    });
  }

  waitForEvent(method, sessionId = "", timeoutMs = 20000, predicate = null) {
    const key = `${sessionId || ""}:${method}`;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        const list = this.waiters.get(key) || [];
        this.waiters.set(
          key,
          list.filter((x) => x.timer !== timer)
        );
        reject(new Error(`Timed out waiting for CDP event ${method}`));
      }, timeoutMs);
      const list = this.waiters.get(key) || [];
      list.push({ resolve, reject, timer, predicate });
      this.waiters.set(key, list);
    });
  }

  async evalExpr(sessionId, expression) {
    const res = await this.send(
      "Runtime.evaluate",
      {
        expression,
        awaitPromise: true,
        returnByValue: true,
      },
      sessionId
    );
    if (res.exceptionDetails) {
      const desc =
        res.exceptionDetails.exception?.description ||
        res.exceptionDetails.text ||
        "Runtime.evaluate exception";
      throw new Error(desc);
    }
    return res.result?.value;
  }

  async clickPoint(sessionId, x, y) {
    await this.send(
      "Input.dispatchMouseEvent",
      { type: "mouseMoved", x, y },
      sessionId
    );
    await this.send(
      "Input.dispatchMouseEvent",
      { type: "mousePressed", x, y, button: "left", clickCount: 1 },
      sessionId
    );
    await this.send(
      "Input.dispatchMouseEvent",
      { type: "mouseReleased", x, y, button: "left", clickCount: 1 },
      sessionId
    );
  }

  async typeText(sessionId, text) {
    for (const ch of text) {
      await this.send(
        "Input.dispatchKeyEvent",
        { type: "keyDown", text: ch, unmodifiedText: ch },
        sessionId
      );
      await this.send(
        "Input.dispatchKeyEvent",
        { type: "keyUp", text: ch, unmodifiedText: ch },
        sessionId
      );
    }
  }

  close() {
    try {
      this.ws.close();
    } catch {
      // ignore
    }
  }
}

async function navigateAndWaitReady(cdp, sessionId, url) {
  const loadPromise = cdp.waitForEvent("Page.loadEventFired", sessionId, 20000);
  await cdp.send("Page.navigate", { url }, sessionId);
  await loadPromise;

  // Wait for Next.js hydration, fonts, and lazy React.lazy labs to finish mounting
  const ready = await cdp.evalExpr(
    sessionId,
    `(async () => {
      const deadline = Date.now() + 10000;
      while (document.readyState !== "complete" && Date.now() < deadline) {
        await new Promise((r) => setTimeout(r, 40));
      }
      if (document.fonts && document.fonts.ready) {
        await Promise.race([
          document.fonts.ready,
          new Promise((r) => setTimeout(r, 3000)),
        ]);
      }
      // Wait for any LabLoadingSkeleton placeholders to finish hydrating
      while (Date.now() < deadline) {
        const skeletons = document.querySelectorAll(
          '[role="status"][aria-label^="Loading "]'
        );
        if (skeletons.length === 0) break;
        await new Promise((r) => setTimeout(r, 60));
      }
      // Give React / Three.js / SVG labs 2 animation frames + brief settle
      await new Promise((r) =>
        requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 120)))
      );
      const remainingSkeletons = document.querySelectorAll(
        '[role="status"][aria-label^="Loading "]'
      ).length;
      return { remainingSkeletons };
    })()`
  );

  return ready;
}

async function inspectRouteLayout(cdp, sessionId, route, viewport) {
  const isChapter = CHAPTER_ROUTE_SET.has(route);
  const isFormulaSheet = FORMULA_SHEET_ROUTE_SET.has(route);

  return cdp.evalExpr(
    sessionId,
    `(() => {
      const clientWidth = document.documentElement.clientWidth;
      const scrollWidth = document.documentElement.scrollWidth;
      const isChapter = ${JSON.stringify(isChapter)};
      const isFormulaSheet = ${JSON.stringify(isFormulaSheet)};

      function roundRect(r) {
        return {
          left: Math.round(r.left * 10) / 10,
          top: Math.round(r.top * 10) / 10,
          right: Math.round(r.right * 10) / 10,
          bottom: Math.round(r.bottom * 10) / 10,
          width: Math.round(r.width * 10) / 10,
          height: Math.round(r.height * 10) / 10,
        };
      }

      function describeEl(el) {
        if (!el) return "<null>";
        const tag = el.tagName.toLowerCase();
        const id = el.id ? "#" + el.id : "";
        const aria = el.getAttribute("aria-label")
          ? '[aria-label="' + el.getAttribute("aria-label") + '"]'
          : "";
        const text = (el.textContent || "").replace(/\\s+/g, " ").trim().slice(0, 48);
        return tag + id + aria + (text ? ' "' + text + '"' : "");
      }

      function isVisible(el) {
        if (!el || !(el instanceof Element)) return false;
        let cur = el;
        while (cur && cur !== document.documentElement) {
          if (cur.hasAttribute("hidden")) return false;
          if (cur.tagName === "DIALOG" && !cur.hasAttribute("open") && !cur.matches(":popover-open")) {
            return false;
          }
          const st = getComputedStyle(cur);
          if (st.display === "none" || st.visibility === "hidden" || st.opacity === "0") {
            return false;
          }
          cur = cur.parentElement;
        }
        const r = el.getBoundingClientRect();
        return r.width > 0.5 && r.height > 0.5;
      }

      function rectsIntersect(a, b, tol = 1) {
        const xOverlap = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        const yOverlap = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        return xOverlap > tol && yOverlap > tol;
      }

      function hasScrollableXAncestor(el, stopAt) {
        let cur = el.parentElement;
        while (cur && cur !== stopAt && cur !== document.body) {
          const ox = getComputedStyle(cur).overflowX;
          if (ox === "auto" || ox === "scroll" || ox === "hidden") {
            return cur;
          }
          cur = cur.parentElement;
        }
        return null;
      }

      const failures = [];

      // 1. Document horizontal overflow check
      if (scrollWidth > clientWidth) {
        const offenders = [];
        for (const el of document.querySelectorAll("body *")) {
          if (el.closest("dialog")) continue;
          const st = getComputedStyle(el);
          if (st.display === "none") continue;
          const r = el.getBoundingClientRect();
          if (r.width <= 0 && r.height <= 0) continue;
          if (r.right > clientWidth + 0.5 || r.left < -0.5) {
            const scrollParent = hasScrollableXAncestor(el, document.documentElement);
            if (scrollParent) {
              const pr = scrollParent.getBoundingClientRect();
              if (pr.right <= clientWidth + 0.5 && pr.left >= -0.5) {
                continue;
              }
            }
            // Prefer leaf/direct culprits
            if (el.children.length <= 3) {
              offenders.push({
                el: describeEl(el),
                rect: roundRect(r),
              });
            }
          }
        }
        failures.push({
          rule: "document-overflow",
          message: "scrollWidth (" + scrollWidth + ") > clientWidth (" + clientWidth + ")",
          offenders: offenders.slice(0, 6),
        });
      }

      // 1b. Regression check at 375x812: .doodle-frame.hidden with responsive show utilities must stay display: none
      if (clientWidth === 375) {
        const responsiveDoodles = Array.from(
          document.querySelectorAll(".doodle-frame.hidden")
        ).filter((el) =>
          ["sm:inline-flex", "md:inline-flex", "min-[380px]:inline-flex"].some(
            (cls) => el.classList.contains(cls)
          )
        );
        for (const el of responsiveDoodles) {
          const disp = getComputedStyle(el).display;
          if (disp !== "none") {
            failures.push({
              rule: "hidden-doodle-css-cascade",
              message:
                "Responsive .doodle-frame.hidden rendered with display=" +
                disp +
                " at 375px (" +
                el.className +
                ")",
              rect: roundRect(el.getBoundingClientRect()),
            });
          }
        }
      }

      // 2. <header> full-width check
      const header = document.querySelector("header");
      if (!header) {
        failures.push({
          rule: "header-exists",
          message: "Missing <header> element",
        });
      } else {
        const hRect = header.getBoundingClientRect();
        if (Math.round(hRect.width) !== clientWidth || Math.round(hRect.left) !== 0) {
          failures.push({
            rule: "header-full-width",
            message:
              "<header> rect width/left mismatch: width=" +
              Math.round(hRect.width) +
              ", left=" +
              Math.round(hRect.left) +
              ", expected width=" +
              clientWidth +
              ", left=0",
            rect: roundRect(hRect),
          });
        }

        // 3. Zero bounding-box intersection between visible interactive controls inside <header>
        const headerControls = Array.from(
          header.querySelectorAll("button, a, input, select, [role='button']")
        ).filter((el) => !el.closest("dialog") && isVisible(el));

        for (const el of headerControls) {
          const r = el.getBoundingClientRect();
          if (r.right > clientWidth + 1 || r.left < -1) {
            failures.push({
              rule: "header-control-bounds",
              message: "Header control extends outside viewport: " + describeEl(el),
              rect: roundRect(r),
            });
          }
        }

        for (let i = 0; i < headerControls.length; i++) {
          for (let j = i + 1; j < headerControls.length; j++) {
            const a = headerControls[i];
            const b = headerControls[j];
            if (a.contains(b) || b.contains(a)) continue;
            const ra = a.getBoundingClientRect();
            const rb = b.getBoundingClientRect();
            if (rectsIntersect(ra, rb, 0.5)) {
              failures.push({
                rule: "header-control-overlap",
                message:
                  "Header controls intersect: " +
                  describeEl(a) +
                  " <-> " +
                  describeEl(b),
                rectA: roundRect(ra),
                rectB: roundRect(rb),
              });
            }
          }
        }
      }

      const main = document.querySelector("main");

      // 4. Chapter page pills (Prerequisite, Cross-Volume, Sibling)
      if (isChapter && main) {
        // Sibling chapter pill switcher
        const siblingWrappers = Array.from(
          main.querySelectorAll("div[data-nosnippet]")
        ).filter((div) => div.querySelector("a[href]"));

        for (const box of siblingWrappers) {
          const boxRect = box.getBoundingClientRect();
          if (boxRect.right > clientWidth + 1) {
            failures.push({
              rule: "sibling-pills-container-bounds",
              message: "Sibling pill container exceeds clientWidth",
              rect: roundRect(boxRect),
            });
          }
          for (const pill of box.querySelectorAll("a")) {
            if (!isVisible(pill)) continue;
            const pr = pill.getBoundingClientRect();
            if (pr.right > clientWidth + 1 || pr.right > boxRect.right + 1) {
              failures.push({
                rule: "sibling-pill-overflow",
                message: "Sibling pill overflows: " + describeEl(pill),
                pillRect: roundRect(pr),
                boxRect: roundRect(boxRect),
              });
            }
          }
        }

        // Prerequisite Chapters & Cross-Volume Connections rows
        const rowLabels = Array.from(main.querySelectorAll("span")).filter((sp) => {
          const t = (sp.textContent || "").trim();
          return (
            t === "Prerequisite Chapters:" || t === "Cross-Volume Connections:"
          );
        });

        for (const labelSpan of rowLabels) {
          const row = labelSpan.parentElement;
          if (!row) continue;
          const boxRect = row.getBoundingClientRect();
          if (boxRect.right > clientWidth + 1) {
            failures.push({
              rule: "context-strip-bounds",
              message:
                "Context row exceeds clientWidth: " + labelSpan.textContent.trim(),
              boxRect: roundRect(boxRect),
            });
          }
          const pills = Array.from(row.children).filter((ch) => ch !== labelSpan);
          for (const pill of pills) {
            if (!isVisible(pill)) continue;
            const pr = pill.getBoundingClientRect();
            if (pr.right > clientWidth + 1 || pr.right > boxRect.right + 1) {
              failures.push({
                rule: "chapter-pill-overflow",
                message:
                  "Context pill overflows (" +
                  labelSpan.textContent.trim() +
                  "): " +
                  describeEl(pill),
                pillRect: roundRect(pr),
                boxRect: roundRect(boxRect),
              });
            }
          }
        }
      }

      // 5. Formula sheet "Back to Ch. ..." link
      if (isFormulaSheet && main) {
        const backLink = Array.from(main.querySelectorAll("a")).find((a) =>
          (a.textContent || "").includes("Back to Ch.")
        );
        if (!backLink) {
          failures.push({
            rule: "formula-back-link-missing",
            message: 'Missing "Back to Ch. ..." link on formula sheet',
          });
        } else {
          const br = backLink.getBoundingClientRect();
          if (br.right > clientWidth + 1 || br.left < -1) {
            failures.push({
              rule: "formula-back-link-overflow",
              message:
                "Formula sheet back link exceeds clientWidth: " +
                describeEl(backLink),
              rect: roundRect(br),
            });
          }
        }
      }

      // 6. <main> visible interactive controls & ThreeOrbitViewport overlay controls
      if (main) {
        // 6a. ThreeOrbitViewport overlay bars
        const canvases = Array.from(main.querySelectorAll("canvas")).filter(isVisible);
        for (const canvas of canvases) {
          const mount = canvas.parentElement;
          const viewportWrapper = mount?.parentElement;
          if (!viewportWrapper) continue;
          const wrapperRect = viewportWrapper.getBoundingClientRect();
          const overlayBar = Array.from(viewportWrapper.children).find((ch) => {
            if (ch === mount) return false;
            const st = getComputedStyle(ch);
            return (
              st.position === "absolute" &&
              ((ch.textContent || "").includes("Reset View") ||
                (ch.textContent || "").includes("PNG"))
            );
          });
          if (overlayBar) {
            const items = [];
            for (const child of overlayBar.children) {
              // If child is a container for buttons (e.g. PNG + Reset View + headerRightSlot), inspect its direct interactive/badge items
              const childButtons = Array.from(
                child.querySelectorAll("button, a, select, input, [role='button']")
              ).filter(isVisible);
              if (childButtons.length > 0) {
                items.push(...childButtons);
              } else if (isVisible(child)) {
                items.push(child);
              }
            }
            for (const item of items) {
              const r = item.getBoundingClientRect();
              if (r.right > clientWidth + 1 || r.right > wrapperRect.right + 1 || r.left < -1) {
                failures.push({
                  rule: "three-overlay-bounds",
                  message:
                    "ThreeOrbitViewport overlay item overflows: " + describeEl(item),
                  rect: roundRect(r),
                  wrapperRect: roundRect(wrapperRect),
                });
              }
            }
            for (let i = 0; i < items.length; i++) {
              for (let j = i + 1; j < items.length; j++) {
                const a = items[i];
                const b = items[j];
                if (a.contains(b) || b.contains(a)) continue;
                const ra = a.getBoundingClientRect();
                const rb = b.getBoundingClientRect();
                if (rectsIntersect(ra, rb, 1)) {
                  failures.push({
                    rule: "three-overlay-overlap",
                    message:
                      "ThreeOrbitViewport overlay items overlap: " +
                      describeEl(a) +
                      " <-> " +
                      describeEl(b),
                    rectA: roundRect(ra),
                    rectB: roundRect(rb),
                  });
                }
              }
            }
          }
        }

        // 6b. All visible interactive controls inside <main>
        const mainControls = Array.from(
          main.querySelectorAll(
            "button, input:not([type='hidden']), select, textarea, [role='button'], [role='tab'], [role='slider'], a"
          )
        ).filter((el) => {
          if (!isVisible(el)) return false;
          if (el.tagName === "A") {
            // Skip inline prose links inside paragraphs/lists that wrap across lines
            const st = getComputedStyle(el);
            if (st.display === "inline") return false;
          }
          return true;
        });

        for (const el of mainControls) {
          const r = el.getBoundingClientRect();
          const scrollParent = hasScrollableXAncestor(el, main);
          if (scrollParent) {
            const ox = getComputedStyle(scrollParent).overflowX;
            if (ox === "auto" || ox === "scroll") {
              const pr = scrollParent.getBoundingClientRect();
              if (pr.right <= clientWidth + 1 && pr.left >= -1) continue;
            }
          }
          if (r.right > clientWidth + 1 || r.left < -1) {
            failures.push({
              rule: "main-control-bounds",
              message: "Interactive control exceeds viewport: " + describeEl(el),
              rect: roundRect(r),
            });
          }
        }

        for (let i = 0; i < mainControls.length; i++) {
          for (let j = i + 1; j < mainControls.length; j++) {
            const a = mainControls[i];
            const b = mainControls[j];
            if (a.contains(b) || b.contains(a)) continue;
            const ra = a.getBoundingClientRect();
            const rb = b.getBoundingClientRect();
            if (rectsIntersect(ra, rb, 1)) {
              failures.push({
                rule: "main-control-overlap",
                message:
                  "Main interactive controls intersect: " +
                  describeEl(a) +
                  " <-> " +
                  describeEl(b),
                rectA: roundRect(ra),
                rectB: roundRect(rb),
              });
            }
          }
        }
      }

      return {
        clientWidth,
        scrollWidth,
        failures,
      };
    })()`
  );
}

async function testInteractiveOverlaysAt375(cdp, sessionId, baseUrl) {
  await cdp.send(
    "Emulation.setDeviceMetricsOverride",
    {
      width: 375,
      height: 812,
      deviceScaleFactor: 2,
      mobile: true,
      screenWidth: 375,
      screenHeight: 812,
    },
    sessionId
  );

  await navigateAndWaitReady(cdp, sessionId, `${baseUrl}/`);

  const failures = [];

  async function findButtonTarget(matcherExpr) {
    return cdp.evalExpr(
      sessionId,
      `(() => {
        const btns = Array.from(document.querySelectorAll("header button"));
        const btn = btns.find((b) => ${matcherExpr});
        if (!btn) return { found: false };
        const r = btn.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const hit = document.elementFromPoint(cx, cy);
        const clickable = Boolean(hit && (btn === hit || btn.contains(hit)));
        return {
          found: true,
          cx,
          cy,
          clickable,
          hitDesc: hit ? hit.tagName.toLowerCase() + ' "' + (hit.textContent || "").trim().slice(0, 40) + '"' : "<null>",
          rect: { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height },
        };
      })()`
    );
  }

  async function waitBriefly(ms = 120) {
    await new Promise((r) => setTimeout(r, ms));
  }

  // Overlay 1: Engineering Math TOC Drawer (TextbookSidebar)
  {
    const trigger = await findButtonTarget(
      `(b.textContent || "").includes("Engineering Math")`
    );
    if (!trigger.found) {
      failures.push({
        rule: "overlay-eng-math-trigger",
        message: "Engineering Math TOC trigger button not found",
      });
    } else if (!trigger.clickable) {
      failures.push({
        rule: "overlay-eng-math-occluded",
        message: `Engineering Math trigger occluded at (${Math.round(trigger.cx)}, ${Math.round(trigger.cy)}) by ${trigger.hitDesc}`,
        rect: trigger.rect,
      });
    } else {
      await cdp.clickPoint(sessionId, trigger.cx, trigger.cy);
      await waitBriefly(150);

      const check = await cdp.evalExpr(
        sessionId,
        `(() => {
          const dlg = document.querySelector('dialog[aria-label="Engineering Math Volumes Table of Contents"]');
          if (!dlg || !dlg.open) return { open: false };
          const sheet = dlg.firstElementChild;
          const sr = sheet.getBoundingClientRect();
          const closeBtn = dlg.querySelector('button[aria-label="Close textbook table of contents"]');
          const cr = closeBtn ? closeBtn.getBoundingClientRect() : null;
          const hit = cr ? document.elementFromPoint(cr.left + cr.width / 2, cr.top + cr.height / 2) : null;
          return {
            open: true,
            sheetRect: { left: sr.left, top: sr.top, right: sr.right, bottom: sr.bottom, width: sr.width, height: sr.height },
            sheetScrollWidth: sheet.scrollWidth,
            sheetClientWidth: sheet.clientWidth,
            closeFound: Boolean(closeBtn),
            closeRect: cr ? { left: cr.left, top: cr.top, right: cr.right, bottom: cr.bottom, width: cr.width, height: cr.height } : null,
            closeClickable: Boolean(closeBtn && hit && (closeBtn === hit || closeBtn.contains(hit))),
            docScrollWidth: document.documentElement.scrollWidth,
            docClientWidth: document.documentElement.clientWidth,
          };
        })()`
      );

      if (!check.open) {
        failures.push({
          rule: "overlay-eng-math-open",
          message: "Engineering Math TOC drawer did not open",
        });
      } else {
        if (check.sheetRect.right > 375 + 0.5 || check.sheetRect.left < -0.5) {
          failures.push({
            rule: "overlay-eng-math-bounds",
            message: "Engineering Math TOC sheet exceeds 375px viewport",
            sheetRect: check.sheetRect,
          });
        }
        if (check.sheetScrollWidth > check.sheetClientWidth + 1) {
          failures.push({
            rule: "overlay-eng-math-scroll",
            message: `Engineering Math TOC sheet scrollWidth (${check.sheetScrollWidth}) > clientWidth (${check.sheetClientWidth})`,
          });
        }
        if (!check.closeFound || !check.closeClickable) {
          failures.push({
            rule: "overlay-eng-math-close",
            message: "Engineering Math TOC Close button missing or not clickable",
            closeRect: check.closeRect,
          });
        } else if (
          check.closeRect.right > check.sheetRect.right + 0.5 ||
          check.closeRect.left < check.sheetRect.left - 0.5
        ) {
          failures.push({
            rule: "overlay-eng-math-close-bounds",
            message: "Engineering Math TOC Close button outside sheet bounds",
            closeRect: check.closeRect,
            sheetRect: check.sheetRect,
          });
        } else {
          await cdp.clickPoint(
            sessionId,
            check.closeRect.left + check.closeRect.width / 2,
            check.closeRect.top + check.closeRect.height / 2
          );
          await waitBriefly(100);
          const stillOpen = await cdp.evalExpr(
            sessionId,
            `Boolean(document.querySelector('dialog[aria-label="Engineering Math Volumes Table of Contents"]')?.open)`
          );
          if (stillOpen) {
            failures.push({
              rule: "overlay-eng-math-close-failed",
              message: "Engineering Math TOC drawer remained open after clicking Close",
            });
          }
        }
      }
    }
  }

  // Overlay 2: Statistics TOC Drawer (StatisticsSidebar)
  {
    const trigger = await findButtonTarget(
      `(b.textContent || "").includes("Statistics")`
    );
    if (!trigger.found) {
      failures.push({
        rule: "overlay-stats-trigger",
        message: "Statistics TOC trigger button not found",
      });
    } else if (!trigger.clickable) {
      failures.push({
        rule: "overlay-stats-occluded",
        message: `Statistics trigger occluded at (${Math.round(trigger.cx)}, ${Math.round(trigger.cy)}) by ${trigger.hitDesc}`,
        rect: trigger.rect,
      });
    } else {
      await cdp.clickPoint(sessionId, trigger.cx, trigger.cy);
      await waitBriefly(150);

      const check = await cdp.evalExpr(
        sessionId,
        `(() => {
          const dlg = document.querySelector('dialog[aria-label="Statistics Volume Table of Contents"]');
          if (!dlg || !dlg.open) return { open: false };
          const sheet = dlg.firstElementChild;
          const sr = sheet.getBoundingClientRect();
          const closeBtn = dlg.querySelector('button[aria-label="Close statistics table of contents"]');
          const cr = closeBtn ? closeBtn.getBoundingClientRect() : null;
          const hit = cr ? document.elementFromPoint(cr.left + cr.width / 2, cr.top + cr.height / 2) : null;
          return {
            open: true,
            sheetRect: { left: sr.left, top: sr.top, right: sr.right, bottom: sr.bottom, width: sr.width, height: sr.height },
            sheetScrollWidth: sheet.scrollWidth,
            sheetClientWidth: sheet.clientWidth,
            closeFound: Boolean(closeBtn),
            closeRect: cr ? { left: cr.left, top: cr.top, right: cr.right, bottom: cr.bottom, width: cr.width, height: cr.height } : null,
            closeClickable: Boolean(closeBtn && hit && (closeBtn === hit || closeBtn.contains(hit))),
          };
        })()`
      );

      if (!check.open) {
        failures.push({
          rule: "overlay-stats-open",
          message: "Statistics TOC drawer did not open",
        });
      } else {
        if (check.sheetRect.right > 375 + 0.5 || check.sheetRect.left < -0.5) {
          failures.push({
            rule: "overlay-stats-bounds",
            message: "Statistics TOC sheet exceeds 375px viewport",
            sheetRect: check.sheetRect,
          });
        }
        if (check.sheetScrollWidth > check.sheetClientWidth + 1) {
          failures.push({
            rule: "overlay-stats-scroll",
            message: `Statistics TOC sheet scrollWidth (${check.sheetScrollWidth}) > clientWidth (${check.sheetClientWidth})`,
          });
        }
        if (!check.closeFound || !check.closeClickable) {
          failures.push({
            rule: "overlay-stats-close",
            message: "Statistics TOC Close button missing or not clickable",
            closeRect: check.closeRect,
          });
        } else if (
          check.closeRect.right > check.sheetRect.right + 0.5 ||
          check.closeRect.left < check.sheetRect.left - 0.5
        ) {
          failures.push({
            rule: "overlay-stats-close-bounds",
            message: "Statistics TOC Close button outside sheet bounds",
            closeRect: check.closeRect,
            sheetRect: check.sheetRect,
          });
        } else {
          await cdp.clickPoint(
            sessionId,
            check.closeRect.left + check.closeRect.width / 2,
            check.closeRect.top + check.closeRect.height / 2
          );
          await waitBriefly(100);
          const stillOpen = await cdp.evalExpr(
            sessionId,
            `Boolean(document.querySelector('dialog[aria-label="Statistics Volume Table of Contents"]')?.open)`
          );
          if (stillOpen) {
            failures.push({
              rule: "overlay-stats-close-failed",
              message: "Statistics TOC drawer remained open after clicking Close",
            });
          }
        }
      }
    }
  }

  // Overlay 3: Search Popover (NavbarSearch)
  {
    const trigger = await findButtonTarget(
      `(b.getAttribute("aria-label") || "").includes("Search")`
    );
    if (!trigger.found) {
      failures.push({
        rule: "overlay-search-trigger",
        message: "Search trigger button not found",
      });
    } else if (!trigger.clickable) {
      failures.push({
        rule: "overlay-search-occluded",
        message: `Search trigger occluded at (${Math.round(trigger.cx)}, ${Math.round(trigger.cy)}) by ${trigger.hitDesc}`,
        rect: trigger.rect,
      });
    } else {
      await cdp.clickPoint(sessionId, trigger.cx, trigger.cy);
      await waitBriefly(180);

      const check = await cdp.evalExpr(
        sessionId,
        `(() => {
          const dlg = document.querySelector("dialog.navbar-search-popover");
          const isOpen = Boolean(dlg && (dlg.matches(":popover-open") || dlg.open));
          if (!isOpen) return { open: false };
          const pr = dlg.getBoundingClientRect();
          const hr = document.querySelector("header").getBoundingClientRect();
          const input = dlg.querySelector('input[type="search"]');
          const ir = input ? input.getBoundingClientRect() : null;
          const closeBtn = dlg.querySelector('button[aria-label="Close search"]');
          const cr = closeBtn ? closeBtn.getBoundingClientRect() : null;
          return {
            open: true,
            popoverRect: { left: pr.left, top: pr.top, right: pr.right, bottom: pr.bottom, width: pr.width, height: pr.height },
            headerRect: { left: hr.left, top: hr.top, right: hr.right, bottom: hr.bottom, width: hr.width, height: hr.height },
            inputFound: Boolean(input),
            inputRect: ir ? { left: ir.left, top: ir.top, right: ir.right, bottom: ir.bottom } : null,
            closeRect: cr ? { left: cr.left, top: cr.top, right: cr.right, bottom: cr.bottom, width: cr.width, height: cr.height } : null,
            docScrollWidth: document.documentElement.scrollWidth,
            docClientWidth: document.documentElement.clientWidth,
            dlgScrollWidth: dlg.scrollWidth,
            dlgClientWidth: dlg.clientWidth,
          };
        })()`
      );

      if (!check.open) {
        failures.push({
          rule: "overlay-search-open",
          message: "Search popover did not open",
        });
      } else {
        if (check.popoverRect.top < check.headerRect.bottom - 1) {
          failures.push({
            rule: "overlay-search-overlaps-header",
            message: `Search popover top (${check.popoverRect.top}) overlaps header bottom (${check.headerRect.bottom})`,
            popoverRect: check.popoverRect,
            headerRect: check.headerRect,
          });
        }
        if (check.popoverRect.left < 8 || check.popoverRect.right > 367) {
          failures.push({
            rule: "overlay-search-gutters",
            message: `Search popover lacks symmetric gutters inside 375px (left=${check.popoverRect.left}, right=${check.popoverRect.right})`,
            popoverRect: check.popoverRect,
          });
        }
        if (check.docScrollWidth > check.docClientWidth) {
          failures.push({
            rule: "overlay-search-doc-overflow",
            message: `Opening Search caused document overflow (${check.docScrollWidth} > ${check.docClientWidth})`,
          });
        }
        if (check.dlgScrollWidth > check.dlgClientWidth + 1) {
          failures.push({
            rule: "overlay-search-internal-overflow",
            message: `Search popover internal scrollWidth (${check.dlgScrollWidth}) > clientWidth (${check.dlgClientWidth})`,
          });
        }
        if (!check.inputFound || !check.inputRect) {
          failures.push({
            rule: "overlay-search-input-missing",
            message: "Search input not found inside popover",
          });
        } else {
          await cdp.clickPoint(
            sessionId,
            (check.inputRect.left + check.inputRect.right) / 2,
            (check.inputRect.top + check.inputRect.bottom) / 2
          );
          await cdp.typeText(sessionId, "eigen");
          await waitBriefly(120);
          const typedCheck = await cdp.evalExpr(
            sessionId,
            `(() => {
              const dlg = document.querySelector("dialog.navbar-search-popover");
              const input = dlg?.querySelector('input[type="search"]');
              const links = dlg ? Array.from(dlg.querySelectorAll("a")) : [];
              return {
                value: input?.value || "",
                resultCount: links.length,
                docScrollWidth: document.documentElement.scrollWidth,
                docClientWidth: document.documentElement.clientWidth,
              };
            })()`
          );
          if (typedCheck.value !== "eigen" || typedCheck.resultCount === 0) {
            failures.push({
              rule: "overlay-search-input-usability",
              message: `Search input typing/filtering failed (value="${typedCheck.value}", results=${typedCheck.resultCount})`,
            });
          }
          if (typedCheck.docScrollWidth > typedCheck.docClientWidth) {
            failures.push({
              rule: "overlay-search-typed-overflow",
              message: `Search results caused document overflow (${typedCheck.docScrollWidth} > ${typedCheck.docClientWidth})`,
            });
          }
        }
        if (check.closeRect) {
          await cdp.clickPoint(
            sessionId,
            check.closeRect.left + check.closeRect.width / 2,
            check.closeRect.top + check.closeRect.height / 2
          );
          await waitBriefly(100);
        }
      }
    }
  }

  // Overlay 4: Mobile Menu (Menu button)
  {
    const trigger = await findButtonTarget(
      `b.getAttribute("aria-label") === "Open menu"`
    );
    if (!trigger.found) {
      failures.push({
        rule: "overlay-menu-trigger",
        message: "Mobile Menu trigger button not found",
      });
    } else if (!trigger.clickable) {
      failures.push({
        rule: "overlay-menu-occluded",
        message: `Mobile Menu trigger occluded at (${Math.round(trigger.cx)}, ${Math.round(trigger.cy)}) by ${trigger.hitDesc}`,
        rect: trigger.rect,
      });
    } else {
      await cdp.clickPoint(sessionId, trigger.cx, trigger.cy);
      await waitBriefly(120);

      const check = await cdp.evalExpr(
        sessionId,
        `(() => {
          const header = document.querySelector("header");
          const nav = Array.from(header.querySelectorAll('nav[aria-label="Primary"]')).find(
            (n) => getComputedStyle(n).display !== "none"
          );
          if (!nav) return { open: false };
          const links = Array.from(nav.querySelectorAll("a"));
          const linkRects = links.map((a) => {
            const r = a.getBoundingClientRect();
            return {
              text: (a.textContent || "").trim(),
              left: r.left,
              top: r.top,
              right: r.right,
              bottom: r.bottom,
            };
          });
          const overlaps = [];
          for (let i = 0; i < linkRects.length; i++) {
            for (let j = i + 1; j < linkRects.length; j++) {
              const a = linkRects[i];
              const b = linkRects[j];
              if (
                Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0.5 &&
                Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 0.5
              ) {
                overlaps.push([a.text, b.text]);
              }
            }
          }
          return {
            open: true,
            linkRects,
            overlaps,
            docScrollWidth: document.documentElement.scrollWidth,
            docClientWidth: document.documentElement.clientWidth,
          };
        })()`
      );

      if (!check.open) {
        failures.push({
          rule: "overlay-menu-open",
          message: "Mobile Menu drawer did not open",
        });
      } else {
        if (check.linkRects.length < 4) {
          failures.push({
            rule: "overlay-menu-links-count",
            message: `Expected >= 4 mobile menu links, found ${check.linkRects.length}`,
          });
        }
        for (const lr of check.linkRects) {
          if (lr.bottom > 812 + 0.5 || lr.left < -0.5 || lr.right > 375 + 0.5) {
            failures.push({
              rule: "overlay-menu-link-bounds",
              message: `Mobile menu link "${lr.text}" out of 375x812 viewport`,
              rect: lr,
            });
          }
        }
        if (check.overlaps.length > 0) {
          failures.push({
            rule: "overlay-menu-link-overlap",
            message: "Mobile menu links overlap",
            overlaps: check.overlaps,
          });
        }
        if (check.docScrollWidth > check.docClientWidth) {
          failures.push({
            rule: "overlay-menu-doc-overflow",
            message: `Mobile menu caused document overflow (${check.docScrollWidth} > ${check.docClientWidth})`,
          });
        }

        const closeTrigger = await findButtonTarget(
          `b.getAttribute("aria-label") === "Close menu"`
        );
        if (closeTrigger.found && closeTrigger.clickable) {
          await cdp.clickPoint(sessionId, closeTrigger.cx, closeTrigger.cy);
          await waitBriefly(100);
        }
      }
    }
  }

  return failures;
}

function killEdgeTree(child) {
  if (!child) return;
  if (process.platform === "win32" && child.pid) {
    try {
      execSync(`taskkill /PID ${child.pid} /T /F`, { stdio: "ignore" });
    } catch {
      // ignore if already exited
    }
  }
  if (child.exitCode === null) {
    try {
      child.kill("SIGKILL");
    } catch {
      // ignore
    }
  }
}

async function main() {
  if (!fs.existsSync(OUT_DIR)) {
    console.error(`Missing static build directory: ${OUT_DIR}. Run npm run build first.`);
    process.exit(1);
  }

  const userDataDir = fs.mkdtempSync(
    path.join(os.tmpdir(), "wannamath-mobile-edge-")
  );
  let serverInfo = null;
  let edgeInfo = null;
  let cdp = null;

  console.log("[verify-mobile-layout] Starting static server & Edge CDP...");
  try {
    serverInfo = await startStaticServer();
    console.log(`[verify-mobile-layout] Static server listening at ${serverInfo.baseUrl}`);
    edgeInfo = await launchEdge(userDataDir);
    console.log("[verify-mobile-layout] Edge launched, connecting CDP...");
    cdp = await CdpClient.connect(edgeInfo.wsEndpoint);

    const { targetId } = await cdp.send("Target.createTarget", {
      url: "about:blank",
    });
    const { sessionId } = await cdp.send("Target.attachToTarget", {
      targetId,
      flatten: true,
    });

    await cdp.send("Page.enable", {}, sessionId);
    await cdp.send("Runtime.enable", {}, sessionId);
    await cdp.send("DOM.enable", {}, sessionId);
    await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: true }, sessionId);

    const allFailures = [];
    let totalChecks = 0;

    for (let idx = 0; idx < ROUTES.length; idx++) {
      const route = ROUTES[idx];
      const firstVp = VIEWPORTS[0];
      await cdp.send(
        "Emulation.setDeviceMetricsOverride",
        {
          width: firstVp.width,
          height: firstVp.height,
          deviceScaleFactor: 2,
          mobile: true,
          screenWidth: firstVp.width,
          screenHeight: firstVp.height,
        },
        sessionId
      );

      const ready = await navigateAndWaitReady(
        cdp,
        sessionId,
        `${serverInfo.baseUrl}${route}`
      );

      for (let vIdx = 0; vIdx < VIEWPORTS.length; vIdx++) {
        const vp = VIEWPORTS[vIdx];
        totalChecks++;
        if (vIdx > 0) {
          await cdp.send(
            "Emulation.setDeviceMetricsOverride",
            {
              width: vp.width,
              height: vp.height,
              deviceScaleFactor: 2,
              mobile: true,
              screenWidth: vp.width,
              screenHeight: vp.height,
            },
            sessionId
          );
          await cdp.evalExpr(
            sessionId,
            `new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 60))))`
          );
        }

        const result = await inspectRouteLayout(cdp, sessionId, route, vp);
        if (vIdx === 0 && ready?.remainingSkeletons > 0) {
          result.failures.push({
            rule: "lazy-lab-hydration-timeout",
            message: `${ready.remainingSkeletons} lab skeleton(s) still loading after timeout`,
          });
        }
        if (result.failures.length > 0) {
          allFailures.push({
            scope: `${vp.name} ${route}`,
            scrollWidth: result.scrollWidth,
            clientWidth: result.clientWidth,
            failures: result.failures,
          });
        }
      }
      if ((idx + 1) % 8 === 0 || idx === ROUTES.length - 1) {
        console.log(
          `[verify-mobile-layout] Checked ${idx + 1}/${ROUTES.length} routes across ${VIEWPORTS.length} viewports...`
        );
      }
    }

    // Interactive Overlay States at 375x812 on /
    totalChecks += 4;
    const overlayFailures = await testInteractiveOverlaysAt375(
      cdp,
      sessionId,
      serverInfo.baseUrl
    );
    if (overlayFailures.length > 0) {
      allFailures.push({
        scope: "375x812 / [interactive-overlays]",
        failures: overlayFailures,
      });
    }

    // Regression Check: 320x568 on /how-to-use (scrollWidth <= clientWidth)
    totalChecks += 1;
    await cdp.send(
      "Emulation.setDeviceMetricsOverride",
      {
        width: 320,
        height: 568,
        deviceScaleFactor: 2,
        mobile: true,
        screenWidth: 320,
        screenHeight: 568,
      },
      sessionId
    );
    const howToReady = await navigateAndWaitReady(
      cdp,
      sessionId,
      `${serverInfo.baseUrl}/how-to-use`
    );
    const howTo320 = await inspectRouteLayout(cdp, sessionId, "/how-to-use", {
      name: "320x568",
      width: 320,
      height: 568,
    });
    const howTo320Failures = howTo320.failures.filter(
      (f) => f.rule === "document-overflow"
    );
    if (howToReady?.remainingSkeletons > 0) {
      howTo320Failures.push({
        rule: "lazy-lab-hydration-timeout",
        message: `${howToReady.remainingSkeletons} lab skeleton(s) still loading at 320x568`,
      });
    }
    if (howTo320Failures.length > 0) {
      allFailures.push({
        scope: "320x568 /how-to-use [regression]",
        scrollWidth: howTo320.scrollWidth,
        clientWidth: howTo320.clientWidth,
        failures: howTo320Failures,
      });
    }

    console.log("=== Mobile Layout Verification Summary ===");
    console.log({
      routesTested: ROUTES.length,
      viewportsTested: VIEWPORTS.map((v) => v.name),
      totalRouteViewportChecks: ROUTES.length * VIEWPORTS.length,
      regressionChecks: ["320x568 /how-to-use", "375x812 .doodle-frame.hidden"],
      interactiveOverlaySuites: 4,
      totalChecks,
      failedScopes: allFailures.length,
    });

    if (allFailures.length > 0) {
      console.error("\n=== Mobile Layout Failures ===");
      for (const item of allFailures) {
        console.error(`\n[FAIL] ${item.scope}`);
        if (item.scrollWidth !== undefined) {
          console.error(
            `  scrollWidth=${item.scrollWidth}, clientWidth=${item.clientWidth}`
          );
        }
        for (const f of item.failures) {
          console.error(`  - (${f.rule}) ${f.message}`);
          const extras = { ...f };
          delete extras.rule;
          delete extras.message;
          if (Object.keys(extras).length > 0) {
            console.error(`    details: ${JSON.stringify(extras)}`);
          }
        }
      }
      process.exitCode = 1;
    } else {
      console.log("ALL MOBILE VIEWPORT & OVERLAY CHECKS PASSED.");
      process.exitCode = 0;
    }
  } finally {
    if (cdp) {
      try {
        await cdp.send("Browser.close", {}, undefined, 3000);
      } catch {
        // ignore
      }
      cdp.close();
    }
    if (edgeInfo?.child) {
      killEdgeTree(edgeInfo.child);
    }
    if (serverInfo?.server) {
      serverInfo.server.closeAllConnections?.();
      await new Promise((resolve) => serverInfo.server.close(resolve));
    }
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // ignore temp cleanup errors on Windows file handles if brief lock remains
    }
  }
}

main().catch((err) => {
  console.error("FATAL:", err);
  process.exit(1);
});
