// File: js/vehicles/vanity-van.js
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, createContactShadow, createWheelAssembly, attachPlates, attachLights } from './base-physics.js';

export const SPEC = {
  id: 'vanity-van',
  name: 'Vanity Van / Caravan',
  emoji: '🚐',
  number: '9400-3009',
  width: 2.38,
  height: 3.05,
  length: 7.4,
  maxSpeedKmh: 108,
  accel: 8.6,
  brake: 17,
  chaseDist: 13.5,
  chaseHeight: 5.0,
  hoodHeight: 2.15,
  hoodOffset: 2.8,
  hornPreset: 'car',
};

export function createVehicle() {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const paintMat = new THREE.MeshPhysicalMaterial({ color: 0x0f172a, roughness: 0.22, metalness: 0.55, clearcoat: 0.95 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.5 });
  const glassMat = createBlackTintedGlassMaterial();

  const body = new THREE.Mesh(new THREE.BoxGeometry(2.38, 2.3, 7.2), paintMat);
  body.position.y = 1.68;
  body.castShadow = true;
  body.userData.paintable = true;
  bodyGroup.add(body);

  const goldBand = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.22, 7.24), accentMat);
  goldBand.position.y = 1.1;
  bodyGroup.add(goldBand);

  const win = new THREE.Mesh(new THREE.BoxGeometry(2.43, 0.72, 6.2), glassMat);
  win.position.y = 2.02;
  bodyGroup.add(win);

  const wheels = [];
  for (const [wx, wz] of [[-1.15, 2.35], [1.15, 2.35], [-1.15, -2.15], [1.15, -2.15]]) {
    const wh = createWheelAssembly(0.45, 0.28, 0xd97706);
    wh.position.set(wx, 0.45, wz);
    root.add(wh);
    wheels.push(wh);
  }
  root.userData.wheels = wheels;

  attachPlates(bodyGroup, 'KL-07-V-7777', 3.6, 0.72);
  attachLights(bodyGroup, 1.18, 3.6, 0.92, 0.92);
  root.add(createContactShadow(2.4, 7.4));
  return root;
}
