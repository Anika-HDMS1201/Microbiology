import * as THREE from 'three';
import type { OrganismProfile } from '../data/organisms';

/**
 * Detect software WebGL rasterizers (SwiftShader, llvmpipe, WARP) from the GPU
 * renderer string. Used strictly for rendering cost (DPR, AA, shadows, frame
 * pacing) — never to omit scene content, geometry detail, or UI.
 */
let cachedSoftwareGl: boolean | null = null;
export function detectSoftwareGl(): boolean {
  if (cachedSoftwareGl !== null) return cachedSoftwareGl;
  if (typeof document === 'undefined') return false;
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) {
      cachedSoftwareGl = true;
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return cachedSoftwareGl;
  } catch {
    cachedSoftwareGl = false;
    return false;
  }
}

/**
 * Schedule the next frame on software WebGL only after GPU commands complete,
 * preventing main-thread starvation while keeping GPU paths at full 60fps.
 */
export function scheduleAfterSoftwareDraw(
  renderer: THREE.WebGLRenderer,
  cb: () => void,
  setTimer: (id: number) => void,
): void {
  const gl = renderer.getContext() as WebGL2RenderingContext | null;
  if (!gl || typeof gl.fenceSync !== 'function') {
    setTimer(window.setTimeout(cb, 80));
    return;
  }
  const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  gl.flush();
  const poll = () => {
    const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
    if (state === gl.UNSIGNALED) {
      setTimer(window.setTimeout(poll, 6));
    } else {
      if (sync) gl.deleteSync(sync);
      setTimer(window.setTimeout(cb, 80));
    }
  };
  setTimer(window.setTimeout(poll, 6));
}

export interface MicrobeRig {
  group: THREE.Group;
  hitMesh: THREE.Mesh;
  flagella: THREE.Object3D[];
  baseScale: number;
  phaseOffset: number;
}

function hexToColor(hex: string): THREE.Color {
  return new THREE.Color(hex);
}

function createHitProxy(radius: number, organismId: string): THREE.Mesh {
  const hit = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 12, 10),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  hit.userData.organismId = organismId;
  hit.layers.set(1);
  return hit;
}

function makeFlagellum(
  curvePoints: THREE.Vector3[],
  radius: number,
  color: THREE.Color,
): THREE.Mesh {
  const curve = new THREE.CatmullRomCurve3(curvePoints);
  const geo = new THREE.TubeGeometry(curve, 18, radius, 6, false);
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.35,
    metalness: 0.1,
    emissive: color,
    emissiveIntensity: 0.18,
  });
  return new THREE.Mesh(geo, mat);
}

/**
 * Builds a composite 3–12 part procedural 3D model for any MicroVerse organism.
 * Uses varied roughness/metalness between outer membranes, rigid walls, and
 * internal organelles so light reads realistically across silhouettes.
 */
export function buildOrganismRig(
  organism: OrganismProfile,
  options?: { phaseOffset?: number; scale?: number; includeHitProxy?: boolean },
): MicrobeRig {
  const group = new THREE.Group();
  const flagella: THREE.Object3D[] = [];
  const accent = hexToColor(organism.accentColor);
  const baseScale = options?.scale ?? 1;
  const phaseOffset = options?.phaseOffset ?? 0;

  const membraneMat = new THREE.MeshPhysicalMaterial({
    color: accent.clone().lerp(new THREE.Color('#D5F4EC'), 0.2),
    roughness: 0.18,
    metalness: 0.05,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    clearcoat: 0.85,
    clearcoatRoughness: 0.18,
  });

  const wallMat = new THREE.MeshStandardMaterial({
    color: accent,
    roughness: 0.56,
    metalness: 0.08,
    emissive: accent,
    emissiveIntensity: 0.1,
  });

  const organelleMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#E9B872'),
    roughness: 0.42,
    metalness: 0.14,
    emissive: new THREE.Color('#E9B872'),
    emissiveIntensity: 0.14,
  });

  const nucleusMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#A98AE8'),
    roughness: 0.38,
    metalness: 0.1,
    emissive: new THREE.Color('#A98AE8'),
    emissiveIntensity: 0.16,
  });

  const coralMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#E8828A'),
    roughness: 0.34,
    metalness: 0.18,
    emissive: new THREE.Color('#E8828A'),
    emissiveIntensity: 0.18,
  });

  let hitRadius = 1.0;

  switch (organism.morphologyType) {
    case 'alga': {
      // Chlamydomonas: ovoid shell, cup chloroplast, pyrenoid, red eyespot, nucleus, twin flagella
      const shell = new THREE.Mesh(new THREE.SphereGeometry(0.62, 24, 18), membraneMat);
      shell.scale.set(0.92, 1.12, 0.92);
      shell.renderOrder = 2;
      group.add(shell);

      const cupGeo = new THREE.SphereGeometry(0.49, 20, 14, 0, Math.PI * 2, Math.PI * 0.28, Math.PI * 0.72);
      const cupMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#2DC98A'),
        roughness: 0.62,
        metalness: 0.04,
        side: THREE.DoubleSide,
        emissive: new THREE.Color('#198A5C'),
        emissiveIntensity: 0.22,
      });
      const chloroplast = new THREE.Mesh(cupGeo, cupMat);
      chloroplast.position.y = -0.05;
      group.add(chloroplast);

      const pyrenoid = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 12), organelleMat);
      pyrenoid.position.set(0, -0.28, 0);
      group.add(pyrenoid);

      const nucleus = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), nucleusMat);
      nucleus.position.set(0, 0.16, 0.02);
      group.add(nucleus);

      const eyespot = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), coralMat);
      eyespot.position.set(0.36, 0.24, 0.22);
      group.add(eyespot);

      for (const side of [-1, 1]) {
        const f = makeFlagellum(
          [
            new THREE.Vector3(side * 0.08, 0.62, 0),
            new THREE.Vector3(side * 0.34, 0.96, side * 0.08),
            new THREE.Vector3(side * 0.68, 1.18, -side * 0.06),
            new THREE.Vector3(side * 0.98, 1.04, 0.04),
          ],
          0.024,
          accent,
        );
        group.add(f);
        flagella.push(f);
      }
      hitRadius = 1.1;
      break;
    }

    case 'ciliate': {
      // Paramecium: elongated slipper hull, oral groove indent, macronucleus, micronucleus, vacuoles, cilia rim
      const bodyPts: THREE.Vector2[] = [];
      for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        const y = (t - 0.5) * 1.85;
        const r = Math.sin(Math.pow(t, 0.85) * Math.PI) * 0.44 * (0.78 + 0.28 * Math.sin(t * Math.PI));
        bodyPts.push(new THREE.Vector2(Math.max(0.02, r), y));
      }
      const body = new THREE.Mesh(new THREE.LatheGeometry(bodyPts, 20), membraneMat);
      body.rotation.z = Math.PI / 2;
      body.renderOrder = 2;
      group.add(body);

      const groove = new THREE.Mesh(
        new THREE.TorusGeometry(0.24, 0.055, 8, 16, Math.PI * 0.9),
        new THREE.MeshStandardMaterial({ color: '#5BA8B5', roughness: 0.48, metalness: 0.1 }),
      );
      groove.position.set(0.22, 0.18, 0.12);
      groove.rotation.set(0.5, 0.2, -0.5);
      group.add(groove);

      const macro = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.34, 8, 12), organelleMat);
      macro.position.set(-0.08, 0.02, 0);
      macro.rotation.z = Math.PI / 2.2;
      group.add(macro);

      const micro = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 10), wallMat);
      micro.position.set(-0.02, -0.14, 0.09);
      group.add(micro);

      for (const x of [-0.52, 0.52]) {
        const vac = new THREE.Mesh(
          new THREE.IcosahedronGeometry(0.11, 0),
          new THREE.MeshStandardMaterial({
            color: '#65DFBD',
            roughness: 0.25,
            metalness: 0.15,
            emissive: '#65DFBD',
            emissiveIntensity: 0.22,
          }),
        );
        vac.position.set(x, 0, 0);
        group.add(vac);
      }

      // Food vacuoles
      const fvMat = coralMat;
      for (const [fx, fy, fz] of [
        [-0.26, -0.16, -0.1],
        [0.18, -0.12, 0.14],
        [0.34, 0.08, -0.1],
      ]) {
        const fv = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), fvMat);
        fv.position.set(fx, fy, fz);
        group.add(fv);
      }

      // Cilia ring proxy cluster
      const ciliaGroup = new THREE.Group();
      const ciliaMat = new THREE.MeshStandardMaterial({
        color: accent,
        roughness: 0.5,
        metalness: 0.08,
      });
      const ciliaGeo = new THREE.CylinderGeometry(0.009, 0.014, 0.18, 4);
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        const x = ((i % 6) - 2.5) * 0.26;
        const r = 0.36 * (1 - Math.abs(x) * 0.38);
        const c = new THREE.Mesh(ciliaGeo, ciliaMat);
        c.position.set(x, Math.sin(a) * r, Math.cos(a) * r);
        c.rotation.x = a;
        ciliaGroup.add(c);
      }
      group.add(ciliaGroup);
      flagella.push(ciliaGroup);
      hitRadius = 1.15;
      break;
    }

    case 'rod': {
      // Rod bacterium with translucent envelope, inner cytoplasm, coiled nucleoid, plasmid ring, polar flagella
      const outer = new THREE.Mesh(new THREE.CapsuleGeometry(0.27, 0.85, 10, 18), membraneMat);
      outer.rotation.z = Math.PI / 2;
      outer.renderOrder = 2;
      group.add(outer);

      const core = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.19, 0.72, 8, 14),
        new THREE.MeshStandardMaterial({
          color: accent,
          roughness: 0.58,
          metalness: 0.08,
          emissive: accent,
          emissiveIntensity: 0.14,
        }),
      );
      core.rotation.z = Math.PI / 2;
      group.add(core);

      const nucleoid = new THREE.Mesh(
        new THREE.TorusKnotGeometry(0.11, 0.025, 32, 6, 2, 3),
        nucleusMat,
      );
      nucleoid.position.set(0.08, 0, 0);
      nucleoid.scale.set(1.6, 0.8, 0.8);
      group.add(nucleoid);

      const plasmid = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.015, 6, 16), organelleMat);
      plasmid.position.set(-0.24, 0.04, 0.05);
      plasmid.rotation.y = 0.6;
      group.add(plasmid);

      for (let i = 0; i < 2; i++) {
        const yOff = i === 0 ? 0.06 : -0.06;
        const f = makeFlagellum(
          [
            new THREE.Vector3(-0.68, yOff * 0.4, 0),
            new THREE.Vector3(-1.05, yOff * 2.2, i === 0 ? 0.14 : -0.14),
            new THREE.Vector3(-1.38, -yOff * 1.8, i === 0 ? -0.12 : 0.12),
            new THREE.Vector3(-1.66, yOff * 1.4, 0.06),
          ],
          0.018,
          accent,
        );
        group.add(f);
        flagella.push(f);
      }
      hitRadius = 1.05;
      break;
    }

    case 'spiral': {
      // Bdellovibrio: curved vibrio body, invasion pole cap, single thick sheathed flagellum
      const bodyCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.42, -0.12, 0),
        new THREE.Vector3(-0.1, 0.14, 0.08),
        new THREE.Vector3(0.26, 0.08, -0.04),
        new THREE.Vector3(0.46, -0.14, 0),
      ]);
      const body = new THREE.Mesh(new THREE.TubeGeometry(bodyCurve, 22, 0.16, 12, false), wallMat);
      group.add(body);

      const tipCap = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.24, 12), organelleMat);
      tipCap.position.set(0.51, -0.22, 0);
      tipCap.rotation.z = -2.35;
      group.add(tipCap);

      const tailBase = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), membraneMat);
      tailBase.position.set(-0.42, -0.12, 0);
      tailBase.renderOrder = 2;
      group.add(tailBase);

      const f = makeFlagellum(
        [
          new THREE.Vector3(-0.45, -0.14, 0),
          new THREE.Vector3(-0.82, -0.34, 0.18),
          new THREE.Vector3(-1.14, 0.02, -0.18),
          new THREE.Vector3(-1.46, -0.26, 0.14),
        ],
        0.026,
        new THREE.Color('#65DFBD'),
      );
      group.add(f);
      flagella.push(f);
      hitRadius = 1.05;
      break;
    }

    case 'coccus': {
      // Synechocystis / Azotobacter: outer capsule, concentric thylakoid shell, carboxysomes
      const capsule = new THREE.Mesh(new THREE.SphereGeometry(0.58, 22, 18), membraneMat);
      capsule.renderOrder = 2;
      group.add(capsule);

      const core = new THREE.Mesh(new THREE.SphereGeometry(0.44, 18, 16), wallMat);
      group.add(core);

      for (const rot of [0, Math.PI / 3, (2 * Math.PI) / 3]) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.32, 0.032, 8, 20),
          new THREE.MeshStandardMaterial({
            color: '#65DFBD',
            roughness: 0.35,
            metalness: 0.15,
            emissive: '#65DFBD',
            emissiveIntensity: 0.2,
          }),
        );
        ring.rotation.set(rot, rot * 0.6, 0);
        group.add(ring);
      }

      for (const [cx, cy, cz] of [
        [0.18, 0.22, 0.3],
        [-0.2, -0.16, 0.32],
        [0.14, -0.2, -0.3],
      ]) {
        const box = new THREE.Mesh(new THREE.IcosahedronGeometry(0.08, 0), organelleMat);
        box.position.set(cx, cy, cz);
        group.add(box);
      }
      hitRadius = 0.9;
      break;
    }

    case 'colony': {
      // Microcystis mucilaginous colony of buoyant cells + gas vesicles
      const sheath = new THREE.Mesh(new THREE.IcosahedronGeometry(0.84, 2), membraneMat);
      sheath.renderOrder = 2;
      group.add(sheath);

      const cellOffsets: [number, number, number, number][] = [
        [0, 0.12, 0, 0.19],
        [0.34, -0.12, 0.18, 0.17],
        [-0.32, 0.18, -0.14, 0.18],
        [0.18, 0.34, -0.24, 0.16],
        [-0.18, -0.3, 0.26, 0.17],
        [0.24, -0.28, -0.22, 0.15],
        [-0.34, -0.08, -0.32, 0.16],
        [0.02, 0.02, 0.4, 0.15],
      ];
      cellOffsets.forEach(([x, y, z, r], i) => {
        const m = new THREE.Mesh(
          new THREE.SphereGeometry(r, 12, 10),
          i % 3 === 0 ? organelleMat : wallMat,
        );
        m.position.set(x, y, z);
        group.add(m);
      });
      hitRadius = 1.05;
      break;
    }

    case 'yeast': {
      // Saccharomyces: mother cell + budding daughter + chitin bud scar collar + vacuole + nucleus + mitochondria
      const mother = new THREE.Mesh(new THREE.SphereGeometry(0.56, 22, 18), membraneMat);
      mother.scale.set(1.06, 0.96, 0.98);
      mother.position.set(-0.14, -0.06, 0);
      mother.renderOrder = 2;
      group.add(mother);

      const daughter = new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 14), membraneMat);
      daughter.position.set(0.46, 0.28, 0.04);
      daughter.renderOrder = 2;
      group.add(daughter);

      const scar = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.036, 8, 18), organelleMat);
      scar.position.set(0.24, 0.16, 0.02);
      scar.rotation.set(0.2, 0.5, 1.05);
      group.add(scar);

      const vacuole = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 14, 12),
        new THREE.MeshStandardMaterial({
          color: '#5BA8B5',
          roughness: 0.28,
          metalness: 0.12,
          transparent: true,
          opacity: 0.82,
        }),
      );
      vacuole.position.set(-0.28, -0.1, 0.08);
      group.add(vacuole);

      const nucleus = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), nucleusMat);
      nucleus.position.set(0.02, -0.22, -0.08);
      group.add(nucleus);

      for (const [mx, my, mz] of [
        [-0.08, 0.2, 0.22],
        [0.44, 0.28, 0.06],
      ]) {
        const mito = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.1, 6, 8), coralMat);
        mito.position.set(mx, my, mz);
        mito.rotation.z = 0.8;
        group.add(mito);
      }
      hitRadius = 1.0;
      break;
    }

    case 'hypha': {
      // Branching filamentous hyphae + spore heads / conidiophores
      const branches = [
        [new THREE.Vector3(-0.7, -0.35, 0), new THREE.Vector3(-0.15, 0.0, 0.08), new THREE.Vector3(0.55, 0.35, -0.06)],
        [new THREE.Vector3(-0.15, 0.0, 0.08), new THREE.Vector3(0.1, 0.48, 0.22), new THREE.Vector3(0.32, 0.78, 0.18)],
        [new THREE.Vector3(-0.25, -0.06, 0.04), new THREE.Vector3(-0.48, 0.4, -0.18), new THREE.Vector3(-0.62, 0.7, -0.26)],
        [new THREE.Vector3(0.12, 0.12, 0.0), new THREE.Vector3(0.45, -0.28, 0.22), new THREE.Vector3(0.75, -0.42, 0.32)],
      ];
      branches.forEach((pts) => {
        const mesh = new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.085, 10, false),
          wallMat,
        );
        group.add(mesh);
      });

      const sporeTips: [number, number, number, number][] = [
        [0.58, 0.38, -0.06, 0.17],
        [0.34, 0.82, 0.18, 0.15],
        [-0.64, 0.74, -0.26, 0.14],
        [0.78, -0.44, 0.32, 0.13],
      ];
      sporeTips.forEach(([x, y, z, r], i) => {
        const spore = new THREE.Mesh(
          new THREE.SphereGeometry(r, 12, 10),
          i % 2 === 0 ? organelleMat : nucleusMat,
        );
        spore.position.set(x, y, z);
        group.add(spore);
      });
      hitRadius = 1.1;
      break;
    }

    case 'archaeon': {
      // Paired S-layer rods with faceted geometric coat + ether-lipid seam rings
      for (const offset of [-0.26, 0.26]) {
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.62, 6), wallMat);
        rod.position.set(offset, 0, offset * 0.18);
        rod.rotation.z = offset > 0 ? 0.24 : -0.18;
        group.add(rod);

        for (const endY of [-0.31, 0.31]) {
          const cap = new THREE.Mesh(new THREE.SphereGeometry(0.19, 8, 6), wallMat);
          cap.position.set(offset + (endY > 0 ? -offset * 0.2 : offset * 0.2), endY, offset * 0.18);
          group.add(cap);
        }

        const seam = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.025, 6, 6), organelleMat);
        seam.position.set(offset, 0, offset * 0.18);
        seam.rotation.x = Math.PI / 2;
        group.add(seam);
      }
      hitRadius = 0.95;
      break;
    }

    case 'phage': {
      // Bacteriophage T4: prolate icosahedral capsid, dsDNA core, collar, contractile tail, baseplate, 6 tail fibers
      const headOuter = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.42, 0),
        new THREE.MeshPhysicalMaterial({
          color: '#E8828A',
          roughness: 0.22,
          metalness: 0.22,
          transparent: true,
          opacity: 0.62,
          depthWrite: false,
          clearcoat: 0.9,
        }),
      );
      headOuter.scale.set(0.84, 1.24, 0.84);
      headOuter.position.y = 0.62;
      headOuter.renderOrder = 2;
      group.add(headOuter);

      const dnaCore = new THREE.Mesh(
        new THREE.TorusKnotGeometry(0.17, 0.026, 28, 6, 2, 3),
        new THREE.MeshStandardMaterial({
          color: '#65DFBD',
          roughness: 0.3,
          metalness: 0.1,
          emissive: '#65DFBD',
          emissiveIntensity: 0.28,
        }),
      );
      dnaCore.position.y = 0.62;
      group.add(dnaCore);

      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.08, 6), organelleMat);
      collar.position.y = 0.12;
      group.add(collar);

      const sheath = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.72, 10), nucleusMat);
      sheath.position.y = -0.28;
      group.add(sheath);

      const baseplate = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.18, 0.09, 6),
        new THREE.MeshStandardMaterial({ color: '#5BA8B5', roughness: 0.35, metalness: 0.4 }),
      );
      baseplate.position.y = -0.66;
      group.add(baseplate);

      const legMat = new THREE.MeshStandardMaterial({ color: '#E8828A', roughness: 0.32, metalness: 0.35 });
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const legCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(Math.cos(angle) * 0.2, -0.66, Math.sin(angle) * 0.2),
          new THREE.Vector3(Math.cos(angle) * 0.56, -0.44, Math.sin(angle) * 0.56),
          new THREE.Vector3(Math.cos(angle) * 0.72, -0.96, Math.sin(angle) * 0.72),
        ]);
        const leg = new THREE.Mesh(new THREE.TubeGeometry(legCurve, 10, 0.018, 5, false), legMat);
        group.add(leg);
        flagella.push(leg);
      }
      hitRadius = 1.15;
      break;
    }

    case 'rod-virus': {
      // Tobacco mosaic virus: rigid hollow helical protein tube + glowing inner RNA strand
      const outerTube = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, 1.55, 16, 1, true),
        new THREE.MeshStandardMaterial({
          color: '#A98AE8',
          roughness: 0.45,
          metalness: 0.2,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.72,
        }),
      );
      outerTube.rotation.z = Math.PI / 2;
      group.add(outerTube);

      // Stacked capsid rings
      for (let i = -3; i <= 3; i++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.028, 6, 16), wallMat);
        ring.position.x = i * 0.21;
        ring.rotation.y = Math.PI / 2;
        group.add(ring);
      }

      const rnaPts: THREE.Vector3[] = [];
      for (let i = 0; i <= 36; i++) {
        const t = i / 36;
        const angle = t * Math.PI * 8;
        rnaPts.push(new THREE.Vector3((t - 0.5) * 1.48, Math.sin(angle) * 0.1, Math.cos(angle) * 0.1));
      }
      const rna = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rnaPts), 40, 0.024, 6, false),
        new THREE.MeshStandardMaterial({
          color: '#65DFBD',
          roughness: 0.3,
          metalness: 0.1,
          emissive: '#65DFBD',
          emissiveIntensity: 0.35,
        }),
      );
      group.add(rna);
      hitRadius = 1.0;
      break;
    }

    default: {
      // Filament fallback
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.7, -0.1, 0),
        new THREE.Vector3(-0.2, 0.24, 0.12),
        new THREE.Vector3(0.3, -0.18, -0.1),
        new THREE.Vector3(0.75, 0.16, 0.06),
      ]);
      group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.14, 12, false), wallMat));
      group.add(new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), organelleMat));
      hitRadius = 1.0;
    }
  }

  group.scale.setScalar(baseScale);
  group.userData.organismId = organism.id;

  const hitMesh = createHitProxy(hitRadius, organism.id);
  if (options?.includeHitProxy !== false) {
    group.add(hitMesh);
  }

  return { group, hitMesh, flagella, baseScale, phaseOffset };
}

export function disposeObject3D(root: THREE.Object3D): void {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    if (mesh.material) {
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach((m) => m.dispose());
      } else {
        mesh.material.dispose();
      }
    }
  });
}
