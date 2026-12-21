import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RotateCcw, Pause, Play, Camera, Eye, Box } from 'lucide-react';
import type { OrganismProfile } from '../data/organisms';
import { ORGANISM_MEDIA } from '../data/organismMedia';

interface Organism3DViewerProps {
  organism: OrganismProfile;
}

interface BuildResult {
  group: THREE.Group;
  update?: (t: number) => void;
}

function makeMat(
  color: number | string,
  opts: Partial<THREE.MeshPhysicalMaterialParameters> = {},
): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color),
    roughness: opts.roughness ?? 0.3,
    metalness: opts.metalness ?? 0.06,
    clearcoat: opts.clearcoat ?? 0.45,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1,
    emissive: opts.emissive ? new THREE.Color(opts.emissive) : new THREE.Color(color),
    emissiveIntensity: opts.emissiveIntensity ?? 0.16,
    side: opts.side ?? THREE.FrontSide,
    depthWrite: opts.depthWrite ?? !opts.transparent,
  });
}

function buildHelicalCurve(
  start: THREE.Vector3,
  dir: THREE.Vector3,
  length: number,
  amp: number,
  turns: number,
  segments = 30,
): THREE.CatmullRomCurve3 {
  const pts: THREE.Vector3[] = [];
  const up = Math.abs(dir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
  const ortho1 = new THREE.Vector3().crossVectors(dir, up).normalize();
  const ortho2 = new THREE.Vector3().crossVectors(dir, ortho1).normalize();
  for (let i = 0; i <= segments; i++) {
    const f = i / segments;
    const angle = f * Math.PI * 2 * turns;
    const taper = Math.sin(f * Math.PI * 0.9);
    const p = start
      .clone()
      .addScaledVector(dir, f * length)
      .addScaledVector(ortho1, Math.cos(angle) * amp * taper)
      .addScaledVector(ortho2, Math.sin(angle) * amp * taper);
    pts.push(p);
  }
  return new THREE.CatmullRomCurve3(pts);
}

function buildSpecimenModel(org: OrganismProfile): BuildResult {
  const g = new THREE.Group();
  const animatedFlags: { mesh: THREE.Object3D; phase: number; axis: 'x' | 'y' | 'z'; amp: number; speed: number }[] = [];

  // ── CHLAMYDOMONAS REINHARDTII ──────────────────────────────────────────────
  if (org.id === 'chlamydomonas-reinhardtii') {
    const wall = new THREE.Mesh(
      new THREE.SphereGeometry(1.65, 36, 36),
      makeMat('#65DFBD', { transparent: true, opacity: 0.24, roughness: 0.12, emissiveIntensity: 0.08 }),
    );
    wall.scale.set(0.92, 1.12, 0.92);
    g.add(wall);

    // Cup-shaped chloroplast (hollow lower hemisphere)
    const chloro = new THREE.Mesh(
      new THREE.SphereGeometry(1.32, 32, 24, 0, Math.PI * 2, Math.PI * 0.34, Math.PI * 0.66),
      makeMat('#28C482', { side: THREE.DoubleSide, roughness: 0.38, emissive: '#1A8D5E', emissiveIntensity: 0.26 }),
    );
    chloro.scale.set(0.9, 1.05, 0.9);
    g.add(chloro);

    // Pyrenoid at base
    const pyrenoid = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 20), makeMat('#E9B872', { emissiveIntensity: 0.28 }));
    pyrenoid.position.set(0, -0.78, 0);
    g.add(pyrenoid);

    // Nucleus inside cup
    const nucleus = new THREE.Mesh(new THREE.SphereGeometry(0.45, 22, 22), makeMat('#A98AE8', { emissiveIntensity: 0.35 }));
    nucleus.position.set(0, 0.28, 0);
    g.add(nucleus);

    // Eyespot (stigma) orange-red plaque
    const eyespot = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 16), makeMat('#E8828A', { emissive: '#FF5D4D', emissiveIntensity: 0.55 }));
    eyespot.scale.set(1.2, 0.9, 0.45);
    eyespot.position.set(1.18, 0.45, 0.48);
    eyespot.lookAt(3, 1, 1);
    g.add(eyespot);

    // Twin anterior contractile vacuoles
    const vacMat = makeMat('#5BA8B5', { transparent: true, opacity: 0.8, emissiveIntensity: 0.35 });
    const v1 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), vacMat);
    v1.position.set(-0.34, 1.18, 0.22);
    const v2 = v1.clone();
    v2.position.set(0.34, 1.18, -0.18);
    g.add(v1, v2);

    // Twin anterior flagella
    [-1, 1].forEach((side, i) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.14, 1.82, 0),
        new THREE.Vector3(side * 0.72, 2.5, 0.12 * side),
        new THREE.Vector3(side * 1.65, 2.68, -0.16 * side),
        new THREE.Vector3(side * 2.25, 2.1, 0.2 * side),
      ]);
      const flag = new THREE.Mesh(new THREE.TubeGeometry(curve, 26, 0.042, 8, false), makeMat('#65DFBD', { emissiveIntensity: 0.45 }));
      g.add(flag);
      animatedFlags.push({ mesh: flag, phase: i * Math.PI, axis: 'z', amp: 0.08, speed: 3.6 });
    });
  }

  // ── SYNECHOCYSTIS PCC 6803 ─────────────────────────────────────────────────
  else if (org.id === 'synechocystis-pcc6803') {
    const outer = new THREE.Mesh(
      new THREE.SphereGeometry(1.75, 36, 36),
      makeMat('#5BA8B5', { transparent: true, opacity: 0.22, emissiveIntensity: 0.08 }),
    );
    g.add(outer);

    // Concentric thylakoid rings
    [1.36, 1.14, 0.92].forEach((rad, i) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(rad, 0.055, 12, 42, Math.PI * 1.75),
        makeMat('#65DFBD', { emissiveIntensity: 0.35 - i * 0.05 }),
      );
      ring.rotation.set(i * 0.7, i * 1.1, 0.3);
      g.add(ring);
    });

    // Carboxysomes (icosahedral)
    const cPos = [
      [0.35, 0.4, 0.3],
      [-0.45, -0.25, 0.25],
      [0.15, -0.5, -0.3],
      [-0.2, 0.35, -0.4],
    ];
    cPos.forEach(([x, y, z]) => {
      const box = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 0), makeMat('#E9B872', { emissiveIntensity: 0.3 }));
      box.position.set(x, y, z);
      g.add(box);
    });

    // Nucleoid strand
    const dna = new THREE.Mesh(
      new THREE.TubeGeometry(buildHelicalCurve(new THREE.Vector3(-0.4, -0.35, 0), new THREE.Vector3(0.7, 0.7, 0).normalize(), 1.0, 0.25, 3, 24), 24, 0.045, 8, false),
      makeMat('#A98AE8', { emissiveIntensity: 0.42 }),
    );
    g.add(dna);
  }

  // ── MICROCYSTIS AERUGINOSA COLONY ──────────────────────────────────────────
  else if (org.id === 'microcystis-aeruginosa') {
    const mucilage = new THREE.Mesh(
      new THREE.SphereGeometry(2.35, 32, 32),
      makeMat('#5BA8B5', { transparent: true, opacity: 0.14, roughness: 0.08, emissiveIntensity: 0.06 }),
    );
    g.add(mucilage);

    const cellPositions = [
      [0, 0, 0], [1.05, 0.35, 0.2], [-1.0, 0.45, -0.25],
      [0.45, -1.0, 0.5], [-0.55, -0.85, 0.75], [0.25, 1.05, -0.55],
      [0.65, 0.15, -1.05], [-0.6, 0.15, 1.05], [-0.35, 0.85, 0.85],
      [0.95, -0.45, -0.7], [-1.1, -0.35, -0.55],
    ];
    const cellMat = makeMat('#42B8A4', { transparent: true, opacity: 0.78, emissiveIntensity: 0.22 });
    const gvMat = makeMat('#E7F2F2', { emissive: '#65DFBD', emissiveIntensity: 0.5 });

    cellPositions.forEach(([x, y, z]) => {
      const cell = new THREE.Mesh(new THREE.SphereGeometry(0.46, 20, 20), cellMat);
      cell.position.set(x, y, z);
      g.add(cell);
      // Gas vesicles inside each cell
      for (let v = 0; v < 3; v++) {
        const gv = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.26, 6), gvMat);
        gv.position.set(x + (v - 1) * 0.14, y + (v % 2 === 0 ? 0.08 : -0.1), z + 0.16);
        gv.rotation.set(v * 0.9, v * 0.6, 0.4);
        g.add(gv);
      }
    });
  }

  // ── PARAMECIUM CAUDATUM ────────────────────────────────────────────────────
  else if (org.id === 'paramecium-caudatum') {
    const body = new THREE.Mesh(
      new THREE.SphereGeometry(1.25, 36, 26),
      makeMat('#A98AE8', { transparent: true, opacity: 0.28, roughness: 0.15, emissiveIntensity: 0.14 }),
    );
    body.scale.set(2.15, 0.86, 0.92);
    g.add(body);

    // Oral groove indentation ribbon
    const groove = new THREE.Mesh(
      new THREE.TorusGeometry(1.2, 0.09, 10, 24, Math.PI * 0.55),
      makeMat('#5BA8B5', { emissiveIntensity: 0.35 }),
    );
    groove.position.set(-0.65, 0.16, 0.72);
    groove.rotation.set(0.35, -0.3, -0.4);
    g.add(groove);

    // Macronucleus & Micronucleus
    const macro = new THREE.Mesh(new THREE.CapsuleGeometry(0.34, 0.55, 10, 18), makeMat('#E9B872', { emissiveIntensity: 0.32 }));
    macro.rotation.z = Math.PI / 2.2;
    macro.position.set(0.2, 0.08, 0.05);
    const micro = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), makeMat('#65DFBD', { emissiveIntensity: 0.5 }));
    micro.position.set(0.2, -0.26, 0.32);
    g.add(macro, micro);

    // Star-shaped contractile vacuoles (anterior & posterior)
    const vacPositions = [-1.7, 1.72];
    const vacMat = makeMat('#65DFBD', { emissiveIntensity: 0.45 });
    vacPositions.forEach((vx) => {
      const center = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), vacMat);
      center.position.set(vx, 0.15, 0);
      g.add(center);
      for (let r = 0; r < 6; r++) {
        const a = (r / 6) * Math.PI * 2;
        const ray = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.38, 6), vacMat);
        ray.position.set(vx + Math.cos(a) * 0.25, 0.15 + Math.sin(a) * 0.25, 0);
        ray.rotation.z = a - Math.PI / 2;
        g.add(ray);
      }
    });

    // Food vacuoles
    const foodMat = makeMat('#E8828A', { emissiveIntensity: 0.28 });
    [[-0.65, -0.28, 0.2], [0.85, -0.32, -0.18], [-0.1, 0.42, -0.25], [1.05, 0.25, 0.32]].forEach(([x, y, z]) => {
      const fv = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), foodMat);
      fv.position.set(x, y, z);
      g.add(fv);
    });

    // Perimeter beating cilia rings
    const ciliaGroup = new THREE.Group();
    const ciliaMat = new THREE.MeshBasicMaterial({ color: '#A98AE8', transparent: true, opacity: 0.72 });
    const cGeo = new THREE.CylinderGeometry(0.015, 0.025, 0.42, 4);
    for (let u = 0; u < 14; u++) {
      const theta = ((u + 0.5) / 14) * Math.PI;
      const ringCount = Math.max(6, Math.round(Math.sin(theta) * 18));
      for (let v = 0; v < ringCount; v++) {
        const phi = (v / ringCount) * Math.PI * 2;
        const nx = Math.cos(theta);
        const ny = Math.sin(theta) * Math.cos(phi);
        const nz = Math.sin(theta) * Math.sin(phi);
        const px = nx * 2.68;
        const py = ny * 1.08;
        const pz = nz * 1.14;
        const cilium = new THREE.Mesh(cGeo, ciliaMat);
        cilium.position.set(px + nx * 0.16, py + ny * 0.16, pz + nz * 0.16);
        cilium.lookAt(px + nx * 2, py + ny * 2, pz + nz * 2);
        cilium.rotateX(Math.PI / 2);
        ciliaGroup.add(cilium);
      }
    }
    g.add(ciliaGroup);
    animatedFlags.push({ mesh: ciliaGroup, phase: 0, axis: 'x', amp: 0.04, speed: 5.5 });
  }

  // ── BACTERIOPHAGE T4 ───────────────────────────────────────────────────────
  else if (org.id === 'escherichia-phage-t4') {
    const headMat = makeMat('#E8828A', { transparent: true, opacity: 0.74, roughness: 0.2, emissiveIntensity: 0.2 });
    const headGeo = new THREE.IcosahedronGeometry(1.12, 0);
    const head = new THREE.Mesh(headGeo, headMat);
    head.scale.set(0.86, 1.24, 0.86);
    head.position.set(0, 1.95, 0);
    g.add(head);

    // Wireframe facet edges for unmistakable icosahedral look
    const wire = new THREE.LineSegments(
      new THREE.EdgesGeometry(headGeo),
      new THREE.LineBasicMaterial({ color: '#FFC2C7', transparent: true, opacity: 0.75 }),
    );
    wire.scale.copy(head.scale);
    wire.position.copy(head.position);
    g.add(wire);

    // Packaged dsDNA coil inside head
    const dna = new THREE.Mesh(
      new THREE.TubeGeometry(
        buildHelicalCurve(new THREE.Vector3(0, 1.1, 0), new THREE.Vector3(0, 1, 0), 1.65, 0.42, 5, 48),
        48,
        0.055,
        8,
        false,
      ),
      makeMat('#65DFBD', { emissiveIntensity: 0.5 }),
    );
    g.add(dna);

    // Collar & whiskers
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.2, 6), makeMat('#E9B872', { emissiveIntensity: 0.25 }));
    collar.position.set(0, 0.62, 0);
    g.add(collar);

    // Striated contractile tail sheath (stacked helical rings)
    for (let i = 0; i < 10; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.28, 0.085, 8, 16),
        makeMat(i % 2 === 0 ? '#A98AE8' : '#7D5DC2', { emissiveIntensity: 0.22 }),
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.set(0, 0.42 - i * 0.17, 0);
      g.add(ring);
    }

    // Inner tail tube
    const innerTube = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.0, 12), makeMat('#65DFBD', { emissiveIntensity: 0.3 }));
    innerTube.position.set(0, -0.42, 0);
    g.add(innerTube);

    // Hexagonal baseplate & spikes
    const baseplate = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.68, 0.22, 6), makeMat('#5BA8B5', { emissiveIntensity: 0.25 }));
    baseplate.position.set(0, -1.35, 0);
    g.add(baseplate);

    // 6 articulated long tail fibers
    const fiberMat = makeMat('#E8828A', { emissiveIntensity: 0.28 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const p0 = new THREE.Vector3(Math.cos(a) * 0.56, -1.35, Math.sin(a) * 0.56);
      const knee = new THREE.Vector3(Math.cos(a) * 1.55, -0.78, Math.sin(a) * 1.55);
      const foot = new THREE.Vector3(Math.cos(a) * 2.15, -2.55, Math.sin(a) * 2.15);
      const legCurve = new THREE.CatmullRomCurve3([p0, knee, foot]);
      const leg = new THREE.Mesh(new THREE.TubeGeometry(legCurve, 12, 0.045, 6, false), fiberMat);
      g.add(leg);
      const joint = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), makeMat('#E9B872'));
      joint.position.copy(knee);
      g.add(joint);
      // Short baseplate spike
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.26, 6), makeMat('#65DFBD'));
      spike.position.set(Math.cos(a) * 0.48, -1.56, Math.sin(a) * 0.48);
      spike.rotation.x = Math.PI;
      g.add(spike);
    }
  }

  // ── TOBACCO MOSAIC VIRUS (TMV) ─────────────────────────────────────────────
  else if (org.id === 'tobacco-mosaic-virus') {
    const capMat = makeMat('#A98AE8', { emissiveIntensity: 0.2, roughness: 0.35 });
    const count = 110;
    const subGeo = new THREE.CapsuleGeometry(0.16, 0.34, 6, 8);
    // Build rigid hollow helical rod of coat protein subunits, leaving top section partially cut away to reveal RNA
    for (let i = 0; i < count; i++) {
      const f = i / count;
      const angle = i * 0.42;
      const y = -2.2 + f * 4.4;
      if (f > 0.72 && Math.sin(angle) > 0) continue; // cutaway window
      const subunit = new THREE.Mesh(subGeo, capMat);
      subunit.position.set(Math.cos(angle) * 0.72, y, Math.sin(angle) * 0.72);
      subunit.lookAt(0, y, 0);
      subunit.rotateX(Math.PI / 2);
      g.add(subunit);
    }
    // Exposed glowing ssRNA helix down the hollow core
    const rna = new THREE.Mesh(
      new THREE.TubeGeometry(
        buildHelicalCurve(new THREE.Vector3(0, -2.15, 0), new THREE.Vector3(0, 1, 0), 4.65, 0.36, 7.5, 90),
        90,
        0.075,
        8,
        false,
      ),
      makeMat('#65DFBD', { emissiveIntensity: 0.65 }),
    );
    g.add(rna);
    g.rotation.z = Math.PI / 5.5;
  }

  // ── SACCHAROMYCES CEREVISIAE (BUDDING YEAST) ───────────────────────────────
  else if (org.id === 'saccharomyces-cerevisiae') {
    const wallMat = makeMat('#E9B872', { transparent: true, opacity: 0.26, roughness: 0.16, emissiveIntensity: 0.1 });
    const parent = new THREE.Mesh(new THREE.SphereGeometry(1.55, 36, 36), wallMat);
    parent.scale.set(0.96, 1.12, 0.96);
    parent.position.set(-0.45, -0.25, 0);
    g.add(parent);

    // Emerging bud
    const bud = new THREE.Mesh(new THREE.SphereGeometry(0.88, 28, 28), wallMat);
    bud.position.set(1.22, 0.92, 0);
    g.add(bud);

    // Chitin bud scar collar ring
    const scar = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.08, 12, 28), makeMat('#65DFBD', { emissiveIntensity: 0.45 }));
    scar.position.set(0.56, 0.46, 0);
    scar.rotation.set(0.3, Math.PI / 2.2, 0.72);
    g.add(scar);

    // Central vacuole
    const vac = new THREE.Mesh(new THREE.SphereGeometry(0.72, 24, 24), makeMat('#5BA8B5', { transparent: true, opacity: 0.55, emissiveIntensity: 0.28 }));
    vac.position.set(-0.82, -0.58, 0.18);
    g.add(vac);

    // Nucleus in parent + migrating bud nucleus hint
    const nuc = new THREE.Mesh(new THREE.SphereGeometry(0.42, 22, 22), makeMat('#A98AE8', { emissiveIntensity: 0.42 }));
    nuc.position.set(-0.05, 0.22, -0.1);
    const budNuc = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16), makeMat('#A98AE8', { emissiveIntensity: 0.35 }));
    budNuc.position.set(1.28, 0.95, 0);
    g.add(nuc, budNuc);

    // Bean mitochondria
    const mitoMat = makeMat('#E8828A', { emissiveIntensity: 0.36 });
    [[-1.1, 0.4, 0.45], [-0.15, -1.15, 0.5], [0.2, 0.3, 0.9]].forEach(([x, y, z], i) => {
      const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.32, 8, 12), mitoMat);
      m.position.set(x, y, z);
      m.rotation.set(i * 0.8, 0.4, i * 1.1);
      g.add(m);
    });
  }

  // ── FILAMENTOUS FUNGI & ACTINOMYCETES (STREPTOMYCES, TRICHODERMA, RHIZOPHAGUS, ACHLYA) ──
  else if (org.morphologyType === 'hypha') {
    const mainCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.3, -1.4, -0.2),
      new THREE.Vector3(-1.1, -0.65, 0.15),
      new THREE.Vector3(0, 0.05, -0.05),
      new THREE.Vector3(1.15, 0.65, 0.2),
      new THREE.Vector3(2.05, 1.35, -0.1),
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(mainCurve, 34, 0.18, 14, false), makeMat(org.accentColor, { transparent: true, opacity: 0.85, emissiveIntensity: 0.2 })));

    const branch1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.9, -0.5, 0.1),
      new THREE.Vector3(-1.35, 0.55, 0.45),
      new THREE.Vector3(-1.6, 1.55, 0.2),
    ]);
    const branch2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.35, 0.25, 0.05),
      new THREE.Vector3(1.1, -0.55, 0.6),
      new THREE.Vector3(1.85, -1.15, 0.35),
    ]);
    g.add(
      new THREE.Mesh(new THREE.TubeGeometry(branch1, 20, 0.14, 12, false), makeMat(org.accentColor, { emissiveIntensity: 0.22 })),
      new THREE.Mesh(new THREE.TubeGeometry(branch2, 20, 0.13, 12, false), makeMat(org.accentColor, { emissiveIntensity: 0.22 })),
    );

    if (org.id === 'streptomyces-coelicolor') {
      // Iconic coiled aerial spore chains
      [
        [new THREE.Vector3(-1.6, 1.55, 0.2), new THREE.Vector3(-0.2, 1, 0).normalize()],
        [new THREE.Vector3(2.05, 1.35, -0.1), new THREE.Vector3(0.3, 0.9, 0).normalize()],
      ].forEach(([origin, dir]) => {
        const c = buildHelicalCurve(origin, dir, 1.15, 0.28, 3.2, 22);
        const pts = c.getPoints(14);
        pts.forEach((pt) => {
          const spore = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), makeMat('#E9B872', { emissiveIntensity: 0.35 }));
          spore.position.copy(pt);
          g.add(spore);
        });
      });
    } else if (org.id === 'trichoderma-harzianum') {
      // Dense green conidia spore clusters on conidiophore tips
      const tips = [
        new THREE.Vector3(-1.6, 1.55, 0.2),
        new THREE.Vector3(2.05, 1.35, -0.1),
        new THREE.Vector3(1.85, -1.15, 0.35),
      ];
      tips.forEach((tip) => {
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2;
          const r = 0.18 + (i % 2) * 0.16;
          const con = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 12), makeMat('#65DFBD', { emissiveIntensity: 0.4 }));
          con.position.set(tip.x + Math.cos(a) * r, tip.y + Math.sin(a) * r, tip.z + ((i % 3) - 1) * 0.12);
          g.add(con);
        }
      });
    } else if (org.id === 'rhizophagus-irregularis') {
      // Large lipid-rich spore at origin + delicate branched arbuscule at tip
      const spore = new THREE.Mesh(new THREE.SphereGeometry(0.75, 24, 24), makeMat('#E9B872', { transparent: true, opacity: 0.85, emissiveIntensity: 0.25 }));
      spore.position.set(-2.3, -1.4, -0.2);
      g.add(spore);
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2;
        const twig = new THREE.Mesh(
          new THREE.TubeGeometry(
            new THREE.CatmullRomCurve3([
              new THREE.Vector3(1.9, 1.25, -0.05),
              new THREE.Vector3(1.9 + Math.cos(a) * 0.55, 1.3 + Math.sin(a) * 0.55, 0.2),
              new THREE.Vector3(1.9 + Math.cos(a) * 0.9, 1.35 + Math.sin(a) * 0.85, -0.15),
            ]),
            10,
            0.05,
            6,
            false,
          ),
          makeMat('#A98AE8', { emissiveIntensity: 0.4 }),
        );
        g.add(twig);
      }
    } else {
      // Achlya zoosporangium sac filled with zoospores
      const sac = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.85, 12, 20), makeMat('#5BA8B5', { transparent: true, opacity: 0.4, emissiveIntensity: 0.2 }));
      sac.position.set(2.2, 1.5, -0.1);
      sac.rotation.z = -0.8;
      g.add(sac);
      for (let i = 0; i < 8; i++) {
        const zsp = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), makeMat('#A98AE8', { emissiveIntensity: 0.45 }));
        zsp.position.set(2.05 + (i % 3) * 0.18, 1.35 + Math.floor(i / 3) * 0.18, -0.1 + ((i % 2) - 0.5) * 0.2);
        g.add(zsp);
      }
    }
  }

  // ── BDELLOVIBRIO BACTERIOVORUS (CURVED VIBRIO) ─────────────────────────────
  else if (org.id === 'bdellovibrio-bacteriovorus') {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.35, -0.35, 0),
      new THREE.Vector3(-0.35, 0.55, 0.2),
      new THREE.Vector3(0.75, 0.15, -0.15),
      new THREE.Vector3(1.55, -0.45, 0.1),
    ]);
    const shell = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.42, 20, false), makeMat('#E8828A', { transparent: true, opacity: 0.36, emissiveIntensity: 0.18 }));
    g.add(shell);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 16), makeMat('#E9B872', { emissiveIntensity: 0.42 }));
    tip.position.set(1.62, -0.48, 0.1);
    g.add(tip);
    const dna = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.12, 8, false), makeMat('#A98AE8', { emissiveIntensity: 0.45 }));
    g.add(dna);
    const flagCurve = buildHelicalCurve(new THREE.Vector3(-1.35, -0.35, 0), new THREE.Vector3(-1, -0.25, 0).normalize(), 2.35, 0.3, 2.5, 28);
    const flag = new THREE.Mesh(new THREE.TubeGeometry(flagCurve, 28, 0.085, 8, false), makeMat('#65DFBD', { emissiveIntensity: 0.45 }));
    g.add(flag);
    animatedFlags.push({ mesh: flag, phase: 0, axis: 'x', amp: 0.14, speed: 6 });
  }

  // ── NITROSOPUMILUS MARITIMUS (S-LAYER ARCHAEON) ────────────────────────────
  else if (org.id === 'nitrosopumilus-maritimus') {
    const core = new THREE.Mesh(new THREE.CapsuleGeometry(0.68, 2.2, 16, 24), makeMat('#5BA8B5', { transparent: true, opacity: 0.45, emissiveIntensity: 0.22 }));
    core.rotation.z = Math.PI / 2;
    g.add(core);

    const slayerGeo = new THREE.CapsuleGeometry(0.84, 2.25, 6, 12);
    const slayer = new THREE.LineSegments(
      new THREE.WireframeGeometry(slayerGeo),
      new THREE.LineBasicMaterial({ color: '#65DFBD', transparent: true, opacity: 0.78 }),
    );
    slayer.rotation.z = Math.PI / 2;
    g.add(slayer);

    for (let i = -2; i <= 2; i++) {
      const amo = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), makeMat('#E9B872', { emissiveIntensity: 0.45 }));
      amo.position.set(i * 0.46, (i % 2 === 0 ? 0.56 : -0.56), 0.25);
      g.add(amo);
    }
  }

  // ── METHANOBREVIBACTER SMITHII (PAIRED ARCHAEAL RODS) ─────────────────────
  else if (org.id === 'methanobrevibacter-smithii') {
    [-0.95, 0.95].forEach((offsetX, i) => {
      const cell = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.68, 0.85, 16, 24),
        makeMat('#A98AE8', { transparent: true, opacity: 0.34, emissiveIntensity: 0.16 }),
      );
      cell.rotation.z = Math.PI / 2;
      cell.position.set(offsetX, i === 0 ? 0.1 : -0.08, 0);
      g.add(cell);

      const inner = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.46, 0.65, 12, 18),
        makeMat('#65DFBD', { transparent: true, opacity: 0.45, emissiveIntensity: 0.3 }),
      );
      inner.rotation.z = Math.PI / 2;
      inner.position.copy(cell.position);
      g.add(inner);

      const core = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 16), makeMat('#E9B872', { emissiveIntensity: 0.45 }));
      core.position.copy(cell.position);
      g.add(core);
    });
  }

  // ── AZOTOBACTER VINELANDII (ENCAPSULATED LARGE OVOID) ──────────────────────
  else if (org.id === 'azotobacter-vinelandii') {
    const capsule = new THREE.Mesh(
      new THREE.SphereGeometry(1.95, 32, 32),
      makeMat('#5BA8B5', { transparent: true, opacity: 0.2, roughness: 0.1, emissiveIntensity: 0.08 }),
    );
    capsule.scale.set(1.22, 0.96, 0.96);
    g.add(capsule);

    const inner = new THREE.Mesh(
      new THREE.SphereGeometry(1.38, 28, 28),
      makeMat('#65DFBD', { transparent: true, opacity: 0.4, emissiveIntensity: 0.22 }),
    );
    inner.scale.set(1.2, 0.95, 0.95);
    g.add(inner);

    [[-0.55, 0.2, 0.25], [0.55, -0.2, -0.2]].forEach(([x, y, z]) => {
      const nuc = new THREE.Mesh(new THREE.TorusKnotGeometry(0.28, 0.06, 36, 8), makeMat('#A98AE8', { emissiveIntensity: 0.42 }));
      nuc.position.set(x, y, z);
      g.add(nuc);
    });

    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const enzyme = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), makeMat('#E9B872', { emissiveIntensity: 0.42 }));
      enzyme.position.set(Math.cos(a) * 1.15, Math.sin(a) * 0.72, 0.25);
      g.add(enzyme);
    }
  }

  // ── ROD BACTERIA (PSEUDOMONAS, RHIZOBIUM, LAB, ACETOBACTER) ────────────────
  else {
    const isGramPosChain = org.id === 'lactiplantibacillus-plantarum' || org.id === 'fructilactobacillus-sanfranciscensis';
    const isPseudomonas = org.id === 'pseudomonas-putida';
    const isRhizobium = org.id === 'rhizobium-leguminosarum';
    const isAcetobacter = org.id === 'acetobacter-aceti';

    const positions = isGramPosChain ? [-1.3, 1.3] : isAcetobacter ? [-0.95, 0.95] : [0];
    const capRadius = isGramPosChain ? 0.56 : 0.78;
    const capLen = isGramPosChain ? 1.35 : isAcetobacter ? 0.85 : 2.15;

    positions.forEach((px, idx) => {
      const shell = new THREE.Mesh(
        new THREE.CapsuleGeometry(capRadius, capLen, 16, 28),
        makeMat(org.accentColor, { transparent: true, opacity: isGramPosChain ? 0.48 : 0.3, emissiveIntensity: 0.16 }),
      );
      shell.rotation.z = Math.PI / 2;
      shell.position.set(px, idx % 2 === 0 ? 0.04 : -0.04, 0);
      g.add(shell);

      // Coiled nucleoid
      const dnaCurve = buildHelicalCurve(
        new THREE.Vector3(px - capLen * 0.35, 0, 0),
        new THREE.Vector3(1, 0, 0),
        capLen * 0.7,
        capRadius * 0.34,
        3.5,
        28,
      );
      g.add(new THREE.Mesh(new THREE.TubeGeometry(dnaCurve, 28, 0.06, 8, false), makeMat('#A98AE8', { emissiveIntensity: 0.45 })));

      // Ribosomes / enzyme clusters
      for (let r = 0; r < 6; r++) {
        const rib = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), makeMat('#E9B872', { emissiveIntensity: 0.35 }));
        rib.position.set(
          px + ((r % 3) - 1) * (capLen * 0.3),
          Math.sin(r * 2.1) * (capRadius * 0.58),
          Math.cos(r * 1.7) * (capRadius * 0.48),
        );
        g.add(rib);
      }
    });

    if (isRhizobium) {
      // Glowing pSym symbiosis plasmid ring
      const pSym = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.055, 10, 28), makeMat('#E9B872', { emissiveIntensity: 0.55 }));
      pSym.position.set(0.65, 0.18, 0.25);
      pSym.rotation.set(0.5, 0.6, 0);
      g.add(pSym);
    }

    if (isPseudomonas || isRhizobium) {
      const tuftCount = isPseudomonas ? 3 : 1;
      for (let f = 0; f < tuftCount; f++) {
        const yOff = (f - (tuftCount - 1) / 2) * 0.18;
        const flagCurve = buildHelicalCurve(
          new THREE.Vector3(-1.82, yOff, 0),
          new THREE.Vector3(-1, (f - 1) * 0.14, 0).normalize(),
          2.25,
          0.26,
          2.4,
          26,
        );
        const flag = new THREE.Mesh(new THREE.TubeGeometry(flagCurve, 26, 0.04, 8, false), makeMat('#65DFBD', { emissiveIntensity: 0.45 }));
        g.add(flag);
        animatedFlags.push({ mesh: flag, phase: f * 1.1, axis: 'x', amp: 0.12, speed: 4.2 });
      }
    }
  }

  return {
    group: g,
    update: (t: number) => {
      for (const fl of animatedFlags) {
        fl.mesh.rotation[fl.axis] = Math.sin(t * fl.speed + fl.phase) * fl.amp;
      }
    },
  };
}

export const Organism3DViewer: React.FC<Organism3DViewerProps> = ({ organism }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const specimenRef = useRef<THREE.Group | null>(null);

  const [autoRotate, setAutoRotate] = useState(true);
  const [wireframe, setWireframe] = useState(false);
  const [activePart, setActivePart] = useState<string | null>(null);
  const [webglError, setWebglError] = useState(false);

  const media = ORGANISM_MEDIA[organism.id];

  // Sync auto-rotate & wireframe without rebuilding scene
  useEffect(() => {
    if (controlsRef.current) controlsRef.current.autoRotate = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const group = specimenRef.current;
    if (!group) return;
    group.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshPhysicalMaterial) {
        obj.material.wireframe = wireframe;
      }
    });
  }, [wireframe]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    setActivePart(null);
    setWireframe(false);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true, // enables PNG snapshot export
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 460;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x06101a, 1);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.35, 7.2);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 3.2;
    controls.maxDistance = 14;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 0.9;
    controlsRef.current = controls;

    // Studio scientific lighting
    scene.add(new THREE.AmbientLight(0x6b92a8, 1.25));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(6, 7, 8);
    const fillLight = new THREE.PointLight(new THREE.Color(organism.accentColor), 18, 25);
    fillLight.position.set(-5, 2, 5);
    const rimLight = new THREE.PointLight(0xa98ae8, 14, 25);
    rimLight.position.set(4, -5, -6);
    scene.add(keyLight, fillLight, rimLight);

    // Subtle floating ambient dust specks
    const dots = new Float32Array(120 * 3);
    for (let i = 0; i < 120; i++) {
      dots[i * 3] = (Math.random() - 0.5) * 14;
      dots[i * 3 + 1] = (Math.random() - 0.5) * 10;
      dots[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute('position', new THREE.BufferAttribute(dots, 3));
    scene.add(
      new THREE.Points(
        dotGeo,
        new THREE.PointsMaterial({ color: 0x65dfbd, size: 0.05, transparent: true, opacity: 0.35 }),
      ),
    );

    const { group, update } = buildSpecimenModel(organism);
    specimenRef.current = group;
    scene.add(group);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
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
      group.position.y = Math.sin(t * 0.9) * 0.1;
      update?.(t);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      renderer.dispose();
      rendererRef.current = null;
      specimenRef.current = null;
    };
  }, [organism.id]);

  const handleReset = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(0, 1.35, 7.2);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  const handleSnapshot = () => {
    const renderer = rendererRef.current;
    if (!renderer) return;
    const dataUrl = renderer.domElement.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `microverse_${organism.id}_3d.png`;
    a.click();
  };

  const selectedPartObj = media?.anatomyParts.find((p) => p.name === activePart) || null;

  if (webglError) {
    return (
      <div className="flex h-full min-h-[360px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#06101A] p-6 text-center">
        <Box className="mb-3 h-8 w-8 text-[#65DFBD]" />
        <p className="text-sm font-medium text-[#E7F2F2]">Interactive 3D WebGL is unavailable in this browser.</p>
        <p className="mt-1 text-xs text-[#91A9B1]">Switch to the Real Micrograph tab above to inspect authentic microscopy imagery.</p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col gap-3">
      {/* 3D Canvas Stage */}
      <div className="relative min-h-[340px] flex-1 overflow-hidden rounded-2xl border border-white/10 bg-[#06101A]">
        <div ref={containerRef} className="h-full min-h-[340px] w-full cursor-grab active:cursor-grabbing" />

        {/* Top Controls */}
        <div className="pointer-events-none absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#65DFBD]/30 bg-[#07121C]/85 px-3 py-1 font-mono text-[10px] text-[#65DFBD] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#65DFBD] mv-pulse-dot" />
            INTERACTIVE 3D SPECIMEN · {organism.sizeRange}
          </span>

          <div className="pointer-events-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              title={autoRotate ? 'Pause rotation' : 'Resume rotation'}
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-medium backdrop-blur-md transition ${
                autoRotate
                  ? 'border-[#65DFBD]/40 bg-[#65DFBD]/15 text-[#65DFBD]'
                  : 'border-white/15 bg-[#07121C]/80 text-[#91A9B1] hover:text-[#E7F2F2]'
              }`}
            >
              {autoRotate ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              {autoRotate ? 'Spinning' : 'Paused'}
            </button>
            <button
              type="button"
              onClick={() => setWireframe((v) => !v)}
              title="Toggle wireframe / X-ray mesh"
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-medium backdrop-blur-md transition ${
                wireframe
                  ? 'border-[#A98AE8]/50 bg-[#A98AE8]/18 text-[#A98AE8]'
                  : 'border-white/15 bg-[#07121C]/80 text-[#91A9B1] hover:text-[#E7F2F2]'
              }`}
            >
              <Eye className="h-3 w-3" /> Mesh
            </button>
            <button
              type="button"
              onClick={handleReset}
              title="Reset camera angle"
              className="rounded-full border border-white/15 bg-[#07121C]/80 p-1.5 text-[#91A9B1] backdrop-blur-md transition hover:border-[#65DFBD]/40 hover:text-[#E7F2F2]"
              aria-label="Reset 3D camera"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={handleSnapshot}
              title="Save 3D PNG snapshot"
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#07121C]/80 px-2.5 py-1 text-[10px] font-medium text-[#E7F2F2] backdrop-blur-md transition hover:border-[#65DFBD]/45 hover:text-[#65DFBD]"
            >
              <Camera className="h-3 w-3" /> Save PNG
            </button>
          </div>
        </div>

        {/* Bottom hint */}
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#91A9B1]">
          <span className="rounded-full border border-white/10 bg-[#07121C]/80 px-2.5 py-1 backdrop-blur-md">
            Drag to rotate 360° · Scroll to zoom
          </span>
          <span className="rounded-full border border-white/10 bg-[#07121C]/80 px-2.5 py-1 font-mono backdrop-blur-md">
            Conceptual Anatomical 3D Model
          </span>
        </div>
      </div>

      {/* Structural Anatomy Guide */}
      {media && (
        <div className="rounded-2xl border border-white/10 bg-[#0D1C28]/90 p-3.5">
          <div className="mb-2 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#91A9B1]">
            <span>3D Structure Guide — Click a component</span>
            <span className="italic text-[#5BA8B5]">{organism.scientificName}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {media.anatomyParts.map((part) => {
              const isSelected = activePart === part.name;
              return (
                <button
                  key={part.name}
                  type="button"
                  onClick={() => setActivePart(isSelected ? null : part.name)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                    isSelected
                      ? 'border-[#65DFBD]/60 bg-[#65DFBD]/14 text-[#E7F2F2]'
                      : 'border-white/10 bg-[#07121C]/75 text-[#91A9B1] hover:border-white/25 hover:text-[#E7F2F2]'
                  }`}
                >
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: part.color }} />
                  {part.name}
                </button>
              );
            })}
          </div>
          {selectedPartObj && (
            <p className="mt-2.5 rounded-xl border border-white/8 bg-[#07121C]/80 px-3 py-2 text-xs leading-relaxed text-[#E7F2F2]/90">
              <strong style={{ color: selectedPartObj.color }}>{selectedPartObj.name}: </strong>
              {selectedPartObj.description}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
