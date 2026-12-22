// File: js/roads/ferry-crossing.js
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';

export function buildFerryCrossing(roadX, zPos, roadHalfW) {
  const g = new THREE.Group();
  const dock = new THREE.Mesh(
    new THREE.BoxGeometry(18, 0.6, 12),
    new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.88 })
  );
  dock.position.set(roadX - roadHalfW - 8, 0.2, zPos);
  g.add(dock);

  const tex = createSignTexture('ferry', 'FERRY / JANKAR', 'ജങ്കാർ കടവ്', '#0e7490', '#ffffff');
  const sign = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.5, 0.18), new THREE.MeshBasicMaterial({ map: tex }));
  sign.position.set(roadX - roadHalfW - 1.5, 3.2, zPos);
  g.add(sign);
  return g;
}
