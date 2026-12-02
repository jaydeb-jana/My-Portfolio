'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { useTheme } from './ThemeProvider';

const NODE_COUNT = 44;

function detectSoftwareWebGL() {
  if (typeof document === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    const lose = gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

/**
 * Professional Three.js architectural 3D scene for hero & highlight backdrops.
 * - Multi-part procedural THREE.Group sculpture + InstancedMesh spatial constellation
 * - RoomEnvironment PBR reflections + warm/cool 3-point studio lighting
 * - Software WebGL detection + afterDraw() pacing so CPU rendering never stalls
 * - Live Light/Dark theme synchronization via ref without tearing down the canvas
 * - Automatic IntersectionObserver pause when off-screen + prefers-reduced-motion compliance
 */
export default function ThreeHeroScene({ variant = 'hero', className = '' }) {
  const mountRef = useRef(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme || 'light');
  const syncThemeFnRef = useRef(null);

  // Sync theme updates into the live Three.js scene without recreating WebGLRenderer
  useEffect(() => {
    themeRef.current = theme;
    if (typeof syncThemeFnRef.current === 'function') {
      syncThemeFnRef.current(theme);
    }
  }, [theme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      container.classList.add('arch-grid-surface', 'opacity-45');
      return undefined;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.setClearColor(0x000000, 0);

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Procedural Studio Environment Reflection for metallic bevels
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    camera.position.set(0, 0.2, variant === 'cta' ? 8.2 : 9.4);

    // Balanced 3-Point Warm/Cool Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 1.55);
    keyLight.position.set(5.5, 6.5, 6.0);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.25);
    rimLight.position.set(-6.0, -3.5, -4.0);
    scene.add(rimLight);

    // Composite Multi-Part Procedural Architectural Sculpture (THREE.Group)
    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(
      variant === 'cta' ? 2.4 : 2.1,
      variant === 'cta' ? 0.0 : -0.15,
      -1.2
    );
    scene.add(sculptureGroup);

    // 1. Primary Faceted Core (Brushed Dark Titanium / Polished Slate)
    const coreGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x16243d,
      metalness: 0.85,
      roughness: 0.24,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculptureGroup.add(coreMesh);

    // 2. Inner Precision Octahedron Accent
    const innerGeo = new THREE.OctahedronGeometry(0.76, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.35,
      metalness: 0.45,
      roughness: 0.52,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    sculptureGroup.add(innerMesh);

    // 3. Outer Geodesic Wireframe Shell (EdgesGeometry)
    const shellBaseGeo = new THREE.IcosahedronGeometry(2.05, 1);
    const shellEdgesGeo = new THREE.EdgesGeometry(shellBaseGeo);
    shellBaseGeo.dispose();
    const shellEdgesMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.34,
    });
    const shellLines = new THREE.LineSegments(shellEdgesGeo, shellEdgesMat);
    sculptureGroup.add(shellLines);

    // 4. Primary Machined Orbital Ring
    const ring1Geo = new THREE.TorusGeometry(2.65, 0.032, 14, 72);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      metalness: 0.9,
      roughness: 0.18,
    });
    const ring1Mesh = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1Mesh.rotation.set(Math.PI / 3.1, Math.PI / 5.5, 0);
    sculptureGroup.add(ring1Mesh);

    // 5. Secondary Counter-Tilted Orbital Ring (Varied Roughness)
    const ring2Geo = new THREE.TorusGeometry(3.12, 0.022, 12, 72);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x818cf8,
      metalness: 0.65,
      roughness: 0.46,
    });
    const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2Mesh.rotation.set(-Math.PI / 2.6, Math.PI / 4, Math.PI / 8);
    sculptureGroup.add(ring2Mesh);

    // 6. Precision Connecting Tube Arc
    const arcCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.4, -0.7, 0.4),
      new THREE.Vector3(-0.9, 1.8, 1.3),
      new THREE.Vector3(1.4, 1.6, -0.8),
      new THREE.Vector3(2.5, -0.4, -0.5),
    ]);
    const arcGeo = new THREE.TubeGeometry(arcCurve, 44, 0.018, 8, false);
    const arcMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.85,
      roughness: 0.25,
    });
    const arcMesh = new THREE.Mesh(arcGeo, arcMat);
    sculptureGroup.add(arcMesh);

    // 7. Instanced Architectural Constellation Nodes (44 instances)
    const nodeGeo = new THREE.OctahedronGeometry(0.068, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0x93c5fd,
      metalness: 0.72,
      roughness: 0.28,
    });
    const nodesMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, NODE_COUNT);
    nodesMesh.frustumCulled = false;

    // Deterministic spherical/elliptical layout (zero Math.random hydration/test drift)
    const nodeData = [];
    const dummyObj = new THREE.Object3D();
    const scratchColor = new THREE.Color();

    for (let i = 0; i < NODE_COUNT; i += 1) {
      const goldenAngle = i * 2.399963229728653;
      const t = (i + 0.5) / NODE_COUNT;
      const radius = 2.6 + (i % 5) * 0.52;
      const x = Math.cos(goldenAngle) * radius * 1.15 + 2.4;
      const y = (t - 0.5) * 4.4;
      const z = Math.sin(goldenAngle) * radius * 0.8 - 1.5;
      const scale = 0.75 + ((i * 7) % 5) * 0.14;

      nodeData.push({
        baseX: x,
        baseY: y,
        baseZ: z,
        scale,
        phase: i * 0.41,
      });

      dummyObj.position.set(x, y, z);
      dummyObj.scale.setScalar(scale);
      dummyObj.updateMatrix();
      nodesMesh.setMatrixAt(i, dummyObj.matrix);

      scratchColor.setHex(i % 3 === 0 ? 0x38bdf8 : i % 3 === 1 ? 0x818cf8 : 0x94a3b8);
      nodesMesh.setColorAt(i, scratchColor);
    }
    nodesMesh.instanceMatrix.needsUpdate = true;
    if (nodesMesh.instanceColor) nodesMesh.instanceColor.needsUpdate = true;
    scene.add(nodesMesh);

    // Theme Palette Synchronization (Dark Navy vs Crisp Executive Light Mode)
    const applySceneTheme = (activeTheme) => {
      const isLight = activeTheme === 'light';
      if (isLight) {
        coreMat.color.setHex(0xcbd5e1);
        coreMat.metalness = 0.65;
        coreMat.roughness = 0.32;
        innerMat.color.setHex(0x0284c7);
        innerMat.emissive.setHex(0x0369a1);
        innerMat.emissiveIntensity = 0.2;
        shellEdgesMat.color.setHex(0x0284c7);
        shellEdgesMat.opacity = 0.36;
        ring1Mat.color.setHex(0x0284c7);
        ring2Mat.color.setHex(0x4f46e5);
        arcMat.color.setHex(0x0ea5e9);
        nodeMat.color.setHex(0x334155);
        hemiLight.color.setHex(0xffffff);
        hemiLight.groundColor.setHex(0xcbd5e1);
        hemiLight.intensity = 1.15;
        keyLight.intensity = 1.65;
        rimLight.color.setHex(0x0284c7);
        rimLight.intensity = 1.1;
      } else {
        coreMat.color.setHex(0x16243d);
        coreMat.metalness = 0.85;
        coreMat.roughness = 0.24;
        innerMat.color.setHex(0x38bdf8);
        innerMat.emissive.setHex(0x0ea5e9);
        innerMat.emissiveIntensity = 0.35;
        shellEdgesMat.color.setHex(0x38bdf8);
        shellEdgesMat.opacity = 0.34;
        ring1Mat.color.setHex(0x60a5fa);
        ring2Mat.color.setHex(0x818cf8);
        arcMat.color.setHex(0x38bdf8);
        nodeMat.color.setHex(0x93c5fd);
        hemiLight.color.setHex(0xdbeafe);
        hemiLight.groundColor.setHex(0x0f172a);
        hemiLight.intensity = 0.95;
        keyLight.intensity = 1.55;
        rimLight.color.setHex(0x38bdf8);
        rimLight.intensity = 1.25;
      }
      renderer.render(scene, camera);
    };

    syncThemeFnRef.current = applySceneTheme;
    applySceneTheme(themeRef.current);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Smooth pointer parallax targets (pre-allocated scalars, zero GC)
    const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };

    const handlePointerMove = (event) => {
      if (prefersReducedMotion) return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      pointer.targetX = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.targetY = THREE.MathUtils.clamp(ny, -1, 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // Responsive Resize Observer
    const updateSize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 280);
      const h = Math.max(container.clientHeight, 260);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);

      // Center sculpture gracefully on narrower mobile screens
      const isNarrow = w < 900;
      sculptureGroup.position.x = isNarrow ? 0.35 : variant === 'cta' ? 2.4 : 2.15;
      sculptureGroup.scale.setScalar(isNarrow ? 0.78 : 1);
      renderer.render(scene, camera);
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    // WebGL Context Loss Safeguard
    const handleContextLost = (event) => {
      event.preventDefault();
    };
    const handleContextRestored = () => {
      applySceneTheme(themeRef.current);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    // Animation Loop with Software WebGL afterDraw() Pacing & Off-Screen Pause
    let disposed = false;
    let isVisible = true;
    let frameId = 0;
    let timerId = 0;
    const startMs = performance.now();
    let lastFrameMs = startMs;

    const afterDraw = (cb) => {
      const gl = renderer.getContext();
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (status === gl.UNSIGNALED) {
            timerId = window.setTimeout(poll, 8);
          } else {
            if (sync) gl.deleteSync(sync);
            timerId = window.setTimeout(cb, 85);
          }
        };
        timerId = window.setTimeout(poll, 8);
      } else {
        timerId = window.setTimeout(cb, 90);
      }
    };

    const tick = () => {
      if (disposed || !isVisible || prefersReducedMotion) return;

      const nowMs = performance.now();
      const delta = Math.min(Math.max((nowMs - lastFrameMs) / 1000, 0), 0.08);
      lastFrameMs = nowMs;
      const elapsed = (nowMs - startMs) / 1000;

      pointer.currentX = THREE.MathUtils.damp(pointer.currentX, pointer.targetX, 3.2, delta);
      pointer.currentY = THREE.MathUtils.damp(pointer.currentY, pointer.targetY, 3.2, delta);

      sculptureGroup.rotation.y = elapsed * 0.16 + pointer.currentX * 0.32;
      sculptureGroup.rotation.x = Math.sin(elapsed * 0.28) * 0.1 + pointer.currentY * 0.2;

      coreMesh.rotation.y = -elapsed * 0.12;
      coreMesh.rotation.z = elapsed * 0.08;
      innerMesh.rotation.x = elapsed * 0.42;
      innerMesh.rotation.y = elapsed * 0.36;

      ring1Mesh.rotation.z = elapsed * 0.18;
      ring2Mesh.rotation.z = -elapsed * 0.13;
      arcMesh.rotation.y = elapsed * 0.1;

      for (let i = 0; i < NODE_COUNT; i += 1) {
        const d = nodeData[i];
        dummyObj.position.set(
          d.baseX + Math.sin(elapsed * 0.45 + d.phase) * 0.12,
          d.baseY + Math.cos(elapsed * 0.38 + d.phase) * 0.14,
          d.baseZ
        );
        dummyObj.rotation.set(elapsed * 0.3 + d.phase, elapsed * 0.25, 0);
        dummyObj.scale.setScalar(d.scale);
        dummyObj.updateMatrix();
        nodesMesh.setMatrixAt(i, dummyObj.matrix);
      }
      nodesMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const nextVisible = Boolean(entry && entry.isIntersecting);
        if (nextVisible && !isVisible) {
          isVisible = true;
          lastFrameMs = performance.now();
          if (!prefersReducedMotion) tick();
        } else if (!nextVisible) {
          isVisible = false;
          window.cancelAnimationFrame(frameId);
          window.clearTimeout(timerId);
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      disposed = true;
      syncThemeFnRef.current = null;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timerId);
      window.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      coreGeo.dispose();
      coreMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      shellEdgesGeo.dispose();
      shellEdgesMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      arcGeo.dispose();
      arcMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  return (
    <div
      ref={mountRef}
      data-testid={`three-scene-${variant}`}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    />
  );
}
