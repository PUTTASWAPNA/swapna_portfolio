import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface NeuralNetworkCanvasProps {
  isDark: boolean;
  isPaused: boolean;
}

interface SynapseEdge {
  ax: number;
  ay: number;
  az: number;
  bx: number;
  by: number;
  bz: number;
  speed: number;
  offset: number;
}

// Reusable scratch objects allocated once outside animation loop (zero GC)
const _dummy = new THREE.Object3D();
const _tempColor = new THREE.Color();
const _blue = new THREE.Color('#3b82f6');
const _violet = new THREE.Color('#8b5cf6');
const _cyan = new THREE.Color('#22d3ee');
const _pulseCyan = new THREE.Color('#67e8f9');
const _pulseViolet = new THREE.Color('#c084fc');

export default function NeuralNetworkCanvas({
  isDark,
  isPaused,
}: NeuralNetworkCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const isDarkRef = useRef(isDark);
  const isPausedRef = useRef(isPaused);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;

    // Detect software WebGL strictly for rendering cost (never alter scene topology)
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    const maxDpr = isMobile ? 1.5 : 2;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, maxDpr));
    renderer.setSize(container.clientWidth || 1, container.clientHeight || 1);
    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(isDarkRef.current ? 0x04060d : 0xf4f7fc, 0.042);

    // Studio environment map for crisp metallic/glass specular node reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      46,
      (container.clientWidth || 1) / (container.clientHeight || 1),
      0.1,
      80
    );
    camera.position.set(0.35, 0.15, 11.4);

    // Blue, purple, and cyan lighting rig
    const hemiLight = new THREE.HemisphereLight(0x67e8f9, 0x312e81, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0x60a5fa, 2.0);
    keyLight.position.set(7, 8, 9);
    scene.add(keyLight);

    const violetRim = new THREE.DirectionalLight(0xa855f7, 2.1);
    violetRim.position.set(-8, -3, -6);
    scene.add(violetRim);

    const cyanAccent = new THREE.DirectionalLight(0x22d3ee, 1.35);
    cyanAccent.position.set(0, 6, -8);
    scene.add(cyanAccent);

    const networkGroup = new THREE.Group();
    scene.add(networkGroup);

    // Deterministic seeded PRNG for reproducible neural architecture
    let seed = 2028094;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    // Reduce node complexity smoothly on mobile viewports for battery/frame pacing
    const layers = isMobile
      ? [
          { x: -3.2, count: 4, radiusY: 1.9, radiusZ: 1.2 },
          { x: -1.1, count: 7, radiusY: 2.5, radiusZ: 1.7 },
          { x: 1.1, count: 7, radiusY: 2.4, radiusZ: 1.6 },
          { x: 3.1, count: 4, radiusY: 1.7, radiusZ: 1.1 },
        ]
      : [
          { x: -4.4, count: 6, radiusY: 2.2, radiusZ: 1.4 },
          { x: -2.1, count: 10, radiusY: 3.0, radiusZ: 2.1 },
          { x: 0.2, count: 13, radiusY: 3.3, radiusZ: 2.4 },
          { x: 2.4, count: 10, radiusY: 2.8, radiusZ: 2.0 },
          { x: 4.5, count: 5, radiusY: 1.85, radiusZ: 1.25 },
        ];

    interface NodeRecord {
      x: number;
      y: number;
      z: number;
      layerIndex: number;
      scale: number;
      phase: number;
    }

    const nodes: NodeRecord[] = [];
    const layerOffsets: number[] = [];

    layers.forEach((layer, layerIndex) => {
      layerOffsets.push(nodes.length);
      for (let i = 0; i < layer.count; i++) {
        const angle = (i / layer.count) * Math.PI * 2 + layerIndex * 0.58;
        const radialMix = 0.45 + 0.55 * rand();
        const x = layer.x + (rand() - 0.5) * 0.6;
        const y = Math.sin(angle) * layer.radiusY * radialMix + (rand() - 0.5) * 0.35;
        const z = Math.cos(angle) * layer.radiusZ * radialMix + (rand() - 0.5) * 0.35;
        nodes.push({
          x,
          y,
          z,
          layerIndex,
          scale: 0.095 + rand() * 0.08,
          phase: rand() * Math.PI * 2,
        });
      }
    });

    const sampleGradient = (t: number, target: THREE.Color) => {
      if (t < 0.5) {
        return target.copy(_blue).lerp(_violet, t * 2);
      }
      return target.copy(_violet).lerp(_cyan, (t - 0.5) * 2);
    };

    // Core soma InstancedMesh
    const nodeGeo = new THREE.IcosahedronGeometry(1, isMobile ? 1 : 2);
    const nodeMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.18,
      metalness: 0.72,
      clearcoat: 0.9,
      clearcoatRoughness: 0.14,
      emissive: new THREE.Color('#4f46e5'),
      emissiveIntensity: isDarkRef.current ? 0.52 : 0.24,
    });
    const nodeMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, nodes.length);
    nodeMesh.frustumCulled = false;

    // Outer precision halo ring InstancedMesh
    const haloGeo = new THREE.TorusGeometry(1.75, 0.08, 8, isMobile ? 18 : 28);
    const haloMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.28,
      metalness: 0.85,
      transparent: true,
      opacity: isDarkRef.current ? 0.4 : 0.24,
    });
    const haloMesh = new THREE.InstancedMesh(haloGeo, haloMat, nodes.length);
    haloMesh.frustumCulled = false;

    nodes.forEach((n, i) => {
      _dummy.position.set(n.x, n.y, n.z);
      _dummy.scale.setScalar(n.scale);
      _dummy.rotation.set(n.phase, n.phase * 0.7, 0);
      _dummy.updateMatrix();
      nodeMesh.setMatrixAt(i, _dummy.matrix);
      haloMesh.setMatrixAt(i, _dummy.matrix);

      sampleGradient(n.layerIndex / Math.max(1, layers.length - 1), _tempColor);
      nodeMesh.setColorAt(i, _tempColor);
      haloMesh.setColorAt(i, _tempColor);
    });
    nodeMesh.instanceMatrix.needsUpdate = true;
    if (nodeMesh.instanceColor) nodeMesh.instanceColor.needsUpdate = true;
    nodeMesh.computeBoundingSphere();

    haloMesh.instanceMatrix.needsUpdate = true;
    if (haloMesh.instanceColor) haloMesh.instanceColor.needsUpdate = true;
    haloMesh.computeBoundingSphere();

    networkGroup.add(nodeMesh);
    networkGroup.add(haloMesh);

    // Subtle intersecting orbital rings in indigo and cyan
    const orbitGeo = new THREE.TorusGeometry(4.75, 0.015, 8, isMobile ? 56 : 96);
    const orbitMatA = new THREE.MeshBasicMaterial({
      color: isDarkRef.current ? 0x6366f1 : 0x4f46e5,
      transparent: true,
      opacity: isDarkRef.current ? 0.2 : 0.14,
    });
    const orbitMatB = new THREE.MeshBasicMaterial({
      color: isDarkRef.current ? 0x22d3ee : 0x0891b2,
      transparent: true,
      opacity: isDarkRef.current ? 0.16 : 0.12,
    });
    const orbitRingA = new THREE.Mesh(orbitGeo, orbitMatA);
    orbitRingA.rotation.set(Math.PI * 0.42, 0.22, 0.15);
    networkGroup.add(orbitRingA);

    const orbitRingB = new THREE.Mesh(orbitGeo, orbitMatB);
    orbitRingB.scale.setScalar(1.14);
    orbitRingB.rotation.set(Math.PI * 0.58, -0.34, -0.2);
    networkGroup.add(orbitRingB);

    // Synaptic edges connecting nearby nodes across layers
    const synapses: SynapseEdge[] = [];
    const linePositions: number[] = [];
    const lineColors: number[] = [];

    for (let li = 0; li < layers.length - 1; li++) {
      const startA = layerOffsets[li];
      const countA = layers[li].count;
      const startB = layerOffsets[li + 1];
      const countB = layers[li + 1].count;

      for (let a = 0; a < countA; a++) {
        const na = nodes[startA + a];
        const candidates: Array<{ nb: NodeRecord; d2: number }> = [];
        for (let b = 0; b < countB; b++) {
          const nb = nodes[startB + b];
          const dx = nb.x - na.x;
          const dy = nb.y - na.y;
          const dz = nb.z - na.z;
          candidates.push({ nb, d2: dx * dx + dy * dy + dz * dz });
        }
        candidates.sort((p, q) => p.d2 - q.d2);

        const connectCount = Math.min(isMobile ? 2 : 3, candidates.length);
        for (let k = 0; k < connectCount; k++) {
          const nb = candidates[k].nb;
          linePositions.push(na.x, na.y, na.z, nb.x, nb.y, nb.z);

          sampleGradient(li / Math.max(1, layers.length - 1), _tempColor);
          lineColors.push(_tempColor.r, _tempColor.g, _tempColor.b);
          sampleGradient((li + 1) / Math.max(1, layers.length - 1), _tempColor);
          lineColors.push(_tempColor.r, _tempColor.g, _tempColor.b);

          synapses.push({
            ax: na.x,
            ay: na.y,
            az: na.z,
            bx: nb.x,
            by: nb.y,
            bz: nb.z,
            speed: 0.28 + rand() * 0.44,
            offset: rand(),
          });
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    lineGeo.setAttribute('color', new THREE.Float32BufferAttribute(lineColors, 3));

    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: isDarkRef.current ? 0.34 : 0.24,
      depthWrite: false,
    });
    const lineSegments = new THREE.LineSegments(lineGeo, lineMat);
    networkGroup.add(lineSegments);

    // Signal pulse particles traveling across synapses (cyan & violet)
    const pulseCount = Math.min(isMobile ? 36 : 92, synapses.length);
    const pulsePositions = new Float32Array(pulseCount * 3);
    const pulseColors = new Float32Array(pulseCount * 3);
    const pulseEdgeIndices = new Int32Array(pulseCount);

    for (let i = 0; i < pulseCount; i++) {
      pulseEdgeIndices[i] = Math.floor((i / pulseCount) * synapses.length);
      const c = i % 2 === 0 ? _pulseCyan : _pulseViolet;
      pulseColors[i * 3] = c.r;
      pulseColors[i * 3 + 1] = c.g;
      pulseColors[i * 3 + 2] = c.b;
    }

    const pulseGeo = new THREE.BufferGeometry();
    const pulsePosAttr = new THREE.BufferAttribute(pulsePositions, 3);
    pulseGeo.setAttribute('position', pulsePosAttr);
    pulseGeo.setAttribute('color', new THREE.BufferAttribute(pulseColors, 3));

    const pulseMat = new THREE.PointsMaterial({
      size: isDarkRef.current ? 0.16 : 0.13,
      vertexColors: true,
      transparent: true,
      opacity: isDarkRef.current ? 0.92 : 0.72,
      blending: isDarkRef.current ? THREE.AdditiveBlending : THREE.NormalBlending,
      depthWrite: false,
    });
    const pulsePoints = new THREE.Points(pulseGeo, pulseMat);
    networkGroup.add(pulsePoints);

    // Subtle ambient depth particles
    const starCount = isMobile ? 55 : 130;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (rand() - 0.5) * 24;
      starPositions[i * 3 + 1] = (rand() - 0.5) * 14;
      starPositions[i * 3 + 2] = -3 - rand() * 14;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: isDarkRef.current ? 0x67e8f9 : 0x6366f1,
      size: 0.055,
      transparent: true,
      opacity: isDarkRef.current ? 0.36 : 0.2,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const applyLayoutOffset = () => {
      const w = container.clientWidth || window.innerWidth;
      networkGroup.position.x = w >= 1024 ? 1.95 : 0;
      networkGroup.scale.setScalar(w < 640 ? 0.7 : w < 1024 ? 0.85 : 1.0);
    };
    applyLayoutOffset();

    // Mouse parallax & drag rotation
    let targetRotX = 0.08;
    let targetRotY = -0.24;
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let pointerOffsetX = 0;
    let pointerOffsetY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        pointerOffsetX = nx * 0.24;
        pointerOffsetY = ny * 0.16;
      }

      if (isDragging) {
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        targetRotY += dx * 0.0055;
        targetRotX = THREE.MathUtils.clamp(targetRotX + dy * 0.004, -0.55, 0.55);
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      const width = container.clientWidth || 1;
      const height = container.clientHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      applyLayoutOffset();
    };
    window.addEventListener('resize', onResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let lastDark = isDarkRef.current;

    const syncThemeMaterials = (dark: boolean) => {
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.setHex(dark ? 0x04060d : 0xf4f7fc);
      }
      nodeMat.emissiveIntensity = dark ? 0.52 : 0.22;
      haloMat.opacity = dark ? 0.4 : 0.24;
      orbitMatA.opacity = dark ? 0.2 : 0.14;
      orbitMatB.opacity = dark ? 0.16 : 0.12;
      lineMat.opacity = dark ? 0.34 : 0.24;
      pulseMat.opacity = dark ? 0.92 : 0.72;
      pulseMat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      pulseMat.needsUpdate = true;
      starMat.color.setHex(dark ? 0x67e8f9 : 0x6366f1);
      starMat.opacity = dark ? 0.36 : 0.2;
      renderer.toneMappingExposure = dark ? 1.18 : 1.05;
    };

    let frameId = 0;
    let disposed = false;
    let elapsed = 0;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const updateScene = (dt: number) => {
      if (isDarkRef.current !== lastDark) {
        lastDark = isDarkRef.current;
        syncThemeMaterials(lastDark);
      }

      const activeMotion = !isPausedRef.current && !prefersReducedMotion;
      if (activeMotion) {
        elapsed += dt;
        if (!isDragging) {
          targetRotY += dt * 0.095;
        }
      }

      networkGroup.rotation.y = THREE.MathUtils.damp(
        networkGroup.rotation.y,
        targetRotY + pointerOffsetX,
        4.0,
        dt
      );
      networkGroup.rotation.x = THREE.MathUtils.damp(
        networkGroup.rotation.x,
        targetRotX + pointerOffsetY,
        4.0,
        dt
      );

      orbitRingA.rotation.z = elapsed * 0.11 + 0.15;
      orbitRingB.rotation.z = -elapsed * 0.085 - 0.2;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const pulse = activeMotion ? 1 + Math.sin(elapsed * 1.4 + n.phase) * 0.09 : 1;
        _dummy.position.set(n.x, n.y, n.z);
        _dummy.scale.setScalar(n.scale * pulse);
        _dummy.rotation.set(n.phase + elapsed * 0.22, n.phase * 0.7 + elapsed * 0.3, 0);
        _dummy.updateMatrix();
        haloMesh.setMatrixAt(i, _dummy.matrix);
      }
      haloMesh.instanceMatrix.needsUpdate = true;

      for (let i = 0; i < pulseCount; i++) {
        const edge = synapses[pulseEdgeIndices[i]];
        const t = (elapsed * edge.speed + edge.offset) % 1;
        pulsePositions[i * 3] = edge.ax + (edge.bx - edge.ax) * t;
        pulsePositions[i * 3 + 1] = edge.ay + (edge.by - edge.ay) * t;
        pulsePositions[i * 3 + 2] = edge.az + (edge.bz - edge.az) * t;
      }
      pulsePosAttr.needsUpdate = true;

      stars.rotation.y = elapsed * 0.012;
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      updateScene(dt);
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    updateScene(0.016);
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);

      nodeGeo.dispose();
      nodeMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      orbitGeo.dispose();
      orbitMatA.dispose();
      orbitMatB.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      pulseGeo.dispose();
      pulseMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing touch-none"
      aria-hidden="true"
    />
  );
}
