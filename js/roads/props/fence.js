// File: js/roads/props/fence.js
import * as THREE from 'three';

export function buildFence(x, z, length = 22) {
  const g = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.92 });
  for (let i = -length / 2; i <= length / 2; i += 3.5) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.2, 0.14), woodMat);
    post.position.set(x, 0.6, z + i);
    g.add(post);
  }
  const rail1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, length), woodMat);
  rail1.position.set(x, 0.45, z);
  const rail2 = rail1.clone();
  rail2.position.y = 0.95;
  g.add(rail1, rail2);
  return g;
}
