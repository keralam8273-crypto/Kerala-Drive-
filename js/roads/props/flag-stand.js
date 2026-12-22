// File: js/roads/props/flag-stand.js
import * as THREE from 'three';

export function buildFlagStand(x, z, flagMeshBuilder) {
  const g = new THREE.Group();
  // Stepped concrete pedestal
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 0.5, 1.3),
    new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.9 })
  );
  base.position.set(x, 0.25, z);
  g.add(base);

  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.06, 5.2, 8),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.7, roughness: 0.3 })
  );
  pole.position.set(x, 2.85, z);
  g.add(pole);

  if (typeof flagMeshBuilder === 'function') {
    const flag = flagMeshBuilder();
    flag.position.set(x + 0.7, 4.9, z);
    flag.userData.waveFlag = true;
    g.add(flag);
  }
  return g;
}
