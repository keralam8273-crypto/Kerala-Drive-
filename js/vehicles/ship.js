// File: js/vehicles/ship.js
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, attachLights } from './base-physics.js';

export const SPEC = {
  id: 'ship',
  name: 'Ship / Boat',
  emoji: '🚢',
  number: '9400-4001',
  width: 4.8,
  height: 4.8,
  length: 14.5,
  maxSpeedKmh: 56,
  accel: 5.5,
  brake: 9,
  isBoat: true,
  chaseDist: 22,
  chaseHeight: 8.5,
  hoodHeight: 3.4,
  hoodOffset: 5.5,
  hornPreset: 'ship',
};

export function createVehicle() {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const hullMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.45, metalness: 0.25 });
  const deckMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.4 });
  const glassMat = createBlackTintedGlassMaterial();

  const hull = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.6, 13.0), hullMat);
  hull.position.set(0, 0.7, -0.5);
  hull.userData.paintable = true;
  bodyGroup.add(hull);

  const bow = new THREE.Mesh(new THREE.ConeGeometry(2.3, 4.0, 4), hullMat);
  bow.rotation.x = Math.PI / 2;
  bow.rotation.y = Math.PI / 4;
  bow.scale.y = 0.72;
  bow.position.set(0, 0.75, 7.6);
  bodyGroup.add(bow);

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2.2, 6.2), deckMat);
  cabin.position.set(0, 2.55, -0.8);
  bodyGroup.add(cabin);

  const bridgeGlass = new THREE.Mesh(new THREE.BoxGeometry(3.68, 0.78, 5.4), glassMat);
  bridgeGlass.position.set(0, 2.95, -0.6);
  bodyGroup.add(bridgeGlass);

  const funnel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.55, 1.6, 10),
    new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.4 })
  );
  funnel.position.set(0, 4.35, -2.5);
  bodyGroup.add(funnel);

  attachLights(bodyGroup, 2.0, 6.5, 1.8, 1.8);
  return root;
}
