// File: js/buildings/weighbridge.js
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';

export function buildWeighbridge() {
  const g = new THREE.Group();
  const plate = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 0.22, 12),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.5 })
  );
  plate.position.set(0, 0.12, 0);
  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 3.2, 4.2),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.7 })
  );
  cabin.position.set(4.5, 1.6, 0);
  const tex = createSignTexture('wb', 'WEIGHBRIDGE', 'വെയ്ബ്രിഡ്ജ്', '#111827', '#facc15');
  const sign = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.0, 0.14), new THREE.MeshBasicMaterial({ map: tex }));
  sign.position.set(4.5, 3.6, 2.15);
  g.add(plate, cabin, sign);
  g.userData.radius = 7.5;
  return g;
}
