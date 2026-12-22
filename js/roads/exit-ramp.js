// File: js/roads/exit-ramp.js
import * as THREE from 'three';

export function buildExitRamp(roadX, zPos, roadHalfW) {
  const g = new THREE.Group();
  const ramp = new THREE.Mesh(
    new THREE.PlaneGeometry(7.5, 28),
    new THREE.MeshStandardMaterial({ color: 0x363b42, roughness: 0.86 })
  );
  ramp.rotation.x = -Math.PI / 2;
  ramp.rotation.z = -0.32;
  ramp.position.set(roadX + roadHalfW + 6.5, 0.06, zPos);
  g.add(ramp);
  return g;
}
