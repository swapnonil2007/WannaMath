"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Box, Eye, Grid, RotateCcw } from "lucide-react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import {
  UnifiedMathFormulaBar,
  type MathFormulaField,
} from "@/components/math/UnifiedMathFormulaBar";
import { compileMathExpression } from "@/lib/mathParser";
import {
  createDemandDrivenRenderLoop,
  type DemandDrivenRenderLoopHandle,
} from "@/components/visualizations/primitives/demandRenderLoop";
import {
  attachWebGLContextListeners,
  createSafeWebGLRenderer,
  WebGLFallbackNotice,
} from "@/components/visualizations/primitives/webglSafe";
import {
  LabShareExportBar,
  parseParamEnum,
  parseParamInt,
  parseParamString,
  readLabUrlParams,
} from "@/components/visualizations/primitives";

type SurfaceId = "paraboloid" | "saddle" | "wave" | "plane" | "custom";
type DomainShapeId = "rectangle" | "triangle" | "sector" | "spandrel" | "custom";
type SampleRule = "midpoint" | "lower" | "upper";

interface SurfacePreset {
  id: Exclude<SurfaceId, "custom">;
  name: string;
  expr: string;
  engineeringNote: string;
}

const SURFACE_PRESETS: SurfacePreset[] = [
  {
    id: "paraboloid",
    name: "Elliptic Paraboloid Dome",
    expr: "1.85 - 0.45*(x^2 + y^2)",
    engineeringNote:
      "Models laminar velocity profile in a duct or acoustic pressure dome.",
  },
  {
    id: "plane",
    name: "Hydrostatic Pressure Plane",
    expr: "0.45 + 0.65*x + 0.50*y",
    engineeringNote:
      "Models linearly varying hydrostatic pressure or eccentric axial stress on a footing.",
  },
  {
    id: "saddle",
    name: "Hyperbolic Twist Surface",
    expr: "0.65 + 0.75*x*y",
    engineeringNote:
      "Bilinear finite-element shape function interpolation over a quadrilateral patch.",
  },
  {
    id: "wave",
    name: "Harmonic Standing Mode",
    expr: "1.15 + 0.55*cos(1.6*x)*cos(1.6*y)",
    engineeringNote:
      "Fundamental vibration mode shape of an elastic rectangular membrane.",
  },
];

const DOMAIN_PRESETS: {
  id: Exclude<DomainShapeId, "custom">;
  label: string;
  xMinExpr: string;
  xMaxExpr: string;
  yMinExpr: string;
  yMaxExpr: string;
}[] = [
  {
    id: "rectangle",
    label: "Rectangle ([0, 1.4]²)",
    xMinExpr: "0",
    xMaxExpr: "1.4",
    yMinExpr: "0",
    yMaxExpr: "1.4",
  },
  {
    id: "triangle",
    label: "Triangle (0 ≤ y ≤ x)",
    xMinExpr: "0",
    xMaxExpr: "1.4",
    yMinExpr: "0",
    yMaxExpr: "x",
  },
  {
    id: "sector",
    label: "Quarter Disk (x² + y² ≤ 1)",
    xMinExpr: "0",
    xMaxExpr: "1",
    yMinExpr: "0",
    yMaxExpr: "sqrt(1 - x^2)",
  },
  {
    id: "spandrel",
    label: "Spandrel (x² ≤ y ≤ 1)",
    xMinExpr: "0",
    xMaxExpr: "1",
    yMinExpr: "x^2",
    yMaxExpr: "1",
  },
];

// 5-point Gauss-Legendre nodes/weights on [0, 1] for accurate reference integral
const GL_NODES = [
  0.046910077, 0.230765345, 0.5, 0.769234655, 0.953089923,
];
const GL_WEIGHTS = [
  0.1184634425, 0.2393143352, 0.2844444444, 0.2393143352, 0.1184634425,
];

function computeExactVolume(
  fn: (x: number, y: number) => number,
  xMin: number,
  xMax: number,
  yBoundsFn: (x: number) => [number, number]
): number {
  const N = 20;
  const dx = (xMax - xMin) / N;
  if (dx <= 0) return 0;
  let total = 0;

  for (let i = 0; i < N; i++) {
    const x0 = xMin + i * dx;
    for (let gx = 0; gx < 5; gx++) {
      const x = x0 + GL_NODES[gx] * dx;
      const wx = GL_WEIGHTS[gx] * dx;

      const [yMin, yMax] = yBoundsFn(x);
      const ySpan = yMax - yMin;
      if (ySpan <= 0) continue;

      const M = 10;
      const dy = ySpan / M;
      for (let j = 0; j < M; j++) {
        const y0 = yMin + j * dy;
        for (let gy = 0; gy < 5; gy++) {
          const y = y0 + GL_NODES[gy] * dy;
          const wy = GL_WEIGHTS[gy] * dy;
          total += fn(x, y) * wx * wy;
        }
      }
    }
  }
  return total;
}

export function RiemannVolumeLab() {
  const labContainerRef = useRef<HTMLElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const prismGroupRef = useRef<THREE.Group | null>(null);
  const surfaceGroupRef = useRef<THREE.Group | null>(null);
  const renderLoopRef = useRef<DemandDrivenRenderLoopHandle | null>(null);
  const [webglState, setWebglState] = useState<"ok" | "unavailable" | "lost">(
    "ok"
  );

  const [surfaceId, setSurfaceId] = useState<SurfaceId>("paraboloid");
  const [surfaceExpr, setSurfaceExpr] = useState<string>(
    SURFACE_PRESETS[0].expr
  );

  const [domainShape, setDomainShape] = useState<DomainShapeId>("rectangle");
  const [xMinExpr, setXMinExpr] = useState<string>("0");
  const [xMaxExpr, setXMaxExpr] = useState<string>("1.4");
  const [yMinExpr, setYMinExpr] = useState<string>("0");
  const [yMaxExpr, setYMaxExpr] = useState<string>("1.4");

  const [nx, setNx] = useState<number>(8);
  const [ny, setNy] = useState<number>(8);
  const [sampleRule, setSampleRule] = useState<SampleRule>("midpoint");
  const [showSmoothSurface, setShowSmoothSurface] = useState<boolean>(true);
  const [selectedCell, setSelectedCell] = useState<[number, number]>([3, 2]);

  useEffect(() => {
    const params = readLabUrlParams("riemann-volume");
    if (!params) return;
    const surf = parseParamEnum(
      params,
      "surf",
      ["paraboloid", "saddle", "wave", "plane", "custom"] as const,
      "paraboloid"
    );
    const surfPreset = SURFACE_PRESETS.find((p) => p.id === surf);
    if (surfPreset) {
      setSurfaceId(surfPreset.id);
      setSurfaceExpr(surfPreset.expr);
    } else {
      const expr = parseParamString(params, "expr", 140, "");
      if (expr) {
        setSurfaceId("custom");
        setSurfaceExpr(expr);
      }
    }

    const dom = parseParamEnum(
      params,
      "dom",
      ["rectangle", "triangle", "sector", "spandrel", "custom"] as const,
      "rectangle"
    );
    const domPreset = DOMAIN_PRESETS.find((d) => d.id === dom);
    if (domPreset) {
      setDomainShape(domPreset.id);
      setXMinExpr(domPreset.xMinExpr);
      setXMaxExpr(domPreset.xMaxExpr);
      setYMinExpr(domPreset.yMinExpr);
      setYMaxExpr(domPreset.yMaxExpr);
    } else {
      setDomainShape("custom");
      setXMinExpr(parseParamString(params, "x0", 60, "0"));
      setXMaxExpr(parseParamString(params, "x1", 60, "1.4"));
      setYMinExpr(parseParamString(params, "y0", 80, "0"));
      setYMaxExpr(parseParamString(params, "y1", 80, "1.4"));
    }

    setNx(parseParamInt(params, "nx", 2, 24, 8));
    setNy(parseParamInt(params, "ny", 2, 24, 8));
    setSampleRule(
      parseParamEnum(params, "rule", ["midpoint", "lower", "upper"] as const, "midpoint")
    );
  }, []);

  const compiledSurface = useMemo(
    () => compileMathExpression(surfaceExpr, ["x", "y"], 0),
    [surfaceExpr]
  );

  const compiledXMin = useMemo(
    () => compileMathExpression(xMinExpr, [], 0),
    [xMinExpr]
  );
  const compiledXMax = useMemo(
    () => compileMathExpression(xMaxExpr, [], 1.4),
    [xMaxExpr]
  );
  const compiledYMin = useMemo(
    () => compileMathExpression(yMinExpr, ["x"], 0),
    [yMinExpr]
  );
  const compiledYMax = useMemo(
    () => compileMathExpression(yMaxExpr, ["x"], 1.4),
    [yMaxExpr]
  );

  const evalF = React.useCallback(
    (x: number, y: number) => Math.max(0, compiledSurface.evaluate({ x, y })),
    [compiledSurface]
  );

  const xRange = useMemo((): [number, number] => {
    const a = Math.max(-4, Math.min(4, compiledXMin.evaluate({})));
    const b = Math.max(a + 0.05, Math.min(4, compiledXMax.evaluate({})));
    return [a, b];
  }, [compiledXMin, compiledXMax]);

  const evalYBounds = React.useCallback(
    (x: number): [number, number] => {
      const y1 = Math.max(-4, Math.min(4, compiledYMin.evaluate({ x })));
      const y2 = Math.max(y1, Math.min(4, compiledYMax.evaluate({ x })));
      return [y1, y2];
    },
    [compiledYMin, compiledYMax]
  );

  const activeEngineeringNote = useMemo(() => {
    const match = SURFACE_PRESETS.find((s) => s.id === surfaceId);
    return (
      match?.engineeringNote ??
      "Custom user-defined multivariable surface z = f(x, y) integrated over custom 2D region R."
    );
  }, [surfaceId]);

  // Compute bounding box in y across [xMin, xMax] and partition cells
  const partitionData = useMemo(() => {
    const [xMin, xMax] = xRange;
    let yBoxMin = Infinity;
    let yBoxMax = -Infinity;
    const S = 32;
    for (let s = 0; s <= S; s++) {
      const xs = xMin + (s / S) * (xMax - xMin);
      const [y1, y2] = evalYBounds(xs);
      if (y1 < yBoxMin) yBoxMin = y1;
      if (y2 > yBoxMax) yBoxMax = y2;
    }
    if (!Number.isFinite(yBoxMin)) yBoxMin = 0;
    if (!Number.isFinite(yBoxMax) || yBoxMax <= yBoxMin) yBoxMax = yBoxMin + 1;

    const dx = (xMax - xMin) / nx;
    const dy = (yBoxMax - yBoxMin) / ny;
    const dA = dx * dy;
    const cells: {
      i: number;
      j: number;
      x0: number;
      y0: number;
      xc: number;
      yc: number;
      xs: number;
      ys: number;
      height: number;
      dV: number;
      inside: boolean;
    }[] = [];

    let riemannSum = 0;
    let activeCount = 0;

    for (let i = 0; i < nx; i++) {
      const x0 = xMin + i * dx;
      const xc = x0 + 0.5 * dx;
      const xs =
        sampleRule === "midpoint"
          ? xc
          : sampleRule === "lower"
          ? x0
          : x0 + dx;

      const [yLowerAtXc, yUpperAtXc] = evalYBounds(xc);

      for (let j = 0; j < ny; j++) {
        const y0 = yBoxMin + j * dy;
        const yc = y0 + 0.5 * dy;
        const ys =
          sampleRule === "midpoint"
            ? yc
            : sampleRule === "lower"
            ? y0
            : y0 + dy;

        const inside = yc >= yLowerAtXc - 1e-7 && yc <= yUpperAtXc + 1e-7;
        const height = inside ? evalF(xs, ys) : 0;
        const dV = inside ? height * dA : 0;

        if (inside) {
          riemannSum += dV;
          activeCount++;
        }

        cells.push({
          i,
          j,
          x0,
          y0,
          xc,
          yc,
          xs,
          ys,
          height,
          dV,
          inside,
        });
      }
    }

    const exactVol = computeExactVolume(evalF, xMin, xMax, evalYBounds);
    const absError = Math.abs(riemannSum - exactVol);
    const relErrorPct = exactVol > 0 ? (absError / exactVol) * 100 : 0;

    return {
      xMin,
      xMax,
      yBoxMin,
      yBoxMax,
      dx,
      dy,
      dA,
      cells,
      riemannSum,
      exactVol,
      absError,
      relErrorPct,
      activeCount,
    };
  }, [evalF, xRange, evalYBounds, nx, ny, sampleRule]);

  const inspectedCell = useMemo(() => {
    const [ci, cj] = selectedCell;
    const clampedI = Math.min(ci, nx - 1);
    const clampedJ = Math.min(cj, ny - 1);
    const match = partitionData.cells.find(
      (c) => c.i === clampedI && c.j === clampedJ && c.inside
    );
    if (match) return match;
    return partitionData.cells.find((c) => c.inside) ?? partitionData.cells[0];
  }, [selectedCell, nx, ny, partitionData.cells]);

  // Initialize Three.js Scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const renderer = createSafeWebGLRenderer({ antialias: true });
    if (!renderer) {
      setWebglState("unavailable");
      return;
    }

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 350;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#1E1F22");

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(2.85, 2.45, 2.85);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0.7, 0.65, 0.7);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.maxPolarAngle = Math.PI / 2 + 0.12;
    controls.minDistance = 1.6;
    controls.maxDistance = 8;

    scene.add(new THREE.AmbientLight(0xfffbe4, 0.75));
    const dirLight = new THREE.DirectionalLight(0xfffbe4, 0.75);
    dirLight.position.set(3.5, 5.5, 2.5);
    scene.add(dirLight);

    const grid = new THREE.GridHelper(2.2, 11, 0xaaa36d, 0x32353d);
    grid.position.set(0.7, 0, 0.7);
    scene.add(grid);

    const addAxis = (to: [number, number, number], hex: string) => {
      const geom = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(...to),
      ]);
      scene.add(
        new THREE.Line(geom, new THREE.LineBasicMaterial({ color: hex }))
      );
    };
    addAxis([1.85, 0, 0], "#8D9FCE"); // x
    addAxis([0, 0, 1.85], "#96B898"); // y
    addAxis([0, 2.15, 0], "#029091"); // z

    const prismGroup = new THREE.Group();
    const surfaceGroup = new THREE.Group();
    scene.add(prismGroup);
    scene.add(surfaceGroup);
    prismGroupRef.current = prismGroup;
    surfaceGroupRef.current = surfaceGroup;

    const renderLoop = createDemandDrivenRenderLoop({
      container,
      renderer,
      scene,
      camera,
      controls: controls as unknown as {
        update: () => boolean;
        addEventListener: (event: string, listener: () => void) => void;
        removeEventListener: (event: string, listener: () => void) => void;
      },
    });
    renderLoopRef.current = renderLoop;

    const detachContextListeners = attachWebGLContextListeners(
      renderer,
      () => setWebglState("lost"),
      () => {
        setWebglState("ok");
        renderLoop.requestRender(3);
      }
    );

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 350;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderLoop.requestRender(2);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      detachContextListeners();
      window.removeEventListener("resize", handleResize);
      renderLoop.dispose();
      renderLoopRef.current = null;
      controls.dispose();
      renderer.dispose();
    };
  }, []);

  // Rebuild 3D Riemann Prisms & Smooth Surface Mesh when parameters change
  useEffect(() => {
    const prismGroup = prismGroupRef.current;
    const surfaceGroup = surfaceGroupRef.current;
    if (!prismGroup || !surfaceGroup) return;

    const clearGroup = (grp: THREE.Group) => {
      while (grp.children.length > 0) {
        const obj = grp.children[0] as THREE.Mesh;
        if (obj.geometry) obj.geometry.dispose();
        grp.remove(obj);
      }
    };

    clearGroup(prismGroup);
    clearGroup(surfaceGroup);

    const { dx, dy, cells } = partitionData;

    const normalMat = new THREE.MeshLambertMaterial({
      color: "#029091",
      transparent: true,
      opacity: 0.72,
    });
    const highlightMat = new THREE.MeshLambertMaterial({
      color: "#D35323",
      transparent: true,
      opacity: 0.94,
    });
    const topCapHighlightMat = new THREE.MeshBasicMaterial({
      color: "#FBEAA4",
    });
    const edgeMat = new THREE.LineBasicMaterial({
      color: "#25272C",
      transparent: true,
      opacity: 0.55,
    });

    const boxGeom = new THREE.BoxGeometry(
      Math.max(0.01, dx * 0.96),
      1,
      Math.max(0.01, dy * 0.96)
    );
    const edgesGeom = new THREE.EdgesGeometry(boxGeom);

    for (const cell of cells) {
      if (!cell.inside || cell.height <= 0) continue;
      const isInspected =
        inspectedCell &&
        cell.i === inspectedCell.i &&
        cell.j === inspectedCell.j;

      const mesh = new THREE.Mesh(
        boxGeom,
        isInspected ? highlightMat : normalMat
      );
      mesh.scale.set(1, cell.height, 1);
      mesh.position.set(cell.xc, cell.height * 0.5, cell.yc);
      prismGroup.add(mesh);

      const wire = new THREE.LineSegments(edgesGeom, edgeMat);
      wire.scale.set(1, cell.height, 1);
      wire.position.set(cell.xc, cell.height * 0.5, cell.yc);
      prismGroup.add(wire);

      if (isInspected) {
        const capGeom = new THREE.PlaneGeometry(
          Math.max(0.01, dx * 0.96),
          Math.max(0.01, dy * 0.96)
        );
        capGeom.rotateX(-Math.PI / 2);
        const capMesh = new THREE.Mesh(capGeom, topCapHighlightMat);
        capMesh.position.set(cell.xc, cell.height + 0.004, cell.yc);
        prismGroup.add(capMesh);
      }
    }

    if (showSmoothSurface) {
      const res = 48;
      const positions: number[] = [];
      const indices: number[] = [];
      const [xMin, xMax] = xRange;

      for (let i = 0; i <= res; i++) {
        const u = i / res;
        const x = xMin + u * (xMax - xMin);
        const [yMin, yMax] = evalYBounds(x);
        for (let j = 0; j <= res; j++) {
          const v = j / res;
          const y = yMin + v * (yMax - yMin);
          const z = evalF(x, y);
          positions.push(x, z, y);
        }
      }

      for (let i = 0; i < res; i++) {
        for (let j = 0; j < res; j++) {
          const a = i * (res + 1) + j;
          const b = (i + 1) * (res + 1) + j;
          const c = (i + 1) * (res + 1) + (j + 1);
          const d = i * (res + 1) + (j + 1);
          indices.push(a, b, d);
          indices.push(b, c, d);
        }
      }

      const surfGeom = new THREE.BufferGeometry();
      surfGeom.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(positions, 3)
      );
      surfGeom.setIndex(indices);
      surfGeom.computeVertexNormals();

      const surfMat = new THREE.MeshLambertMaterial({
        color: "#8D9FCE",
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.48,
      });
      surfaceGroup.add(new THREE.Mesh(surfGeom, surfMat));

      const surfWire = new THREE.MeshBasicMaterial({
        color: "#FFFBE4",
        wireframe: true,
        transparent: true,
        opacity: 0.16,
      });
      surfaceGroup.add(new THREE.Mesh(surfGeom, surfWire));
    }
    renderLoopRef.current?.requestRender(2);
  }, [partitionData, inspectedCell, showSmoothSurface, xRange, evalF, evalYBounds]);

  // Dynamic boundary curve paths and coordinate mapping for 2D SVG
  const svgMapping = useMemo(() => {
    const maxExtent = Math.max(
      0.5,
      Math.abs(partitionData.xMax),
      Math.abs(partitionData.yBoxMax)
    );
    const scale = 155 / maxExtent;
    const toSvgX = (x: number) => 30 + x * scale;
    const toSvgY = (y: number) => 180 - y * scale;

    const lowerPts: string[] = [];
    const upperPts: string[] = [];
    const N = 48;
    const [xMin, xMax] = xRange;
    for (let i = 0; i <= N; i++) {
      const x = xMin + (i / N) * (xMax - xMin);
      const [y1, y2] = evalYBounds(x);
      lowerPts.push(
        `${i === 0 ? "M" : "L"} ${toSvgX(x).toFixed(1)} ${toSvgY(y1).toFixed(1)}`
      );
      upperPts.push(
        `${i === 0 ? "M" : "L"} ${toSvgX(x).toFixed(1)} ${toSvgY(y2).toFixed(1)}`
      );
    }

    return {
      scale,
      toSvgX,
      toSvgY,
      lowerCurvePath: lowerPts.join(" "),
      upperCurvePath: upperPts.join(" "),
    };
  }, [partitionData.xMax, partitionData.yBoxMax, xRange, evalYBounds]);

  const formulaFields = useMemo<MathFormulaField[]>(
    () => [
      {
        id: "surface",
        label: "Surface z = f(x, y)",
        shortLabel: "Integrand",
        value: surfaceExpr,
        onChange: (val) => {
          setSurfaceId("custom");
          setSurfaceExpr(val);
        },
        allowedVars: ["x", "y"],
        prefixLatex: "f(x,y) =",
        placeholder: "sqrt(1 - (x^2 + y^2))",
        accentHex: "#8D9FCE",
      },
      {
        id: "xMin",
        label: "Outer Lower Limit a",
        shortLabel: "Outer Lower",
        value: xMinExpr,
        onChange: (val) => {
          setDomainShape("custom");
          setXMinExpr(val);
        },
        allowedVars: [],
        prefixLatex: "a =",
        placeholder: "0",
        accentHex: "#8D9FCE",
      },
      {
        id: "xMax",
        label: "Outer Upper Limit b",
        shortLabel: "Outer Upper",
        value: xMaxExpr,
        onChange: (val) => {
          setDomainShape("custom");
          setXMaxExpr(val);
        },
        allowedVars: [],
        prefixLatex: "b =",
        placeholder: "1.4",
        accentHex: "#8D9FCE",
      },
      {
        id: "yMin",
        label: "Inner Lower Curve g₁(x)",
        shortLabel: "Inner Lower",
        value: yMinExpr,
        onChange: (val) => {
          setDomainShape("custom");
          setYMinExpr(val);
        },
        allowedVars: ["x"],
        prefixLatex: "g_1(x) =",
        placeholder: "0",
        accentHex: "#D5658B",
      },
      {
        id: "yMax",
        label: "Inner Upper Curve g₂(x)",
        shortLabel: "Inner Upper",
        value: yMaxExpr,
        onChange: (val) => {
          setDomainShape("custom");
          setYMaxExpr(val);
        },
        allowedVars: ["x"],
        prefixLatex: "g_2(x) =",
        placeholder: "sqrt(1 - x^2)",
        accentHex: "#B95869",
      },
    ],
    [surfaceExpr, xMinExpr, xMaxExpr, yMinExpr, yMaxExpr]
  );

  const assembledIntegralLatex = `\\int_{\\textcolor{#8D9FCE}{${compiledXMin.tex}}}^{\\textcolor{#8D9FCE}{${compiledXMax.tex}}}\\!\\int_{\\textcolor{#D5658B}{${compiledYMin.tex}}}^{\\textcolor{#B95869}{${compiledYMax.tex}}} \\left(${compiledSurface.tex}\\right)\\,dy\\,dx \\approx \\textcolor{#FBEAA4}{${partitionData.riemannSum.toFixed(
    4
  )}}`;

  return (
    <section
      ref={labContainerRef}
      id="riemann-volume"
      className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-4 space-y-3.5 scroll-mt-24"
    >
      {/* Lab Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)]">
            <Box className="w-4 h-4" aria-hidden="true" />
            <span>Lab 3.2.1A • Riemann Volume Convergence</span>
          </div>
          <h2 className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
            From 2D Partition Sub-Rectangles to 3D Riemann Columns
          </h2>
          <p className="font-math-serif text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl">
            Choose a preset or type your own surface <KaTeXMath math="z = f(x,y)" />{" "}
            and integration limits <KaTeXMath math="x \in [a,b],\; y \in [g_1(x), g_2(x)]" />{" "}
            below. Click any cell in the 2D domain grid to inspect its corresponding 3D column{" "}
            <KaTeXMath math="\Delta V_{ij} = f(x_i^*, y_j^*)\,\Delta A" />.
          </p>
        </div>

        {/* Share/Export + Live Convergence Readout Pill */}
        <div className="flex flex-col items-start lg:items-end gap-2">
          <LabShareExportBar
            labId="riemann-volume"
            exportBaseName="riemann-volume-3d"
            containerRef={labContainerRef}
            onCaptureCanvas={() =>
              renderLoopRef.current?.captureDataUrl("image/png") ?? null
            }
            getShareParams={() => ({
              surf: surfaceId,
              expr: surfaceId === "custom" ? surfaceExpr : undefined,
              dom: domainShape,
              x0: domainShape === "custom" ? xMinExpr : undefined,
              x1: domainShape === "custom" ? xMaxExpr : undefined,
              y0: domainShape === "custom" ? yMinExpr : undefined,
              y1: domainShape === "custom" ? yMaxExpr : undefined,
              nx,
              ny,
              rule: sampleRule,
            })}
          />
          <div className="grid grid-cols-1 min-[360px]:grid-cols-3 gap-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-2.5 text-center font-tabular-mono w-full sm:w-auto [&>*]:min-w-0">
          <div className="px-2">
            <span className="text-[10px] uppercase text-[var(--text-muted)] block">
              Riemann Sum S
            </span>
            <span className="text-sm font-semibold text-[var(--math-ink-diff)]">
              {partitionData.riemannSum.toFixed(4)}
            </span>
          </div>
          <div className="px-2 min-[360px]:border-x border-[var(--border-subtle)]">
            <span className="text-[10px] uppercase text-[var(--text-muted)] block">
              Exact Volume V
            </span>
            <span className="text-sm font-semibold text-[var(--math-ink-y)]">
              {partitionData.exactVol.toFixed(4)}
            </span>
          </div>
          <div className="px-2">
            <span className="text-[10px] uppercase text-[var(--text-muted)] block">
              Rel. Error
            </span>
            <span className="text-sm font-semibold text-[var(--math-ink-sweep)]">
              {partitionData.relErrorPct.toFixed(2)}%
            </span>
          </div>
          </div>
        </div>
      </div>

      {/* Top Controls Bar: Surface Preset, Domain Shape, Sample Rule */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 [&>*]:min-w-0">
        {/* 1. Surface Selector */}
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 space-y-1.5">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
            1. Integrand Surface Presets
          </span>
          <div className="grid grid-cols-2 gap-1">
            {SURFACE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                aria-pressed={surfaceId === preset.id}
                onClick={() => {
                  setSurfaceId(preset.id);
                  setSurfaceExpr(preset.expr);
                }}
                className={`px-2 py-1 text-xs font-medium text-left border transition-colors cursor-pointer ${
                  surfaceId === preset.id
                    ? "border-[var(--border-strong)] bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {preset.name}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Domain Shape Selector */}
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 space-y-1.5">
          <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
            2. Base Region R Presets
          </span>
          <div className="grid grid-cols-2 gap-1">
            {DOMAIN_PRESETS.map((d) => (
              <button
                key={d.id}
                type="button"
                aria-pressed={domainShape === d.id}
                onClick={() => {
                  setDomainShape(d.id);
                  setXMinExpr(d.xMinExpr);
                  setXMaxExpr(d.xMaxExpr);
                  setYMinExpr(d.yMinExpr);
                  setYMaxExpr(d.yMaxExpr);
                }}
                className={`px-2 py-1 text-xs font-medium text-left border transition-colors cursor-pointer ${
                  domainShape === d.id
                    ? "border-[var(--border-strong)] bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-[var(--text-muted)] font-tabular-mono">
            Active Columns: {partitionData.activeCount} / {nx * ny} cells
          </p>
        </div>

        {/* 3. Sample Point Rule & Surface Overlay Toggle */}
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 space-y-1.5 flex flex-col justify-between">
          <div className="space-y-1.5">
            <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] block">
              3. Sample Point (xᵢ*, yⱼ*) &amp; Mesh
            </span>
            <div className="grid grid-cols-1 min-[360px]:grid-cols-3 gap-1 [&>*]:min-w-0">
              {(
                [
                  { id: "midpoint", label: "Midpoint" },
                  { id: "lower", label: "Lower-Left" },
                  { id: "upper", label: "Upper-Right" },
                ] as const
              ).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  aria-pressed={sampleRule === r.id}
                  onClick={() => setSampleRule(r.id)}
                  className={`px-2 py-1 text-xs font-medium border transition-colors cursor-pointer ${
                    sampleRule === r.id
                      ? "border-[var(--border-strong)] bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] font-semibold"
                      : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            aria-pressed={showSmoothSurface}
            onClick={() => setShowSmoothSurface((v) => !v)}
            className="w-full px-2.5 py-1 border border-[var(--border-strong)] bg-[var(--bg-panel)] hover:bg-[var(--bg-panel-elevated)] text-xs font-tabular-mono text-[var(--text-primary)] flex items-center justify-center gap-2 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[var(--math-ink-x)]" aria-hidden="true" />
            <span>
              {showSmoothSurface
                ? "Hide Smooth Surface Overlay"
                : "Show Smooth Surface Overlay"}
            </span>
          </button>
        </div>
      </div>

      {/* Unified Single-Box Formula Composer for Surface f(x, y) and All 4 Region Limits */}
      <UnifiedMathFormulaBar
        fields={formulaFields}
        assembledLatex={assembledIntegralLatex}
        assembledLabel={`Riemann Sum S(${nx}×${ny}) ≈ ${partitionData.riemannSum.toFixed(4)}`}
        compact
      />

      {/* Main Split Workspace: Left 3D WebGL + Right 2D Interactive Partition Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: 3D WebGL Riemann Prism Viewport */}
        <figure className="lg:col-span-7 min-w-0 border border-[var(--border-subtle)] bg-[#1E1F22] flex flex-col justify-between relative">
          <div className="absolute top-2 left-2 right-2 sm:top-2.5 sm:left-2.5 sm:right-auto max-w-[calc(100%-1rem)] z-10 px-2.5 py-1 bg-[#25272C] border border-[#383B43] text-[11px] font-tabular-mono text-[#FFFBE4] flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>3D Riemann Columns (Drag to Orbit)</span>
            <span className="text-[#8D9FCE]">x</span>
            <span className="text-[#96B898]">y</span>
            <span className="text-[#28B7B8]">z</span>
          </div>

          <div
            ref={mountRef}
            className={
              webglState === "ok" ? "w-full h-[350px] cursor-grab" : "hidden"
            }
          />
          {webglState !== "ok" && (
            <WebGLFallbackNotice
              heightClassName="h-[350px]"
              contextLost={webglState === "lost"}
            />
          )}

          <figcaption className="px-3.5 py-2.5 border-t border-[#383B43] bg-[#25272C] flex flex-wrap items-center justify-between gap-2 text-xs font-tabular-mono text-[#CCC8B8]">
            <span>
              Inspected Column ({inspectedCell?.i ?? 0}, {inspectedCell?.j ?? 0}
              ):{" "}
              <strong className="text-[var(--math-ink-diff)]">
                z = {inspectedCell?.height.toFixed(3)}
              </strong>
            </span>
            <span>
              Patch Area ΔA ={" "}
              <strong className="text-[#8D9FCE]">
                {partitionData.dA.toFixed(4)}
              </strong>
            </span>
            <span>
              Column Volume ΔV ={" "}
              <strong className="text-[#EF7547]">
                {inspectedCell?.dV.toFixed(4)}
              </strong>
            </span>
          </figcaption>
        </figure>

        {/* Right: 2D Partition Grid + Subdivision Sliders + Engineering Note */}
        <div className="lg:col-span-5 min-w-0 flex flex-col justify-between gap-3">
          {/* Interactive 2D Partition Grid (Click any cell to inspect) */}
          <figure className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 flex flex-col items-center">
            <div className="w-full flex items-center justify-between text-xs font-tabular-mono text-[var(--text-muted)] mb-1.5">
              <span className="flex items-center gap-1.5">
                <Grid className="w-3.5 h-3.5 text-[var(--math-ink-z)]" aria-hidden="true" />
                <span>2D Partition Grid (Click Cell to Inspect)</span>
              </span>
              <span className="text-[var(--math-ink-sweep)]">
                ({inspectedCell?.xc.toFixed(2)}, {inspectedCell?.yc.toFixed(2)})
              </span>
            </div>

            <svg
              viewBox="0 0 210 200"
              className="w-full max-w-[215px] h-auto select-none"
              role="img"
              aria-label="Interactive 2D partition grid of the integration domain R"
            >
              {/* Dynamic Lower & Upper Boundary Curves */}
              <path
                d={svgMapping.lowerCurvePath}
                fill="none"
                stroke="#D5658B"
                strokeWidth="2"
                strokeDasharray="3 2"
              />
              <path
                d={svgMapping.upperCurvePath}
                fill="none"
                stroke="#B95869"
                strokeWidth="2"
                strokeDasharray="3 2"
              />

              {/* Partition Sub-Rectangles */}
              {partitionData.cells.map((cell) => {
                const svgX = svgMapping.toSvgX(cell.x0);
                const svgW = partitionData.dx * svgMapping.scale;
                const svgH = partitionData.dy * svgMapping.scale;
                const svgY = svgMapping.toSvgY(cell.y0 + partitionData.dy);
                const isSelected =
                  inspectedCell &&
                  cell.i === inspectedCell.i &&
                  cell.j === inspectedCell.j;

                return (
                  <rect
                    key={`${cell.i}-${cell.j}`}
                    x={svgX}
                    y={svgY}
                    width={Math.max(1, svgW)}
                    height={Math.max(1, svgH)}
                    fill={
                      !cell.inside
                        ? "transparent"
                        : isSelected
                        ? "#D35323"
                        : "#029091"
                    }
                    fillOpacity={!cell.inside ? 0 : isSelected ? 0.85 : 0.34}
                    stroke={isSelected ? "var(--math-plot-diff)" : "#383B43"}
                    strokeWidth={isSelected ? 1.6 : 0.6}
                    className={cell.inside ? "cursor-pointer" : ""}
                    onClick={() => {
                      if (cell.inside) {
                        setSelectedCell([cell.i, cell.j]);
                      }
                    }}
                  />
                );
              })}

              {/* Axes */}
              <line
                x1={30}
                y1={180}
                x2={195}
                y2={180}
                stroke="#8D9FCE"
                strokeWidth="1.5"
              />
              <line
                x1={30}
                y1={180}
                x2={30}
                y2={14}
                stroke="#96B898"
                strokeWidth="1.5"
              />
              <text
                x={198}
                y={183}
                fill="var(--math-ink-x)"
                fontSize="11"
                fontFamily="monospace"
              >
                x
              </text>
              <text
                x={26}
                y={11}
                fill="var(--math-ink-y)"
                fontSize="11"
                fontFamily="monospace"
              >
                y
              </text>
            </svg>
          </figure>

          {/* Subdivision Sliders Nx and Ny */}
          <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
            <div className="flex items-center justify-between text-xs font-tabular-mono">
              <span className="text-[var(--text-muted)] uppercase">
                Mesh Resolution Controls
              </span>
              <button
                type="button"
                onClick={() => {
                  setNx(8);
                  setNy(8);
                }}
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Reset (8×8)</span>
              </button>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-tabular-mono">
                <label htmlFor="riemann-nx" className="text-[var(--math-ink-x)]">
                  x-Subdivisions (Nₓ = {nx}, Δx = {partitionData.dx.toFixed(3)})
                </label>
              </div>
              <input
                id="riemann-nx"
                type="range"
                min={2}
                max={22}
                step={1}
                value={nx}
                onChange={(e) => setNx(parseInt(e.target.value, 10))}
                className="w-full cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-tabular-mono">
                <label htmlFor="riemann-ny" className="text-[var(--math-ink-y)]">
                  y-Subdivisions (Nᵧ = {ny}, Δy = {partitionData.dy.toFixed(3)})
                </label>
              </div>
              <input
                id="riemann-ny"
                type="range"
                min={2}
                max={22}
                step={1}
                value={ny}
                onChange={(e) => setNy(parseInt(e.target.value, 10))}
                className="w-full cursor-pointer"
              />
            </div>
          </div>

          {/* Engineering Context Note */}
          <p className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--text-secondary)] font-math-serif">
            {activeEngineeringNote}
          </p>
        </div>
      </div>
    </section>
  );
}
