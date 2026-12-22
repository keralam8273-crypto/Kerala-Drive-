// File: js/buildings/nalukettu.js
import * as THREE from 'three';

export function buildNalukettu() {
  const g = new THREE.Group();
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xf5ede0, roughness: 0.88 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.82 });
  const tileMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.78 });

  const base = new THREE.Mesh(new THREE.BoxGeometry(15, 0.7, 13), new THREE.MeshStandardMaterial({ color: 0x64748b }));
  base.position.y = 0.35;
  const body = new THREE.Mesh(new THREE.BoxGeometry(13.5, 4.0, 11.5), wallMat);
  body.position.y = 2.7;
  body.castShadow = true;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(10.8, 3.8, 4), tileMat);
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 6.5;

  // Traditional wooden verandah pillars
  for (let i = -2; i <= 2; i++) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 3.8, 8), woodMat);
    p.position.set(i * 2.8, 2.6, 6.2);
    g.add(p);
  }
  g.add(base, body, roof);
  g.userData.radius = 10.5;
  return g;
}
