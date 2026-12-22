// File: js/roads/service-road.js
import * as THREE from 'three';

export function buildServiceRoad(roadX, zStart, length, roadHalfW) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: 0x3f444a, roughness: 0.88 });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(5.5, length), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(roadX + roadHalfW + 4.8, 0.05, zStart + length / 2);
  g.add(mesh);
  return g;
}
