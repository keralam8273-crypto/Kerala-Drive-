// File: js/buildings/temple.js
import * as THREE from 'three';

export function buildTemple() {
  const g = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xf3e8d2, roughness: 0.85 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.78 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.25 });

  const base = new THREE.Mesh(new THREE.BoxGeometry(12, 4.4, 12), stoneMat);
  base.position.y = 2.2;
  base.castShadow = true;
  g.add(base);

  const tier1 = new THREE.Mesh(new THREE.ConeGeometry(9.2, 4.6, 4), roofMat);
  tier1.rotation.y = Math.PI / 4;
  tier1.position.y = 6.2;
  g.add(tier1);

  const kalash = new THREE.Mesh(new THREE.ConeGeometry(0.45, 2.0, 10), goldMat);
  kalash.position.y = 9.4;
  g.add(kalash);

  // Flag mast (kodimaram)
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 10.5, 10), goldMat);
  mast.position.set(0, 5.25, 8.2);
  g.add(mast);

  g.userData.radius = 11;
  return g;
}
