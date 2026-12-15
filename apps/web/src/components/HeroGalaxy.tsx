"use client";

import { useEffect, useRef, useState } from "react";
import type { CelestialTelemetry, PickTarget, UniverseContext } from "../lib/universeScene";

export default function HeroGalaxy() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [activeInfo, setActiveInfo] = useState<CelestialTelemetry | null>(null);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let cleanupFn: (() => void) | null = null;

    const init = async () => {
      try {
        const [THREE, universeMod] = await Promise.all([
          import("three"),
          import("../lib/universeScene"),
        ]);
        if (disposed) return;

        let renderer: InstanceType<typeof THREE.WebGLRenderer>;
        try {
          renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          });
        } catch {
          return;
        }

        const isCompact = container.clientWidth < 768;
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 3);
        renderer.setPixelRatio(pixelRatio);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.AgXToneMapping;
        renderer.toneMappingExposure = 1.08;
        renderer.setClearColor(0x000000, 0);

        const canvas = renderer.domElement;
        canvas.className = "hero-galaxy-canvas";
        canvas.setAttribute("role", "img");
        canvas.setAttribute(
          "aria-label",
          "Interactive 3D universe with all eight Solar System planets, Earth's Moon, Saturn's rings, golden orbital light trails, and the spiral Milky Way galaxy. Hover or tap any celestial body to inspect scientific details or drag to orbit the view"
        );
        container.appendChild(canvas);

        const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 260);
        const universe: UniverseContext = universeMod.buildUniverseScene(pixelRatio, isCompact);
        const targetMap = new Map<string, PickTarget>();
        universe.pickTargets.forEach((t) => targetMap.set(t.telemetry.id, t));

        let width = 1;
        let height = 1;
        let baseDistance = 28;
        let orbitScale = 1;
        let targetAzimuth = 0;
        let currentAzimuth = 0;
        let targetElevation = 0.41;
        let currentElevation = 0.41;
        let pointerX = 0;
        let pointerY = 0;
        let smoothParallaxX = 0;
        let smoothParallaxY = 0;
        let isDragging = false;
        let dragStartX = 0;
        let dragStartY = 0;
        let dragLastX = 0;
        let dragLastY = 0;
        let hoveredId: string | null = null;
        let tappedId: string | null = null;
        let currentActiveId: string | null = null;

        const raycaster = new THREE.Raycaster();
        const pointerNdc = new THREE.Vector2(-99, -99);
        const tmpVec = new THREE.Vector3();

        let heroSafeRect: { left: number; top: number; right: number; bottom: number } | null = null;
        const measureSafeRect = () => {
          const heroContent = container.parentElement?.querySelector(".hero-content");
          if (!heroContent) {
            heroSafeRect = null;
            return;
          }
          const cRect = container.getBoundingClientRect();
          const targets = heroContent.querySelectorAll(".eyebrow, h1, p, a");
          if (targets.length === 0) {
            heroSafeRect = null;
            return;
          }
          let left = Infinity;
          let top = Infinity;
          let right = -Infinity;
          let bottom = -Infinity;
          targets.forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.width === 0 && r.height === 0) return;
            left = Math.min(left, r.left - cRect.left);
            top = Math.min(top, r.top - cRect.top);
            right = Math.max(right, r.right - cRect.left);
            bottom = Math.max(bottom, r.bottom - cRect.top);
          });
          if (!Number.isFinite(left)) {
            heroSafeRect = null;
            return;
          }
          const pad = 16;
          heroSafeRect = {
            left: left - pad,
            top: top - pad,
            right: right + pad,
            bottom: bottom + pad,
          };
        };

        const fitCameraToViewport = (w: number, h: number) => {
          const isDesktopSplit = w >= 960;
          const isNarrow = w < 640;
          camera.fov = isDesktopSplit ? 39 : 43;
          orbitScale = isDesktopSplit ? 1 : isNarrow ? 0.74 : 0.88;

          for (const p of universe.planetRuntimes) {
            p.orbitMesh.scale.setScalar(orbitScale);
          }

          const offsetX = isDesktopSplit ? -w * 0.165 : 0;
          const offsetY = isDesktopSplit ? h * 0.015 : -h * 0.21;
          camera.setViewOffset(w, h, offsetX, offsetY, w, h);

          const outerR = (universeMod.OUTERMOST_ORBIT_RADIUS + 0.55) * orbitScale;
          const samplePoints = [
            new THREE.Vector3(outerR, 0, 0),
            new THREE.Vector3(-outerR, 0, 0),
            new THREE.Vector3(0, 0, outerR),
            new THREE.Vector3(0, 0, -outerR),
            new THREE.Vector3(outerR * 0.71, 1.25, outerR * 0.71),
            new THREE.Vector3(-outerR * 0.71, -1.25, outerR * 0.71),
            new THREE.Vector3(0, -universeMod.SUN_RADIUS * 1.45, 0),
            new THREE.Vector3(0, universeMod.SUN_RADIUS * 1.45, 0),
          ];

          const minAllowedX = isDesktopSplit ? 0.24 : 0.04;
          const maxAllowedX = 0.965;
          const minAllowedY = isDesktopSplit ? 0.08 : 0.45;
          const maxAllowedY = 0.935;

          const elev = 0.41;
          let lo = 18;
          let hi = 72;
          for (let iter = 0; iter < 18; iter++) {
            const mid = (lo + hi) * 0.5;
            camera.position.set(0, mid * Math.sin(elev), mid * Math.cos(elev));
            camera.lookAt(0, 0, 0);
            camera.updateMatrixWorld();

            let fits = true;
            for (const pt of samplePoints) {
              tmpVec.copy(pt).project(camera);
              const sx = tmpVec.x * 0.5 + 0.5;
              const sy = -tmpVec.y * 0.5 + 0.5;
              if (sx < minAllowedX || sx > maxAllowedX || sy < minAllowedY || sy > maxAllowedY) {
                fits = false;
                break;
              }
            }
            if (fits) {
              hi = mid;
            } else {
              lo = mid;
            }
          }
          baseDistance = hi;
          camera.position.set(0, hi * Math.sin(elev), hi * Math.cos(elev));
          camera.lookAt(0, 0, 0);
          camera.updateMatrixWorld();
          universe.placeBlackHoleForViewport(camera, isDesktopSplit, baseDistance);
        };

        const updateSize = () => {
          width = Math.max(1, container.clientWidth);
          height = Math.max(1, container.clientHeight);
          fitCameraToViewport(width, height);
          renderer.setSize(width, height, false);
          measureSafeRect();
        };

        const resizeObserver = new ResizeObserver(updateSize);
        resizeObserver.observe(container);
        updateSize();

        const syncActiveTarget = (nextId: string | null) => {
          if (nextId === currentActiveId) return;
          currentActiveId = nextId;
          if (nextId) {
            measureSafeRect();
          }
          const hitTarget = nextId ? targetMap.get(nextId) : undefined;
          setActiveInfo(hitTarget ? hitTarget.telemetry : null);
        };

        const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        let reducedMotion = motionQuery.matches;
        const handleMotionChange = (e: MediaQueryListEvent) => {
          reducedMotion = e.matches;
        };
        motionQuery.addEventListener("change", handleMotionChange);

        let lastTime = performance.now();
        let isHidden = document.hidden;
        let isInView = true;
        const syncAnimationLoop = () => {
          if (isHidden || !isInView) {
            renderer.setAnimationLoop(null);
          } else {
            lastTime = performance.now();
            renderer.setAnimationLoop(animate);
          }
        };
        const handleVisibilityChange = () => {
          isHidden = document.hidden;
          syncAnimationLoop();
        };
        document.addEventListener("visibilitychange", handleVisibilityChange);

        const updateNdc = (clientX: number, clientY: number) => {
          const rect = canvas.getBoundingClientRect();
          const nx = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
          const ny = -((clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
          pointerNdc.set(nx, ny);
          pointerX = nx;
          pointerY = ny;
        };

        const onPointerDown = (e: PointerEvent) => {
          isDragging = true;
          dragStartX = e.clientX;
          dragStartY = e.clientY;
          dragLastX = e.clientX;
          dragLastY = e.clientY;
          updateNdc(e.clientX, e.clientY);
          canvas.setPointerCapture(e.pointerId);
        };

        const onPointerMove = (e: PointerEvent) => {
          updateNdc(e.clientX, e.clientY);
          if (e.pointerType === "mouse" && tappedId !== null) {
            tappedId = null;
          }
          if (!isDragging) return;
          const dx = e.clientX - dragLastX;
          const dy = e.clientY - dragLastY;
          targetAzimuth -= dx * 0.0042;
          targetElevation = Math.max(0.22, Math.min(0.8, targetElevation + dy * 0.0032));
          dragLastX = e.clientX;
          dragLastY = e.clientY;
        };

        const onPointerUp = (e: PointerEvent) => {
          if (!isDragging) return;
          isDragging = false;
          const moved = Math.hypot(e.clientX - dragStartX, e.clientY - dragStartY);
          if (moved < 7) {
            updateNdc(e.clientX, e.clientY);
            raycaster.setFromCamera(pointerNdc, camera);
            const hits = raycaster.intersectObjects(universe.pickableHits, false);
            if (hits.length > 0) {
              const hitId = hits[0].object.userData.targetId as string;
              if (e.pointerType !== "mouse") {
                tappedId = tappedId === hitId ? null : hitId;
              } else {
                hoveredId = hitId;
              }
            } else if (e.pointerType !== "mouse") {
              tappedId = null;
            }
          }
        };

        const onPointerLeave = () => {
          pointerNdc.set(-99, -99);
          pointerX = 0;
          pointerY = 0;
          hoveredId = null;
          canvas.style.cursor = "grab";
          syncActiveTarget(tappedId);
        };

        canvas.addEventListener("pointerdown", onPointerDown);
        canvas.addEventListener("pointermove", onPointerMove);
        canvas.addEventListener("pointerup", onPointerUp);
        canvas.addEventListener("pointercancel", onPointerUp);
        canvas.addEventListener("pointerleave", onPointerLeave);

        const boxOverlapsSafeRect = (cx: number, cy: number, halfW: number, heightPx: number) => {
          if (!heroSafeRect) return false;
          const left = cx - halfW;
          const right = cx + halfW;
          const top = cy - heightPx;
          const bottom = cy;
          return !(
            right < heroSafeRect.left ||
            left > heroSafeRect.right ||
            bottom < heroSafeRect.top ||
            top > heroSafeRect.bottom
          );
        };

        let elapsed = 0;

        const animate = () => {
          const now = performance.now();
          const dt = Math.min((now - lastTime) / 1000, 0.05);
          lastTime = now;
          if (!reducedMotion) {
            elapsed += dt;
          }

          smoothParallaxX += ((reducedMotion ? 0 : pointerX) - smoothParallaxX) * 0.05;
          smoothParallaxY += ((reducedMotion ? 0 : pointerY) - smoothParallaxY) * 0.05;

          const gentleAz = reducedMotion || isDragging ? 0 : Math.sin(elapsed * 0.12) * 0.032;
          const gentleEl = reducedMotion || isDragging ? 0 : Math.cos(elapsed * 0.09) * 0.014;
          const gentleDist = reducedMotion ? 1 : 1 + Math.sin(elapsed * 0.08) * 0.015;

          const desiredAz = targetAzimuth + gentleAz + smoothParallaxX * 0.07;
          const desiredEl = Math.max(
            0.2,
            Math.min(0.82, targetElevation + gentleEl + smoothParallaxY * 0.038)
          );

          currentAzimuth += (desiredAz - currentAzimuth) * 0.06;
          currentElevation += (desiredEl - currentElevation) * 0.06;

          const effectiveDist = baseDistance * gentleDist;
          const camY = effectiveDist * Math.sin(currentElevation);
          const horiz = effectiveDist * Math.cos(currentElevation);
          camera.position.set(
            horiz * Math.sin(currentAzimuth),
            camY,
            horiz * Math.cos(currentAzimuth)
          );
          camera.lookAt(0, 0, 0);

          if (!isDragging && pointerNdc.x > -2 && pointerNdc.x < 2) {
            raycaster.setFromCamera(pointerNdc, camera);
            const hits = raycaster.intersectObjects(universe.pickableHits, false);
            if (hits.length > 0) {
              hoveredId = hits[0].object.userData.targetId as string;
              canvas.style.cursor = "pointer";
            } else {
              hoveredId = null;
              canvas.style.cursor = "grab";
            }
          } else if (isDragging) {
            canvas.style.cursor = "grabbing";
          }

          const activeId = hoveredId ?? tappedId;
          syncActiveTarget(activeId);

          universe.updateFrame(
            camera,
            elapsed,
            dt,
            reducedMotion,
            orbitScale,
            activeId,
            smoothParallaxX,
            smoothParallaxY
          );

          const cardEl = cardRef.current;
          const activeTarget = activeId ? targetMap.get(activeId) : undefined;
          if (cardEl && activeTarget) {
            const planetScaleMult = orbitScale < 0.85 ? 0.88 : 1;
            activeTarget.getWorldPosition(tmpVec);
            tmpVec.y += activeTarget.visualRadius * planetScaleMult + 0.18;
            tmpVec.project(camera);

            const sx = (tmpVec.x * 0.5 + 0.5) * width;
            const sy = (-tmpVec.y * 0.5 + 0.5) * height;
            const cardHalfW = Math.max(115, cardEl.offsetWidth * 0.5 || 128);
            const cardH = Math.max(106, cardEl.offsetHeight || 124);

            let tx = Math.max(16 + cardHalfW, Math.min(width - 16 - cardHalfW, sx));
            let ty = Math.max(16 + cardH, Math.min(height - 16, sy - 14));

            if (boxOverlapsSafeRect(tx, ty, cardHalfW, cardH)) {
              const belowY = Math.min(height - 16, sy + 36 + cardH);
              if (!boxOverlapsSafeRect(tx, belowY, cardHalfW, cardH)) {
                ty = belowY;
              } else if (heroSafeRect) {
                const nudgedX = Math.min(
                  width - 16 - cardHalfW,
                  heroSafeRect.right + cardHalfW + 12
                );
                if (!boxOverlapsSafeRect(nudgedX, ty, cardHalfW, cardH)) {
                  tx = nudgedX;
                } else {
                  cardEl.style.opacity = "0";
                  renderer.render(universe.scene, camera);
                  return;
                }
              }
            }

            cardEl.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -100%)`;
            cardEl.style.opacity = tmpVec.z < 1 ? "1" : "0";
          }

          renderer.render(universe.scene, camera);
        };

        const intersectionObserver = new IntersectionObserver(
          ([entry]) => {
            isInView = entry.isIntersecting;
            syncAnimationLoop();
          },
          { threshold: 0, rootMargin: "80px 0px" }
        );
        intersectionObserver.observe(container);

        setWebglReady(true);
        syncAnimationLoop();

        cleanupFn = () => {
          renderer.setAnimationLoop(null);
          intersectionObserver.disconnect();
          resizeObserver.disconnect();
          motionQuery.removeEventListener("change", handleMotionChange);
          document.removeEventListener("visibilitychange", handleVisibilityChange);
          canvas.removeEventListener("pointerdown", onPointerDown);
          canvas.removeEventListener("pointermove", onPointerMove);
          canvas.removeEventListener("pointerup", onPointerUp);
          canvas.removeEventListener("pointercancel", onPointerUp);
          canvas.removeEventListener("pointerleave", onPointerLeave);
          universe.dispose();
          renderer.dispose();
          if (canvas.parentElement === container) {
            container.removeChild(canvas);
          }
        };
      } catch {
        // Keep static cosmic fallback visible if WebGL fails
      }
    };

    init();

    return () => {
      disposed = true;
      cleanupFn?.();
    };
  }, []);

  return (
    <div ref={containerRef} className="hero-galaxy">
      <div
        className={
          webglReady ? "hero-galaxy-fallback hero-galaxy-fallback-hidden" : "hero-galaxy-fallback"
        }
        aria-hidden="true"
      />
      {activeInfo && (
        <div ref={cardRef} className="hero-telemetry-card" role="status" aria-live="polite">
          <div className="hero-telemetry-head">
            <span className="hero-telemetry-title">
              <span
                className="hero-planet-dot"
                style={{
                  background: activeInfo.accentColor,
                  boxShadow: `0 0 8px ${activeInfo.accentColor}`,
                }}
                aria-hidden="true"
              />
              <span>{activeInfo.name}</span>
            </span>
            <span className="hero-telemetry-type">{activeInfo.classification}</span>
          </div>
          <div className="hero-telemetry-metrics">
            <div>
              <span className="hero-telemetry-label">Diameter</span>
              <span className="hero-telemetry-value">{activeInfo.diameterLabel}</span>
            </div>
            <div>
              <span className="hero-telemetry-label">
                {activeInfo.kind === "blackhole" ? "Region" : "Distance"}
              </span>
              <span className="hero-telemetry-value">{activeInfo.distanceLabel}</span>
            </div>
          </div>
          <p className="hero-telemetry-fact">{activeInfo.fact}</p>
        </div>
      )}
    </div>
  );
}
