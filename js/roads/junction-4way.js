// File: js/roads/junction-4way.js
import * as THREE from 'three';

export function buildJunction4Way(roadX, zPos, roadHalfW) {
  const g = new THREE.Group();
  const cross = new THREE.Mesh(
    new THREE.PlaneGeometry(92, 10.5),
    new THREE.MeshStandardMaterial({ color: 0x2f353b, roughness: 0.85 })
  );
  cross.rotation.x = -Math.PI / 2;
  cross.position.set(roadX, 0.05, zPos);
  g.add(cross);

  // Simple traffic signal poles at corners
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.4 });
  for (const sx of [-1, 1]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 5.2, 8), poleMat);
    pole.position.set(roadX + sx * (roadHalfW + 1.4), 2.6, zPos + 6);
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.1, 0.35), new THREE.MeshStandardMaterial({ color: 0x0f172a }));
    box.position.set(roadX + sx * (roadHalfW + 1.4), 4.6, zPos + 6);
    const green = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), new THREE.MeshBasicMaterial({ color: 0x22c55e }));
    green.position.set(roadX + sx * (roadHalfW + 1.4), 4.35, zPos + 6.2);
    g.add(pole, box, green);
  }
  return g;
}
