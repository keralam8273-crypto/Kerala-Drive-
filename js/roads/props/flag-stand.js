// File: js/roads/props/flag-stand.js
// Concrete stepped flagpole pedestal with brass finial & pole-edge anchored waving flag
import * as THREE from 'three';

export function buildFlagStand(x, z, flagMeshBuilder) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 0.5, 1.3),
    new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.9 })
  );
  base.position.set(x, 0.25, z);
  g.add(base);

  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.065, 5.4, 8),
    new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.78, roughness: 0.26 })
  );
  pole.position.set(x, 2.95, z);
  g.add(pole);

  const finial = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.85, roughness: 0.22 })
  );
  finial.position.set(x, 5.7, z);
  g.add(finial);

  if (typeof flagMeshBuilder === 'function') {
    const flag = flagMeshBuilder();
    flag.position.set(x + 0.82, 5.05, z);
    flag.userData.waveFlag = true;
    g.add(flag);
  }
  return g;
}
