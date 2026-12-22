// File: js/vehicles/truck.js
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, createContactShadow, createWheelAssembly, attachPlates, attachLights } from './base-physics.js';

export const SPEC = {
  id: 'truck',
  name: 'Heavy Truck / Lorry',
  emoji: '🚚',
  number: '9400-3004',
  width: 2.55,
  height: 3.55,
  length: 9.6,
  maxSpeedKmh: 86,
  accel: 5.8,
  brake: 13.5,
  chaseDist: 15.5,
  chaseHeight: 5.8,
  hoodHeight: 2.4,
  hoodOffset: 3.6,
  hornPreset: 'ksrtc',
};

export function createVehicle() {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const cabMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.4, metalness: 0.2 });
  const cargoMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.65, metalness: 0.25 });
  const glassMat = createBlackTintedGlassMaterial();

  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.45, 2.1, 2.6), cabMat);
  cab.position.set(0, 1.75, 3.2);
  cab.castShadow = true;
  cab.userData.paintable = true;
  bodyGroup.add(cab);

  const cabWin = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.78, 1.5), glassMat);
  cabWin.position.set(0, 2.15, 3.72);
  bodyGroup.add(cabWin);

  const cargo = new THREE.Mesh(new THREE.BoxGeometry(2.55, 2.65, 6.4), cargoMat);
  cargo.position.set(0, 2.15, -1.4);
  cargo.castShadow = true;
  bodyGroup.add(cargo);

  const wheels = [];
  for (const wz of [3.2, -1.6, -3.2]) {
    for (const wx of [-1.22, 1.22]) {
      const wh = createWheelAssembly(0.52, 0.34, 0x94a3b8);
      wh.position.set(wx, 0.52, wz);
      root.add(wh);
      wheels.push(wh);
    }
  }
  root.userData.wheels = wheels;

  attachPlates(bodyGroup, 'KL-07-T-9081', 4.65, 0.72);
  attachLights(bodyGroup, 1.25, 4.55, 0.96, 1.0);
  root.add(createContactShadow(2.55, 9.6));
  return root;
}
