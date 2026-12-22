// File: js/vehicles/suv-jeep.js
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, createContactShadow, createWheelAssembly, attachPlates, attachLights } from './base-physics.js';

export const SPEC = {
  id: 'suv-jeep',
  name: 'SUV / Jeep',
  emoji: '🚙',
  number: '9400-3002',
  width: 2.05,
  height: 1.92,
  length: 4.65,
  maxSpeedKmh: 138,
  accel: 11.8,
  brake: 21,
  chaseDist: 10.2,
  chaseHeight: 4.4,
  hoodHeight: 1.72,
  hoodOffset: 0.7,
  hornPreset: 'car',
};

export function createVehicle() {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const paintMat = new THREE.MeshPhysicalMaterial({ color: 0x15803d, roughness: 0.32, metalness: 0.3, clearcoat: 0.7 });
  const glassMat = createBlackTintedGlassMaterial();

  const lower = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.82, 4.65), paintMat);
  lower.position.y = 0.86;
  lower.castShadow = true;
  lower.userData.paintable = true;
  bodyGroup.add(lower);

  const upper = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.72, 3.05), paintMat);
  upper.position.set(0, 1.6, -0.52);
  upper.castShadow = true;
  upper.userData.paintable = true;
  bodyGroup.add(upper);

  const winBand = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.52, 2.75), glassMat);
  winBand.position.set(0, 1.58, -0.5);
  bodyGroup.add(winBand);

  // Rear spare tire
  const spare = createWheelAssembly(0.42, 0.24, 0x334155);
  spare.rotation.y = Math.PI / 2;
  spare.position.set(0, 1.08, -2.42);
  bodyGroup.add(spare);

  const wheels = [];
  for (const [wx, wz] of [[-0.98, 1.48], [0.98, 1.48], [-0.98, -1.48], [0.98, -1.48]]) {
    const wh = createWheelAssembly(0.45, 0.28, 0x334155);
    wh.position.set(wx, 0.45, wz);
    root.add(wh);
    wheels.push(wh);
  }
  root.userData.wheels = wheels;

  attachPlates(bodyGroup, 'KL-06-J-4410', 2.32, 0.68);
  attachLights(bodyGroup, 1.02, 2.32, 0.96, 1.0);
  root.add(createContactShadow(2.05, 4.65));
  return root;
}
