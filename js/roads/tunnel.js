// File: js/roads/tunnel.js
import * as THREE from 'three';

export function buildTunnel(roadX, zPos, roadHalfW) {
  const g = new THREE.Group();
  const archMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.92, side: THREE.DoubleSide });
  const radius = roadHalfW + 3.5;
  const shell = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, 44, 16, 1, true, 0, Math.PI),
    archMat
  );
  shell.rotation.z = Math.PI / 2;
  shell.rotation.y = Math.PI / 2;
  shell.position.set(roadX, 0, zPos);
  g.add(shell);

  // Warm interior tunnel ceiling strip lights
  const lightMat = new THREE.MeshBasicMaterial({ color: 0xfde68a });
  for (let i = -16; i <= 16; i += 8) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.16, 0.6), lightMat);
    strip.position.set(roadX, radius - 0.5, zPos + i);
    g.add(strip);
  }
  return g;
}
