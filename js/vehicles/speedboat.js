// File: js/vehicles/speedboat.js
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, attachLights } from './base-physics.js';

export const SPEC = {
  id: 'speedboat',
  name: 'Speedboat',
  emoji: '🚤',
  number: '9400-4002',
  width: 2.35,
  height: 1.8,
  length: 6.8,
  maxSpeedKmh: 108,
  accel: 12.0,
  brake: 14,
  isBoat: true,
  chaseDist: 12.5,
  chaseHeight: 4.8,
  hoodHeight: 1.65,
  hoodOffset: 1.8,
  hornPreset: 'ship',
};

export function createVehicle() {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const hullMat = new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.2, metalness: 0.2, clearcoat: 1.0 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x0ea5a4, roughness: 0.35 });
  const glassMat = createBlackTintedGlassMaterial();

  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.9, 5.4), hullMat);
  hull.position.set(0, 0.45, -0.5);
  hull.userData.paintable = true;
  bodyGroup.add(hull);

  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.36, 0.2, 5.44), trimMat);
  stripe.position.set(0, 0.56, -0.5);
  bodyGroup.add(stripe);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(1.15, 2.2, 4), hullMat);
  nose.rotation.x = Math.PI / 2;
  nose.rotation.y = Math.PI / 4;
  nose.scale.y = 0.6;
  nose.position.set(0, 0.48, 3.2);
  bodyGroup.add(nose);

  const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.65, 2.4), glassMat);
  canopy.position.set(0, 1.15, -0.2);
  bodyGroup.add(canopy);

  attachLights(bodyGroup, 1.0, 2.2, 0.95, 0.9);
  return root;
}
