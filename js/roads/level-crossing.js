// File: js/roads/level-crossing.js
import * as THREE from 'three';

export function buildLevelCrossing(roadX, zPos, roadHalfW) {
  const g = new THREE.Group();
  const ballast = new THREE.Mesh(
    new THREE.BoxGeometry(110, 0.14, 5.2),
    new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.96 })
  );
  ballast.position.set(roadX, 0.08, zPos);
  g.add(ballast);

  const railMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.3 });
  for (const dz of [-0.9, 0.9]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(110, 0.12, 0.14), railMat);
    rail.position.set(roadX, 0.18, zPos + dz);
    g.add(rail);
  }

  // Yellow/black crossing gate posts & flashing red lamp
  const postMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.5 });
  const redLampMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  for (const sx of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 3.2, 8), postMat);
    post.position.set(roadX + sx * (roadHalfW + 1.5), 1.6, zPos - 3.2);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), redLampMat);
    lamp.position.set(roadX + sx * (roadHalfW + 1.5), 3.25, zPos - 3.2);
    g.add(post, lamp);
  }

  g.userData.crossingZ = zPos;
  return g;
}
