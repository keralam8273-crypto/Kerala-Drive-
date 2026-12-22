// File: js/vehicles/electric-scooter.js
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, createContactShadow, createWheelAssembly, attachLights } from './base-physics.js';

export const SPEC = {
  id: 'electric-scooter',
  name: 'Autonomous E-Scooter',
  emoji: '🛵',
  number: '9400-3010',
  width: 0.78,
  height: 1.22,
  length: 1.85,
  maxSpeedKmh: 84,
  accel: 12.2,
  brake: 20,
  isElectric: true,
  chaseDist: 5.5,
  chaseHeight: 2.8,
  hoodHeight: 1.25,
  hoodOffset: 0.35,
  hornPreset: 'auto',
};

export function createVehicle() {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const paintMat = new THREE.MeshPhysicalMaterial({ color: 0x0ea5a4, roughness: 0.22, metalness: 0.35, clearcoat: 0.9 });
  const glassMat = createBlackTintedGlassMaterial();

  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.26, 1.48), paintMat);
  deck.position.set(0, 0.38, -0.05);
  deck.castShadow = true;
  deck.userData.paintable = true;
  bodyGroup.add(deck);

  const rearPod = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.44, 0.76), paintMat);
  rearPod.position.set(0, 0.68, -0.45);
  rearPod.userData.paintable = true;
  bodyGroup.add(rearPod);

  const stem = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.85, 0.32), paintMat);
  stem.position.set(0, 0.78, 0.56);
  stem.rotation.x = -0.18;
  bodyGroup.add(stem);

  // Dark tinted aero visor
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.28, 0.08), glassMat);
  visor.position.set(0, 1.15, 0.68);
  bodyGroup.add(visor);

  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.07, 0.09), new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.6 }));
  bar.position.set(0, 1.06, 0.48);
  bodyGroup.add(bar);

  const wheels = [];
  for (const wz of [0.64, -0.64]) {
    const wh = createWheelAssembly(0.24, 0.14, 0xcbd5e1);
    wh.position.set(0, 0.24, wz);
    root.add(wh);
    wheels.push(wh);
  }
  root.userData.wheels = wheels;

  attachLights(bodyGroup, 0.32, 0.78, 0.78, 0.76);
  root.add(createContactShadow(0.85, 1.9));
  return root;
}
