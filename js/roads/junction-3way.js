// File: js/roads/junction-3way.js
import * as THREE from 'three';

export function buildJunction3Way(roadX, zPos, roadHalfW) {
  const g = new THREE.Group();
  const branch = new THREE.Mesh(
    new THREE.PlaneGeometry(46, 9.5),
    new THREE.MeshStandardMaterial({ color: 0x2f353b, roughness: 0.85 })
  );
  branch.rotation.x = -Math.PI / 2;
  branch.position.set(roadX + roadHalfW + 22, 0.05, zPos);
  g.add(branch);
  return g;
}
