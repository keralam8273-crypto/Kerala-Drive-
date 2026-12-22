// File: js/vehicles/road-roller.js
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, createContactShadow, attachLights } from './base-physics.js';

export const SPEC = {
  id: 'road-roller',
  name: 'Road Roller',
  emoji: '🚧',
  number: '9400-3008',
  width: 2.3,
  height: 2.8,
  length: 4.8,
  maxSpeedKmh: 28,
  accel: 3.6,
  brake: 16,
  chaseDist: 10.5,
  chaseHeight: 4.8,
  hoodHeight: 2.1,
  hoodOffset: 0.4,
  hornPreset: 'ksrtc',
};

export function createVehicle() {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const yellowMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.45, metalness: 0.25 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.35, metalness: 0.75 });
  const glassMat = createBlackTintedGlassMaterial();

  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 2.25, 18), steelMat);
  drum.rotation.z = Math.PI / 2;
  drum.position.set(0, 0.75, 1.55);
  drum.castShadow = true;
  root.add(drum);

  const rearDrum = drum.clone();
  rearDrum.position.z = -1.45;
  root.add(rearDrum);

  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.9, 3.3), yellowMat);
  frame.position.set(0, 1.38, -0.15);
  frame.castShadow = true;
  frame.userData.paintable = true;
  bodyGroup.add(frame);

  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.05, 1.6), glassMat);
  cab.position.set(0, 2.28, -0.35);
  bodyGroup.add(cab);

  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.14, 1.8), yellowMat);
  roof.position.set(0, 2.86, -0.35);
  bodyGroup.add(roof);

  attachLights(bodyGroup, 0.95, 1.52, 1.45, 1.45);
  root.add(createContactShadow(2.4, 4.8));
  return root;
}
