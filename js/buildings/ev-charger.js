// File: js/buildings/ev-charger.js
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';

export function buildEvCharger() {
  const g = new THREE.Group();
  const canopy = new THREE.Mesh(
    new THREE.BoxGeometry(10, 0.7, 7),
    new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.4 })
  );
  canopy.position.y = 4.5;
  g.add(canopy);

  const tex = createSignTexture('ev', 'EV FAST CHARGE', 'ഇ.വി ചാർജിംഗ്', '#0f766e', '#a7f3d0');
  const fascia = new THREE.Mesh(new THREE.BoxGeometry(8, 0.75, 0.16), new THREE.MeshBasicMaterial({ map: tex }));
  fascia.position.set(0, 4.5, 3.55);
  g.add(fascia);

  for (const sx of [-2.4, 2.4]) {
    const charger = new THREE.Mesh(
      new THREE.BoxGeometry(0.85, 2.1, 0.6),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 })
    );
    charger.position.set(sx, 1.05, 0);
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.25, 0.08), new THREE.MeshBasicMaterial({ color: 0x22c55e }));
    led.position.set(sx, 1.65, 0.32);
    g.add(charger, led);
  }
  g.userData.radius = 7;
  g.userData.isEv = true;
  return g;
}
