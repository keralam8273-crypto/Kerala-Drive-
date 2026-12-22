// File: js/vehicles/roro-ferry.js
import * as THREE from 'three';
import { createBlackTintedGlassMaterial, attachLights } from './base-physics.js';
import { createSignTexture } from '../core/procedural-loader.js';

export const SPEC = {
  id: 'roro-ferry',
  name: 'Ro-Ro Ferry (ജങ്കാർ)',
  emoji: '⛴️',
  number: '9400-4003',
  width: 7.2,
  height: 5.2,
  length: 16.0,
  maxSpeedKmh: 38,
  accel: 3.5,
  brake: 7.5,
  isBoat: true,
  chaseDist: 25,
  chaseHeight: 9.5,
  hoodHeight: 3.8,
  hoodOffset: 5.0,
  hornPreset: 'ship',
};

export function createVehicle() {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.userData.bodyGroup = bodyGroup;

  const deckMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.78 });
  const hullMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.45 });
  const glassMat = createBlackTintedGlassMaterial();

  const hull = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.4, 15.8), hullMat);
  hull.position.y = 0.65;
  hull.userData.paintable = true;
  bodyGroup.add(hull);

  const deck = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.2, 15.2), deckMat);
  deck.position.y = 1.4;
  bodyGroup.add(deck);

  // Side control tower with solid black tinted glass
  const tower = new THREE.Mesh(new THREE.BoxGeometry(1.8, 3.6, 4.4), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.4 }));
  tower.position.set(2.5, 3.2, 0);
  bodyGroup.add(tower);

  const towerWin = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.9, 3.8), glassMat);
  towerWin.position.set(2.5, 4.15, 0);
  bodyGroup.add(towerWin);

  const rampF = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.22, 1.8), new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.55 }));
  rampF.position.set(0, 1.48, 8.2);
  rampF.rotation.x = -0.25;
  bodyGroup.add(rampF);

  const tex = createSignTexture('roro', 'RO-RO JANKAR', 'ജങ്കാർ · KSINC', '#0f766e', '#fef08a');
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 1.0), new THREE.MeshBasicMaterial({ map: tex }));
  sign.position.set(2.5, 2.75, 2.25);
  bodyGroup.add(sign);

  attachLights(bodyGroup, 3.2, 7.8, 1.7, 1.7);
  return root;
}
