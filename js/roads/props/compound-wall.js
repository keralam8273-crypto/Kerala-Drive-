// File: js/roads/props/compound-wall.js
import * as THREE from 'three';

export function buildCompoundWall(x, z, length = 26, color = 0xd6d3d1) {
  const g = new THREE.Group();
  const wall = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 1.65, length),
    new THREE.MeshStandardMaterial({ color, roughness: 0.92 })
  );
  wall.position.set(x, 0.82, z);
  wall.castShadow = true;
  g.add(wall);

  const cap = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.14, length + 0.2),
    new THREE.MeshStandardMaterial({ color: 0x7f3d28, roughness: 0.88 })
  );
  cap.position.set(x, 1.72, z);
  g.add(cap);
  return g;
}
