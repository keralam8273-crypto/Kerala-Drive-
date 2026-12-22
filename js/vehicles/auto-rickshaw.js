// File: js/vehicles/auto-rickshaw.js
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, createContactShadow, createWheelAssembly, attachPlates, attachLights } from './base-physics.js';

export const SPEC = {
  id: 'auto-rickshaw',
  name: 'Auto-Rickshaw',
  emoji: '🛺',
  number: '9400-3003',
  width: 1.38,
  height: 1.78,
  length: 2.75,
  maxSpeedKmh: 62,
  accel: 9.0,
  brake: 16,
  chaseDist: 6.8,
  chaseHeight: 3.3,
  hoodHeight: 1.38,
  hoodOffset: 0.45,
  hornPreset: 'auto',
};

export function createVehicle() {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const blackMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.35, metalness: 0.25 });
  const yellowMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4, metalness: 0.15 });
  const glassMat = createBlackTintedGlassMaterial();

  const base = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.72, 2.6), blackMat);
  base.position.y = 0.62;
  base.castShadow = true;
  base.userData.paintable = true;
  bodyGroup.add(base);

  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.85, 2.35), yellowMat);
  hood.position.set(0, 1.38, -0.08);
  hood.castShadow = true;
  bodyGroup.add(hood);

  // Solid black tinted windshield & side curtains
  const win = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.56, 1.85), glassMat);
  win.position.set(0, 1.24, 0.08);
  bodyGroup.add(win);

  const wheels = [];
  const fw = createWheelAssembly(0.24, 0.16, 0xe2e8f0);
  fw.position.set(0, 0.24, 1.02);
  root.add(fw);
  wheels.push(fw);
  for (const wx of [-0.64, 0.64]) {
    const rw = createWheelAssembly(0.24, 0.16, 0xe2e8f0);
    rw.position.set(wx, 0.24, -0.92);
    root.add(rw);
    wheels.push(rw);
  }
  root.userData.wheels = wheels;

  attachPlates(bodyGroup, 'KL-46-A-0712', 1.3, 0.46);
  attachLights(bodyGroup, 0.65, 1.3, 0.68, 0.62);
  root.add(createContactShadow(1.4, 2.7));
  return root;
}
