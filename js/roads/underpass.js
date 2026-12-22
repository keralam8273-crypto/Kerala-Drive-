// File: js/roads/underpass.js
import * as THREE from 'three';

export function buildUnderpass(roadX, zPos, roadHalfW) {
  const g = new THREE.Group();
  const concMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.9 });
  const roof = new THREE.Mesh(new THREE.BoxGeometry(roadHalfW * 2 + 8, 1.8, 18), concMat);
  roof.position.set(roadX, 6.2, zPos);
  g.add(roof);

  for (const sx of [-1, 1]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(1.6, 6.2, 18), concMat);
    wall.position.set(roadX + sx * (roadHalfW + 3.2), 3.1, zPos);
    g.add(wall);
  }
  return g;
}
