// File: js/roads/props/barricade.js
import * as THREE from 'three';

export function buildBarricade(x, z) {
  const g = new THREE.Group();
  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 0.36, 0.14),
    new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.6 })
  );
  frame.position.set(x, 0.78, z);
  const stripe = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.37, 0.16),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 })
  );
  stripe.position.set(x, 0.78, z);
  const legL = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.85, 0.3),
    new THREE.MeshStandardMaterial({ color: 0x334155 })
  );
  legL.position.set(x - 0.75, 0.42, z);
  const legR = legL.clone();
  legR.position.x = x + 0.75;
  g.add(frame, stripe, legL, legR);
  return g;
}
