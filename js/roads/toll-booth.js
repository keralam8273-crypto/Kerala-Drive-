// File: js/roads/toll-booth.js
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';

export function buildTollBooth(roadX, zPos, roadHalfW) {
  const g = new THREE.Group();
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.45 });
  const boothMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.65 });
  const span = roadHalfW * 2 + 5;

  const canopy = new THREE.Mesh(new THREE.BoxGeometry(span, 1.4, 9.0), roofMat);
  canopy.position.set(roadX, 6.2, zPos);
  canopy.castShadow = true;
  g.add(canopy);

  const tex = createSignTexture('toll', 'TOLL PLAZA', 'FASTag · ടോൾ പ്ലാസ', '#0f766e', '#fef08a');
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(span * 0.65, 1.2), new THREE.MeshBasicMaterial({ map: tex }));
  sign.position.set(roadX, 6.2, zPos - 4.55);
  sign.rotation.y = Math.PI;
  g.add(sign);

  const islands = [-roadHalfW + 1.5, 0, roadHalfW - 1.5];
  for (const ix of islands) {
    const booth = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.8, 3.8), boothMat);
    booth.position.set(roadX + ix, 1.4, zPos);
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.6, 6.2, 0.6), boothMat);
    pillar.position.set(roadX + ix, 3.1, zPos);
    g.add(booth, pillar);
  }
  return g;
}
