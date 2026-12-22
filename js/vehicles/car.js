// File: js/vehicles/car.js
// Sculpted aero sedan: smooth fastback silhouette, recessed grille, LED DRLs, wheel arches, mirrors, spoiler & solid glossy BLACK tinted glass
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, createContactShadow, createWheelAssembly, attachPlates, attachLights, attachDoorDetails } from './base-physics.js';

export const SPEC = {
  id: 'car',
  name: 'Car',
  emoji: '🚗',
  number: '9400-3001',
  width: 1.96,
  height: 1.46,
  length: 4.62,
  maxSpeedKmh: 162,
  accel: 14.2,
  brake: 25,
  chaseDist: 8.6,
  chaseHeight: 3.55,
  hoodHeight: 1.32,
  hoodOffset: 0.78,
  hornPreset: 'car',
};

function createSculptedSedanGeo() {
  const s = new THREE.Shape();
  s.moveTo(-2.22, 0.34);
  s.lineTo(2.14, 0.34);
  s.quadraticCurveTo(2.34, 0.44, 2.28, 0.72); // sculpted aero nose
  s.quadraticCurveTo(2.22, 0.86, 1.85, 0.90); // curved front bumper corner
  s.lineTo(1.12, 0.95); // sloped hood line
  s.quadraticCurveTo(0.84, 1.18, 0.42, 1.41); // sweeping A-pillar
  s.quadraticCurveTo(-0.22, 1.48, -0.82, 1.40); // gently arched roofline
  s.quadraticCurveTo(-1.32, 1.18, -1.66, 0.98); // sleek fastback C-pillar
  s.lineTo(-2.14, 0.92); // trunk deck
  s.quadraticCurveTo(-2.30, 0.82, -2.28, 0.50); // sculpted rear bumper
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 1.66,
    bevelEnabled: true,
    bevelThickness: 0.13,
    bevelSize: 0.08,
    bevelSegments: 2,
    curveSegments: 8,
  });
  geo.center();
  geo.rotateY(-Math.PI / 2);
  geo.translate(0, 0.86, 0);
  return geo;
}

export function createVehicle() {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const paintMat = new THREE.MeshPhysicalMaterial({
    color: 0xf1f5f9,
    roughness: 0.18,
    metalness: 0.58,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.48, metalness: 0.45 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.92 });
  const glassMat = createBlackTintedGlassMaterial();

  // Main beveled body shell
  const body = new THREE.Mesh(createSculptedSedanGeo(), paintMat);
  body.castShadow = true;
  body.receiveShadow = true;
  body.userData.paintable = true;
  bodyGroup.add(body);

  // Lower side skirts & rocker panels
  for (const sx of [-0.91, 0.91]) {
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.12, 2.55), trimMat);
    skirt.position.set(sx, 0.34, 0);
    bodyGroup.add(skirt);
  }

  // Wrap-around glossy solid BLACK tinted greenhouse windows
  const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.36, 1.98), glassMat);
  sideGlass.position.set(0, 1.18, -0.22);
  bodyGroup.add(sideGlass);

  const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.62, 0.07), glassMat);
  windshield.position.set(0, 1.18, 0.78);
  windshield.rotation.x = -0.92;
  bodyGroup.add(windshield);

  const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.66, 0.07), glassMat);
  rearGlass.position.set(0, 1.17, -1.24);
  rearGlass.rotation.x = 0.98;
  bodyGroup.add(rearGlass);

  // Shark-fin roof antenna
  const fin = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.18, 4), trimMat);
  fin.position.set(0, 1.50, -0.82);
  fin.rotation.x = -0.45;
  fin.scale.set(0.6, 1, 1.6);
  bodyGroup.add(fin);

  // Subtle sculpted ducktail rear spoiler
  const spoiler = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.06, 0.24), trimMat);
  spoiler.position.set(0, 1.00, -2.14);
  spoiler.rotation.x = 0.22;
  bodyGroup.add(spoiler);

  // Recessed dark front grille + chrome trim bar + lower air dam
  const grille = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.24, 0.12), trimMat);
  grille.position.set(0, 0.56, 2.24);
  const grilleBar = new THREE.Mesh(new THREE.BoxGeometry(1.10, 0.04, 0.13), chromeMat);
  grilleBar.position.set(0, 0.60, 2.25);
  const splitter = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.08, 0.28), trimMat);
  splitter.position.set(0, 0.32, 2.22);
  const diffuser = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.16, 0.22), trimMat);
  diffuser.position.set(0, 0.35, -2.22);
  bodyGroup.add(grille, grilleBar, splitter, diffuser);

  // Dual chrome exhaust tips
  for (const ex of [-0.56, 0.56]) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.22, 10), chromeMat);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(ex, 0.34, -2.30);
    bodyGroup.add(pipe);
  }

  // Sculpted LED daytime running light strips
  const drlMat = new THREE.MeshBasicMaterial({ color: 0xf0f9ff });
  for (const sx of [-0.68, 0.68]) {
    const drl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.045, 0.06), drlMat);
    drl.position.set(sx, 0.72, 2.27);
    drl.rotation.z = sx > 0 ? 0.12 : -0.12;
    bodyGroup.add(drl);
  }

  // Full-width subtle rear LED taillight accent strip
  const rearBar = new THREE.Mesh(
    new THREE.BoxGeometry(1.52, 0.06, 0.06),
    new THREE.MeshBasicMaterial({ color: 0xdc2626 })
  );
  rearBar.position.set(0, 0.80, -2.28);
  bodyGroup.add(rearBar);

  // Aerodynamic wing mirrors
  for (const side of [-1, 1]) {
    const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.05, 0.08), trimMat);
    stalk.position.set(side * 0.94, 0.99, 0.58);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), paintMat);
    cap.scale.set(1.25, 0.72, 0.95);
    cap.position.set(side * 1.05, 1.03, 0.56);
    cap.userData.paintable = true;
    bodyGroup.add(stalk, cap);
  }

  // Curved wheel arch flares & multi-spoke alloy wheels seated cleanly on y = 0
  const archGeo = new THREE.TorusGeometry(0.42, 0.055, 8, 16, Math.PI);
  const wheels = [];
  for (const [wx, wz] of [[-0.93, 1.40], [0.93, 1.40], [-0.93, -1.40], [0.93, -1.40]]) {
    const arch = new THREE.Mesh(archGeo, trimMat);
    arch.rotation.y = Math.PI / 2;
    arch.position.set(wx > 0 ? 0.91 : -0.91, 0.37, wz);
    bodyGroup.add(arch);

    const wh = createWheelAssembly(0.36, 0.24, 0xe2e8f0);
    wh.position.set(wx, 0.36, wz);
    root.add(wh);
    wheels.push(wh);
  }
  root.userData.wheels = wheels;

  attachDoorDetails(bodyGroup, 0.95, 0.89, 0.25, -0.78);
  attachPlates(bodyGroup, 'KL-00-SIM', 2.31, 0.50);
  attachLights(bodyGroup, 0.95, 2.27, 0.68, 0.78);
  root.add(createContactShadow(2.05, 4.7));
  return root;
}
