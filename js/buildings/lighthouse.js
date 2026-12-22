// File: js/buildings/lighthouse.js
import * as THREE from 'three';

export function buildLighthouse() {
  const g = new THREE.Group();
  const redMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.6 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 });

  for (let i = 0; i < 6; i++) {
    const rTop = 2.8 - i * 0.24;
    const rBot = 3.04 - i * 0.24;
    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(rTop, rBot, 4.2, 16),
      i % 2 === 0 ? whiteMat : redMat
    );
    band.position.y = 2.1 + i * 4.2;
    band.castShadow = true;
    g.add(band);
  }

  const lantern = new THREE.Mesh(
    new THREE.CylinderGeometry(1.5, 1.5, 2.8, 12),
    new THREE.MeshBasicMaterial({ color: 0xfef08a })
  );
  lantern.position.y = 26.5;
  const cap = new THREE.Mesh(new THREE.ConeGeometry(2.0, 2.2, 12), redMat);
  cap.position.y = 29.0;
  g.add(lantern, cap);

  g.userData.radius = 6;
  return g;
}
