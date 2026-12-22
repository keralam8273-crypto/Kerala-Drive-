// File: js/vehicles/suv-jeep.js
// Beveled SUV / Jeep with roof rails, wheel arches, rear spare tire, grille & solid black tinted windows
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, createContactShadow, createWheelAssembly, attachPlates, attachLights, attachDoorDetails } from './base-physics.js';

export const SPEC = {
  id: 'suv-jeep',
  name: 'SUV / Jeep',
  emoji: '🚙',
  number: '9400-3002',
  width: 2.08,
  height: 1.94,
  length: 4.7,
  maxSpeedKmh: 138,
  accel: 11.8,
  brake: 21,
  chaseDist: 9.8,
  chaseHeight: 4.1,
  hoodHeight: 1.72,
  hoodOffset: 0.72,
  hornPreset: 'car',
};

function createSuvGeometry() {
  const s = new THREE.Shape();
  s.moveTo(-2.3, 0.42);
  s.lineTo(2.26, 0.42);
  s.quadraticCurveTo(2.35, 0.6, 2.28, 1.04);
  s.lineTo(1.18, 1.15);
  s.lineTo(0.68, 1.88);
  s.lineTo(-2.05, 1.88);
  s.quadraticCurveTo(-2.32, 1.85, -2.3, 1.48);
  s.lineTo(-2.3, 0.42);

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 1.86,
    bevelEnabled: true,
    bevelThickness: 0.1,
    bevelSize: 0.08,
    bevelSegments: 2,
  });
  geo.center();
  geo.rotateY(-Math.PI / 2);
  geo.translate(0, 1.14, 0);
  return geo;
}

export function createVehicle() {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const paintMat = new THREE.MeshPhysicalMaterial({ color: 0x15803d, roughness: 0.28, metalness: 0.35, clearcoat: 0.85 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.6, metalness: 0.3 });
  const glassMat = createBlackTintedGlassMaterial();

  const body = new THREE.Mesh(createSuvGeometry(), paintMat);
  body.castShadow = true;
  body.userData.paintable = true;
  bodyGroup.add(body);

  const winBand = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.56, 2.86), glassMat);
  winBand.position.set(0, 1.54, -0.58);
  bodyGroup.add(winBand);

  const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.62, 0.1), glassMat);
  windshield.position.set(0, 1.52, 0.94);
  windshield.rotation.x = -0.52;
  bodyGroup.add(windshield);

  // Roof rails & front grille
  for (const side of [-0.72, 0.72]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 2.5), trimMat);
    rail.position.set(side, 1.98, -0.68);
    bodyGroup.add(rail);
  }
  const grille = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.36, 0.1), trimMat);
  grille.position.set(0, 0.82, 2.34);
  bodyGroup.add(grille);

  // Rear spare wheel
  const spare = createWheelAssembly(0.42, 0.24, 0x334155);
  spare.rotation.y = Math.PI / 2;
  spare.position.set(0, 1.08, -2.44);
  bodyGroup.add(spare);

  const wheels = [];
  for (const [wx, wz] of [[-0.98, 1.48], [0.98, 1.48], [-0.98, -1.48], [0.98, -1.48]]) {
    const arch = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.96), trimMat);
    arch.position.set(wx > 0 ? 0.98 : -0.98, 0.86, wz);
    bodyGroup.add(arch);

    const wh = createWheelAssembly(0.45, 0.28, 0x334155);
    wh.position.set(wx, 0.45, wz);
    root.add(wh);
    wheels.push(wh);
  }
  root.userData.wheels = wheels;

  attachDoorDetails(bodyGroup, 1.02, 1.15, 0.22, -0.92);
  attachPlates(bodyGroup, 'KL-00-SUV', 2.36, 0.6);
  attachLights(bodyGroup, 1.0, 2.34, 0.94, 1.0);
  root.add(createContactShadow(2.1, 4.75));
  return root;
}
