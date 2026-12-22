// File: js/vehicles/car.js
// Sculpted beveled sedan with rounded cabin, sloped solid black tinted glass, mirrors, grille & wheel arches
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, createContactShadow, createWheelAssembly, attachPlates, attachLights } from './base-physics.js';

export const SPEC = {
  id: 'car',
  name: 'Car',
  emoji: '🚗',
  number: '9400-3001',
  width: 1.94,
  height: 1.48,
  length: 4.55,
  maxSpeedKmh: 155,
  accel: 13.5,
  brake: 24,
  chaseDist: 8.8,
  chaseHeight: 3.7,
  hoodHeight: 1.36,
  hoodOffset: 0.78,
  hornPreset: 'car',
};

function createSedanProfileGeometry() {
  const s = new THREE.Shape();
  s.moveTo(-2.22, 0.34);
  s.lineTo(2.18, 0.34);
  s.quadraticCurveTo(2.28, 0.45, 2.22, 0.78);
  s.lineTo(1.22, 0.92);
  s.lineTo(0.45, 1.44);
  s.lineTo(-0.88, 1.44);
  s.lineTo(-1.55, 0.96);
  s.lineTo(-2.18, 0.88);
  s.quadraticCurveTo(-2.28, 0.62, -2.22, 0.34);

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 1.72,
    bevelEnabled: true,
    bevelThickness: 0.1,
    bevelSize: 0.08,
    bevelSegments: 2,
  });
  // Extrude runs along +Z; rotate so profile X becomes vehicle +Z forward
  geo.center();
  geo.rotateY(-Math.PI / 2);
  geo.translate(0, 0.88, 0);
  return geo;
}

export function createVehicle() {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const paintMat = new THREE.MeshPhysicalMaterial({
    color: 0xf1f5f9,
    roughness: 0.22,
    metalness: 0.5,
    clearcoat: 0.95,
    clearcoatRoughness: 0.08,
  });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.55, metalness: 0.35 });
  const glassMat = createBlackTintedGlassMaterial();

  const body = new THREE.Mesh(createSedanProfileGeometry(), paintMat);
  body.castShadow = true;
  body.userData.paintable = true;
  bodyGroup.add(body);

  // Solid black tinted cabin glass wrap
  const glassWrap = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.42, 1.98), glassMat);
  glassWrap.position.set(0, 1.19, -0.18);
  bodyGroup.add(glassWrap);

  const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.54, 0.08), glassMat);
  windshield.position.set(0, 1.18, 0.9);
  windshield.rotation.x = -0.82;
  bodyGroup.add(windshield);

  const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.52, 0.08), glassMat);
  rearGlass.position.set(0, 1.18, -1.24);
  rearGlass.rotation.x = 0.85;
  bodyGroup.add(rearGlass);

  // Sculpted dark front grille & lower bumper lip
  const grille = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.24, 0.1), trimMat);
  grille.position.set(0, 0.58, 2.24);
  const bumperF = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.18, 0.26), trimMat);
  bumperF.position.set(0, 0.38, 2.18);
  const bumperR = bumperF.clone();
  bumperR.position.z = -2.18;
  bodyGroup.add(grille, bumperF, bumperR);

  // Side mirrors
  for (const side of [-1, 1]) {
    const mir = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.16), paintMat);
    mir.position.set(side * 1.02, 1.02, 0.72);
    mir.userData.paintable = true;
    bodyGroup.add(mir);
  }

  // Dark wheel arch flares
  const wheels = [];
  for (const [wx, wz] of [[-0.92, 1.38], [0.92, 1.38], [-0.92, -1.38], [0.92, -1.38]]) {
    const arch = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.84), trimMat);
    arch.position.set(wx > 0 ? 0.92 : -0.92, 0.74, wz);
    bodyGroup.add(arch);

    const wh = createWheelAssembly(0.36, 0.24, 0xd1d5db);
    wh.position.set(wx, 0.36, wz);
    root.add(wh);
    wheels.push(wh);
  }
  root.userData.wheels = wheels;

  attachPlates(bodyGroup, 'KL-00-SIM', 2.28, 0.52);
  attachLights(bodyGroup, 0.95, 2.26, 0.68, 0.76);
  root.add(createContactShadow(2.0, 4.6));
  return root;
}
