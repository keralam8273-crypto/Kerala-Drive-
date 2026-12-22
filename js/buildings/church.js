// File: js/buildings/church.js
import * as THREE from 'three';

export function buildChurch() {
  const g = new THREE.Group();
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.8 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.6 });

  const nave = new THREE.Mesh(new THREE.BoxGeometry(12, 8.5, 18), whiteMat);
  nave.position.y = 4.25;
  nave.castShadow = true;
  g.add(nave);

  const tower = new THREE.Mesh(new THREE.BoxGeometry(4.2, 16, 4.2), whiteMat);
  tower.position.set(0, 8.0, 7.6);
  g.add(tower);

  const spire = new THREE.Mesh(new THREE.ConeGeometry(3.0, 6.2, 4), accentMat);
  spire.rotation.y = Math.PI / 4;
  spire.position.set(0, 19.0, 7.6);
  g.add(spire);

  // Simple cross finial
  const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.2, 0.28), accentMat);
  vBar.position.set(0, 22.8, 7.6);
  const hBar = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.28, 0.28), accentMat);
  hBar.position.set(0, 23.1, 7.6);
  g.add(vBar, hBar);

  g.userData.radius = 12;
  return g;
}
