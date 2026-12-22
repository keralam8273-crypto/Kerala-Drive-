// File: js/vehicles/auto-rickshaw.js
// Kerala yellow-and-black Auto-Rickshaw with curved canopy roof & solid black tinted windshield
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, createContactShadow, createWheelAssembly, attachPlates, attachLights } from './base-physics.js';

export const SPEC = {
  id: 'auto-rickshaw',
  name: 'Auto-Rickshaw',
  emoji: '🛺',
  number: '9400-3003',
  width: 1.4,
  height: 1.82,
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

  const blackMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.35, metalness: 0.35 });
  const yellowMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.38, metalness: 0.15 });
  const glassMat = createBlackTintedGlassMaterial();

  const base = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.68, 2.52), blackMat);
  base.position.y = 0.58;
  base.castShadow = true;
  base.userData.paintable = true;
  bodyGroup.add(base);

  // Curved nose shield
  const nose = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.66, 0.85, 10, 1, false, 0, Math.PI), blackMat);
  nose.rotation.y = -Math.PI / 2;
  nose.position.set(0, 0.68, 0.82);
  bodyGroup.add(nose);

  // Rounded yellow canopy roof
  const canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.72, 2.28, 12, 1, false, 0, Math.PI), yellowMat);
  canopy.rotation.z = Math.PI / 2;
  canopy.rotation.y = Math.PI / 2;
  canopy.position.set(0, 1.32, -0.1);
  canopy.castShadow = true;
  bodyGroup.add(canopy);

  const canopyLower = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.42, 2.22), yellowMat);
  canopyLower.position.set(0, 1.12, -0.12);
  bodyGroup.add(canopyLower);

  // Solid black tinted windshield & side curtains
  const win = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.54, 1.88), glassMat);
  win.position.set(0, 1.22, 0.06);
  bodyGroup.add(win);

  const wheels = [];
  const fw = createWheelAssembly(0.24, 0.16, 0xe2e8f0);
  fw.position.set(0, 0.24, 1.05);
  root.add(fw);
  wheels.push(fw);
  for (const wx of [-0.64, 0.64]) {
    const rw = createWheelAssembly(0.24, 0.16, 0xe2e8f0);
    rw.position.set(wx, 0.24, -0.92);
    root.add(rw);
    wheels.push(rw);
  }
  root.userData.wheels = wheels;

  attachPlates(bodyGroup, 'KL-00-AUTO', 1.32, 0.44);
  attachLights(bodyGroup, 0.64, 1.32, 0.66, 0.62);
  root.add(createContactShadow(1.42, 2.75));
  return root;
}
