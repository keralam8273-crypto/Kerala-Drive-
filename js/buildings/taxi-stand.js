// File: js/buildings/taxi-stand.js
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';

export function buildTaxiStand() {
  const g = new THREE.Group();
  const pad = new THREE.Mesh(
    new THREE.BoxGeometry(10, 0.15, 5.5),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 })
  );
  pad.position.y = 0.08;
  const tex = createSignTexture('taxi_stand', 'TAXI STAND', 'ടാക്സി സ്റ്റാൻഡ്', '#0284c7', '#ffffff');
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 3.2, 8), new THREE.MeshStandardMaterial({ color: 0x334155 }));
  post.position.set(-4.2, 1.6, 2.0);
  const sign = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.95, 0.14), new THREE.MeshBasicMaterial({ map: tex }));
  sign.position.set(-4.2, 3.1, 2.0);
  g.add(pad, post, sign);
  g.userData.radius = 6;
  return g;
}
