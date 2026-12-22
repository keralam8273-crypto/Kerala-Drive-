// File: js/roads/dirt-track.js
import * as THREE from 'three';

export function buildDirtTrack(roadX, zPos, roadHalfW) {
  const g = new THREE.Group();
  const dirt = new THREE.Mesh(
    new THREE.PlaneGeometry(5.2, 42),
    new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.98 })
  );
  dirt.rotation.x = -Math.PI / 2;
  dirt.rotation.z = Math.PI / 2 - 0.15;
  dirt.position.set(roadX - roadHalfW - 18, 0.04, zPos);
  g.add(dirt);
  return g;
}
