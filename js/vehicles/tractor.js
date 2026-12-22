// File: js/vehicles/tractor.js
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, createContactShadow, createWheelAssembly, attachPlates, attachLights } from './base-physics.js';

export const SPEC = {
  id: 'tractor',
  name: 'Tractor',
  emoji: '🚜',
  number: '9400-3007',
  width: 2.1,
  height: 2.55,
  length: 3.9,
  maxSpeedKmh: 42,
  accel: 5.2,
  brake: 14,
  chaseDist: 9.0,
  chaseHeight: 4.5,
  hoodHeight: 1.9,
  hoodOffset: 0.4,
  hornPreset: 'ksrtc',
};

export function createVehicle() {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const paintMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.45, metalness: 0.2 });
  const glassMat = createBlackTintedGlassMaterial();

  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.95, 2.1), paintMat);
  hood.position.set(0, 1.18, 0.72);
  hood.castShadow = true;
  hood.userData.paintable = true;
  bodyGroup.add(hood);

  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.48, 1.25, 1.38), glassMat);
  cab.position.set(0, 1.85, -0.78);
  bodyGroup.add(cab);

  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.14, 1.5), paintMat);
  roof.position.set(0, 2.52, -0.78);
  bodyGroup.add(roof);

  const exhaust = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 0.9, 8),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.75, roughness: 0.35 })
  );
  exhaust.position.set(0.45, 2.02, 1.1);
  bodyGroup.add(exhaust);

  const wheels = [];
  for (const wx of [-0.88, 0.88]) {
    const fw = createWheelAssembly(0.42, 0.26, 0xfacc15);
    fw.position.set(wx, 0.42, 1.32);
    root.add(fw);
    wheels.push(fw);

    const rw = createWheelAssembly(0.78, 0.42, 0xfacc15);
    rw.position.set(wx * 1.12, 0.78, -0.82);
    root.add(rw);
    wheels.push(rw);
  }
  root.userData.wheels = wheels;

  attachPlates(bodyGroup, 'KL-09-F-1122', 1.78, 0.85);
  attachLights(bodyGroup, 0.55, 1.75, 1.22, 1.35);
  root.add(createContactShadow(2.2, 4.0));
  return root;
}
