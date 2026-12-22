import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { OrganismProfile } from '../data/organisms';
import {
  buildOrganismRig,
  detectSoftwareGl,
  disposeObject3D,
  scheduleAfterSoftwareDraw,
} from '../three/microbeModels';

interface Organism3DViewerProps {
  organism: OrganismProfile;
}

export const Organism3DViewer: React.FC<Organism3DViewerProps> = ({ organism }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x132b46);

    const w = Math.max(container.clientWidth, 260);
    const h = Math.max(container.clientHeight, 220);

    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 40);
    camera.position.set(0.4, 0.9, 3.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.16;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(canvas);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight(0x9adcf0, 0x1b3a5a, 1.15);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xfff4de, 2.1);
    key.position.set(4, 5, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(new THREE.Color(organism.accentColor), 1.2);
    rim.position.set(-4, 2, -4);
    scene.add(rim);

    const rig = buildOrganismRig(organism, { scale: 1.25, includeHitProxy: false });
    scene.add(rig.group);

    // Subtle grounding ring
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.95, 1.0, 48),
      new THREE.MeshBasicMaterial({
        color: 0x5ce6c6,
        transparent: true,
        opacity: 0.24,
        side: THREE.DoubleSide,
      }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -1.15;
    scene.add(ring);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.1;
    controls.maxDistance = 6.5;
    controls.update();

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const nw = Math.max(container.clientWidth, 260);
      const nh = Math.max(container.clientHeight, 220);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    ro.observe(container);

    let frameId = 0;
    let timerId = 0;
    let disposed = false;
    let elapsed = 0;
    let last = performance.now();

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += dt;

      rig.group.rotation.y += dt * 0.45;
      rig.group.position.y = Math.sin(elapsed * 1.4) * 0.06;
      for (let i = 0; i < rig.flagella.length; i++) {
        rig.flagella[i].rotation.z = Math.sin(elapsed * 4.2 + i) * 0.12;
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
      ro.disconnect();
      controls.dispose();
      envTarget.dispose();
      disposeObject3D(scene);
      renderer.dispose();
    };
  }, [organism]);

  return (
    <div className="relative h-60 w-full rounded-xl overflow-hidden border border-[#2E4F73] bg-[#132B46]">
      <div ref={mountRef} className="w-full h-full" />
      <p className="pointer-events-none absolute bottom-2.5 left-3 text-[11px] text-[#B6CBE0]">
        Drag to spin · Scroll to zoom · 3D model (not to scale)
      </p>
    </div>
  );
};
