"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Download, RotateCcw } from "lucide-react";
import {
  createCoordinateAxesAndGrid,
  disposeThreeObject,
  type CoordinateAxesOptions,
} from "./threeScenePrimitives";
import {
  createDemandDrivenRenderLoop,
  type DemandDrivenRenderLoopHandle,
} from "./demandRenderLoop";
import { downloadWebglDataUrlWithAttribution } from "./plotExport";
import {
  attachWebGLContextListeners,
  createSafeWebGLRenderer,
  WebGLFallbackNotice,
} from "./webglSafe";

export interface ThreeOrbitViewportProps {
  /** Height className, e.g., "h-[380px] sm:h-[430px]" */
  heightClassName?: string;
  /** Initial camera position in Three.js coordinates [x, y, z] */
  cameraPosition?: [number, number, number];
  /** Initial OrbitControls target in Three.js coordinates [x, y, z] */
  cameraTarget?: [number, number, number];
  /** Options for standard z-up coordinate axes and grid */
  axesOptions?: CoordinateAxesOptions;
  /** Top-left badge text */
  titleBadge?: string;
  /** Top-right overlay slot */
  headerRightSlot?: React.ReactNode;
  /** Bottom telemetry bar slot */
  footerSlot?: React.ReactNode;
  /** Optional filename stem for PNG export */
  exportFilename?: string;
  /** Callback invoked to populate the dynamic scene group whenever dependencies change */
  onBuildScene: (
    dynamicGroup: THREE.Group,
    context: {
      scene: THREE.Scene;
      camera: THREE.PerspectiveCamera;
      controls: OrbitControls;
    }
  ) => void;
  /** Dependency list that triggers `onBuildScene` */
  sceneDeps: React.DependencyList;
}

export function ThreeOrbitViewport({
  heightClassName = "h-[380px] sm:h-[430px]",
  cameraPosition = [3.1, 2.5, 3.2],
  cameraTarget = [0, 0.3, 0],
  axesOptions,
  titleBadge = "3D Viewport (Drag to Orbit • Scroll to Zoom)",
  headerRightSlot,
  footerSlot,
  exportFilename,
  onBuildScene,
  sceneDeps,
}: ThreeOrbitViewportProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const dynamicGroupRef = useRef<THREE.Group | null>(null);
  const renderLoopRef = useRef<DemandDrivenRenderLoopHandle | null>(null);
  const [webglState, setWebglState] = useState<"ok" | "unavailable" | "lost">(
    "ok"
  );
  const sceneContextRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
  } | null>(null);

  // Initialize WebGL scene, camera, lighting, axes, and OrbitControls once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const renderer = createSafeWebGLRenderer({ antialias: true });
    if (!renderer) {
      setWebglState("unavailable");
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x18191c);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(
      cameraPosition[0],
      cameraPosition[1],
      cameraPosition[2]
    );

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.target.set(cameraTarget[0], cameraTarget[1], cameraTarget[2]);

    // Standard studio lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.78));
    const dirLight = new THREE.DirectionalLight(0xfffbe4, 0.9);
    dirLight.position.set(4, 7, 5);
    scene.add(dirLight);

    // Coordinate axes and xy-plane grid
    const axesGroup = createCoordinateAxesAndGrid(axesOptions);
    scene.add(axesGroup);

    // Dynamic content group
    const dynamicGroup = new THREE.Group();
    scene.add(dynamicGroup);
    dynamicGroupRef.current = dynamicGroup;
    sceneContextRef.current = { scene, camera, controls };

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
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderLoop.requestRender(2);
    };
    window.addEventListener("resize", handleResize);
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => handleResize())
        : null;
    resizeObserver?.observe(container);

    return () => {
      detachContextListeners();
      renderLoop.dispose();
      renderLoopRef.current = null;
      window.removeEventListener("resize", handleResize);
      resizeObserver?.disconnect();
      controls.dispose();
      disposeThreeObject(axesGroup);
      disposeThreeObject(dynamicGroup);
      renderer.dispose();
      sceneContextRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Rebuild dynamic scene contents whenever sceneDeps change
  useEffect(() => {
    const dynamicGroup = dynamicGroupRef.current;
    const ctx = sceneContextRef.current;
    if (!dynamicGroup || !ctx) return;

    while (dynamicGroup.children.length > 0) {
      const child = dynamicGroup.children[0];
      disposeThreeObject(child);
      dynamicGroup.remove(child);
    }

    onBuildScene(dynamicGroup, ctx);
    renderLoopRef.current?.requestRender(3);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, sceneDeps);

  const handleResetCamera = () => {
    const ctx = sceneContextRef.current;
    if (!ctx) return;
    ctx.camera.position.set(
      cameraPosition[0],
      cameraPosition[1],
      cameraPosition[2]
    );
    ctx.controls.target.set(cameraTarget[0], cameraTarget[1], cameraTarget[2]);
    ctx.controls.update();
    renderLoopRef.current?.requestRender(4);
  };

  const handleExportPng = () => {
    const rawDataUrl = renderLoopRef.current?.captureDataUrl("image/png");
    if (!rawDataUrl) return;
    const stem = exportFilename ?? titleBadge.replace(/\(.*?\)/g, "").trim();
    void downloadWebglDataUrlWithAttribution(rawDataUrl, stem || "3d-plot");
  };

  return (
    <div className="border border-[var(--border-subtle)] bg-[#18191C] relative overflow-hidden">
      {/* Top Overlay Header */}
      {webglState === "ok" && (
        <div className="absolute top-2 left-2 right-2 sm:top-3 sm:left-3 sm:right-3 z-10 flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 pointer-events-none">
          <div className="px-2 py-0.5 sm:px-2.5 sm:py-1 bg-[#1E1F22]/90 border border-[#383B43] text-[11px] sm:text-xs font-tabular-mono text-[#FFFBE4] flex flex-wrap items-center gap-1.5 sm:gap-2.5 min-w-0 max-w-full">
            <span className="min-w-0 break-words">{titleBadge}</span>
            <span className="text-[#8D9FCE]">x</span>
            <span className="text-[#96B898]">y</span>
            <span className="text-[#28B7B8]">z</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pointer-events-auto max-w-full">
            {headerRightSlot}
            <button
              type="button"
              onClick={handleExportPng}
              aria-label="Export 3D plot as PNG"
              className="print-hide px-2 py-0.5 sm:px-2.5 sm:py-1 bg-[#1E1F22]/90 border border-[#383B43] hover:border-[#28B7B8] text-[11px] sm:text-xs font-tabular-mono text-[#C9C5B5] hover:text-[#FFFBE4] flex items-center gap-1 cursor-pointer shrink-0"
              title="Export 3D viewport as PNG"
            >
              <Download className="w-3 h-3 text-[#28B7B8]" aria-hidden="true" />
              <span>PNG</span>
            </button>
            <button
              type="button"
              onClick={handleResetCamera}
              className="print-hide px-2 py-0.5 sm:px-2.5 sm:py-1 bg-[#1E1F22]/90 border border-[#383B43] hover:border-[#8D9FCE] text-[11px] sm:text-xs font-tabular-mono text-[#C9C5B5] hover:text-[#FFFBE4] flex items-center gap-1 cursor-pointer shrink-0"
              title="Reset 3D camera orientation"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Reset View</span>
            </button>
          </div>
        </div>
      )}

      {/* WebGL Canvas Mount */}
      <div
        ref={mountRef}
        className={
          webglState === "ok"
            ? `w-full ${heightClassName} cursor-grab active:cursor-grabbing`
            : "hidden"
        }
      />
      {webglState !== "ok" && (
        <WebGLFallbackNotice
          heightClassName={heightClassName}
          contextLost={webglState === "lost"}
        />
      )}

      {/* Bottom Telemetry Strip */}
      {footerSlot && (
        <div className="border-t border-[#2E3036] bg-[#1E1F22] px-4 py-2.5 text-xs font-tabular-mono text-[#C9C5B5]">
          {footerSlot}
        </div>
      )}
    </div>
  );
}
