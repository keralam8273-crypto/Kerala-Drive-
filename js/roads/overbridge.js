// File: js/roads/overbridge.js
import * as THREE from 'three';

export function buildOverbridge(roadX, zPos, roadHalfW) {
  const g = new THREE.Group();
  const concMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.85 });
  const span = roadHalfW * 2 + 28;
  const deck = new THREE.Mesh(new THREE.BoxGeometry(span, 1.4, 11), concMat);
  deck.position.set(roadX, 8.2, zPos);
  deck.castShadow = true;
  g.add(deck);

  for (const sx of [-1, 1]) {
    const pier = new THREE.Mesh(new THREE.BoxGeometry(2.2, 8.2, 9), concMat);
    pier.position.set(roadX + sx * (roadHalfW + 4.5), 4.1, zPos);
    g.add(pier);
  }
  return g;
}
