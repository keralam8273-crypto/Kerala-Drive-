// File: js/buildings/auto-stand.js
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';

export function buildAutoStand() {
  const g = new THREE.Group();
  const pad = new THREE.Mesh(
    new THREE.BoxGeometry(8, 0.15, 5),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.9 })
  );
  pad.position.y = 0.08;
  const tex = createSignTexture('auto_stand', 'AUTO STAND', 'ഓട്ടോ സ്റ്റാൻഡ്', '#facc15', '#111827');
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 3.2, 8), new THREE.MeshStandardMaterial({ color: 0x111827 }));
  post.position.set(-3.4, 1.6, 1.8);
  const sign = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.95, 0.14), new THREE.MeshBasicMaterial({ map: tex }));
  sign.position.set(-3.4, 3.1, 1.8);
  g.add(pad, post, sign);
  g.userData.radius = 5;
  return g;
}
