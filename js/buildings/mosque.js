// File: js/buildings/mosque.js
import * as THREE from 'three';

export function buildMosque() {
  const g = new THREE.Group();
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.78 });
  const greenMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.55 });

  const hall = new THREE.Mesh(new THREE.BoxGeometry(14, 7.2, 14), whiteMat);
  hall.position.y = 3.6;
  hall.castShadow = true;
  g.add(hall);

  const dome = new THREE.Mesh(new THREE.SphereGeometry(4.2, 18, 14, 0, Math.PI * 2, 0, Math.PI / 2), greenMat);
  dome.position.y = 7.2;
  g.add(dome);

  // Twin minarets
  for (const sx of [-5.8, 5.8]) {
    const minaret = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.85, 16, 12), whiteMat);
    minaret.position.set(sx, 8.0, 5.8);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.95, 2.2, 12), greenMat);
    cap.position.set(sx, 17.0, 5.8);
    g.add(minaret, cap);
  }

  g.userData.radius = 11.5;
  return g;
}
