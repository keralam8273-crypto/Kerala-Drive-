// File: js/roads/props/speed-breaker.js
import * as THREE from 'three';

export function buildSpeedBreaker(roadX, zPos, width) {
  const g = new THREE.Group();
  const stripes = 6;
  const segW = width / stripes;
  for (let i = 0; i < stripes; i++) {
    const mat = new THREE.MeshStandardMaterial({
      color: i % 2 === 0 ? 0xfacc15 : 0x111827,
      roughness: 0.8,
    });
    const hump = new THREE.Mesh(new THREE.BoxGeometry(segW, 0.16, 1.3), mat);
    hump.position.set(roadX - width / 2 + segW * (i + 0.5), 0.08, zPos);
    g.add(hump);
  }
  return g;
}
