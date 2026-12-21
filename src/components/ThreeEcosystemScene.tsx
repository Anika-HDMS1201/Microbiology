import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { OrganismProfile } from '../data/organisms';
import type { EcosystemId } from '../data/ecosystems';
import { MousePointerClick, RotateCcw, Box } from 'lucide-react';

interface ThreeEcosystemSceneProps {
  ecosystemId: EcosystemId;
  organisms: OrganismProfile[];
  selectedOrganismId?: string;
  onSelectOrganism: (organism: OrganismProfile) => void;
}

const ENV_COLORS: Record<EcosystemId, { fog: number; tint: number; ambient: number; particle: number }> = {
  freshwater: { fog: 0x071521, tint: 0x65dfbd, ambient: 0x3b6e82, particle: 0x65dfbd },
  soil: { fog: 0x10141c, tint: 0xa98ae8, ambient: 0x63556b, particle: 0xe9b872 },
  fermentation: { fog: 0x14151c, tint: 0xe9b872, ambient: 0x6b5b40, particle: 0xe9b872 },
};

function createOrganismMesh(org: OrganismProfile): THREE.Group {
  const group = new THREE.Group();
  const baseColor = new THREE.Color(org.accentColor);
  const mat = new THREE.MeshPhysicalMaterial({
    color: baseColor,
    emissive: baseColor,
    emissiveIntensity: 0.28,
    roughness: 0.25,
    metalness: 0.05,
    transparent: true,
    opacity: 0.9,
    clearcoat: 0.6,
  });

  if (org.morphologyType === 'rod' || org.morphologyType === 'archaeon') {
    const geo = new THREE.CapsuleGeometry(0.32, 0.95, 10, 16);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.z = Math.PI / 2;
    group.add(mesh);
    // Thin flagellum tail
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.78, 0, 0),
      new THREE.Vector3(-1.25, 0.2, 0.1),
      new THREE.Vector3(-1.65, -0.15, -0.1),
    ]);
    const tail = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.03, 6, false), mat);
    group.add(tail);
  } else if (org.morphologyType === 'alga') {
    const outer = new THREE.Mesh(
      new THREE.SphereGeometry(0.68, 22, 22),
      new THREE.MeshPhysicalMaterial({
        color: baseColor,
        emissive: baseColor,
        emissiveIntensity: 0.22,
        transparent: true,
        opacity: 0.55,
        roughness: 0.15,
      }),
    );
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 16), mat);
    core.position.y = -0.12;
    group.add(outer, core);
    // Two flagella
    const flagMat = new THREE.MeshBasicMaterial({ color: baseColor, transparent: true, opacity: 0.7 });
    const f1 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.01, 0.85, 6), flagMat);
    f1.position.set(-0.22, 0.95, 0);
    f1.rotation.z = 0.35;
    const f2 = f1.clone();
    f2.position.set(0.22, 0.95, 0);
    f2.rotation.z = -0.35;
    group.add(f1, f2);
  } else if (org.morphologyType === 'ciliate') {
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.65, 22, 18), mat);
    body.scale.set(1.55, 0.75, 0.78);
    group.add(body);
    const nucleus = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 14, 14),
      new THREE.MeshBasicMaterial({ color: 0xe7f2f2, transparent: true, opacity: 0.7 }),
    );
    nucleus.position.set(0.22, 0, 0.18);
    group.add(nucleus);
  } else if (org.morphologyType === 'yeast') {
    const parent = new THREE.Mesh(new THREE.SphereGeometry(0.64, 20, 20), mat);
    const bud = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 16), mat);
    bud.position.set(0.62, 0.42, 0);
    group.add(parent, bud);
  } else if (org.morphologyType === 'hypha') {
    const main = new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(-1.1, -0.35, 0),
          new THREE.Vector3(-0.3, 0.1, 0.2),
          new THREE.Vector3(0.4, 0.35, -0.1),
          new THREE.Vector3(1.15, 0.65, 0.15),
        ]),
        18,
        0.11,
        10,
        false,
      ),
      mat,
    );
    const branch = new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.1, 0.15, 0.15),
          new THREE.Vector3(0.2, -0.45, 0.4),
          new THREE.Vector3(0.65, -0.75, 0.1),
        ]),
        12,
        0.08,
        8,
        false,
      ),
      mat,
    );
    const spore1 = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 12), mat);
    spore1.position.set(1.15, 0.65, 0.15);
    const spore2 = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), mat);
    spore2.position.set(0.65, -0.75, 0.1);
    group.add(main, branch, spore1, spore2);
  } else if (org.morphologyType === 'phage') {
    const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 0), mat);
    head.position.y = 0.45;
    const sheath = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.68, 8), mat);
    sheath.position.y = -0.1;
    group.add(head, sheath);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.02, 0.65, 6), mat);
      leg.position.set(Math.cos(a) * 0.28, -0.58, Math.sin(a) * 0.28);
      leg.rotation.z = Math.cos(a) * 0.65;
      leg.rotation.x = -Math.sin(a) * 0.65;
      group.add(leg);
    }
  } else if (org.morphologyType === 'colony') {
    const offsets = [
      [0, 0, 0],
      [0.48, 0.2, 0.2],
      [-0.45, 0.25, -0.2],
      [0.2, -0.45, 0.3],
      [-0.28, -0.35, 0.38],
      [0.12, 0.48, -0.3],
    ];
    offsets.forEach(([x, y, z]) => {
      const cell = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 14), mat);
      cell.position.set(x, y, z);
      group.add(cell);
    });
  } else if (org.morphologyType === 'rod-virus') {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.8, 12), mat);
    rod.rotation.z = Math.PI / 3;
    group.add(rod);
  } else if (org.morphologyType === 'spiral') {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.85, -0.2, 0),
      new THREE.Vector3(-0.35, 0.32, 0.22),
      new THREE.Vector3(0.2, -0.28, -0.2),
      new THREE.Vector3(0.85, 0.25, 0.15),
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 18, 0.12, 8, false), mat));
  } else {
    group.add(new THREE.Mesh(new THREE.SphereGeometry(0.5, 18, 18), mat));
  }

  // Subtle selection halo ring (initially hidden)
  const halo = new THREE.Mesh(
    new THREE.RingGeometry(1.15, 1.24, 32),
    new THREE.MeshBasicMaterial({
      color: 0x65dfbd,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.0,
    }),
  );
  halo.name = 'selectionHalo';
  group.add(halo);

  return group;
}

export const ThreeEcosystemScene: React.FC<ThreeEcosystemSceneProps> = ({
  ecosystemId,
  organisms,
  selectedOrganismId,
  onSelectOrganism,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hoveredName, setHoveredName] = useState<string | null>(null);
  const [webglError, setWebglError] = useState(false);
  const resetRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglError(true);
      return;
    }

    const palette = ENV_COLORS[ecosystemId];
    const width = container.clientWidth || 720;
    const height = container.clientHeight || 460;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(palette.fog, 1);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(palette.fog, 0.042);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 2.2, 13.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 6;
    controls.maxDistance = 22;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.35;

    resetRef.current = () => {
      camera.position.set(0, 2.2, 13.2);
      controls.target.set(0, 0, 0);
      controls.update();
    };

    // Lighting
    const ambient = new THREE.AmbientLight(palette.ambient, 1.35);
    const keyLight = new THREE.PointLight(palette.tint, 28, 40);
    keyLight.position.set(6, 7, 8);
    const rimLight = new THREE.PointLight(0xa98ae8, 18, 35);
    rimLight.position.set(-8, -3, -6);
    scene.add(ambient, keyLight, rimLight);

    // Subtle organic nutrient particles
    const partCount = 260;
    const positions = new Float32Array(partCount * 3);
    for (let i = 0; i < partCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    const partGeo = new THREE.BufferGeometry();
    partGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const partMat = new THREE.PointsMaterial({
      color: palette.particle,
      size: 0.12,
      transparent: true,
      opacity: 0.55,
    });
    const particleField = new THREE.Points(partGeo, partMat);
    scene.add(particleField);

    // Place organism meshes in an orbital 3D ecosystem
    interface OrgNode {
      group: THREE.Group;
      org: OrganismProfile;
      basePos: THREE.Vector3;
      phase: number;
      speed: number;
    }

    const nodes: OrgNode[] = organisms.map((org, idx) => {
      const angle = (idx / Math.max(organisms.length, 1)) * Math.PI * 2;
      const radius = 3.8 + (idx % 2) * 1.9;
      const y = ((idx % 3) - 1) * 1.85;
      const basePos = new THREE.Vector3(
        Math.cos(angle) * radius,
        y,
        Math.sin(angle) * (radius * 0.72),
      );
      const group = createOrganismMesh(org);
      group.position.copy(basePos);
      group.userData = { orgId: org.id };
      scene.add(group);
      return {
        group,
        org,
        basePos,
        phase: idx * 1.15,
        speed: 0.5 + (idx % 3) * 0.18,
      };
    });

    // Subtle ecological connection filaments
    const lineMat = new THREE.LineBasicMaterial({
      color: palette.tint,
      transparent: true,
      opacity: 0.14,
    });
    for (let i = 0; i < nodes.length; i++) {
      const next = nodes[(i + 1) % nodes.length];
      const geo = new THREE.BufferGeometry().setFromPoints([nodes[i].basePos, next.basePos]);
      scene.add(new THREE.Line(geo, lineMat));
    }

    // Raycasting for click & hover
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const findOrgFromIntersects = (event: PointerEvent | MouseEvent): OrganismProfile | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(
        nodes.map((n) => n.group),
        true,
      );
      if (hits.length === 0) return null;
      let curr: THREE.Object3D | null = hits[0].object;
      while (curr) {
        if (curr.userData?.orgId) {
          return organisms.find((o) => o.id === curr?.userData.orgId) || null;
        }
        curr = curr.parent;
      }
      return null;
    };

    const handleMove = (e: PointerEvent) => {
      const org = findOrgFromIntersects(e);
      setHoveredName(org ? org.scientificName : null);
      renderer.domElement.style.cursor = org ? 'pointer' : 'grab';
    };

    const handleDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handleUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 6) return; // Dragged to orbit
      const org = findOrgFromIntersects(e);
      if (org) {
        onSelectOrganism(org);
      }
    };

    renderer.domElement.addEventListener('pointermove', handleMove);
    renderer.domElement.addEventListener('pointerdown', handleDown);
    renderer.domElement.addEventListener('pointerup', handleUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      particleField.rotation.y = t * 0.02;

      for (const node of nodes) {
        node.group.position.y = node.basePos.y + Math.sin(t * node.speed + node.phase) * 0.38;
        node.group.rotation.y = t * 0.25 + node.phase;
        node.group.rotation.x = Math.sin(t * 0.4 + node.phase) * 0.14;

        const halo = node.group.getObjectByName('selectionHalo') as THREE.Mesh | undefined;
        if (halo) {
          halo.lookAt(camera.position);
          const mat = halo.material as THREE.MeshBasicMaterial;
          const isSelected = node.org.id === selectedOrganismId;
          mat.opacity = isSelected ? 0.72 + Math.sin(t * 4) * 0.18 : 0.0;
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointermove', handleMove);
      renderer.domElement.removeEventListener('pointerdown', handleDown);
      renderer.domElement.removeEventListener('pointerup', handleUp);
      controls.dispose();
      renderer.dispose();
    };
  }, [ecosystemId, organisms, selectedOrganismId, onSelectOrganism]);

  if (webglError) {
    return (
      <div className="flex h-[420px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#07121C] p-6 text-center">
        <Box className="mb-3 h-8 w-8 text-[#65DFBD]" />
        <p className="text-sm font-medium text-[#E7F2F2]">Interactive 3D WebGL viewport unavailable in this browser context.</p>
        <p className="mt-1 text-xs text-[#91A9B1]">Use the organism cards below to inspect every species in detail.</p>
      </div>
    );
  }

  return (
    <div className="relative h-[440px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#07121C]">
      <div ref={containerRef} className="h-full w-full" />

      {/* Top HUD */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#65DFBD]/25 bg-[#07121C]/80 px-3 py-1 font-mono text-[11px] text-[#65DFBD] backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#65DFBD] mv-pulse-dot" />
          INTERACTIVE 3D ECOSYSTEM (THREE.JS)
        </span>

        <button
          type="button"
          onClick={() => resetRef.current?.()}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#07121C]/80 px-3 py-1 text-[11px] text-[#E7F2F2] transition hover:border-[#65DFBD]/50 hover:text-[#65DFBD]"
        >
          <RotateCcw className="h-3 w-3" />
          Reset View
        </button>
      </div>

      {/* Hover readout */}
      {hoveredName && (
        <div className="pointer-events-none absolute bottom-12 left-1/2 -translate-x-1/2 rounded-full border border-[#65DFBD]/40 bg-[#07121C]/90 px-4 py-1.5 text-xs font-medium italic text-[#65DFBD] backdrop-blur-md">
          {hoveredName} — Click to inspect
        </div>
      )}

      {/* Bottom hint */}
      <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[11px] text-[#91A9B1]">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#07121C]/75 px-3 py-1 backdrop-blur-md">
          <MousePointerClick className="h-3.5 w-3.5 text-[#65DFBD]" />
          Drag to orbit · Scroll to zoom · Click any organism
        </span>
        <span className="hidden rounded-full border border-white/10 bg-[#07121C]/75 px-3 py-1 font-mono backdrop-blur-md sm:inline-block">
          Conceptual 3D Models (Not to Scale)
        </span>
      </div>
    </div>
  );
};
