// File: js/roads/props/welcome-arch.js
import * as THREE from 'three';
import { createSignTexture } from '../../core/procedural-loader.js';

export function buildWelcomeArch(roadX, zPos, width, title = 'WELCOME', sub = 'സ്വാഗതം · കേരളം') {
  const g = new THREE.Group();
  const pillarMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.72 });
  const half = width / 2 + 1.2;
  const pL = new THREE.Mesh(new THREE.BoxGeometry(0.7, 6.8, 0.7), pillarMat);
  pL.position.set(roadX - half, 3.4, zPos);
  const pR = pL.clone();
  pR.position.x = roadX + half;
  const tex = createSignTexture(`arch_${title}`, title, sub, '#0f766e', '#fef08a', '#f59e0b');
  const beam = new THREE.Mesh(
    new THREE.BoxGeometry(half * 2 + 1.2, 1.5, 0.55),
    new THREE.MeshBasicMaterial({ map: tex })
  );
  beam.position.set(roadX, 6.4, zPos);
  g.add(pL, pR, beam);
  return g;
}
