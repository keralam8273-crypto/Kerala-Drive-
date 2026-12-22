// File: js/roads/props/guard-rail.js
import * as THREE from 'three';

export function buildGuardRail(x, z, length = 30) {
  const g = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.72, roughness: 0.35 });
  const beam = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.34, length), metal);
  beam.position.set(x, 0.68, z);
  g.add(beam);
  for (let i = -length / 2; i <= length / 2; i += 4) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.85, 0.1), metal);
    post.position.set(x, 0.42, z + i);
    g.add(post);
  }
  return g;
}
