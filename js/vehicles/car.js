// File: js/vehicles/car.js
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, createContactShadow, createWheelAssembly, attachPlates, attachLights } from './base-physics.js';

export const SPEC = {
  id: 'car',
  name: 'Car',
  emoji: '🚗',
  number: '9400-3001',
  width: 1.92,
  height: 1.48,
  length: 4.5,
  maxSpeedKmh: 155,
  accel: 13.5,
  brake: 24,
  chaseDist: 9.2,
  chaseHeight: 3.9,
  hoodHeight: 1.38,
  hoodOffset: 0.75,
  hornPreset: 'car',
};

export function createVehicle() {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const paintMat = new THREE.MeshPhysicalMaterial({ color: 0xf1f5f9, roughness: 0.25, metalness: 0.45, clearcoat: 0.9, clearcoatRoughness: 0.12 });
  const glassMat = createBlackTintedGlassMaterial();

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.62, 4.5), paintMat);
  chassis.position.y = 0.64;
  chassis.castShadow = true;
  chassis.userData.paintable = true;
  bodyGroup.add(chassis);

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.56, 2.25), paintMat);
  cabin.position.set(0, 1.2, -0.18);
  cabin.castShadow = true;
  cabin.userData.paintable = true;
  bodyGroup.add(cabin);

  // Solid black tinted cabin glass wrap
  const glassWrap = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.44, 2.02), glassMat);
  glassWrap.position.set(0, 1.18, -0.18);
  bodyGroup.add(glassWrap);

  const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.48, 0.1), glassMat);
  windshield.position.set(0, 1.18, 0.92);
  windshield.rotation.x = -0.35;
  bodyGroup.add(windshield);

  const wheels = [];
  for (const [wx, wz] of [[-0.92, 1.36], [0.92, 1.36], [-0.92, -1.36], [0.92, -1.36]]) {
    const wh = createWheelAssembly(0.36, 0.24, 0xd1d5db);
    wh.position.set(wx, 0.36, wz);
    root.add(wh);
    wheels.push(wh);
  }
  root.userData.wheels = wheels;

  attachPlates(bodyGroup, 'KL-46-K-8273', 2.25, 0.56);
  attachLights(bodyGroup, 0.96, 2.25, 0.72, 0.76);
  root.add(createContactShadow(1.92, 4.5));
  return root;
}
