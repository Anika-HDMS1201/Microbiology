import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, Pause, Play, RotateCcw } from 'lucide-react';
import type { EcosystemId } from '../data/ecosystems';
import type { OrganismProfile } from '../data/organisms';
import { SIMPLE_ORGANISMS } from '../data/simpleCopy';
import {
  buildOrganismRig,
  detectSoftwareGl,
  disposeObject3D,
  scheduleAfterSoftwareDraw,
  type MicrobeRig,
} from '../three/microbeModels';

type CameraPreset = 'overview' | 'closeup' | 'top';

interface ThreeEcosystemSceneProps {
  ecosystemId: EcosystemId;
  organisms: OrganismProfile[];
  selectedOrganismId: string | null;
  onSelectOrganism: (id: string) => void;
  onSwitchEcosystem?: (id: EcosystemId) => void;
}

const ECO_THEME: Record<
  EcosystemId,
  { bg: number; fog: number; key: number; hemiSky: number; hemiGround: number; rim: number; bedColor: number; particleColor: number }
> = {
  freshwater: {
    bg: 0x112f49,
    fog: 0x112f49,
    key: 0xfff4de,
    hemiSky: 0x7ed4e8,
    hemiGround: 0x16415c,
    rim: 0x5ce6c6,
    bedColor: 0x184561,
    particleColor: 0x7cf2d8,
  },
  soil: {
    bg: 0x1c2438,
    fog: 0x1c2438,
    key: 0xffe9c8,
    hemiSky: 0xb698f5,
    hemiGround: 0x2b2530,
    rim: 0xf2c572,
    bedColor: 0x2a2533,
    particleColor: 0xf2c572,
  },
  fermentation: {
    bg: 0x22243b,
    fog: 0x22243b,
    key: 0xffedd0,
    hemiSky: 0xf2c572,
    hemiGround: 0x322934,
    rim: 0xb698f5,
    bedColor: 0x312a36,
    particleColor: 0xf7d58d,
  },
};

const CAMERA_PRESETS: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number] }> = {
  overview: { pos: [0, 4.4, 12.2], target: [0, 0.2, 0] },
  closeup: { pos: [4.2, 2.2, 6.2], target: [0, 0.1, 0] },
  top: { pos: [0.2, 13.5, 4.0], target: [0, 0, 0] },
};

// Reusable module-scope math helpers (zero GC inside render loop)
const _tempVec = new THREE.Vector3();
const _tempPos = new THREE.Vector3();
const _dummy = new THREE.Object3D();
const _mouse = new THREE.Vector2();

export const ThreeEcosystemScene: React.FC<ThreeEcosystemSceneProps> = ({
  ecosystemId,
  organisms,
  selectedOrganismId,
  onSelectOrganism,
  onSwitchEcosystem,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const onSelectRef = useRef(onSelectOrganism);
  onSelectRef.current = onSelectOrganism;

  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const [dockOpen, setDockOpen] = useState(true);
  const [preset, setPreset] = useState<CameraPreset>('overview');
  const [contextLost, setContextLost] = useState(false);
  const [hoveredInfo, setHoveredInfo] = useState<{
    id: string;
    name: string;
    nickname: string;
    x: number;
    y: number;
  } | null>(null);

  const sceneApiRef = useRef<{
    setCameraPreset: (p: CameraPreset) => void;
    focusOrganism: (id: string) => void;
    resetView: () => void;
  } | null>(null);

  // Keyboard shortcut 'H' to hide/show bottom dock
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key.toLowerCase() === 'h') {
        setDockOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Sync selectedOrganismId to camera focus when triggered externally
  useEffect(() => {
    if (selectedOrganismId && sceneApiRef.current) {
      sceneApiRef.current.focusOrganism(selectedOrganismId);
    }
  }, [selectedOrganismId]);

  // Mount & rebuild WebGL scene cleanly when ecosystem changes
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const theme = ECO_THEME[ecosystemId];

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(theme.bg);
    scene.fog = new THREE.FogExp2(theme.fog, 0.026);

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 360);

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 80);
    camera.position.set(...CAMERA_PRESETS.overview.pos);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.16;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(canvas);

    // WebGL context loss safety
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    // Mandatory studio environment reflection (same on GPU & SW-GL)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // 3-point warm/cool studio lighting
    const hemiLight = new THREE.HemisphereLight(theme.hemiSky, theme.hemiGround, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(theme.key, 2.1);
    keyLight.position.set(8, 12, 7);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 35;
      keyLight.shadow.camera.left = -10;
      keyLight.shadow.camera.right = 10;
      keyLight.shadow.camera.top = 10;
      keyLight.shadow.camera.bottom = -10;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(theme.rim, 1.1);
    rimLight.position.set(-8, 4, -9);
    scene.add(rimLight);

    // Orbit controls
    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 4.2;
    controls.maxDistance = 20;
    controls.maxPolarAngle = Math.PI * 0.86;
    controls.target.set(...CAMERA_PRESETS.overview.target);
    controls.update();

    // Smooth camera glide target state (cancelled immediately on manual orbit)
    let transitionActive = false;
    const goalPos = new THREE.Vector3(...CAMERA_PRESETS.overview.pos);
    const goalTarget = new THREE.Vector3(...CAMERA_PRESETS.overview.target);

    controls.addEventListener('start', () => {
      transitionActive = false;
    });

    // Grounded habitat environment base
    const bedGroup = new THREE.Group();
    const floor = new THREE.Mesh(
      new THREE.CylinderGeometry(13, 14, 0.6, 40),
      new THREE.MeshStandardMaterial({
        color: theme.bedColor,
        roughness: ecosystemId === 'freshwater' ? 0.82 : 0.92,
        metalness: 0.04,
      }),
    );
    floor.position.y = -3.4;
    floor.receiveShadow = true;
    bedGroup.add(floor);

    // Habitat-specific ground props
    const propCount = 26;
    const propGeo =
      ecosystemId === 'freshwater'
        ? new THREE.DodecahedronGeometry(0.45, 1)
        : ecosystemId === 'soil'
          ? new THREE.DodecahedronGeometry(0.58, 0)
          : new THREE.CylinderGeometry(0.28, 0.34, 0.22, 10);
    const propMat = new THREE.MeshStandardMaterial({
      color: ecosystemId === 'freshwater' ? 0x26546e : ecosystemId === 'soil' ? 0x453946 : 0x524042,
      roughness: 0.82,
      metalness: 0.06,
    });
    const propInst = new THREE.InstancedMesh(propGeo, propMat, propCount);
    const propColor = new THREE.Color();
    for (let i = 0; i < propCount; i++) {
      const a = (i / propCount) * Math.PI * 2 + (i % 3) * 0.4;
      const r = 2.4 + ((i * 1.73) % 7.2);
      const s = 0.55 + ((i * 0.37) % 0.85);
      _dummy.position.set(Math.cos(a) * r, -3.05, Math.sin(a) * r);
      _dummy.rotation.set((i * 0.5) % 3, (i * 1.1) % 6, 0);
      _dummy.scale.set(s, s * 0.55, s);
      _dummy.updateMatrix();
      propInst.setMatrixAt(i, _dummy.matrix);
      propColor.setHSL(
        ecosystemId === 'freshwater' ? 0.55 : ecosystemId === 'soil' ? 0.09 : 0.1,
        0.22,
        0.27 + (i % 4) * 0.04,
      );
      propInst.setColorAt(i, propColor);
    }
    propInst.instanceMatrix.needsUpdate = true;
    if (propInst.instanceColor) propInst.instanceColor.needsUpdate = true;
    propInst.computeBoundingSphere();
    bedGroup.add(propInst);

    // Subtle glass vessel rim for fermentation, or root tendrils for soil, or water surface for freshwater
    if (ecosystemId === 'freshwater') {
      const surface = new THREE.Mesh(
        new THREE.CircleGeometry(12.5, 48),
        new THREE.MeshPhysicalMaterial({
          color: 0x63c2d6,
          roughness: 0.12,
          metalness: 0.05,
          transparent: true,
          opacity: 0.2,
          depthWrite: false,
          side: THREE.DoubleSide,
        }),
      );
      surface.rotation.x = -Math.PI / 2;
      surface.position.y = 3.9;
      bedGroup.add(surface);
    } else if (ecosystemId === 'soil') {
      const rootMat = new THREE.MeshStandardMaterial({ color: 0x856a4d, roughness: 0.84, metalness: 0.02 });
      for (let i = 0; i < 4; i++) {
        const angle = (i / 4) * Math.PI * 2 + 0.4;
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(Math.cos(angle) * 2.2, 3.8, Math.sin(angle) * 2.2),
          new THREE.Vector3(Math.cos(angle) * 1.4, 1.4, Math.sin(angle) * 1.4),
          new THREE.Vector3(Math.cos(angle + 0.35) * 3.1, -1.2, Math.sin(angle + 0.35) * 3.1),
          new THREE.Vector3(Math.cos(angle + 0.5) * 4.5, -3.1, Math.sin(angle + 0.5) * 4.5),
        ]);
        bedGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 22, 0.18 - i * 0.02, 8, false), rootMat));
      }
    } else if (ecosystemId === 'fermentation') {
      const vessel = new THREE.Mesh(
        new THREE.CylinderGeometry(8.2, 8.2, 8.0, 36, 1, true),
        new THREE.MeshPhysicalMaterial({
          color: 0xf2c572,
          roughness: 0.14,
          metalness: 0.08,
          transparent: true,
          opacity: 0.12,
          depthWrite: false,
          side: THREE.DoubleSide,
        }),
      );
      vessel.position.y = 0.6;
      vessel.renderOrder = 3;
      bedGroup.add(vessel);

      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(8.2, 0.1, 10, 48),
        new THREE.MeshStandardMaterial({ color: 0xf2c572, roughness: 0.3, metalness: 0.48 }),
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 4.6;
      bedGroup.add(rim);
    }

    scene.add(bedGroup);

    // Ambient suspended particles (nutrients / O2 / CO2 bubbles) via InstancedMesh
    const bubbleCount = 56;
    const bubbleGeo = new THREE.SphereGeometry(0.08, 8, 8);
    const bubbleMat = new THREE.MeshStandardMaterial({
      color: theme.particleColor,
      roughness: 0.25,
      metalness: 0.1,
      transparent: true,
      opacity: 0.52,
      emissive: theme.particleColor,
      emissiveIntensity: 0.22,
    });
    const bubbles = new THREE.InstancedMesh(bubbleGeo, bubbleMat, bubbleCount);
    bubbles.frustumCulled = false;
    const bubbleSeeds = Array.from({ length: bubbleCount }, (_, i) => ({
      x: Math.cos(i * 2.399) * (1.5 + (i % 7) * 1.15),
      y: -2.6 + ((i * 1.37) % 6.0),
      z: Math.sin(i * 2.399) * (1.5 + (i % 7) * 1.15),
      speed: 0.18 + (i % 5) * 0.07,
      scale: 0.45 + (i % 4) * 0.3,
    }));
    scene.add(bubbles);

    // Build interactive composite organism rigs distributed evenly in 3D space
    const rigs: {
      organism: OrganismProfile;
      rig: MicrobeRig;
      home: THREE.Vector3;
      orbitR: number;
      bobAmp: number;
      speed: number;
    }[] = [];
    const hitMeshes: THREE.Mesh[] = [];

    organisms.forEach((org, i) => {
      const total = Math.max(organisms.length, 1);
      const angle = (i / total) * Math.PI * 2 + 0.35;
      const ringRadius = total <= 5 ? 3.5 : i % 2 === 0 ? 4.4 : 2.3;
      const yLevel = ((i % 3) - 1) * 1.35 + (org.id === 'microcystis-aeruginosa' ? 1.5 : 0);
      const home = new THREE.Vector3(Math.cos(angle) * ringRadius, yLevel, Math.sin(angle) * ringRadius);
      const rig = buildOrganismRig(org, {
        phaseOffset: i * 1.17,
        scale: org.category === 'Viruses' ? 0.92 : org.category === 'Protozoa' ? 1.25 : 1.0,
        includeHitProxy: true,
      });
      rig.group.position.copy(home);
      rig.group.rotation.y = -angle + Math.PI * 0.5;
      scene.add(rig.group);
      hitMeshes.push(rig.hitMesh);
      rigs.push({
        organism: org,
        rig,
        home,
        orbitR: 0.25 + (i % 3) * 0.12,
        bobAmp: 0.18 + (i % 4) * 0.05,
        speed: 0.45 + (i % 3) * 0.16,
      });
    });

    // Expose camera control helpers
    sceneApiRef.current = {
      setCameraPreset: (p: CameraPreset) => {
        goalPos.set(...CAMERA_PRESETS[p].pos);
        goalTarget.set(...CAMERA_PRESETS[p].target);
        transitionActive = true;
      },
      focusOrganism: (id: string) => {
        const entry = rigs.find((r) => r.organism.id === id);
        if (!entry) return;
        const p = entry.rig.group.position;
        goalTarget.set(p.x, p.y, p.z);
        _tempVec.copy(p).normalize();
        if (_tempVec.lengthSq() < 0.01) _tempVec.set(0, 0, 1);
        goalPos.set(p.x + _tempVec.x * 4.6, p.y + 1.5, p.z + _tempVec.z * 4.6);
        transitionActive = true;
      },
      resetView: () => {
        goalPos.set(...CAMERA_PRESETS.overview.pos);
        goalTarget.set(...CAMERA_PRESETS.overview.target);
        transitionActive = true;
      },
    };

    // Raycasting setup (proxy layer 1 only)
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);

    let hoveredId: string | null = null;
    let lastMoveTime = 0;
    let pointerDownPos = { x: 0, y: 0 };

    const updateMouse = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      _mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastMoveTime < 45) return;
      lastMoveTime = now;
      updateMouse(e);
      raycaster.setFromCamera(_mouse, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const id = String(hits[0].object.userData.organismId);
        const found = rigs.find((r) => r.organism.id === id);
        if (found) {
          hoveredId = id;
          canvas.style.cursor = 'pointer';
          const rect = canvas.getBoundingClientRect();
          const simple = SIMPLE_ORGANISMS[id];
          setHoveredInfo({
            id,
            name: found.organism.scientificName,
            nickname: simple?.nickname ?? found.organism.commonName,
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
          });
          return;
        }
      }
      if (hoveredId !== null) {
        hoveredId = null;
        canvas.style.cursor = 'grab';
        setHoveredInfo(null);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (dx * dx + dy * dy > 36) return; // Ignore orbit drags
      updateMouse(e);
      raycaster.setFromCamera(_mouse, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const id = String(hits[0].object.userData.organismId);
        sceneApiRef.current?.focusOrganism(id);
        onSelectRef.current(id);
      }
    };

    canvas.style.cursor = 'grab';
    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerdown', handlePointerDown);
    canvas.addEventListener('pointerup', handlePointerUp);

    // Resize observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 360);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Pre-warm shaders on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Animation loop with software WebGL pacing
    let frameId = 0;
    let timerId = 0;
    let disposed = false;
    let elapsed = 0;
    let lastTime = performance.now();

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!pausedRef.current) {
        elapsed += dt;
      }

      // Animate microorganisms
      for (let i = 0; i < rigs.length; i++) {
        const item = rigs[i];
        const t = elapsed * item.speed + item.rig.phaseOffset;
        _tempPos.set(
          item.home.x + Math.sin(t) * item.orbitR,
          item.home.y + Math.sin(t * 1.3) * item.bobAmp,
          item.home.z + Math.cos(t * 0.85) * item.orbitR,
        );
        item.rig.group.position.copy(_tempPos);
        item.rig.group.rotation.y += (pausedRef.current ? 0 : dt) * 0.28;
        item.rig.group.rotation.z = Math.sin(t * 0.7) * 0.08;

        const targetScale = item.rig.baseScale * (hoveredId === item.organism.id ? 1.16 : 1.0);
        const curScale = THREE.MathUtils.damp(item.rig.group.scale.x, targetScale, 8, dt || 0.016);
        item.rig.group.scale.setScalar(curScale);

        for (let f = 0; f < item.rig.flagella.length; f++) {
          item.rig.flagella[f].rotation.z = Math.sin(t * 4.5 + f) * 0.14;
        }
      }

      // Animate bubbles / particles
      for (let i = 0; i < bubbleCount; i++) {
        const b = bubbleSeeds[i];
        let y = b.y + ((elapsed * b.speed) % 6.8);
        if (ecosystemId === 'soil') {
          y = b.y + Math.sin(elapsed * b.speed + i) * 0.35;
        } else if (y > 3.8) {
          y -= 6.8;
        }
        _dummy.position.set(b.x + Math.sin(elapsed * 0.6 + i) * 0.14, y, b.z + Math.cos(elapsed * 0.5 + i) * 0.14);
        _dummy.scale.setScalar(b.scale);
        _dummy.updateMatrix();
        bubbles.setMatrixAt(i, _dummy.matrix);
      }
      bubbles.instanceMatrix.needsUpdate = true;

      // Smooth exponential camera glide
      if (transitionActive) {
        const stepDt = dt || 0.016;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, goalPos.x, 5.5, stepDt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, goalPos.y, 5.5, stepDt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, goalPos.z, 5.5, stepDt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, goalTarget.x, 5.5, stepDt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, goalTarget.y, 5.5, stepDt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, goalTarget.z, 5.5, stepDt);
        if (camera.position.distanceTo(goalPos) < 0.08 && controls.target.distanceTo(goalTarget) < 0.08) {
          transitionActive = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        scheduleAfterSoftwareDraw(renderer, tick, (id) => {
          timerId = id;
        });
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      scheduleAfterSoftwareDraw(renderer, tick, (id) => {
        timerId = id;
      });
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(timerId);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('pointerup', handlePointerUp);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);
      controls.dispose();
      envTarget.dispose();
      disposeObject3D(scene);
      renderer.dispose();
      sceneApiRef.current = null;
    };
  }, [ecosystemId, organisms]);

  const handlePreset = useCallback((p: CameraPreset) => {
    setPreset(p);
    sceneApiRef.current?.setCameraPreset(p);
  }, []);

  const handleReset = useCallback(() => {
    setPreset('overview');
    sceneApiRef.current?.resetView();
  }, []);

  return (
    <div className="relative w-full h-[540px] lg:h-[620px] rounded-xl overflow-hidden border border-[#B6D6F2]/22 bg-[#112F49] shadow-[0_20px_50px_-20px_rgba(6,16,30,0.65)]">
      {/* Isolated WebGL canvas container */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Minimal top-left hint (no backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute top-4 left-4 z-10 rounded-lg bg-[#12253E]/90 border border-[#B6D6F2]/20 px-3 py-1.5 text-xs text-[#B6CBE0]">
        Drag to orbit · Scroll to zoom · Click any microbe
      </div>

      {/* Hover tooltip (solid surface, zero backdrop-filter over WebGL) */}
      {hoveredInfo && (
        <div
          className="pointer-events-none absolute z-20 rounded-lg bg-[#12253E]/95 border border-[#5CE6C6]/50 px-3 py-2 shadow-lg"
          style={{
            left: Math.min(Math.max(hoveredInfo.x + 14, 12), 700),
            top: Math.max(hoveredInfo.y - 54, 12),
          }}
        >
          <p className="text-xs font-semibold text-[#F1F7FB] leading-tight whitespace-nowrap">
            {hoveredInfo.nickname}
          </p>
          <p className="text-[11px] italic text-[#B6CBE0] leading-tight mt-0.5 whitespace-nowrap">
            {hoveredInfo.name}
          </p>
        </div>
      )}

      {/* WebGL context-lost fallback */}
      {contextLost && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#122338]/95 p-6 text-center">
          <div>
            <p className="text-base font-semibold text-[#F1F7FB]">3D view paused</p>
            <p className="mt-1 text-sm text-[#B6CBE0]">
              Your browser reset graphics memory. Use the organism cards below to keep exploring.
            </p>
          </div>
        </div>
      )}

      {/* Collapsible unified bottom control dock (solid rgba, zero backdrop-filter) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center max-w-[94%]">
        <button
          type="button"
          onClick={() => setDockOpen((prev) => !prev)}
          className="mb-1.5 inline-flex items-center gap-1.5 rounded-t-lg rounded-b-sm bg-[#12253E]/92 border border-[#B6D6F2]/20 px-3 py-1 text-[11px] font-medium text-[#B6CBE0] hover:text-[#F1F7FB] transition-colors whitespace-nowrap"
          aria-expanded={dockOpen}
        >
          {dockOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          {dockOpen ? 'Hide Controls' : 'Show Controls'}
        </button>

        {dockOpen && (
          <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl bg-[#12253E]/94 border border-[#B6D6F2]/20 px-3 py-2">
            {onSwitchEcosystem && (
              <div className="flex items-center gap-1 pr-2 border-r border-[#B6D6F2]/18">
                {(['freshwater', 'soil', 'fermentation'] as EcosystemId[]).map((eco) => (
                  <button
                    key={eco}
                    type="button"
                    onClick={() => onSwitchEcosystem(eco)}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-medium capitalize whitespace-nowrap shrink-0 transition-colors ${
                      ecosystemId === eco
                        ? 'bg-[#5CE6C6] text-[#0F2034]'
                        : 'text-[#B6CBE0] hover:text-[#F1F7FB] hover:bg-[#223F63]'
                    }`}
                  >
                    {eco}
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center gap-1 pr-2 border-r border-[#B6D6F2]/18">
              {([
                { id: 'overview', label: 'Overview' },
                { id: 'closeup', label: 'Close-Up' },
                { id: 'top', label: 'Top View' },
              ] as { id: CameraPreset; label: string }[]).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handlePreset(item.id)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    preset === item.id
                      ? 'bg-[#223F63] text-[#5CE6C6] border border-[#5CE6C6]/40'
                      : 'text-[#B6CBE0] hover:text-[#F1F7FB] hover:bg-[#223F63]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-[#F1F7FB] hover:bg-[#223F63] whitespace-nowrap shrink-0 transition-colors"
                aria-label={paused ? 'Resume motion' : 'Pause motion'}
              >
                {paused ? <Play className="w-3.5 h-3.5 text-[#5CE6C6]" /> : <Pause className="w-3.5 h-3.5 text-[#5CE6C6]" />}
                {paused ? 'Play' : 'Pause'}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-[#B6CBE0] hover:text-[#F1F7FB] hover:bg-[#223F63] whitespace-nowrap shrink-0 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset View
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
